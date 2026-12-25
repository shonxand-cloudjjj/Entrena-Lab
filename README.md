# Entrena Lab

App de estudio para el examen CONAREM: simulacros, banco de preguntas, repaso por semana del cursillo y plan de estudio.

- La app completa está en `public/` (`public/index.html` es la página principal).
- `src/index.js` es un Worker chiquito que sirve la app y guarda el progreso en la nube (`/api/progreso/<código>`, en el KV `entrena-lab-progreso`).
- `wrangler.jsonc` publica todo en el Worker `broad-block-450a`.
- Cada cambio que se sube a la rama `main` se publica solo en Cloudflare.
- `public/videos.js` es el apartado Videos: el Doctor Meow (gatito) o el Dogtor (perrito) explican cada semana con voz y dibujos; el guion está en `public/gatito/s1.txt`. Para sumar otra semana: crear `gatito/s<N>.txt` con el mismo formato, agregar el número a `WEEKS` en `gatito.js` y el archivo a la lista de `sw.js` (y subir el número de caché).
