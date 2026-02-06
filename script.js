document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatArea = document.getElementById('chatArea');

    // Auto-focus input on load
    userInput.focus();

    // Event Listeners
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function sendMessage() {
        const text = userInput.value.trim();
        if (text === '') return;

        // Add User Message
        addMessage(text, 'user');
        userInput.value = '';

        // Send to Backend
        fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: text }),
        })
            .then(response => response.json())
            .then(data => {
                if (data.error) {
                    addMessage("Error: " + data.error, 'bot');
                } else {
                    addMessage(data.response, 'bot');
                }
                scrollToBottom();
            })
            .catch(error => {
                console.error('Error:', error);
                addMessage("Sorry, I'm having trouble connecting to the server.", 'bot');
                scrollToBottom();
            });

        scrollToBottom();
    }

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.textContent = text;

        const timeDiv = document.createElement('div');
        timeDiv.classList.add('message-time');
        timeDiv.textContent = getCurrentTime();

        messageDiv.appendChild(contentDiv);
        messageDiv.appendChild(timeDiv);

        chatArea.appendChild(messageDiv);
        scrollToBottom();
    }

    function scrollToBottom() {
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    function getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function getMockResponse(input) {
        const responses = [
            "That's interesting! Tell me more.",
            "I can certainly help you with that.",
            "Could you clarify what you mean?",
            "I'm designed to assist with various tasks. What's on your mind?",
            "That sounds like a great idea!",
            "I'm listening..."
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    function showTypingIndicator() {
        // Placeholder for typing animation logic if desired
    }
});

// Tubes Cursor Animation
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('cursor-canvas');
    if (canvas) {
        // Use dynamic import for the library
        import('https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js')
            .then(module => {
                const TubesCursor = module.default;
                TubesCursor(canvas, {
                    colors: ['#6E56CF', '#CA38ED', '#343541'],
                    size: 30
                });
                console.log("Tubes Cursor Initialized");
            })
            .catch(err => {
                console.error("Failed to load TubesCursor:", err);
            });
    }
});
