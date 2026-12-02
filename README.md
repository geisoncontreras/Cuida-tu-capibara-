# Capi

Juego de mascota capibara. Se juega en https://geisoncontreras.github.io/Cuida-tu-capibara-/
La app de Android (APK) se descarga en https://geisoncontreras.github.io/Cuida-tu-capibara-/descargas/

- La raíz (`index.html`, `img/`, `sw.js`, `manifest.webmanifest`) es el juego. Se genera con
  `capi/web/hacer_web.py` desde los archivos del proyecto. Al subir cambios aquí, el juego y la
  app se actualizan solos la próxima vez que se abren con internet.
- `android/` es la app envoltorio: solo abre la página. La acción "Construir APK" la compila y deja
  `descargas/capi.apk`. Solo hace falta reinstalar si cambia algo dentro de `android/`.
