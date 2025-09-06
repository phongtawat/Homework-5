const sendButton = document.getElementById('sendButton');
const messageInput = document.getElementById('messageInput');
const chatBox = document.getElementById('chatBox');


function addMessage(text, sender) {
  const message = document.createElement('div');
  message.classList.add('message', sender);
  message.innerText = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight; 
}


function sendMessage() {
  const messageText = messageInput.value.trim();
  if (messageText === '') return;

  
  addMessage(messageText, 'user');
  messageInput.value = '';

  
  setTimeout(() => {
    const botReply = "พิมพ์ว่า: " + messageText;
    addMessage(botReply, 'bot');
  }, 500);
}


sendButton.addEventListener('click', sendMessage);


messageInput.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});
