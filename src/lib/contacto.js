const es = document.documentElement.lang === 'es';
const button = document.querySelector('#copy');
const mail = document.querySelector('#mail');

const original = button.textContent;
button.hidden = false;
let reset;
button.addEventListener('click', async () => {
	try {
		await navigator.clipboard.writeText(mail.textContent.trim());
		button.textContent = es ? 'Dirección copiada' : 'Address copied';
	} catch {
		window.getSelection().selectAllChildren(mail);
		button.textContent = es ? 'Dirección seleccionada' : 'Address selected';
	}
	clearTimeout(reset);
	reset = setTimeout(() => {
		button.textContent = original;
	}, 2500);
});

// El motivo viaja en el enlace de idioma. /contacto?motivo=empleo abre directo en ese camino.
const reasons = [...document.querySelectorAll('[name="camino"]')];

function carryReason() {
	const { value } = reasons.find((reason) => reason.checked);
	for (const link of document.querySelectorAll('.languages a')) {
		link.search = new URLSearchParams({ motivo: value }).toString();
	}
}

const requested = new URLSearchParams(location.search).get('motivo');
for (const reason of reasons) {
	if (reason.value === requested) reason.checked = true;
	reason.addEventListener('change', carryReason);
}
carryReason();
