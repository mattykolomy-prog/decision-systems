const chatWindow = document.getElementById('chatWindow');
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

const history = [];

function addMessage(role, content) {
  const bubble = document.createElement('div');
  bubble.className = `bubble ${role}`;
  bubble.textContent = content;
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

addMessage(
  'assistant',
  'Jsem BTC Oracle Master. Napiš svůj cíl nebo problém a dostaneš jasný plán dalších kroků.'
);

chatForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const message = messageInput.value.trim();
  if (!message) return;

  addMessage('user', message);
  history.push({ role: 'user', content: message });

  messageInput.value = '';
  messageInput.focus();
  sendBtn.disabled = true;
  sendBtn.textContent = 'Odesílám...';

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        history,
      }),
    });

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || 'Unknown error');
    }

    const answer = payload.answer || 'Žádná odpověď.';
    addMessage('assistant', answer);
    history.push({ role: 'assistant', content: answer });
  } catch (error) {
    addMessage('assistant', `Chyba: ${error.message}`);
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = 'Odeslat';
  }
});
