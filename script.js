const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navegacao");

if (menuToggle && navigation) {
	const closeMenu = () => {
		menuToggle.setAttribute("aria-expanded", "false");
		navigation.classList.remove("is-open");
	};

	menuToggle.addEventListener("click", () => {
		const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
		menuToggle.setAttribute("aria-expanded", String(!isExpanded));
		navigation.classList.toggle("is-open", !isExpanded);
	});

	navigation.addEventListener("click", (event) => {
		if (event.target.closest("a")) closeMenu();
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape") closeMenu();
	});
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".navegacao a").forEach((link) => {
	if (link.getAttribute("href") === currentPage) {
		link.setAttribute("aria-current", "page");
	}
});

const printButton = document.querySelector("[data-print-resume]");
if (printButton) printButton.addEventListener("click", () => window.print());

const copyButton = document.querySelector("[data-copy-message]");
const contactMessage = document.querySelector("#contact-message");
const copyStatus = document.querySelector("#copy-status");

if (copyButton && contactMessage && copyStatus) {
	copyButton.addEventListener("click", async () => {
		if (!contactMessage.value.trim()) {
			copyStatus.textContent = "Escreva uma mensagem antes de copiar.";
			return;
		}

		try {
			await navigator.clipboard.writeText(contactMessage.value);
			copyStatus.textContent = "Mensagem copiada.";
		} catch {
			copyStatus.textContent = "Não foi possível copiar. Selecione a mensagem.";
		}
	});
}
