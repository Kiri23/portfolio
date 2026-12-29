---
name: "Rutero"
order: 2
oneliner: "Delivery routes in Puerto Rico from a list of addresses or a photo of an invoice."
stack: [Python, JavaScript, ArcGIS]
code: private
links:
  - { label: Demo, url: https://rutero.kiri231.com }
note: "Photos return sample invoices in the public demo."
image: /img/projects/rutero-resumen.png
image_alt: "Rutero screen: a 12-stop route ordered by town, with estimated time and distance and a View in Maps button"
es:
  oneliner: Rutas de entrega en Puerto Rico a partir de una lista de direcciones o una foto de una factura.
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
