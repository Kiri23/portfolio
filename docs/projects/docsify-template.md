---
name: DocsifyTemplate
kind: personal
order: 6
draft: true
demo: https://doctemplate.kiri231.com/
code: https://github.com/Kiri23/DocsifyTemplate
stack: [JavaScript, Docsify, Preact]
title: "Turning plain notes into docs you can try"
summary: "A table that compares options just sits on the page. I built a template that turns a folder of documents into a website, where that same table becomes a selector: you pick an option and see what gets in and what stays out."
image_alt: "A documentation page with three buttons: clean, hermetic and none. With clean selected, five items stay on your machine and two reach the run."
caption: "The option-picker page on the project site"
note: "Open the same page on GitHub and it is still a plain table."
es:
  title: "Convertir notas en documentación que se puede probar"
  summary: "Una tabla que compara opciones se queda quieta en la página. Creé una plantilla que convierte una carpeta de documentos en un sitio web, donde esa misma tabla se vuelve un selector: eliges una opción y ves qué entra y qué se queda afuera."
  image_alt: "Página de documentación con tres botones: clean, hermetic y none. Con clean elegido, cinco piezas se quedan en tu máquina y dos llegan a la corrida."
  caption: "La página del option-picker en el sitio del proyecto"
  note: "Si abres la misma página en GitHub, sigue siendo una tabla normal."
---

## How I built it

The site runs on Docsify with no build step. A hidden comment above a table, list or code block names the component, and a Preact view draws it. GitHub hides the comment, so the file still reads as plain Markdown.

If the Markdown doesn't fit the component, the page shows it as it is. The same check runs in Node, so what passes the check is what the site draws.

## Cómo lo hice

El sitio corre sobre Docsify, sin paso de build. Un comentario invisible encima de una tabla, una lista o un bloque de código dice qué componente va, y una vista en Preact lo dibuja. GitHub esconde el comentario, así que el archivo se sigue leyendo como Markdown normal.

Si el Markdown no encaja con el componente, la página lo muestra tal cual. La misma revisión corre en Node, así que lo que pasa la revisión es lo que el sitio dibuja.
