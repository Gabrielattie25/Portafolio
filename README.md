# Portafolio — Gabriel Attie Bucay

Sitio personal hecho con Vite + React + TypeScript + Tailwind CSS + Framer Motion.

- **Sitio en línea:** https://gabrielattie25.github.io/Portafolio/
- **Editar textos, proyectos y certificados:** todo está en `src/data.ts`.
- **Imágenes y PDF:** carpeta `public/` (se usan con `asset('img/...')`).
- **Publicación:** cada push a `main` compila y publica con GitHub Actions (`.github/workflows/deploy.yml`).
  En *Settings → Pages*, la opción *Source* debe estar en **GitHub Actions**.
- La versión anterior (plantilla Just the Docs) se conserva en `sitio-anterior/`.

## Correr en tu compu

```bash
npm install
npm run dev
```
