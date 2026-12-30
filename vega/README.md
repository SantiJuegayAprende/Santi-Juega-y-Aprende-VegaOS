# Proyecto Vega OS — Santi Juega y Aprende

Este directorio contiene la interfaz React Native orientada a TV y el manifiesto inicial de Vega OS.

## Identidad de la app

- Nombre: Santi Juega y Aprende
- ID: `com.santijuegayaprende.app`
- Componente de inicio: `com.santijuegayaprende.app.main`
- Plataforma: Amazon Vega OS (no Android / no APK)
- Dispositivo objetivo: Fire TV Stick 4K Select

## Estado real

El manifiesto de Vega y el código de interfaz están versionados. **Todavía no hay un paquete .vpkg generado ni probado.** Para producirlo se necesita instalar el Vega SDK oficial en macOS o Linux y generar/validar el proyecto con la versión del SDK disponible. La app necesita además sus recursos de marca empaquetados (icono incluido); el icono enviado por el propietario aún no está incorporado como recurso binario en este repositorio.

## Completar el proyecto con el SDK oficial

1. Instala Vega Developer Tools siguiendo la documentación oficial: https://developer.amazon.com/docs/vega/latest/build-an-app
2. Desde este directorio, valida el manifiesto con `vega project doctor` y `vega exec vpt validate manifest.toml`.
3. Genera la estructura de proyecto con la plantilla oficial compatible con la versión del SDK (`vega project generate --template helloWorld --name santi-juega-y-aprende --packageId com.santijuegayaprende.app`) y conserva los archivos de configuración que produce el SDK.
4. Integra este `App.tsx` como entrada de la plantilla, instala dependencias y ejecuta `npm install && npm run build:app`.
5. Para Fire TV Stick usa el paquete `armv7` generado en `build/armv7-release/` y pruébalo en el dispositivo.

La documentación de Amazon indica que el paquete instalable para Vega es `.vpkg`; para Fire TV se usa la arquitectura `armv7`. No renombres un APK a VPKG: no son formatos equivalentes.

## Funciones actuales de la interfaz

- Secciones separadas de vídeos normales y YouTube Shorts.
- Feed público: https://santijuegayaprende.github.io/videos.json
- Actualización al abrir y cada cinco minutos.
- Controles seleccionables con el mando mediante componentes React Native.

## Recursos pendientes

- Añadir el icono original como recurso de paquete y declararlo en `[package].icon` cuando se integre la plantilla del SDK.
- Confirmar la versión mínima de Vega OS admitida por el dispositivo y ajustar `[os.version]` con la versión objetivo validada por el SDK.
- Compilar y probar en un Fire TV Stick 4K Select real.
