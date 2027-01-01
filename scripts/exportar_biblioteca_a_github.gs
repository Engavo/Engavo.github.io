/**
 * BIBLIOTECA DIGITAL DE GUINEA ECUATORIAL
 * Sincronización del inventario Google Sheets -> GitHub Pages.
 *
 * Fuente: hoja CLASIFICACION, columnas:
 * A = ID original de Google Drive
 * B = nombre/título original
 * D = categoría (solo LIBRO PDF)
 * E = enlace original de Google Drive
 *
 * Destino: Engavo/Engavo.github.io/_data/biblioteca_libros.json
 *
 * EJECUCIÓN:
 * 1. Pegar este archivo completo en el proyecto Apps Script vinculado a la hoja.
 * 2. Ejecutar configurarTokenGitHubBiblioteca() una vez y pegar un token
 *    GitHub con Contents: Read and write sobre Engavo/Engavo.github.io.
 * 3. Ejecutar exportarInventarioBibliotecaAGitHub().
 *
 * No modifica CLASIFICACION, REVISION_EDITORIAL ni VERIFICACION_PDF.
 * No modifica, mueve ni comparte archivos de Drive.
 */

const BIB_SYNC_CONFIG = Object.freeze({
  SPREADSHEET_ID: "1Cx3Ig-eYs-FXPDl8fWk-pYxavSoLXbc0x3r89rFg8D4",
  SOURCE_SHEET: "CLASIFICACION",
  REPOSITORY: "Engavo/Engavo.github.io",
  BRANCH: "master",
  DESTINATION_PATH: "_data/biblioteca_libros.json",
  CATEGORY_COLUMN: 4,
  FIRST_DATA_ROW: 2
});

/**
 * Solicita y guarda el token en Script Properties.
 * El token no se escribe en el código ni en la hoja.
 */
function configurarTokenGitHubBiblioteca() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.prompt(
    "Conectar Biblioteca con GitHub",
    "Pega un token de GitHub con permiso Contents: Read and write para Engavo/Engavo.github.io. El token se guardará en las propiedades privadas de este proyecto Apps Script.",
    ui.ButtonSet.OK_CANCEL
  );

  if (response.getSelectedButton() !== ui.Button.OK) {
    ui.alert("Configuración cancelada. No se ha guardado ningún token.");
    return;
  }

  const token = String(response.getResponseText() || "").trim();
  if (!token) {
    ui.alert("No se ha introducido ningún token. No se ha guardado nada.");
    return;
  }

  PropertiesService.getScriptProperties().setProperty("BIBLIOTECA_GITHUB_TOKEN", token);
  ui.alert("Token guardado en las propiedades del proyecto. Ejecuta ahora exportarInventarioBibliotecaAGitHub().");
}

/**
 * Exporta todos los registros LIBRO PDF desde CLASIFICACION
 * y actualiza el JSON del catálogo en GitHub.
 */
