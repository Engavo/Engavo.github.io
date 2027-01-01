# Conexión del inventario bibliográfico con GitHub

## Qué hace

El proyecto Apps Script lee la hoja `CLASIFICACION` del documento de Google Sheets y selecciona las filas cuya columna D sea `LIBRO PDF`.

Conserva, sin reconstruirlos:
- Columna A: identificador original de Drive (`drive_id`).
- Columna B: nombre/título original (`title`).
- Columna D: categoría original (`category`).
- Columna E: enlace original de Drive (`drive_url`).
- Número de fila de origen (`source_row`).

Publica los datos en `_data/biblioteca_libros.json`. La página `/biblioteca/libros/` lee ese archivo y genera las fichas automáticamente.

## Activación única desde Apps Script

1. Abre el Google Sheets cuyo ID está configurado en el script.
2. Entra en **Extensiones → Apps Script**.
3. Añade un archivo de secuencia de comandos y pega el contenido completo de `scripts/exportar_biblioteca_a_github.gs`.
4. En GitHub crea un token con acceso al repositorio `Engavo/Engavo.github.io` y permiso **Contents: Read and write**. No lo incluyas en el código.
5. En Apps Script ejecuta `configurarTokenGitHubBiblioteca()` y pega el token en la ventana de autorización.
6. Ejecuta `exportarInventarioBibliotecaAGitHub()` y concede los permisos de Google que solicite Apps Script.

## Sincronizaciones posteriores

Ejecuta `exportarInventarioBibliotecaAGitHub()` cada vez que quieras actualizar el catálogo. Cada ejecución reemplaza el JSON completo con el estado actual de la hoja; no modifica la hoja ni los PDF de Drive.

## Seguridad y límites

- El token se guarda en Script Properties, no en GitHub ni en la hoja.
- El enlace de Drive se conserva exactamente; la web no cambia permisos de archivos.
- El sincronizador no publica el contenido de los PDF, solo metadatos de las columnas indicadas.
- Los registros con ID repetido se incluyen una sola vez.
- Las filas `LIBRO PDF` sin ID se contabilizan y no se exportan como fichas.
- La exportación no modifica `REVISION_EDITORIAL`, `VERIFICACION_PDF` ni el inventario original.


---

## Auditoría del contenido de los PDF de Google Drive

El mismo proyecto Apps Script incorpora ahora una auditoría documental por lotes. A diferencia de la sincronización original —que solo lee metadatos de la hoja—, esta función abre cada PDF mediante su ID de Drive, intenta convertirlo temporalmente a Google Docs para extraer texto y registra campos candidatos para cotejo.

### Preparación (una sola vez)

1. Abre el Google Sheets configurado arriba y entra en **Extensiones → Apps Script**.
2. Sustituye el contenido del archivo `exportar_biblioteca_a_github.gs` por la versión completa publicada en el repositorio: `scripts/exportar_biblioteca_a_github.gs`.
3. En el editor de Apps Script, pulsa **Servicios (+)**, añade **Drive API** y confirma que queda habilitado como servicio avanzado.
4. Guarda el proyecto y vuelve a abrir la hoja de cálculo.

### Ejecución

1. En el menú nuevo **Auditoría Biblioteca**, selecciona **Iniciar auditoría de PDF en Drive**.
2. Autoriza los permisos que solicite Google, especialmente lectura de los archivos de Drive y creación temporal de documentos.
3. La auditoría procesa cinco archivos por lote y programa automáticamente el siguiente lote hasta terminar.
4. Consulta la hoja **AUDITORIA_CONTENIDO_PDF**. Para revisar el avance, usa **Auditoría Biblioteca → Ver estado de auditoría**.

### Qué registra

- ID y título original de Drive, enlace y fila de origen.
- Estado de extracción y texto extraído (hasta 18.000 caracteres por documento).
- Candidato de título, autor, editorial, año e ISBN detectado por patrones.
- Huella MD5 para identificar duplicados binarios exactos.
- Observaciones cuando falta texto, metadatos o se requiere revisión manual.

Los campos detectados automáticamente son **candidatos, no metadatos bibliográficos certificados**. Deben cotejarse con portada, página legal, créditos editoriales y contenido. Los PDF escaneados, protegidos o con conversión fallida aparecerán como revisión/error; no se inventarán sus datos.

### Seguridad y límites

- Los PDF originales no se editan, renombran, mueven, comparten ni eliminan.
- Se crea un Google Doc temporal para extraer el texto y se envía a la papelera al terminar cada intento.
- El texto extraído se guarda únicamente en la hoja privada **AUDITORIA_CONTENIDO_PDF**; no se publica en el repositorio.
- Solo se registran en GitHub los metadatos del catálogo mediante la función de sincronización ya existente.
- La cuenta que ejecuta Apps Script debe tener permiso de lectura sobre los PDF. Los documentos inaccesibles quedan señalados como error y no detienen el resto del lote.
- Google puede imponer límites de tiempo, tamaño y cuota. La ejecución por lotes conserva el progreso para continuar sin empezar de cero.
