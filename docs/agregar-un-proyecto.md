# Agregar o ampliar un proyecto

Un proyecto son dos archivos con el mismo nombre. No hace falta tocar Svelte ni CSS.

| Archivo | Qué es |
|---|---|
| `docs/projects/<slug>.md` | La ficha, en inglés y español |
| `static/img/projects/<slug>.webp` | Una captura del proyecto funcionando |

La página `/proyectos` (y `/work` en inglés) se arma con esas fichas. Usa [rutero.md](projects/rutero.md) como ejemplo.

## 1. Reúne los hechos

Lee el README en GitHub y abre la demo; un clon local puede estar atrasado. Prueba lo que la ficha va a prometer: si algo de la demo no funciona, no lo menciones y avísale a Christian. Cada dato de la ficha tiene que salir de ahí o de algo que Christian confirmó. Si es trabajo para un cliente o de un equipo, comprueba qué hizo él y qué se puede mostrar en público.

Responde esto antes de escribir:

- ¿A quién le pasaba el problema y qué le pasaba? Si no está escrito en ningún sitio, pregúntale a Christian.
- ¿Qué puede hacer esa persona ahora?
- ¿Qué pantalla lo enseña sin explicación?

## 2. Captura la pantalla

```sh
node scripts/capturar-proyecto.mjs <slug> --url <url> --pasos scripts/capturas/<slug>.js
```

`--pasos` es el JavaScript que lleva la página hasta la pantalla que elegiste. Guárdalo para poder repetir la captura cuando el proyecto cambie. Si la primera pantalla ya sirve, quita la opción. Para una app angosta, añade `--ancho 640`. Si tarda en cargar, `--espera 10000`. El comando usa `chromium-browser`; si el tuyo tiene otro nombre, ponlo en la variable `CHROMIUM`.

Abre la imagen y mírala. Tiene que cumplir todo esto:

- Es el proyecto real con datos cargados. No sirve una pantalla de inicio de sesión, una vacía ni un dibujo hecho para la ocasión.
- No muestra nombres, teléfonos, correos ni direcciones de personas reales.
- En un celular, a unos 340 px de ancho, se reconoce qué hace la pantalla. Si el texto principal no se lee, baja `--ancho` o elige otra pantalla.

Si no hay una pantalla que cumpla, deja la ficha con `draft: true`. No sale en el sitio hasta que tenga captura.

## 3. Escribe la ficha

```yaml
---
name: Rutero
kind: personal            # personal, client o team
order: 1                  # el siguiente número libre, contando los borradores
home: true                # solo si Christian lo pide: sale también en la portada
draft: true               # opcional: no se publica
demo: https://…           # opcional
code: https://…           # opcional, solo si el repo es público
stack: [Python, ArcGIS]
title: "…"                # inglés
summary: "…"
image_alt: "…"
caption: "…"
note: "…"                 # opcional
es:
  title: "…"
  summary: "…"
  image_alt: "…"
  caption: "…"
  note: "…"
---

## How I built it

…

## Cómo lo hice

…
```

- **`name`**: el nombre que ve quien abre la demo. Si el sitio y el repo se llaman distinto, pregunta cuál usar.
- **`title`**: lo que la persona logra. «Organizar una ruta de entregas en Puerto Rico», no «Optimizador de rutas con ArcGIS».
- **`summary`**: el problema con un ejemplo concreto y lo que Christian creó. En primera persona, sin tecnologías, 260 caracteres como máximo.
- **`image_alt`**: lo que se ve en la captura, para quien no puede verla.
- **`caption`**: qué pantalla es y si los datos son de muestra.
- **`note`**: algo que sorprendería a quien abra la demo, también sin tecnologías.
- **Cómo lo hice**: aquí sí van las tecnologías y las decisiones, en uno a tres párrafos.

El español es de Puerto Rico, con «tú».

## 4. Comprueba

```sh
npm ci               # solo la primera vez
npm run proyectos    # dice qué le falta a cada ficha
npm run build
node scripts/revisar-paginas.mjs /proyectos /work --salida <carpeta>
```

`npm run build` se detiene si una ficha publicada está incompleta. En Termux, si dice `vite: not found`, usa `node node_modules/vite/bin/vite.js build`. El último comando prueba cuatro anchos en claro y en oscuro, y deja las capturas en `<carpeta>`. Míralas.

Abre un PR y muéstrale a Christian la captura y el texto. El merge a `master` publica el sitio, así que espera su visto bueno.
