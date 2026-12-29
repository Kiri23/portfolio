---
name: "myContacts"
order: 3
oneliner: "A contacts manager built to a client's design document."
stack: [Angular, TypeScript, ASP.NET Core, .NET 10, Entity Framework Core, SQL Server, Docker]
code: private
links:
  - { label: Demo, url: https://mycontacts.kiri231.com }
es:
  oneliner: Un gestor de contactos basado en las especificaciones de un cliente.
---

## Problem

The spec was strict: username-only login, CSV import, and an XML export that has to validate against a given XSD.

## What I built

An Angular front end on an ASP.NET Core API and SQL Server, all in Docker, covered by 32 end-to-end tests.

## Problema

El cliente pedía acceso solo con nombre de usuario, importación de archivos CSV y exportación a XML con validación contra un esquema XSD específico.

## Solución

Desarrollé la interfaz en Angular y la API en ASP.NET Core con SQL Server. Todo corre en Docker y cuenta con 32 pruebas de extremo a extremo.
