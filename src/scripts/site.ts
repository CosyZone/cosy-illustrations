import { initCopyButtons } from "./clipboard";

function initHeader(): void {
	const header = document.querySelector<HTMLElement>("[data-site-header]");
	if (!header) return;
	const update = () => {
		header.classList.toggle("is-scrolled", window.scrollY > 12);
	};
	update();
	window.addEventListener("scroll", update, { passive: true });
}

initHeader();
initCopyButtons();
