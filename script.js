let chatHistory = [];

const chatContainer = document.getElementById('chat-container');
const userInput     = document.getElementById('user-input');
const sendBtn       = document.getElementById('send-btn');

// Load previous chat history from the server
async function loadHistory() {
  try {
    const response = await fetch('/load');
    const data     = await response.json();

    // Rebuild chatHistory for API context
    chatHistory = data.flatMap(msg => [
      { role: 'user',  content: msg.user_message },
      { role: 'model', content: msg.bot_reply }
    ]);

    // Display old messages in the container
    data.forEach(msg => {
      addMessage(msg.user_message, true);   // user on right
      addMessage(msg.bot_reply,   false);   // bot on left
    });
  } catch (err) {
    console.error('Failed to load history:', err);
  }
}

// Append a message to the chat window
function addMessage(content, isUser) {
  const div = document.createElement('div');
  div.className = isUser ? 'user' : 'bot';  // matches CSS
  div.textContent = content;
  chatContainer.appendChild(div);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Handle sending a new message
async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, true);      // Show user message immediately
  userInput.value = '';

  // Temporary “Typing…” placeholder
  const typingDiv = createMessage('Typing...', false);
  chatContainer.appendChild(typingDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;

  try {
    const response = await fetch('/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history: chatHistory })
    });

    const data = await response.json();
    typingDiv.remove();

    if (data.error) {
      addMessage('Error: ' + data.error, false);
    } else {
      addMessage(data.reply, false);
      chatHistory.push({ role: 'user',  content: message });
      chatHistory.push({ role: 'model', content: data.reply });
    }
  } catch (err) {
    typingDiv.remove();
    addMessage('Network error', false);
    console.error('Send failed:', err);
  }
}

// Small helper for temporary messages
function createMessage(text, isUser) {
  const div = document.createElement('div');
  div.className = isUser ? 'user' : 'bot';
  div.textContent = text;
  return div;
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') sendMessage();
});

window.onload = loadHistory;