function exportarInventarioBibliotecaAGitHub() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    throw new Error("Ya hay una sincronización de biblioteca en curso.");
  }

  try {
    const token = PropertiesService.getScriptProperties().getProperty("BIBLIOTECA_GITHUB_TOKEN");
    if (!token) {
      throw new Error("Falta el token. Ejecuta primero configurarTokenGitHubBiblioteca().");
    }

    const spreadsheet = SpreadsheetApp.openById(BIB_SYNC_CONFIG.SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(BIB_SYNC_CONFIG.SOURCE_SHEET);
    if (!sheet) {
      throw new Error("No existe la hoja " + BIB_SYNC_CONFIG.SOURCE_SHEET + ".");
    }

    const lastRow = sheet.getLastRow();
    if (lastRow < BIB_SYNC_CONFIG.FIRST_DATA_ROW) {
      throw new Error("La hoja CLASIFICACION no contiene filas de datos.");
    }

    // Se leen A:E para conservar los valores originales de A, B, D y E.
    const values = sheet.getRange(
      BIB_SYNC_CONFIG.FIRST_DATA_ROW,
      1,
      lastRow - BIB_SYNC_CONFIG.FIRST_DATA_ROW + 1,
      5
    ).getDisplayValues();

    const catalogoPrevio = bib_sync_getExistingCatalog_(token);
    const registrosPrevios = new Map();
    (catalogoPrevio && catalogoPrevio.registros ? catalogoPrevio.registros : []).forEach(function(item) {
      if (item.drive_id) registrosPrevios.set(String(item.drive_id), item);
    });

    const registros = [];
    const idsIncluidos = new Set();
    let filasCategoriaLibro = 0;
    let filasSinId = 0;

    values.forEach(function(row, index) {
      const driveId = String(row[0] || "").trim();       // A
      const titulo = String(row[1] || "").trim();        // B
      const categoriaOriginal = String(row[3] || "").trim(); // D
      const enlaceOriginal = String(row[4] || "").trim();    // E

      const categoriaNormalizada = categoriaOriginal
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .toUpperCase();

      if (categoriaNormalizada !== "LIBRO PDF") return;
      filasCategoriaLibro++;

      if (!driveId) {
        filasSinId++;
        return;
      }

      // Evita duplicar el mismo ID de Drive si aparece repetido en la hoja.
      if (idsIncluidos.has(driveId)) return;
      idsIncluidos.add(driveId);

      const tituloFinal = titulo || "Título pendiente de catalogación";
      const previo = registrosPrevios.get(driveId) || {};

      registros.push({
        drive_id: driveId,
        title: tituloFinal,
        category: categoriaOriginal,
        document_type: bib_sync_inferirTipoDocumento_(tituloFinal),
        document_type_basis: "Clasificación provisional basada en el título del archivo; pendiente de cotejo del PDF",
        drive_url: enlaceOriginal,
        cover_url: previo.cover_url || "",
        source_row: BIB_SYNC_CONFIG.FIRST_DATA_ROW + index
      });
    });

    if (registros.length === 0) {
      throw new Error("La exportación produjo cero registros. No se modificó GitHub.");
    }

    const gruposDuplicados = bib_sync_marcarPosiblesDuplicados_(registros);
    const totalPortadas = registros.filter(function(item) { return !!item.cover_url; }).length;

    const payload = {
      source: "Google Sheets · CLASIFICACION",
      spreadsheet_id: BIB_SYNC_CONFIG.SPREADSHEET_ID,
      source_sheet: BIB_SYNC_CONFIG.SOURCE_SHEET,
      generated_at: new Date().toISOString(),
      actualizado: new Date().toISOString(),
      total: registros.length,
      total_portadas: totalPortadas,
      total_sin_portada: registros.length - totalPortadas,
      possible_duplicate_groups: gruposDuplicados,
      classification_note: "document_type es una clasificación provisional por título y no sustituye la revisión del contenido de cada PDF.",
      filas_categoria_libro_pdf: filasCategoriaLibro,
      filas_sin_id: filasSinId,
      registros: registros
    };

    const json = JSON.stringify(payload, null, 2) + "\n";
    const result = bib_sync_upsertGitHubFile_(token, json);

    const resumen = [
      "SINCRONIZACIÓN COMPLETADA",
      "Registros LIBRO PDF encontrados: " + filasCategoriaLibro,
      "Registros exportados (IDs únicos): " + registros.length,
      "Registros con portada conservada: " + totalPortadas,
      "Registros sin portada: " + (registros.length - totalPortadas),
      "Grupos con posibles duplicados: " + gruposDuplicados,
      "Filas LIBRO PDF sin ID: " + filasSinId,
      "Destino: " + BIB_SYNC_CONFIG.REPOSITORY + "/" + BIB_SYNC_CONFIG.DESTINATION_PATH,
      "Commit: " + result.commit
    ].join("\n");

    console.log(resumen);
    SpreadsheetApp.getUi().alert(resumen);
    return resumen;

  } finally {
    lock.releaseLock();
  }
}


/**
 * Recupera el catálogo anterior para conservar metadatos editoriales
 * que no se encuentran en las columnas de origen de Google Sheets.
 */
function bib_sync_getExistingCatalog_(token) {
  const url = "https://api.github.com/repos/" +
    BIB_SYNC_CONFIG.REPOSITORY +
    "/contents/" + BIB_SYNC_CONFIG.DESTINATION_PATH +
    "?ref=" + encodeURIComponent(BIB_SYNC_CONFIG.BRANCH);

  const response = UrlFetchApp.fetch(url, {
    method: "get",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    },
    muteHttpExceptions: true
  });

  const code = response.getResponseCode();
  if (code === 404) return {registros: []};
  if (code !== 200) {
    throw new Error("No se pudo recuperar el catálogo anterior. HTTP " + code);
  }

  const file = JSON.parse(response.getContentText());
  const bytes = Utilities.base64Decode(String(file.content || "").replace(/\s/g, ""));
  const json = Utilities.newBlob(bytes).getDataAsString("UTF-8");
  return JSON.parse(json);
}

