// El option-picker de la página: la tabla de Markdown ya convertida en selector.
const ejemplo = [...document.querySelectorAll('h2')].find((h) => h.textContent.trim() === 'Ejemplo');
let selector = ejemplo.nextElementSibling;
while (selector.tagName === 'P') selector = selector.nextElementSibling;
selector.scrollIntoView({ block: 'center' });
