const chatBox = document.getElementById('chat-box');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');
const leaveButton = document.getElementById('leave-button');

const ws = new WebSocket('ws://localhost:8080');

function displayMessage(type, text) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', `${type}-message`);
    messageElement.textContent = text;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
}

ws.onopen = () => {
    displayMessage('system', 'Connecting to the server...');
};

ws.onmessage = (event) => {
    const message = JSON.parse(event.data);

    switch (message.type) {
        case 'waiting':
            displayMessage('system', 'Waiting for a stranger to connect...');
            break;
        case 'connected':
            displayMessage('system', 'Stranger connected. Say hi!');
            messageInput.disabled = false;
            sendButton.disabled = false;
            leaveButton.disabled = false;
            break;
        case 'disconnected':
            displayMessage('system', 'Stranger disconnected.');
            ws.close();
            messageInput.disabled = true;
            sendButton.disabled = true;
            leaveButton.disabled = true;
            break;
        case 'message':
            displayMessage('stranger', `Stranger: ${message.text}`);
            break;
    }
};

ws.onclose = () => {
    displayMessage('system', 'You have been disconnected.');
    messageInput.disabled = true;
    sendButton.disabled = true;
    leaveButton.disabled = true;
};

ws.onerror = (error) => {
    displayMessage('system', `An error occurred: ${error.message}`);
};

sendButton.addEventListener('click', () => {
    const text = messageInput.value;
    if (text) {
        const message = { type: 'message', text: text };
        ws.send(JSON.stringify(message));
        displayMessage('my', `You: ${text}`);
        messageInput.value = '';
    }
});

leaveButton.addEventListener('click', () => {
    ws.close();
});

messageInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        sendButton.click();
    }
});

// Initially disable input and buttons
messageInput.disabled = true;
sendButton.disabled = true;
leaveButton.disabled = true;