/**
 * Clasificación orientativa basada en el título del archivo.
 * La etiqueta debe confirmarse leyendo el PDF.
 */
function bib_sync_inferirTipoDocumento_(titulo) {
  const t = bib_sync_normalizarTitulo_(titulo);
  if (/\b(revista|magazine|issue|periodico|newspaper)\b/.test(t)) return "REVISTA";
  if (/\b(informe|report|rapport|audit|auditoria)\b/.test(t)) return "INFORME";
  if (/\b(expediente|dossier|corporate overview|ficha para partners|portfolio)\b/.test(t)) return "DOSSIER";
  if (/\b(estudio|study|factibilidad|feasibility)\b/.test(t)) return "ESTUDIO";
  if (/\b(manifiesto|protocolo|plan nacional|plan de politica|strategy|estrategia|policy|propuesta)\b/.test(t)) return "DOCUMENTO ESTRATÉGICO/TÉCNICO";
  if (/\b(guia|manual)\b/.test(t)) return "MANUAL / GUÍA";
  return "LIBRO";
}

function bib_sync_normalizarTitulo_(titulo) {
  return String(titulo || "")
    .normalize("NFKC")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[™©®]/g, "")
    .replace(/\.pdf$/i, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/**
 * Marca, sin eliminar, archivos con el mismo título normalizado.
 * La coincidencia de nombre no demuestra que el contenido sea idéntico.
 */
function bib_sync_marcarPosiblesDuplicados_(registros) {
  const grupos = {};
  registros.forEach(function(item) {
    const key = bib_sync_normalizarTitulo_(item.title);
    if (!key) return;
    if (!grupos[key]) grupos[key] = [];
    grupos[key].push(item);
  });

  let total = 0;
  Object.keys(grupos).forEach(function(key) {
    if (grupos[key].length < 2) return;
    total++;
    const grupoId = "DUP-" + ("0" + total).slice(-2);
    grupos[key].forEach(function(item) {
      item.possible_duplicate = true;
      item.possible_duplicate_group = grupoId;
    });
  });
  return total;
}

/**
 * Crea o actualiza un archivo en GitHub mediante la Contents API.
 */
function bib_sync_upsertGitHubFile_(token, content) {
  const url = "https://api.github.com/repos/" +
    BIB_SYNC_CONFIG.REPOSITORY +
    "/contents/" + BIB_SYNC_CONFIG.DESTINATION_PATH;

  const headers = {
    Authorization: "Bearer " + token,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };

  const getResponse = UrlFetchApp.fetch(url + "?ref=" + encodeURIComponent(BIB_SYNC_CONFIG.BRANCH), {
    method: "get",
    headers: headers,
    muteHttpExceptions: true
  });

  const getCode = getResponse.getResponseCode();
  let existingSha = null;

  if (getCode === 200) {
    existingSha = JSON.parse(getResponse.getContentText()).sha;
  } else if (getCode !== 404) {
    throw new Error(
      "GitHub no permitió consultar el archivo. HTTP " + getCode +
      ": " + getResponse.getContentText()
    );
  }

  // GitHub requiere Base64 estándar del contenido UTF-8.
  const bytes = Utilities.newBlob(content, "application/json", "biblioteca_libros.json").getBytes();
  const base64 = Utilities.base64Encode(bytes);

  const body = {
    message: "Sincronizar inventario bibliográfico desde Google Sheets",
    content: base64,
    branch: BIB_SYNC_CONFIG.BRANCH
  };

  if (existingSha) body.sha = existingSha;

  const putResponse = UrlFetchApp.fetch(url, {
    method: "put",
    contentType: "application/json",
    headers: headers,
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  });

  const putCode = putResponse.getResponseCode();
  if (putCode !== 200 && putCode !== 201) {
    throw new Error(
      "GitHub no pudo guardar el catálogo. HTTP " + putCode +
      ": " + putResponse.getContentText()
    );
  }

  const response = JSON.parse(putResponse.getContentText());
  return {
    commit: response.commit && response.commit.sha ? response.commit.sha : "no disponible",
    url: response.content && response.content.html_url ? response.content.html_url : ""
  };
}

/**
 * Comprueba que el token puede leer el archivo de destino.
 * No modifica ningún archivo.
 */
function comprobarConexionGitHubBiblioteca() {
  const token = PropertiesService.getScriptProperties().getProperty("BIBLIOTECA_GITHUB_TOKEN");
  if (!token) throw new Error("No hay token configurado. Ejecuta configurarTokenGitHubBiblioteca().");

  const url = "https://api.github.com/repos/" +
    BIB_SYNC_CONFIG.REPOSITORY +
    "/contents/" + BIB_SYNC_CONFIG.DESTINATION_PATH +
    "?ref=" + encodeURIComponent(BIB_SYNC_CONFIG.BRANCH);

  const response = UrlFetchApp.fetch(url, {
    method: "get",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    },
    muteHttpExceptions: true
  });

  const code = response.getResponseCode();
  const message = "Comprobación GitHub: HTTP " + code + "\n" + response.getContentText().slice(0, 500);
  console.log(message);
  SpreadsheetApp.getUi().alert(message);
  return code === 200;
}


