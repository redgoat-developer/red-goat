
const sendButton = document.getElementById("sendMessage");
const messageInput = document.getElementById("userMessage");
const chatMessages = document.getElementById("chatMessages");

function addMessage(sender, message, className) {
    const messageBox = document.createElement("div");
    messageBox.className = className;

    const title = document.createElement("strong");
    title.textContent = sender;

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    messageBox.appendChild(title);
    messageBox.appendChild(paragraph);
    chatMessages.appendChild(messageBox);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {
    const message = messageInput.value.trim();

    if (!message) return;

    addMessage("YOU", message, "user-message");
    messageInput.value = "";

    addMessage(
        "RED GOAT AI",
        "Connecting to AI...",
        "ai-message"
    );

    const loadingMessage = chatMessages.lastElementChild;

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) {
            throw new Error("AI server is not available.");
        }

        const data = await response.json();
        loadingMessage.querySelector("p").textContent =
            data.reply || "No response received.";

    } catch (error) {
        loadingMessage.querySelector("p").textContent =
            "RED GOAT AI is not connected yet. Please try again later.";
    }
}

sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
