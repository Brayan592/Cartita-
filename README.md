# Carta de Cumpleaños Interactiva

## Cómo publicarla en GitHub Pages sin pantalla en blanco

Este proyecto usa React + Vite, por lo que necesita compilarse antes de verse en GitHub Pages (si solo subes el código fuente con la opción *Deploy from a branch*, el navegador intentará abrir `/src/main.tsx` sin compilar y mostrará una página en blanco).

Ya incluimos todo listo para que funcione automático:

1. Sube todos los archivos (incluida la carpeta `.github/workflows/deploy.yml`) a tu repositorio en GitHub en la rama `main` (o `master`).
2. En tu repositorio ve a **Settings → Pages**.
3. En **Build and deployment → Source**, cambia de *Deploy from a branch* a **GitHub Actions**.
4. Espera ~1 minuto a que termine el workflow en la pestaña **Actions** y abre el enlace de tu página.

Si prefieres subirlo manualmente, ejecuta `npm run build` y sube únicamente el contenido de la carpeta `dist/`.