/* ==========================================================================
 * AUDITORÍA DOCUMENTAL DE LOS PDF DE DRIVE
 *
 * Requiere activar el servicio avanzado "Drive API" en Apps Script:
 * Editor > Servicios (+) > Drive API.
 *
 * Lee cada PDF por su ID de Drive, crea temporalmente una conversión a Google
 * Docs para extraer texto, calcula huella MD5 y detecta ISBN/año/candidatos
 * de autor/editorial. La conversión temporal se envía a la papelera.
 *
 * No cambia, mueve, comparte ni elimina los PDF originales.
 * El texto extraído NO se publica en GitHub: solo se guarda en la hoja
 * AUDITORIA_CONTENIDO_PDF para revisión editorial.
 * ========================================================================== */

const BIB_PDF_AUDIT = Object.freeze({
  OUTPUT_SHEET: "AUDITORIA_CONTENIDO_PDF",
  BATCH_SIZE: 5,
  CURSOR_KEY: "BIB_PDF_AUDIT_CURSOR",
  RUNNING_KEY: "BIB_PDF_AUDIT_RUNNING",
  TRIGGER_HANDLER: "continuarAuditoriaContenidoPDFDrive",
  MAX_TEXT_CHARS: 18000
});

/** Añade accesos directos en la hoja de cálculo. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Auditoría Biblioteca")
    .addItem("Iniciar auditoría de PDF en Drive", "iniciarAuditoriaContenidoPDFDrive")
    .addItem("Continuar auditoría", "continuarAuditoriaContenidoPDFDrive")
    .addItem("Ver estado de auditoría", "estadoAuditoriaContenidoPDFDrive")
    .addItem("Detener auditoría automática", "detenerAuditoriaContenidoPDFDrive")
    .addToUi();
}

/**
 * Inicia/reinicia la auditoría. No modifica los PDF ni las hojas fuente.
 * La lectura continúa automáticamente por lotes hasta finalizar.
 */
function iniciarAuditoriaContenidoPDFDrive() {
  const ss = SpreadsheetApp.openById(BIB_SYNC_CONFIG.SPREADSHEET_ID);
  const source = ss.getSheetByName(BIB_SYNC_CONFIG.SOURCE_SHEET);
  if (!source) throw new Error("No existe la hoja " + BIB_SYNC_CONFIG.SOURCE_SHEET + ".");

  // Comprobar que el servicio avanzado Drive API está activado.
  if (typeof Drive === "undefined" || !Drive.Files || !Drive.Files.create) {
    throw new Error("Activa primero el servicio avanzado Drive API: Apps Script > Servicios (+) > Drive API. Después vuelve a ejecutar esta función.");
  }

  const output = bib_pdf_getOutputSheet_(ss);
  output.clearContents();
  output.getRange(1, 1, 1, 16).setValues([[
    "drive_id", "titulo_en_inventario", "drive_url", "fila_origen",
    "estado", "titulo_detectado_candidato", "autor_detectado_candidato",
    "editorial_detectada_candidata", "anio_detectado_candidato", "isbn_detectado",
    "caracteres_extraidos", "huella_md5", "posible_duplicado_contenido",
    "observaciones", "texto_extraido_para_revision", "fecha_auditoria"
  ]]);
  output.setFrozenRows(1);
  output.getRange(1, 1, 1, 16).setFontWeight("bold");
  output.setColumnWidths(1, 16, 180);
  output.setColumnWidth(15, 420);

  const props = PropertiesService.getScriptProperties();
  props.setProperty(BIB_PDF_AUDIT.CURSOR_KEY, "0");
  props.setProperty(BIB_PDF_AUDIT.RUNNING_KEY, "1");
  bib_pdf_removeTriggers_();
  bib_pdf_scheduleNext_();

  const msg = "Auditoría preparada. Los PDF se leerán por lotes y el resultado aparecerá en la hoja " +
    BIB_PDF_AUDIT.OUTPUT_SHEET + ". No se modifican los originales.";
  console.log(msg);
  SpreadsheetApp.getUi().alert(msg);
  return msg;
}

