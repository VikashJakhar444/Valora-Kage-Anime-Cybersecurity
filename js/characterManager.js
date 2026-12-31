/**
 * VALORA KAGE - Character Manager
 * Handles the "Sensei" character presence and dialogue system.
 */

class CharacterManager {
    constructor() {
        this.container = null;
        this.dialogueBox = null;
        this.dialogueText = null;
        this.isTyping = false;
        this.queue = [];
        this.initialized = false;

        // Sound integration
        this.typingSound = null; // Will use soundManager if available
    }

    init() {
        console.log('👤 CharacterManager.init() called');
        if (this.initialized) {
            console.log('👤 CharacterManager already initialized');
            return;
        }

        try {
            // Inject HTML
            this.createDOM();
            this.initialized = true;
            console.log('👤 Character Manager initialized successfully');
        } catch (error) {
            console.error('❌ Error initializing Character Manager:', error);
        }
    }

    createDOM() {
        console.log('👤 Creating DOM elements...');
        // Create container
        this.container = document.createElement('div');
        this.container.id = 'character-overlay';

        // Create dialogue box
        this.dialogueBox = document.createElement('div');
        this.dialogueBox.className = 'dialogue-box';
        this.dialogueBox.innerHTML = `
            <div class="dialogue-header">
                <span>SENSEI</span>
                <span style="font-size: 10px; opacity: 0.7;">SYSTEM.MSG</span>
            </div>
            <div class="dialogue-text"></div>
        `;
        this.dialogueText = this.dialogueBox.querySelector('.dialogue-text');

        // Create visual (Image based)
        const visual = document.createElement('div');
        visual.className = 'character-visual';
        // No inner HTML needed for image-based character
        visual.innerHTML = '';

        // Assemble
        this.container.appendChild(this.dialogueBox);
        this.container.appendChild(visual);

        if (document.body) {
            document.body.appendChild(this.container);
            console.log('👤 Character overlay appended to body');
        } else {
            console.error('❌ document.body is null!');
        }

        // Click to skip typing
        this.dialogueBox.addEventListener('click', () => this.finishTyping());
    }

    /**
     * Speak a message
     * @param {string} text - The message to display
     * @param {number} speed - Typing speed in ms
     */
    speak(text, speed = 30) {
        if (!this.initialized) this.init();

        // Show character first
        const visual = document.querySelector('.character-visual');
        if (visual) {
            visual.classList.add('visible');
        }

        // If already typing, queue the next message
        if (this.isTyping) {
            this.queue.push({ text, speed });
            return;
        }

        this.isTyping = true;
        this.dialogueBox.classList.add('visible');
        if (visual) {
            visual.classList.add('active');
        }

        this.dialogueText.innerHTML = '';
        let i = 0;
        this.currentText = text;

        // Typing loop
        this.typingInterval = setInterval(() => {
            if (i < text.length) {
                this.dialogueText.textContent += text.charAt(i);
                i++;
            } else {
                this.finishTyping();
            }
        }, speed);
    }

    finishTyping() {
        if (!this.isTyping) return;

        clearInterval(this.typingInterval);
        this.dialogueText.textContent = this.currentText;
        this.isTyping = false;

        // Auto-hide after delay if queue is empty
        if (this.queue.length === 0) {
            setTimeout(() => {
                if (!this.isTyping) { // Check again in case new message came
                    this.hide();
                }
            }, 4000);
        } else {
            // Process next message
            const next = this.queue.shift();
            setTimeout(() => this.speak(next.text, next.speed), 1000);
        }
    }

    hide() {
        this.dialogueBox.classList.remove('visible');
        const visual = document.querySelector('.character-visual');
        if (visual) {
            visual.classList.remove('active');
            visual.classList.remove('visible'); // Slide out
        }
    }

    reset() {
        // Clear any ongoing typing
        if (this.typingInterval) {
            clearInterval(this.typingInterval);
        }
        this.isTyping = false;
        this.queue = [];

        // Hide character with animation
        this.hide();

        console.log('👤 Character reset - sliding out');
    }

    show() {
        const visual = document.querySelector('.character-visual');
        if (visual) {
            visual.classList.add('visible');
        }
        console.log('👤 Character showing - sliding in');
    }
}

// Global instance
try {
    console.log('📜 Loading CharacterManager script...');
    window.characterManager = new CharacterManager();
    console.log('✅ CharacterManager instance created successfully');
} catch (error) {
    console.error('❌ Failed to create CharacterManager instance:', error);
}
