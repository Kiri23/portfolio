---
name: PromptBench
kind: personal
order: 3
home: true
demo: https://promptbench.kiri231.com/
stack: [TypeScript, Deno]
title: "Checking whether an AI improved"
summary: "Changing an assistant’s instructions can fix one answer and make another worse. I built a tool that tests each version against the same examples so I can compare them."
image_alt: "PromptBench results: the original prompt scores 0 and the changed one scores 67, marked as an improvement."
caption: "A comparison on the project site"
es:
  title: "Saber si una IA mejoró"
  summary: "Cambiar las instrucciones de un asistente puede corregir una respuesta y empeorar otra. Creé una herramienta que prueba cada versión con los mismos ejemplos para poder compararlas."
  image_alt: "Resultado de PromptBench: la instrucción original saca 0 y la versión con el cambio saca 67, marcada como mejora."
  caption: "Una comparación en la página del proyecto"
---

## How I built it

I wrote rules to score the responses for each test case. That lets me check what breaks after a change.

## Cómo lo hice

Escribí reglas para evaluar las respuestas en cada caso. Así puedo revisar cuáles fallan después de un cambio.