/** Procesa un lote. Puede ejecutarse manualmente o mediante el activador. */
function continuarAuditoriaContenidoPDFDrive() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return "Ya hay un lote en ejecución.";

  try {
    const props = PropertiesService.getScriptProperties();
    if (props.getProperty(BIB_PDF_AUDIT.RUNNING_KEY) !== "1") {
      return "La auditoría no está activa. Inicia con iniciarAuditoriaContenidoPDFDrive().";
    }

    const ss = SpreadsheetApp.openById(BIB_SYNC_CONFIG.SPREADSHEET_ID);
    const source = ss.getSheetByName(BIB_SYNC_CONFIG.SOURCE_SHEET);
    const output = bib_pdf_getOutputSheet_(ss);
    const lastRow = source.getLastRow();
    const values = lastRow >= BIB_SYNC_CONFIG.FIRST_DATA_ROW
      ? source.getRange(BIB_SYNC_CONFIG.FIRST_DATA_ROW, 1,
          lastRow - BIB_SYNC_CONFIG.FIRST_DATA_ROW + 1, 5).getDisplayValues()
      : [];

    const files = [];
    const seen = new Set();
    values.forEach(function(row, index) {
      const id = String(row[0] || "").trim();
      const category = String(row[3] || "").normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ")
        .trim().toUpperCase();
      if (category !== "LIBRO PDF" || !id || seen.has(id)) return;
      seen.add(id);
      files.push({
        id: id,
        title: String(row[1] || "").trim(),
        url: String(row[4] || "").trim(),
        sourceRow: BIB_SYNC_CONFIG.FIRST_DATA_ROW + index
      });
    });

    const cursor = Number(props.getProperty(BIB_PDF_AUDIT.CURSOR_KEY) || 0);
    if (cursor >= files.length) {
      bib_pdf_finish_();
      return "Auditoría completada: " + files.length + " archivos.";
    }

    const batch = files.slice(cursor, cursor + BIB_PDF_AUDIT.BATCH_SIZE);
    const rows = [];
    batch.forEach(function(item) {
      rows.push(bib_pdf_auditOne_(item));
    });

    if (rows.length) {
      output.getRange(output.getLastRow() + 1, 1, rows.length, 16).setValues(rows);
    }

    const next = cursor + batch.length;
    props.setProperty(BIB_PDF_AUDIT.CURSOR_KEY, String(next));

    if (next >= files.length) {
      bib_pdf_markContentDuplicates_(output);
      bib_pdf_finish_();
      const done = "Auditoría documental terminada: " + next + " archivos procesados. Revisa " +
        BIB_PDF_AUDIT.OUTPUT_SHEET + " y los registros con estado ERROR o REVISIÓN MANUAL.";
      console.log(done);
      return done;
    }

    bib_pdf_scheduleNext_();
    const progress = "Progreso de auditoría: " + next + " / " + files.length +
      ". Próximo lote programado automáticamente.";
    console.log(progress);
    return progress;

  } finally {
    lock.releaseLock();
  }
}

