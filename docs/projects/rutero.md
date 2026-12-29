---
name: "Rutero"
home_title: "Plan deliveries by town"
order: 2
oneliner: "Give Rutero a list of addresses in Puerto Rico or a photo of an invoice. It groups deliveries by town and gives drivers directions to each stop."
stack: [Python, JavaScript, ArcGIS]
code: private
links:
  - { label: Demo, url: https://rutero.kiri231.com }
note: "Photos return sample invoices in the public demo."
image: /img/projects/rutero-resumen.png
image_alt: "Rutero screen: a 12-stop route ordered by town, with estimated time and distance and a View in Maps button"
es:
  home_title: "Organiza las entregas por pueblo"
  oneliner: "Con una lista de direcciones de Puerto Rico o una foto de una factura, Rutero organiza las entregas por pueblo y le indica al chofer cómo llegar a cada parada."
  note: La demo pública usa facturas de muestra al recibir fotos.
  image_alt: Ruta de 12 paradas en Rutero ordenadas por pueblo, con tiempo y distancia estimados y un botón para abrir el mapa.
---

## Problem

Addresses like "Carr. 159 Km. 0.7, Morovis" confuse regular geocoders, so route apps drop stops in the wrong place.

## What I built

Rutero cleans up the addresses, geocodes them with ArcGIS, and orders the stops by town, with time, distance, and a navigate button for each stop.

## The hard part

Getting a reliable point from an address that follows no standard format.

## Problema

Direcciones como «Carr. 159 Km. 0.7, Morovis» confunden a los geocodificadores convencionales. Por eso las aplicaciones de rutas ubican algunas paradas en el lugar equivocado.

## Solución

Rutero normaliza las direcciones, obtiene las coordenadas con ArcGIS y ordena las paradas por pueblo. Cada parada muestra el tiempo, la distancia y un botón para navegar hasta ella.

## Reto

Obtener coordenadas fiables a partir de una dirección que no sigue un formato estándar.
