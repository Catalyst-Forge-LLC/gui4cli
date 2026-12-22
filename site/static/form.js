// The form writes the command, and Run prints what the resize fixture prints.
// The page is complete without this file; it opens on the finished run.
const form = document.querySelector('.stage form');
if (form) {
	const result = document.querySelector('.stage .result');
	form.addEventListener('input', ({ target }) => {
		for (const spot of document.querySelectorAll(`.stage [data-for="${target.name}"]`)) spot.textContent = target.value;
		const waiting = 'The command follows the form. Press Run when it looks right.';
		if (result.textContent !== waiting) result.textContent = waiting;
	});
	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const { input, output, width, quality } = Object.fromEntries(new FormData(form));
		result.textContent = `Resizing (fixture, no files touched)\n${JSON.stringify({ output, width, quality, input }, null, 2)}\nexit code 0`;
	});
}
