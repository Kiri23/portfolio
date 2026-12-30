---
name: DocsifyTemplate
kind: personal
order: 6
draft: true
demo: https://doctemplate.kiri231.com/
code: https://github.com/Kiri23/DocsifyTemplate
stack: [JavaScript, Docsify, Preact]
title: "Turn a comparison table into an interactive guide"
summary: "When a table has six rows and three options, it takes a few trips across the page to see what changes. I built a template that lets readers pick an option and see what it includes. The author only has to maintain one table."
image_alt: "The clean option is selected. The diagram shows which settings stay on the computer and which ones the test uses."
caption: "The same test with three settings to choose from"
note: "Open the same page on GitHub and it is still a plain table."
es:
  title: "Convertir una tabla en una guía interactiva"
  summary: "Para comparar tres opciones en una tabla de seis filas, tienes que ir de una columna a otra. Creé una plantilla que te deja elegir una opción y ver qué incluye. Quien escribe la guía solo tiene que mantener una tabla."
  image_alt: "Con la opción clean seleccionada, el diagrama muestra qué ajustes se quedan en la computadora y cuáles usa la prueba."
  caption: "Tres formas de configurar la misma prueba"
  note: "Si abres la misma página en GitHub, sigue siendo una tabla normal."
---

## How I built it

The site runs on Docsify with no build step. A hidden comment above a table, list or code block names the component, and a Preact view draws it. GitHub hides the comment, so the file still reads as plain Markdown.

If the Markdown doesn't fit the component, the page shows it as it is. The same check runs in Node, so what passes the check is what the site draws.

## Cómo lo hice

El sitio corre sobre Docsify, sin paso de build. Un comentario invisible encima de una tabla, una lista o un bloque de código dice qué componente va, y una vista en Preact lo dibuja. GitHub esconde el comentario, así que el archivo se sigue leyendo como Markdown normal.

Si el Markdown no encaja con el componente, la página lo muestra tal cual. La misma revisión corre en Node, así que lo que pasa la revisión es lo que el sitio dibuja.
