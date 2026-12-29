// La hora de muestra viaja en el enlace de idioma, sin guardar datos del visitante.
const slots = document.querySelectorAll('.horarios button');
const visit = document.querySelector('#visita');

function selectSlot(selected) {
	for (const slot of slots) {
		slot.setAttribute('aria-pressed', String(slot === selected));
	}
	visit.textContent = selected.textContent.trim();
	for (const link of document.querySelectorAll('.languages a')) {
		link.search = new URLSearchParams({ cita: selected.value }).toString();
		link.hash = 'ejemplo';
	}
}

const initial = new URLSearchParams(location.search).get('cita');
for (const slot of slots) {
	slot.addEventListener('click', () => selectSlot(slot));
	if (slot.value === initial) selectSlot(slot);
}
