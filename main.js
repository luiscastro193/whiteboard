"use strict";
const main = document.querySelector('main');
let startY;

function fits() {
	return main.scrollWidth <= main.clientWidth && main.scrollHeight <= main.clientHeight;
}

function setFactor() {
	localStorage.setItem("whiteboard", main.innerHTML);
	const text = main.lastChild;
	const spaces = text?.data?.match(/ *$/)[0].length;
	if (spaces) text.insertData(text.length - spaces, '\u00a0'.repeat(spaces));
	let low = 0, high = 1, factor = 1;
	
	while (high - low > 1e-4) {
		main.style.setProperty('--factor', factor);
		if (fits()) low = factor;
		else high = factor;
		factor = (low + high) / 2;
	}
	
	main.style.setProperty('--factor', low);
	if (spaces) text.deleteData(text.length - 2 * spaces, spaces);
}

document.addEventListener('touchstart', event => {
	startY = event.changedTouches[0].pageY;
});

document.addEventListener('touchend', event => {
	if (startY - event.changedTouches[0].pageY > 50) main.blur();
});

document.addEventListener('keydown', event => {
	if (event.key == 'Escape') main.blur();
});

if (!main.innerHTML) main.innerHTML = localStorage.getItem("whiteboard");

main.oninput = setFactor;
document.fonts.addEventListener('loadingdone', setFactor);
new ResizeObserver(setFactor).observe(main);

addEventListener('beforeprint', () => {
	main.classList.add("print");
	setFactor();
});

addEventListener('afterprint', () => {
	main.classList.remove("print");
	setFactor();
});
