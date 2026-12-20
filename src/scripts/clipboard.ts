let toastTimer: number | undefined;

export function showToast(message: string): void {
	let toast = document.querySelector<HTMLElement>("[data-toast]");
	if (!toast) {
		toast = document.createElement("div");
		toast.className = "toast";
		toast.dataset.toast = "";
		toast.setAttribute("role", "status");
		toast.setAttribute("aria-live", "polite");
		document.body.appendChild(toast);
	}
	toast.textContent = message;
	toast.classList.add("is-visible");
	if (toastTimer) window.clearTimeout(toastTimer);
	toastTimer = window.setTimeout(() => {
		toast?.classList.remove("is-visible");
	}, 2200);
}

export async function copyText(text: string): Promise<boolean> {
	if (!text) return false;
	try {
		if (navigator.clipboard && window.isSecureContext) {
			await navigator.clipboard.writeText(text);
			return true;
		}
	} catch {
		// Fall through to the legacy textarea path.
	}
	try {
		const textarea = document.createElement("textarea");
		textarea.value = text;
		textarea.setAttribute("readonly", "");
		textarea.style.position = "fixed";
		textarea.style.top = "-9999px";
		textarea.style.opacity = "0";
		document.body.appendChild(textarea);
		textarea.select();
		const copied = document.execCommand("copy");
		textarea.remove();
		return copied;
	} catch {
		return false;
	}
}

export function initCopyButtons(): void {
	document.addEventListener("click", async (event) => {
		const target = event.target as Element | null;
		const button = target?.closest<HTMLElement>(
			"[data-copy-attribution], [data-copy-text]",
		);
		if (!button) return;
		const text =
			button.dataset.copyAttribution ?? button.dataset.copyText ?? "";
		const copied = await copyText(text);
		if (!copied) {
			showToast("复制失败，请手动选择文本复制");
			return;
		}
		button.classList.add("is-copied");
		window.setTimeout(() => button.classList.remove("is-copied"), 1800);
		showToast(button.dataset.copyToast || "已复制到剪贴板");
	});
}
