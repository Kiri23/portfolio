const es = document.documentElement.lang === 'es';
const button = document.querySelector('#copy');
const mail = document.querySelector('#mail');

const original = button.textContent;
button.hidden = false;
let reset;
button.addEventListener('click', async () => {
	try {
		await navigator.clipboard.writeText(mail.textContent.trim());
		button.textContent = es ? 'Email copiado' : 'Email copied';
	} catch {
		window.getSelection().selectAllChildren(mail);
		button.textContent = es ? 'Email seleccionado' : 'Email selected';
	}
	clearTimeout(reset);
	reset = setTimeout(() => {
		button.textContent = original;
	}, 2500);
});
