const button = document.querySelector('#copy');
const mail = document.querySelector('#mail');

button.hidden = false;
let reset;
button.addEventListener('click', async () => {
	try {
		await navigator.clipboard.writeText(mail.textContent.trim());
		button.textContent = 'Email copiado';
	} catch {
		window.getSelection().selectAllChildren(mail);
		button.textContent = 'Email seleccionado';
	}
	clearTimeout(reset);
	reset = setTimeout(() => {
		button.textContent = 'Copiar email';
	}, 2500);
});
