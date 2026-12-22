# Entrena Lab

App de estudio para el examen CONAREM: simulacros, banco de preguntas, repaso por semana del cursillo y plan de estudio.

- La app completa está en `public/` (`public/index.html` es la página principal).
- `src/index.js` es un Worker chiquito que sirve la app y guarda el progreso en la nube (`/api/progreso/<código>`, en el KV `entrena-lab-progreso`).
- `wrangler.jsonc` publica todo en el Worker `broad-block-450a`.
- Cada cambio que se sube a la rama `main` se publica solo en Cloudflare.
