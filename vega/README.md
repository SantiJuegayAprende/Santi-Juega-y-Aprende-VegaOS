# Santi Juega y Aprende — Vega OS

Aplicación para Amazon Vega OS / Fire TV con dos apartados independientes:

- **Vídeos recientes:** publicaciones de la pestaña Videos del canal.
- **YouTube Shorts recientes:** publicaciones de la pestaña Shorts del canal.

La app consulta automáticamente este feed público:

`https://santijuegayaprende.github.io/videos.json`

No muestra un campo de API, menú de configuración ni solicita una clave al usuario. El feed se genera en el repositorio GitHub Pages mediante GitHub Actions, que consulta por separado las pestañas `/videos` y `/shorts` del canal con yt-dlp. El workflow está programado cada seis horas y también permite ejecución manual desde GitHub Actions.

Canal: https://youtube.com/@santijuegayaprendeoficialyt

## Archivos

- `vega/App.tsx`: interfaz Vega OS, controles navegables con mando y refresco automático del feed.
- `vega/README.md`: estas instrucciones.

## Compilación

Este repositorio contiene código fuente; no contiene todavía un paquete Vega instalable. Debe integrarse y compilarse con el SDK y las herramientas oficiales compatibles de Amazon Vega. No es un APK Android y no se ha probado aún en el Fire TV Stick.

## Actualización de contenido

La app consulta el feed al abrirse y vuelve a consultarlo cada cinco minutos. El workflow de GitHub Pages renueva el JSON aproximadamente cada seis horas. Por tanto, los contenidos recientes aparecen después de la siguiente ejecución correcta del workflow.
