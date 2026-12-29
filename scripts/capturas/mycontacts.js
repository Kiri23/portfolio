const espera = (ms) => new Promise((listo) => setTimeout(listo, ms));
const usuario = document.querySelector('input');
usuario.value = 'demo';
usuario.dispatchEvent(new Event('input', { bubbles: true }));
await espera(300);
document.querySelector('button').click();
await espera(3000);
// La demo es pública y cualquiera agrega contactos: este filtro muestra solo negocios de muestra. Mira la imagen igual.
const filtro = document.querySelector('input');
filtro.value = 'health';
filtro.dispatchEvent(new Event('input', { bubbles: true }));
[...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Search').click();
