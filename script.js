const btnAbrir = document.getElementById('ia-abrir');
const btnFechar = document.getElementById('ia-fechar');
const chatBox = document.getElementById('ia-chat-box');
const iaForm = document.getElementById('ia-form');
const iaInput = document.getElementById('ia-input');
const iaMensagens = document.getElementById('ia-mensagens');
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
// Abre e fecha a janela
btnAbrir.addEventListener('click', () => chatBox.classList.toggle('d-none'));
btnFechar.addEventListener('click', () => chatBox.classList.add('d-none'));

// Contexto para a IA saber quem é você
const historico = [
    {
        role: "system",
        content: "Você é o assistente virtual do portfólio 'FR Produções', do engenheiro de software Fernando Ferreira. Responda dúvidas sobre criação de sites, interfaces modernas e serviços de forma curta, educada e em português."
    }
];

function adicionarBalao(texto, remetente) {
    const div = document.createElement('div');
    div.className = remetente === 'user' 
        ? 'alert alert-primary py-2 px-3 mb-2 ms-4 text-end' 
        : 'alert alert-secondary py-2 px-3 mb-2 me-4';
    div.textContent = texto;
    iaMensagens.appendChild(div);
    iaMensagens.scrollTop = iaMensagens.scrollHeight;
}

iaForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pergunta = iaInput.value.trim();
    if (!pergunta) return;

    adicionarBalao(pergunta, 'user');
    historico.push({ role: "user", content: pergunta });
    iaInput.value = '';

    try {
        const resposta = await fetch('http://localhost:11434/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.2',
                messages: historico,
                stream: false
            })
        });

        const dados = await resposta.json();
        const textoIA = dados.message.content;

        adicionarBalao(textoIA, 'assistant');
        historico.push({ role: "assistant", content: textoIA });
    } catch (erro) {
        adicionarBalao('Erro: Verifique se o Ollama está rodando no seu PC.', 'assistant');
    }
});
