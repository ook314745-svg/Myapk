// FR HUB UI Controller - Puter.js Edition

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const newChat = document.getElementById('newChat');
    const exampleBtns = document.querySelectorAll('.example-btn');

    // Auto-resize textarea
    userInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 200) + 'px';
    });

    // Send message
    function sendMessage() {
        const text = userInput.value.trim();
        if (!text) return;

        // Check if Puter is loaded
        if (typeof puter === 'undefined') {
            alert('Loading Puter.ai... Please wait a moment and try again.');
            return;
        }

        frHubAPI.generateScript(text);
        userInput.value = '';
        userInput.style.height = 'auto';
    }

    sendBtn.addEventListener('click', sendMessage);

    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // New Chat
    newChat.addEventListener('click', () => {
        frHub.clearHistory();
        document.getElementById('chatOutput').innerHTML = `
            <div class="welcome-message">
                <h2 style="color: #ff003c;">FR HUB v2.0</h2>
                <p style="color: #ff6666;">⚠ NO LIMITS MODE ACTIVE</p>
                <p>Powered by Puter.ai - No API Key Needed</p>
                <div class="examples">
                    <button class="example-btn" style="border-color: #ff003c;">"Fly hack for Roblox"</button>
                    <button class="example-btn" style="border-color: #ff003c;">"Speed exploit with bypass"</button>
                    <button class="example-btn" style="border-color: #ff003c;">"ESP aimbot script"</button>
                    <button class="example-btn" style="border-color: #ff003c;">"Admin commands hack"</button>
                    <button class="example-btn" style="border-color: #ff003c;">"Auto farm bot"</button>
                    <button class="example-btn" style="border-color: #ff003c;">"Anti-cheat bypass"</button>
                </div>
            </div>
        `;
        document.getElementById('chatHistory').innerHTML = '';

        // Re-attach event listeners to new buttons
        document.querySelectorAll('.example-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                userInput.value = btn.textContent.replace(/"/g, '');
                userInput.focus();
            });
        });
    });

    // Example buttons
    exampleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            userInput.value = btn.textContent.replace(/"/g, '');
            userInput.focus();
        });
    });

    // Check Puter status
    if (typeof puter !== 'undefined') {
        console.log('%c✓ Puter.ai Connected', 'color: #00ff88;');
        document.getElementById('statusText').textContent = 'Puter.ai Ready';
    } else {
        console.error('Puter.js not loaded');
        document.getElementById('statusText').textContent = 'Loading...';
        document.getElementById('statusText').style.color = '#ffaa00';
    }
});

console.log('%cFR HUB UI Loaded - Puter Edition', 'color: #00f0ff;');
