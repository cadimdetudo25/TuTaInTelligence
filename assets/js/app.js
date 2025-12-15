const chatBox = document.getElementById('chat-box');
const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');

const responses = [
  "Interessante. Pode me dizer mais?",
  "Entendi. Qual sua próxima pergunta?",
  "Isso é algo que eu nunca havia considerado.",
  "Você está pensando fora da caixa. Gosto disso.",
  "Concordo plenamente.",
  "Não tenho certeza, mas vou refletir.",
  "Você é muito curioso. Continue.",
  "Essa é uma ótima observação."
];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = input.value.trim();
  if (!msg) return;

  appendMessage("Você", msg);
  input.value = '';

  setTimeout(() => {
    const reply = responses[Math.floor(Math.random() * responses.length)];
    appendMessage("TuTá", reply);
  }, 800);
});

function appendMessage(sender, text) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('message');
  msgDiv.innerHTML = `<strong>${sender}:</strong> ${text}`;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}