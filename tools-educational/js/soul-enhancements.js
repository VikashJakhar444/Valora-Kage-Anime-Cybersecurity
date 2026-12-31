// SOUL ENHANCEMENTS FOR IP TRACKER
// This file contains all the dramatic, cinematic, and interactive enhancements

window.SoulEnhancements = {
    // State
    sessionStartTime: null,
    scanCount: 0,
    senseiQuotes: [
        "Excellent reconnaissance, Shadow Warrior. The network reveals its secrets to those who seek with discipline.",
        "Patience is the blade that cuts through digital fog. You are learning well.",
        "Every scan sharpens your instincts. The shadows hide less from you now.",
        "Remember: knowledge without ethics is a weapon without honor.",
        "The vulnerable node you discovered teaches valuable lessons. Study it carefully.",
        "Your technique improves with each trace. The Dojo Masters would be proud.",
        "In the art of reconnaissance, speed matters less than precision. You demonstrate both.",
        "The network is a living entity. Respect it, and it will teach you its ways.",
        "CVE databases are your scrolls of wisdom. Memorize their teachings.",
        "A true warrior knows when to scan and when to defend. Balance is key."
    ],

    // Initialize all enhancements
    init() {
        console.log('🎭 Initializing Soul Enhancements...');

        // Initialize character manager first
        if (window.characterManager) {
            window.characterManager.init();
            console.log('👤 Character Manager initialized');
        } else {
            console.warn('⚠️ Character Manager not found');
        }

        this.sessionStartTime = Date.now();
        this.setupOnboarding();
        this.setupKeyboardShortcuts();
        this.setupMissionHUD();
        this.initializeCanvases();
        this.setupDramaticEffects();
        this.setupSenseiSystem();
        this.setupContextualTooltips();
        this.setupTrainingDrill();

        console.log('✅ Soul Enhancement Complete');

        // Show welcome message after everything is loaded
        setTimeout(() => {
            this.showSenseiMessage("Welcome, Shadow Warrior. Your reconnaissance training begins now. Choose your target wisely.");
        }, 1000);
    },

    // Onboarding for first-time users
    setupOnboarding() {
        const hasSeenOnboarding = localStorage.getItem('ip_tracker_onboarding_seen');

        if (!hasSeenOnboarding) {
            setTimeout(() => {
                const overlay = document.getElementById('onboarding-overlay');
                if (overlay) {
                    overlay.classList.add('active');
                }
            }, 500);
        }

        const startBtn = document.getElementById('start-mission-btn');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                localStorage.setItem('ip_tracker_onboarding_seen', 'true');
                const overlay = document.getElementById('onboarding-overlay');
                if (overlay) {
                    overlay.classList.remove('active');
                }
                this.showSenseiMessage("Your training begins now, warrior. Choose your first target wisely.");
            });
        }
    },

    // Keyboard shortcuts
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+N - Open Notebook
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                if (typeof openNotebook === 'function') {
                    openNotebook();
                }
            }

            // Ctrl+H - Open Help
            if (e.ctrlKey && e.key === 'h') {
                e.preventDefault();
                const helpBtn = document.getElementById('help-btn');
                if (helpBtn) helpBtn.click();
            }

            // Ctrl+K - Focus search
            if (e.ctrlKey && e.key === 'k') {
                e.preventDefault();
                const input = document.getElementById('ip-input');
                if (input) input.focus();
            }

            // Esc - Close modals
            if (e.key === 'Escape') {
                const modals = ['notebook-modal', 'help-modal', 'blocked-modal', 'trace-overlay'];
                modals.forEach(id => {
                    const modal = document.getElementById(id);
                    if (modal && (modal.classList.contains('show') || modal.classList.contains('active'))) {
                        modal.classList.remove('show', 'active');
                        setTimeout(() => modal.style.display = 'none', 300);
                    }
                });
            }
        });
    },

    // Mission HUD updates
    setupMissionHUD() {
        // Update session time every second
        setInterval(() => {
            const elapsed = Date.now() - this.sessionStartTime;
            const minutes = Math.floor(elapsed / 60000);
            const seconds = Math.floor((elapsed % 60000) / 1000);
            const timeEl = document.getElementById('session-time');
            if (timeEl) {
                timeEl.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
            }
        }, 1000);
    },

    // Update scan count
    incrementScanCount() {
        this.scanCount++;
        const countEl = document.getElementById('scan-count');
        if (countEl) {
            countEl.textContent = this.scanCount;
            // Animate the number
            countEl.style.transform = 'scale(1.3)';
            countEl.style.color = 'var(--valora-gold)';
            setTimeout(() => {
                countEl.style.transform = 'scale(1)';
                countEl.style.color = 'var(--recon-green)';
            }, 300);
        }
    },

    // Set threat level
    setThreatLevel(level) {
        const threatEl = document.getElementById('threat-level');
        if (threatEl) {
            threatEl.textContent = level;
            threatEl.className = level === 'SAFE' ? '' : 'warning';
        }
    },

    // Matrix rain canvas
    initializeCanvases() {
        this.initMatrixRain();
        this.initParticles();
    },

    initMatrixRain() {
        const canvas = document.getElementById('matrix-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        function draw() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = 'rgba(0, 255, 100, 0.5)';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        setInterval(draw, 50);

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    },

    initParticles() {
        const canvas = document.getElementById('particle-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = 50;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2 + 1;
                this.opacity = Math.random() * 0.5;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }

            draw() {
                ctx.fillStyle = `rgba(0, 255, 100, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        }

        animate();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    },

    // Dramatic trace overlay
    setupDramaticEffects() {
        const skipBtn = document.getElementById('skip-trace-btn');
        if (skipBtn) {
            skipBtn.addEventListener('click', () => {
                this.skipTrace();
            });
        }
    },

    showDramaticTrace(ip) {
        const overlay = document.getElementById('trace-overlay');
        const statusEl = document.getElementById('trace-status');
        const progressBar = document.getElementById('trace-progress-bar');

        if (!overlay) return;

        overlay.classList.add('active');

        const phases = [
            { text: 'Initializing reconnaissance protocols...', progress: 0, duration: 500 },
            { text: `Scanning target: ${ip}`, progress: 20, duration: 1000 },
            { text: 'Querying network registry...', progress: 40, duration: 1500 },
            { text: 'Analyzing node metadata...', progress: 60, duration: 1000 },
            { text: 'Building holographic projection...', progress: 80, duration: 800 },
            { text: 'Trace complete. Compiling results...', progress: 100, duration: 500 }
        ];

        let currentPhase = 0;
        this.traceInterval = setInterval(() => {
            if (currentPhase >= phases.length) {
                clearInterval(this.traceInterval);
                setTimeout(() => {
                    overlay.classList.remove('active');
                }, 500);
                return;
            }

            const phase = phases[currentPhase];
            if (statusEl) statusEl.textContent = phase.text;
            if (progressBar) progressBar.style.width = phase.progress + '%';

            currentPhase++;
        }, 1000);
    },

    skipTrace() {
        if (this.traceInterval) {
            clearInterval(this.traceInterval);
        }
        const overlay = document.getElementById('trace-overlay');
        if (overlay) {
            overlay.classList.remove('active');
        }
    },

    // Sensei feedback system (using existing characterManager)
    setupSenseiSystem() {
        // Ensure characterManager is loaded
        if (typeof window.characterManager !== 'undefined') {
            console.log('✅ Using existing CharacterManager for sensei feedback');
        } else {
            console.warn('⚠️ CharacterManager not found. Sensei feedback disabled.');
        }
    },

    showSenseiMessage(message, duration = 30) {
        console.log('💬 Sensei message:', message);

        // Try characterManager first
        if (typeof window.characterManager !== 'undefined') {
            try {
                if (!window.characterManager.initialized) {
                    window.characterManager.init();
                    setTimeout(() => window.characterManager.speak(message, duration), 200);
                } else {
                    window.characterManager.speak(message, duration);
                }
                console.log('✅ Sent to characterManager');
                return;
            } catch (e) {
                console.warn('CharacterManager error, using fallback:', e);
            }
        }

        // Fallback: Create simple toast-style message
        let container = document.getElementById('sensei-fallback');
        if (!container) {
            container = document.createElement('div');
            container.id = 'sensei-fallback';
            container.style.cssText = `
                position: fixed;
                bottom: 2rem;
                right: 2rem;
                max-width: 400px;
                background: linear-gradient(135deg, rgba(0, 0, 0, 0.95), rgba(10, 10, 10, 0.98));
                border: 1px solid #C9A961;
                border-radius: 12px;
                padding: 1.5rem;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.8), 0 0 20px rgba(201, 169, 97, 0.3);
                z-index: 50000;
                opacity: 0;
                transform: translateX(50px);
                transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                font-family: 'Rajdhani', sans-serif;
            `;
            container.innerHTML = `
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                    <div style="font-size: 2.5rem; filter: drop-shadow(0 0 10px rgba(201, 169, 97, 0.8));">🥷</div>
                    <div style="color: #C9A961; font-family: 'Cinzel', serif; font-weight: 600; font-size: 1.1rem; text-shadow: 0 0 10px rgba(201, 169, 97, 0.5);">SENSEI</div>
                </div>
                <div id="sensei-fallback-text" style="color: #E8E8E8; line-height: 1.7; font-size: 0.95rem;"></div>
            `;
            document.body.appendChild(container);
        }

        const textEl = document.getElementById('sensei-fallback-text');
        if (textEl) {
            textEl.textContent = message;
        }

        // Show with animation
        setTimeout(() => {
            container.style.opacity = '1';
            container.style.transform = 'translateX(0)';
        }, 10);

        // Auto-hide after 5 seconds
        setTimeout(() => {
            container.style.opacity = '0';
            container.style.transform = 'translateX(50px)';
        }, 5000);

        console.log('✅ Displayed via fallback');
    },

    showRandomSenseiQuote() {
        const quote = this.senseiQuotes[Math.floor(Math.random() * this.senseiQuotes.length)];
        this.showSenseiMessage(quote);
    },

    // Contextual tooltips for educational content
    setupContextualTooltips() {
        // This will be applied to data cards when they're created
        // The CSS is already set up for .info-tooltip class
    },

    // Enhanced blocked IP modal
    showDramaticBlockedModal(ip) {
        const modal = document.getElementById('blocked-modal');
        const content = modal?.querySelector('.modal-content');

        if (content) {
            content.classList.add('blocked-dramatic');
        }

        // Play error sound
        this.playErrorSound();

        // Update threat level
        this.setThreatLevel('BREACH ATTEMPT');

        // Sensei warning
        this.showSenseiMessage(`⚠️ Unauthorized scan detected! The target ${ip} is beyond our training grounds. Such actions dishonor the Dojo Code.`);

        // Reset threat level after modal closes
        setTimeout(() => {
            this.setThreatLevel('SAFE');
        }, 5000);
    },

    // --- NEW FEATURES ---

    // Print Notebook
    printNotebook() {
        window.print();
    },

    // Reset Onboarding
    resetOnboarding() {
        localStorage.removeItem('ip_tracker_onboarding_seen');
        this.showSenseiMessage("Tutorial reset. Reloading system...");
        setTimeout(() => location.reload(), 1500);
    },

    // Training Drill System
    setupTrainingDrill() {
        const btn = document.getElementById('training-btn');
        if (btn) {
            btn.addEventListener('click', () => this.startTrainingDrill());
        }

        // Make close function global
        window.closeTrainingModal = () => {
            const modal = document.getElementById('training-modal');
            if (modal) modal.style.display = 'none';
        };

        // Make print function global
        window.printNotebook = () => this.printNotebook();

        // Make reset function global
        window.resetOnboarding = () => this.resetOnboarding();
    },

    startTrainingDrill() {
        const modal = document.getElementById('training-modal');
        const questionEl = document.getElementById('training-question');
        const optionsEl = document.getElementById('training-options');
        const feedbackEl = document.getElementById('training-feedback');

        if (!modal || !questionEl || !optionsEl) return;

        // Reset state
        modal.style.display = 'flex';
        feedbackEl.style.display = 'none';
        optionsEl.innerHTML = '';

        // Questions pool
        const questions = [
            {
                q: "Which port is commonly used for SSH remote administration?",
                options: ["21", "22", "80", "443"],
                correct: 1,
                explanation: "Port 22 is the standard port for Secure Shell (SSH)."
            },
            {
                q: "What does a 404 HTTP status code indicate?",
                options: ["Forbidden", "Server Error", "Not Found", "Bad Request"],
                correct: 2,
                explanation: "404 means the requested resource could not be found on the server."
            },
            {
                q: "Which of these is a private IP address range?",
                options: ["8.8.8.0/24", "172.16.0.0/12", "1.1.1.1/32", "200.100.50.0/24"],
                correct: 1,
                explanation: "172.16.0.0 - 172.31.255.255 is a private IP range (RFC 1918)."
            },
            {
                q: "What is the primary purpose of a firewall?",
                options: ["To speed up internet", "To monitor and control network traffic", "To store passwords", "To mine crypto"],
                correct: 1,
                explanation: "Firewalls filter traffic based on security rules."
            },
            {
                q: "Which command is used to check connectivity to a host?",
                options: ["ls", "ping", "cd", "mkdir"],
                correct: 1,
                explanation: "Ping sends ICMP Echo Request packets to test reachability."
            }
        ];

        const q = questions[Math.floor(Math.random() * questions.length)];
        questionEl.textContent = q.q;

        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'notebook-action-btn'; // Reuse style
            btn.style.width = '100%';
            btn.style.textAlign = 'left';
            btn.style.marginBottom = '0.5rem';
            btn.textContent = opt;
            btn.onclick = () => {
                // Disable all buttons
                Array.from(optionsEl.children).forEach(b => b.disabled = true);

                feedbackEl.style.display = 'block';
                if (idx === q.correct) {
                    feedbackEl.style.background = 'rgba(0, 255, 100, 0.2)';
                    feedbackEl.style.border = '1px solid var(--recon-green)';
                    feedbackEl.innerHTML = `<strong style="color: var(--recon-green)">Correct!</strong> ${q.explanation}`;
                    this.playSuccessSound();
                    this.showSenseiMessage("Excellent knowledge, Shadow Warrior.");
                } else {
                    feedbackEl.style.background = 'rgba(255, 50, 50, 0.2)';
                    feedbackEl.style.border = '1px solid var(--error-red)';
                    feedbackEl.innerHTML = `<strong style="color: var(--error-red)">Incorrect.</strong> ${q.explanation}`;
                    this.playErrorSound();
                    this.showSenseiMessage("Study harder. Knowledge is your shield.");
                }
            };
            optionsEl.appendChild(btn);
        });
    },

    // Sound effects
    playErrorSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 200;
        oscillator.type = 'square';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    },

    playSuccessSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    }
};

// Export for use in main IP Tracker
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SoulEnhancements;
}
