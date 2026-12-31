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
