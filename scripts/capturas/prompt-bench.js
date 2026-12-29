const resultado = [...document.querySelectorAll('pre')].find((p) => p.textContent.includes('Δ vs base'));
resultado.scrollIntoView({ block: 'center' });
