# Portfolio

Portafolio personal de Christian Nogueras, construido con SvelteKit y `adapter-static`: el build genera HTML estático, sin JavaScript de framework en el navegador.

Cada página tiene dos rutas estáticas, una por idioma. Las parejas están en `src/lib/pages.js`. El selector conserva la sección activa. El texto vive en los componentes de Svelte.

Cada proyecto de `docs/projects/` comparte enlaces, imagen y tecnologías. Añade la traducción de los metadatos en `es` y los apartados «Problema», «Solución» y «Reto» junto a sus versiones en inglés.

Para destacar un proyecto en la portada, añade `home_title` en inglés y dentro de `es`. La portada respeta `order` y usa la primera demo disponible o el enlace al código. Las fichas con imagen ocupan la fila completa.

La portada usa `src/lib/inicio.css` y los estilos comunes viven en `src/lib/portfolio.css`. Cada pestaña muestra su parte del contenido desde `src/lib/sections/`.

## Desarrollo local

```bash
npm install
npm run dev
```

Visita `http://localhost:5173`. `npm run build` deja el sitio en `build/`.

## Con Docker

```sh
docker build -t portfolio .
docker run --rm -p 8080:8080 portfolio
```

Abrí http://localhost:8080. El Dockerfile hace el build con Node y un Caddy sirve `build/` en el
8080. `/health` responde `ok`. La imagen la publica el CI en
`ghcr.io/kiri23/portfolio` con cada push a `master`.

## Despliegue

`compose.prod.yaml` lo corre vps1, detrás del borde compartido `kiri-edge`
(Kiri23/kiriInfra, el mismo caddy-docker-proxy que ya corre en vps2): sin
puertos propios, el label `caddy: kiri231.com` le dice al controller del
borde a qué contenedor mandar ese dominio. El DNS de kiri231.com apunta a
vps1 (Cloudflare proxied).

Sitio publicado: https://kiri231.com (`curl -sI https://kiri231.com/`
muestra `via: 1.1 Caddy`). Ya no se publica en GitHub Pages.
