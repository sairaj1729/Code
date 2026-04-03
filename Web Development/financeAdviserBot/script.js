// Function to display messages in the chat window
function displayMessage(message, sender, isLive = true) {
    const messageContainer = document.getElementById('messages');
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', sender);

    if (sender === 'bot') {
        // If it's a live message, apply typing effect
        if (isLive) {
            messageElement.innerHTML = `
                <div class="bot-message">
                    <img src="bot.png" alt="Bot" class="bot-icon"/>
                    <p class="typing-effect"></p> <!-- Placeholder for the typing effect -->
                </div>`;
            
            messageContainer.appendChild(messageElement);
            messageContainer.scrollTop = messageContainer.scrollHeight; // Scroll to the bottom

            // Start the typing effect when the message is displayed
            simulateTyping(messageElement.querySelector('.typing-effect'), message);
        } else {
            // For saved chats, display the message directly without typing effect
            messageElement.innerHTML = `
                <div class="bot-message">
                    <img src="bot.png" alt="Bot" class="bot-icon"/>
                    <p>${message}</p>
                </div>`;
            messageContainer.appendChild(messageElement);
            messageContainer.scrollTop = messageContainer.scrollHeight; // Scroll to the bottom
        }
    } else {
        // For user messages, just display the text
        messageElement.textContent = message;
        messageContainer.appendChild(messageElement);
        messageContainer.scrollTop = messageContainer.scrollHeight; // Scroll to the bottom
    }
}

// Function to simulate the typing effect
function simulateTyping(element, message) {
    let i = 0;
    const speed = 50; // Adjusted typing speed (in milliseconds)
    const typingInterval = setInterval(() => {
        if (i < message.length) {
            element.innerHTML += message.charAt(i); // Add each character one at a time
            i++;
        } else {
            clearInterval(typingInterval); // Stop typing effect once the message is fully displayed
        }
    }, speed);
}

// Function to load chat history from localStorage
function loadChatHistory() {
    const chatHistoryContainer = document.getElementById('chatHistory');
    const chats = JSON.parse(localStorage.getItem('chats')) || [];

    chatHistoryContainer.innerHTML = ''; // Clear current chat history
    chats.forEach((chat, index) => {
        const chatElement = document.createElement('div');
        chatElement.classList.add('chat-item');
        chatElement.textContent = `Chat ${index + 1}: ${chat.firstQuestion || 'No Question'}`;  // Display first question as title

        // Create delete button
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('delete-btn');
        deleteButton.textContent = 'X';
        deleteButton.onclick = (e) => {
            e.stopPropagation(); // Prevent triggering the chat load event
            deleteChat(index); // Delete the chat at the clicked index
        };

        // Append delete button to chat item
        chatElement.appendChild(deleteButton);
        chatElement.onclick = () => loadChat(index); // When clicked, load the specific chat
        chatHistoryContainer.appendChild(chatElement);
    });
}

// Function to load a specific chat from history
function loadChat(index) {
    const chats = JSON.parse(localStorage.getItem('chats')) || [];
    const chat = chats[index];

    document.getElementById('messages').innerHTML = ''; // Clear current messages

    // Display the previous chat messages without typing effect (isLive: false)
    chat.messages.forEach(msg => {
        displayMessage(msg.content, msg.sender, false);
    });
}

// Function to handle user input and display it
function sendMessage() {
    const userInput = document.getElementById('userInput').value;
    if (userInput.trim() === '') return;

    // Display the user's message
    displayMessage(userInput, 'user');
    document.getElementById('userInput').value = ''; // Clear input field

    // Call the function to get the bot's response
    getBotResponse(userInput);
}

// Function to get response from the Finance Advisor Bot (using API)
async function getBotResponse(query) {
    const apiKey = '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';

    const url = 'https://api.openai.com/v1/chat/completions'; // OpenAI API endpoint

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: 'You are a financial assistant.' },
                    { role: 'user', content: query }
                ],
                max_tokens: 300,
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch response from ChatGPT');
        }

        const data = await response.json();
        const botMessage = data.choices[0].message.content.trim();

        // Display bot's response
        displayMessage(botMessage, 'bot');
        saveChat(query, botMessage); // Save chat to localStorage
    } catch (error) {
        displayMessage('Sorry, I am unable to process your request right now.', 'bot');
        console.error(error);
    }
}

// Function to save chat history to localStorage
function saveChat(userMessage, botMessage) {
    const chats = JSON.parse(localStorage.getItem('chats')) || [];

    // Check if there's an ongoing chat (last entry) and update it
    if (chats.length > 0 && !chats[chats.length - 1].isComplete) {
        // Update the last chat
        chats[chats.length - 1].messages.push({ content: userMessage, sender: 'user' });
        chats[chats.length - 1].messages.push({ content: botMessage, sender: 'bot' });
    } else {
        // Create a new chat if no ongoing chat exists
        const newChat = {
            messages: [
                { content: userMessage, sender: 'user' },
                { content: botMessage, sender: 'bot' }
            ],
            isComplete: false,
            firstQuestion: userMessage // Store the first user question as part of the chat object
        };
        chats.push(newChat);
    }

    localStorage.setItem('chats', JSON.stringify(chats));
    loadChatHistory();
}

// Function to delete a specific chat from history
function deleteChat(index) {
    const chats = JSON.parse(localStorage.getItem('chats')) || [];
    chats.splice(index, 1); // Remove the chat at the given index
    localStorage.setItem('chats', JSON.stringify(chats)); // Save updated chats back to localStorage

    loadChatHistory(); // Reload the chat history to reflect the changes
    document.getElementById('messages').innerHTML = ''; // Clear the current chat window
}

// Event Listeners
document.getElementById('sendButton').addEventListener('click', sendMessage);
document.getElementById('newChatButton').addEventListener('click', () => {
    // Mark current chat as complete
    const chats = JSON.parse(localStorage.getItem('chats')) || [];
    if (chats.length > 0 && !chats[chats.length - 1].isComplete) {
        chats[chats.length - 1].isComplete = true;
        localStorage.setItem('chats', JSON.stringify(chats));
    }
    document.getElementById('messages').innerHTML = ''; // Clear current messages for new chat
    loadChatHistory();  // Reload chat history after new chat
});

// Event listener to send message on pressing "Enter"
document.getElementById('userInput').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        sendMessage(); // Trigger the sendMessage function
        event.preventDefault(); // Prevent default form submission if inside a form
    }
});

// Load chat history on page load
window.onload = loadChatHistory;
