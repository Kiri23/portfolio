---
name: "AI assistant for forms"
order: 5
oneliner: "A team can ask an AI assistant to create a form and decide who reviews each request, all inside the software they already use."
stack: [C#, .NET, MCP, Python, Playwright]
code: private
note: "Built at Akcelita. Public demo coming."
es:
  name: Asistente para formularios
  oneliner: "Un equipo puede pedirle a un asistente de IA que cree un formulario y defina quién revisa cada solicitud dentro del programa que ya usa."
  note: Lo desarrollé en Akcelita. Próximamente habrá una demo pública.
---

## Problem

Every new platform capability meant another hand-written tool, and agents only knew what they were given.

## What I built

A fixed set of generic verbs plus one introspection call over a declarative registry. The agent asks the system what exists and composes it. To tune the prompts, I built a benchmark: a hermetic agent runs the same task under each prompt version, a deterministic scorer grades the result, and a leaderboard shows the winner. I ran more than 30 experiments on it.

## The hard part

Keeping the tool surface fixed while the platform grows. Adding a capability can't mean adding a tool.

## Problema

Cada función nueva de la plataforma exigía escribir otra herramienta a mano. Los agentes solo conocían las que se les entregaban.

## Solución

Creé un conjunto fijo de operaciones y una consulta que permite al agente descubrir qué ofrece la plataforma y combinar sus funciones. Para comparar instrucciones, construí un banco de pruebas. Un agente aislado ejecuta la misma tarea con cada versión, un evaluador determinista califica el resultado y una tabla muestra cuál ganó. Hice más de 30 experimentos.

## Reto

Mantener el mismo conjunto de herramientas mientras crece la plataforma, sin tener que añadir una por cada función nueva.