/** Extrae texto de un PDF usando una conversión temporal a Google Docs. */
function bib_pdf_auditOne_(item) {
  const now = new Date();
  let tempId = "";
  let blob;
  let hash = "";
  try {
    const file = DriveApp.getFileById(item.id);
    blob = file.getBlob();
    hash = bib_pdf_md5_(blob);
    const mime = String(file.getMimeType() || "").toLowerCase();
    if (mime !== "application/pdf" && !/\.pdf$/i.test(file.getName())) {
      return bib_pdf_resultRow_(item, "NO ES PDF", "", "", "", "", "", hash,
        "El ID de Drive no corresponde a un archivo PDF.", "", now);
    }

    const metadata = {
      name: "TEMP_AUDITORIA_" + item.id,
      mimeType: "application/vnd.google-apps.document"
    };
    const converted = Drive.Files.create(metadata, blob, {fields: "id,name,mimeType"});
    tempId = converted.id;
    const doc = DocumentApp.openById(tempId);
    const text = doc.getBody().getText().slice(0, BIB_PDF_AUDIT.MAX_TEXT_CHARS);
    const parsed = bib_pdf_extractMetadata_(text, item.title);

    const notes = [];
    if (!text || text.trim().length < 100) notes.push("Texto escaso o PDF posiblemente escaneado/protegido; requiere OCR o revisión manual.");
    if (!parsed.isbn) notes.push("ISBN no detectado.");
    if (!parsed.author) notes.push("Autor no identificado automáticamente.");
    if (!parsed.year) notes.push("Año no identificado automáticamente.");
    if (text.length >= BIB_PDF_AUDIT.MAX_TEXT_CHARS) notes.push("Texto truncado a " + BIB_PDF_AUDIT.MAX_TEXT_CHARS + " caracteres para esta auditoría.");
    return bib_pdf_resultRow_(item, notes.length ? "EXTRAÍDO · REVISIÓN" : "EXTRAÍDO · COTEJAR",
      parsed.title, parsed.author, parsed.publisher, parsed.year, parsed.isbn, hash,
      notes.join(" "), text, now);

  } catch (err) {
    return bib_pdf_resultRow_(item, "ERROR", "", "", "", "", "", hash,
      String(err && err.message ? err.message : err).slice(0, 1200) +
      " | Comprueba permisos, acceso al archivo y conversión de PDF.", "", now);
  } finally {
    if (tempId) {
      try { DriveApp.getFileById(tempId).setTrashed(true); }
      catch (cleanupError) { console.error("No se pudo enviar a papelera el Doc temporal " + tempId + ": " + cleanupError); }
    }
  }
}

function bib_pdf_resultRow_(item, status, title, author, publisher, year, isbn, hash, notes, extractedText, date) {
  const extractedChars = extractedText ? extractedText.length : 0;
  return [
    item.id, item.title, item.url, item.sourceRow, status, title, author,
    publisher, year, isbn, extractedChars, hash, "", notes, extractedText, date
  ];
}

/** Espera la disponibilidad del documento convertido/OCR antes de leerlo. */
function bib_pdf_readConvertedDocText_(documentId) {
  let lastError = null;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return DocumentApp.openById(documentId).getBody().getText();
    } catch (err) {
      lastError = err;
      Utilities.sleep(1500);
    }
  }
  throw new Error("La conversión/OCR no estuvo disponible tras cinco intentos: " +
    String(lastError && lastError.message ? lastError.message : lastError));
}

/** Detección heurística: los campos deben cotejarse con la portada y créditos. */
function bib_pdf_extractMetadata_(text, fallbackTitle) {
  const clean = String(text || "").replace(/\r/g, "\n");
  const lines = clean.split("\n").map(function(x) { return x.replace(/\s+/g, " ").trim(); }).filter(Boolean);
  const isbnMatch = clean.match(/ISBN(?:-1[03])?\s*[:：]?\s*((?:97[89][\s-]?)?[0-9][0-9\s-]{8,}[0-9Xx])/i);
  const yearMatch = clean.match(/\b(19[5-9]\d|20[0-3]\d)\b/);
  const authorMatch = clean.match(/(?:autor(?:es)?|author(?:s)?|written by|por)\s*[:：-]\s*([^\n]{3,120})/i);
  const publisherMatch = clean.match(/(?:editorial|publisher|published by|éditeur|ediciones)\s*[:：-]\s*([^\n]{2,120})/i);
  let candidateTitle = "";
  for (let i = 0; i < Math.min(lines.length, 18); i++) {
    const line = lines[i];
    if (line.length >= 8 && line.length <= 180 &&
        !/^(isbn|copyright|derechos reservados|www\.|https?:|table of contents|índice|indice|contenido)$/i.test(line) &&
        !/^\d+$/.test(line)) {
      candidateTitle = line;
      break;
    }
  }
  return {
    title: candidateTitle || fallbackTitle || "",
    author: authorMatch ? authorMatch[1].trim() : "",
    publisher: publisherMatch ? publisherMatch[1].trim() : "",
    year: yearMatch ? yearMatch[1] : "",
    isbn: isbnMatch ? isbnMatch[1].replace(/[\s-]/g, "").toUpperCase() : ""
  };
}

