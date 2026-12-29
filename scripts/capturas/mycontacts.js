const espera = (ms) => new Promise((listo) => setTimeout(listo, ms));
const usuario = document.querySelector('input');
usuario.value = 'demo';
usuario.dispatchEvent(new Event('input', { bubbles: true }));
await espera(300);
document.querySelector('button').click();
await espera(3000);
// La demo es pública y cualquiera agrega contactos: el filtro deja fuera nombres y teléfonos de personas.
const filtro = document.querySelector('input');
filtro.value = 'al';
filtro.dispatchEvent(new Event('input', { bubbles: true }));
[...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Search').click();
