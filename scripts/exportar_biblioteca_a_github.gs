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

      registros.push({
        drive_id: driveId,
        title: titulo || "Título pendiente de catalogación",
        category: categoriaOriginal,
        drive_url: enlaceOriginal,
        source_row: BIB_SYNC_CONFIG.FIRST_DATA_ROW + index
      });
    });

    if (registros.length === 0) {
      throw new Error("La exportación produjo cero registros. No se modificó GitHub.");
    }

    const payload = {
      source: "Google Sheets · CLASIFICACION",
      spreadsheet_id: BIB_SYNC_CONFIG.SPREADSHEET_ID,
      source_sheet: BIB_SYNC_CONFIG.SOURCE_SHEET,
      generated_at: new Date().toISOString(),
      total: registros.length,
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