function bib_pdf_md5_(blob) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, blob.getBytes());
  return digest.map(function(b) {
    const v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? "0" + v : v;
  }).join("");
}

function bib_pdf_getOutputSheet_(ss) {
  let sheet = ss.getSheetByName(BIB_PDF_AUDIT.OUTPUT_SHEET);
  if (!sheet) sheet = ss.insertSheet(BIB_PDF_AUDIT.OUTPUT_SHEET);
  return sheet;
}

/** Compara huellas exactas y señala duplicados sin borrar archivos. */
function bib_pdf_markContentDuplicates_(sheet) {
  const last = sheet.getLastRow();
  if (last < 2) return;
  const data = sheet.getRange(2, 1, last - 1, 16).getValues();
  const groups = {};
  data.forEach(function(row, i) {
    const hash = String(row[11] || "");
    if (!hash) return;
    if (!groups[hash]) groups[hash] = [];
    groups[hash].push(i);
  });
  Object.keys(groups).forEach(function(hash) {
    if (groups[hash].length < 2) return;
    const ids = groups[hash].map(function(i) { return String(data[i][0]); });
    groups[hash].forEach(function(i) {
      data[i][12] = "DUPLICADO EXACTO: " + ids.filter(function(id) { return id !== String(data[i][0]); }).join(", ");
    });
  });
  sheet.getRange(2, 13, data.length, 1).setValues(data.map(function(row) { return [row[12]]; }));
}

function bib_pdf_scheduleNext_() {
  bib_pdf_removeTriggers_();
  ScriptApp.newTrigger(BIB_PDF_AUDIT.TRIGGER_HANDLER).timeBased().after(60 * 1000).create();
}

function bib_pdf_removeTriggers_() {
  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === BIB_PDF_AUDIT.TRIGGER_HANDLER) {
      ScriptApp.deleteTrigger(trigger);
    }
  });
}

function bib_pdf_finish_() {
  const props = PropertiesService.getScriptProperties();
  props.setProperty(BIB_PDF_AUDIT.RUNNING_KEY, "0");
  bib_pdf_removeTriggers_();
}

function detenerAuditoriaContenidoPDFDrive() {
  bib_pdf_finish_();
  SpreadsheetApp.getUi().alert("Auditoría automática detenida. El progreso y los resultados existentes se conservan.");
}

function estadoAuditoriaContenidoPDFDrive() {
  const ss = SpreadsheetApp.openById(BIB_SYNC_CONFIG.SPREADSHEET_ID);
  const source = ss.getSheetByName(BIB_SYNC_CONFIG.SOURCE_SHEET);
  const props = PropertiesService.getScriptProperties();
  const rows = source.getRange(BIB_SYNC_CONFIG.FIRST_DATA_ROW, 1,
    Math.max(0, source.getLastRow() - BIB_SYNC_CONFIG.FIRST_DATA_ROW + 1), 5).getDisplayValues();
  const total = rows.filter(function(r) {
    return String(r[3] || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toUpperCase() === "LIBRO PDF" && String(r[0] || "").trim();
  }).length;
  const done = Number(props.getProperty(BIB_PDF_AUDIT.CURSOR_KEY) || 0);
  const msg = "Estado: " + (props.getProperty(BIB_PDF_AUDIT.RUNNING_KEY) === "1" ? "EN CURSO" : "DETENIDA/FINALIZADA") +
    "\nArchivos únicos detectados: " + total + "\nProcesados: " + done +
    "\nPendientes: " + Math.max(0, total - done) +
    "\nResultados: hoja " + BIB_PDF_AUDIT.OUTPUT_SHEET;
  console.log(msg);
  SpreadsheetApp.getUi().alert(msg);
  return msg;
}
