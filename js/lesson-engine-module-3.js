// ═══════════════════════════════════════════════════════════════════════════
// MODULE 3: VULNERABILITY HUNTING - LESSON ENGINE
// Theme: Shadow Scan Protocol
// Sensei: Specter (Ryu)
// ═══════════════════════════════════════════════════════════════════════════

const lessonEngine = {
    currentTopic: 0,
    currentScene: 0,

    // ═══════════════════════════════════════════════════════════════════════
    // MODULE 3 CONTENT - 7 TOPICS
    // ═══════════════════════════════════════════════════════════════════════
    topics: [
        // ───────────────────────────────────────────────────────────────────
        // TOPIC 1: WHAT IS A VULNERABILITY
        // ───────────────────────────────────────────────────────────────────
        {
            id: 1,
            title: "WHAT IS A VULNERABILITY",
            introText: "The Flaw in the Armor",
            specterIntro: "Every system wears armor. But even the strongest armor has fractures. A vulnerability… is a crack waiting for a shadow to slip through.",
            cards: [
                {
                    title: "Definition",
                    text: "A weakness in software, hardware, or configuration that can be exploited."
                },
                {
                    title: "The Risk",
                    text: "Hackers exploit these vulnerabilities to gain unauthorized access."
                },
                {
                    title: "The Reality",
                    text: "Every network, app, or device contains multiple vulnerabilities. Security is finding them first."
                }
            ],
            quiz: {
                question: "What is a vulnerability?",
                options: [
                    { text: "A. A hacker", correct: false },
                    { text: "B. A weakness in a system", correct: true },
                    { text: "C. An antivirus program", correct: false }
                ],
                correctMsg: "Correct. It is the crack in the wall.",
                wrongMsg: "Incorrect. A vulnerability is the weakness itself, not the attacker."
            },
            summary: ["Vulnerability = Weakness", "Exploited by hackers", "Must be found before attacks"],
            nextLabel: "Proceed to Threats vs Vulnerability"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 2: THREATS VS VULNERABILITY
        // ───────────────────────────────────────────────────────────────────
        {
            id: 2,
            title: "THREATS VS VULNERABILITY",
            introText: "The Actor and the Flaw",
            specterIntro: "A threat wants to break in. A vulnerability allows it. Understand the difference, warrior.",
            cards: [
                {
                    title: "Threat",
                    text: "Any actor or event that can cause harm. Example: hacker, malware, natural disaster."
                },
                {
                    title: "Vulnerability",
                    text: "A flaw that threat actors exploit. The open door."
                },
                {
                    title: "The Equation",
                    text: "Threat + Vulnerability + Exploit = Attack."
                }
            ],
            quiz: {
                question: "Which of these is a THREAT?",
                options: [
                    { text: "A. A weak password", correct: false },
                    { text: "B. A hacker", correct: true },
                    { text: "C. Unpatched software", correct: false }
                ],
                correctMsg: "Correct. The hacker is the threat; the others are vulnerabilities.",
                wrongMsg: "Incorrect. Weak passwords and unpatched software are vulnerabilities."
            },
            summary: ["Threat = Actor/Event", "Vulnerability = Flaw", "Exploit = The Action"],
            nextLabel: "Proceed to Types of Vulnerabilities"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 3: TYPES OF VULNERABILITIES
        // ───────────────────────────────────────────────────────────────────
        {
            id: 3,
            title: "TYPES OF VULNERABILITIES",
            introText: "The Many Faces of Weakness",
            specterIntro: "Weakness takes many forms. In code, in machines, in connections... and in people.",
            cards: [
                {
                    title: "Software",
                    text: "Bugs, logic flaws, buffer overflows, code injection."
                },
                {
                    title: "Hardware",
                    text: "Firmware issues, side-channel leaks, physical defects."
                },
                {
                    title: "Network",
                    text: "Open ports, weak protocols, misconfigurations."
                },
                {
                    title: "Human",
                    text: "Weak passwords, phishing susceptibility, social engineering."
                },
                {
                    title: "Zero-Day",
                    text: "Unknown vulnerabilities with no fix yet. The most dangerous kind."
                }
            ],
            quiz: {
                question: "What is a Zero-Day vulnerability?",
                options: [
                    { text: "A. A virus that lasts 0 days", correct: false },
                    { text: "B. A flaw with no known fix", correct: true },
                    { text: "C. A weak password", correct: false }
                ],
                correctMsg: "Correct. Zero-days are dangerous because no defense exists yet.",
                wrongMsg: "Incorrect. Zero-day refers to the lack of time to patch the flaw."
            },
            summary: ["Software, Hardware, Network", "Human Error is a vulnerability", "Zero-Day = Unknown/Unpatched"],
            nextLabel: "Proceed to Assessment Process"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 4: VULNERABILITY ASSESSMENT PROCESS
        // ───────────────────────────────────────────────────────────────────
        {
            id: 4,
            title: "ASSESSMENT PROCESS",
            introText: "The Hunter's Path",
            specterIntro: "To secure a fortress, you must walk its walls. The assessment is a cycle of discovery and repair.",
            cards: [
                {
                    title: "1. Identify Assets",
                    text: "Know what you are protecting. Map the territory."
                },
                {
                    title: "2. Scan",
                    text: "Use tools to find the cracks. Automated and manual testing."
                },
                {
                    title: "3. Evaluate Risk",
                    text: "Not all cracks are equal. Prioritize the most dangerous ones."
                },
                {
                    title: "4. Report",
                    text: "Document findings clearly for those who must fix them."
                },
                {
                    title: "5. Mitigate",
                    text: "Patch the flaws. Strengthen the armor."
                }
            ],
            quiz: {
                question: "What is the first step in the assessment process?",
                options: [
                    { text: "A. Scan for bugs", correct: false },
                    { text: "B. Identify Assets", correct: true },
                    { text: "C. Report findings", correct: false }
                ],
                correctMsg: "Correct. You cannot protect what you do not know exists.",
                wrongMsg: "Incorrect. You must identify assets before you can scan them."
            },
            summary: ["Identify -> Scan -> Evaluate", "Report -> Mitigate", "A continuous cycle"],
            nextLabel: "Proceed to Tools & Risk"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 5: SCANNING TOOLS & RISK LEVELS
        // ───────────────────────────────────────────────────────────────────
        {
            id: 5,
            title: "TOOLS & RISK LEVELS",
            introText: "Weapons of Discovery",
            specterIntro: "A hunter needs eyes that see the invisible. Tools reveal the hidden flaws. But judgment determines which to strike first.",
            cards: [
                {
                    title: "Nmap",
                    text: "Port scanning. Finds open doors."
                },
                {
                    title: "Nessus / OpenVAS",
                    text: "Vulnerability scanners. Automated detection of known flaws."
                },
                {
                    title: "Burp Suite",
                    text: "Web app testing. Intercepts and analyzes traffic."
                },
                {
                    title: "Risk Levels",
                    text: "Low (Info) → Medium (Warning) → High (Danger) → Critical (Immediate Action)."
                }
            ],
            quiz: {
                question: "Which risk level requires immediate action?",
                options: [
                    { text: "A. Low", correct: false },
                    { text: "B. Critical", correct: true },
                    { text: "C. Medium", correct: false }
                ],
                correctMsg: "Correct. Critical risks are open gates for attackers.",
                wrongMsg: "Incorrect. Critical is the highest severity."
            },
            summary: ["Tools: Nmap, Nessus, Burp", "Risk: Low to Critical", "Prioritize Critical fixes"],
            nextLabel: "Proceed to Ethical Importance"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 6: ETHICAL IMPORTANCE
        // ───────────────────────────────────────────────────────────────────
        {
            id: 6,
            title: "ETHICAL IMPORTANCE",
            introText: "The Code of the Shadow",
            specterIntro: "Power without discipline becomes destruction. Hunters walk the ethical path — they repair what they reveal.",
            cards: [
                {
                    title: "Responsibility",
                    text: "Report vulnerabilities responsibly. Do not leak them."
                },
                {
                    title: "Intent",
                    text: "Never exploit intentionally without authorization."
                },
                {
                    title: "Authorization",
                    text: "Only scan what you have permission to test."
                },
                {
                    title: "Disclosure",
                    text: "Follow responsible disclosure guidelines. Give owners time to fix."
                }
            ],
            quiz: {
                question: "What distinguishes a hunter from a criminal?",
                options: [
                    { text: "A. Skill level", correct: false },
                    { text: "B. Ethics and Authorization", correct: true },
                    { text: "C. The tools they use", correct: false }
                ],
                correctMsg: "Correct. Ethics and permission are the shield of the white hat.",
                wrongMsg: "Incorrect. Tools and skills are the same; intent and permission differ."
            },
            summary: ["Report responsibly", "Never exploit without permission", "Repair, do not destroy"],
            nextLabel: "Proceed to Lab: Shadow Scan"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 7: LAB - SHADOW SCAN PROTOCOL
        // ───────────────────────────────────────────────────────────────────
        {
            id: 7,
            title: "LAB: SHADOW SCAN PROTOCOL",
            introText: "Initiating Protocol...",
            specterIntro: "The theory ends. The hunt begins. Simulate a vulnerability scan on a target. Identify, Analyze, Report.",
            consoleMode: true,
            consoleSteps: [
                {
                    cmd: "init_scan",
                    label: "Initialize Target Scan",
                    output: `> TARGET ACQUIRED: 192.168.50.10 (MegaCorp_Server)
> INITIATING VULNERABILITY SCAN...
> [||||||||||          ] 50%
> [||||||||||||||||||||] 100%
> SCAN COMPLETE.`
                },
                {
                    cmd: "view_report",
                    label: "Analyze Findings",
                    output: `> ANALYSIS RESULTS:
> 1. [CRITICAL] SQL Injection found on /login
> 2. [HIGH] Outdated Apache Version (2.4.1)
> 3. [MEDIUM] Weak SSH Password detected
> 4. [LOW] Server Banner Exposure
>
> ADVISORY: Immediate patching required for Item #1.`
                },
                {
                    cmd: "patch_system",
                    label: "Apply Fixes",
                    output: `> DEPLOYING PATCHES...
> Fixing SQL Injection... [DONE]
> Updating Apache... [DONE]
> Enforcing Password Policy... [DONE]
>
> SYSTEM SECURED.
> VULNERABILITIES MITIGATED.`
                }
            ],
            summary: [
                "Scan initiated",
                "Vulnerabilities identified",
                "Critical risks prioritized",
                "System patched and secured"
            ],
            nextLabel: "Return to Dashboard",
            isLastTopic: true
        }
    ],

    // ═══════════════════════════════════════════════════════════════════════
    // INITIALIZATION
    // ═══════════════════════════════════════════════════════════════════════
    init() {
        console.log('🟢 Module 3: Vulnerability Hunting - Initialized');
        this.loadTopic(0);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // LOAD TOPIC
    // ═══════════════════════════════════════════════════════════════════════
    loadTopic(index) {
        if (index >= this.topics.length) {
            console.log('All topics complete!');
            return;
        }

        this.currentTopic = index;
        this.currentScene = 0;
        this.renderScene();
    },

    // ═══════════════════════════════════════════════════════════════════════
    // NEXT SCENE
    // ═══════════════════════════════════════════════════════════════════════
    nextScene() {
        const topic = this.topics[this.currentTopic];

        // If last topic and last scene, return to dashboard
        if (topic.isLastTopic && this.currentScene === 3) {
            window.location.href = 'cyber_training_dashboard.html';
            return;
        }

        this.currentScene++;

        // Scene progression: 0=Intro, 1=Teaching, 2=Quiz, 3=Summary
        if (this.currentScene > 3) {
            this.loadTopic(this.currentTopic + 1);
        } else {
            this.renderScene();
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // RENDER SCENE
    // ═══════════════════════════════════════════════════════════════════════
    renderScene() {
        const topic = this.topics[this.currentTopic];

        // Hide all layers
        document.querySelectorAll('.layer').forEach(l => l.classList.remove('active'));
        document.getElementById('btn-continue').classList.remove('visible');
        document.getElementById('btn-continue').textContent = 'Continue'; // Reset button text

        // Scene 0: Cinematic Intro
        if (this.currentScene === 0) {
            const cinematicLayer = document.getElementById('cinematic-layer');
            const titleEl = document.getElementById('topic-title');
            const sweepEl = document.getElementById('title-sweep');

            titleEl.textContent = topic.introText;
            titleEl.classList.remove('visible');
            sweepEl.style.width = '0';

            cinematicLayer.classList.add('active');

            // Animation Sequence
            setTimeout(() => {
                sweepEl.style.width = '100%'; // Sweep
                setTimeout(() => {
                    titleEl.classList.add('visible'); // Show Title
                    setTimeout(() => {
                        this.nextScene(); // Auto-advance after 4s
                    }, 4000);
                }, 1000); // Wait 1s for sweep to complete
            }, 1000); // Initial 1s delay
        }

        // Scene 1: Teaching (Specter + Cards or Console)
        if (this.currentScene === 1) {
            const contentLayer = document.getElementById('content-layer');
            const specterText = document.getElementById('specter-text');
            const cardsContainer = document.getElementById('teaching-cards-container');
            const consoleUI = document.getElementById('console-ui');
            const quizUI = document.getElementById('quiz-ui');

            // Hide console and quiz
            consoleUI.style.display = 'none';
            quizUI.style.display = 'block';

            contentLayer.classList.add('active');

            // Typewriter effect for Specter
            this.typewriter(specterText, topic.specterIntro, 30);

            // If console mode (Topic 7)
            if (topic.consoleMode) {
                cardsContainer.innerHTML = '';
                setTimeout(() => {
                    this.showConsoleSimulation(topic);
                }, topic.specterIntro.length * 30 + 500);
            } else {
                // Show teaching cards
                cardsContainer.innerHTML = '';
                topic.cards.forEach((card, i) => {
                    setTimeout(() => {
                        const cardEl = document.createElement('div');
                        cardEl.className = 'teach-card';
                        cardEl.innerHTML = `<h3>${card.title}</h3><p>${card.text}</p>`;
                        cardsContainer.appendChild(cardEl);
                        setTimeout(() => cardEl.classList.add('visible'), 50);
                    }, i * 300 + topic.specterIntro.length * 30);
                });

                // Show continue button
                setTimeout(() => {
                    document.getElementById('btn-continue').classList.add('visible');
                }, topic.cards.length * 300 + topic.specterIntro.length * 30 + 500);
            }
        }

        // Scene 2: Quiz/Interaction
        if (this.currentScene === 2) {
            const interactionLayer = document.getElementById('interaction-layer');
            const quizUI = document.getElementById('quiz-ui');
            const consoleUI = document.getElementById('console-ui');

            // Skip if console mode (handled in scene 1)
            if (topic.consoleMode) {
                this.nextScene();
                return;
            }

            quizUI.style.display = 'block';
            consoleUI.style.display = 'none';
            interactionLayer.classList.add('active');

            this.renderQuiz(topic.quiz);
        }

        // Scene 3: Summary
        if (this.currentScene === 3) {
            const summaryLayer = document.getElementById('summary-layer');
            const summaryPanel = summaryLayer.querySelector('.summary-panel');
            const summaryList = document.getElementById('summary-list');
            const continueBtn = document.getElementById('btn-continue');

            summaryLayer.classList.add('active');

            // Populate summary
            summaryList.innerHTML = '';
            topic.summary.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                summaryList.appendChild(li);
            });

            // Update continue button text
            continueBtn.textContent = topic.nextLabel;

            // Animate panel
            setTimeout(() => summaryPanel.classList.add('visible'), 100);
            setTimeout(() => continueBtn.classList.add('visible'), 600);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // RENDER QUIZ
    // ═══════════════════════════════════════════════════════════════════════
    renderQuiz(quiz) {
        const questionEl = document.getElementById('quiz-question');
        const optionsEl = document.getElementById('quiz-options');
        const quizUI = document.getElementById('quiz-ui');

        questionEl.textContent = quiz.question;
        optionsEl.innerHTML = '';

        // Clear any previous feedback messages
        const oldFeedback = quizUI.querySelectorAll('div[style*="color"]');
        oldFeedback.forEach(f => f.remove());

        quiz.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-btn';
            btn.textContent = opt.text;
            btn.onclick = () => this.handleQuiz(opt.correct, btn, quiz);
            optionsEl.appendChild(btn);
        });
    },

    // ═══════════════════════════════════════════════════════════════════════
    // HANDLE QUIZ
    // ═══════════════════════════════════════════════════════════════════════
    handleQuiz(isCorrect, btn, quiz) {
        const allBtns = document.querySelectorAll('.quiz-btn');
        allBtns.forEach(b => b.disabled = true);

        if (isCorrect) {
            btn.classList.add('correct');
            // Show Specter feedback
            const feedback = document.createElement('div');
            feedback.style.color = '#00ff00';
            feedback.style.marginTop = '1rem';
            feedback.style.fontSize = '1.2rem';
            feedback.innerText = quiz.correctMsg;
            document.getElementById('quiz-ui').appendChild(feedback);

            setTimeout(() => document.getElementById('btn-continue').classList.add('visible'), 2500);
        } else {
            btn.classList.add('wrong');
            const feedback = document.createElement('div');
            feedback.style.color = '#ff3333';
            feedback.style.marginTop = '1rem';
            feedback.style.fontSize = '1.2rem';
            feedback.innerText = quiz.wrongMsg;
            document.getElementById('quiz-ui').appendChild(feedback);

            // Allow retry after 2s
            setTimeout(() => {
                feedback.remove();
                btn.classList.remove('wrong');
                allBtns.forEach(b => b.disabled = false);
            }, 2000);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CONSOLE SIMULATION (Topic 7)
    // ═══════════════════════════════════════════════════════════════════════
    showConsoleSimulation(topic) {
        const interactionLayer = document.getElementById('interaction-layer');
        const consoleUI = document.getElementById('console-ui');
        const quizUI = document.getElementById('quiz-ui');
        const consoleOutput = document.getElementById('console-output');
        const consoleControls = document.getElementById('console-controls');

        quizUI.style.display = 'none';
        consoleUI.style.display = 'flex';
        interactionLayer.classList.add('active');

        consoleOutput.innerHTML = '> SYSTEM READY...<br>';
        consoleControls.innerHTML = '';

        let completedSteps = 0;

        topic.consoleSteps.forEach((step, i) => {
            const btn = document.createElement('button');
            btn.className = 'console-btn';
            btn.textContent = step.label;
            btn.onclick = () => {
                btn.disabled = true;
                this.typewriterConsole(consoleOutput, step.output, 20, () => {
                    completedSteps++;
                    if (completedSteps === topic.consoleSteps.length) {
                        setTimeout(() => {
                            consoleOutput.innerHTML += '<br><span style="color: #C9A961;">Specter: "Assessment Complete. You repaired the cracks."</span><br>';
                            setTimeout(() => this.nextScene(), 2000);
                        }, 500);
                    }
                });
            };
            consoleControls.appendChild(btn);
        });
    },

    // ═══════════════════════════════════════════════════════════════════════
    // TYPEWRITER EFFECT
    // ═══════════════════════════════════════════════════════════════════════
    typewriter(element, text, speed) {
        element.textContent = '';
        let i = 0;
        const interval = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(interval);
            }
        }, speed);
    },

    typewriterConsole(element, text, speed, callback) {
        let i = 0;
        const interval = setInterval(() => {
            if (i < text.length) {
                element.innerHTML += text.charAt(i) === '\n' ? '<br>' : text.charAt(i);
                i++;
                element.scrollTop = element.scrollHeight;
            } else {
                clearInterval(interval);
                if (callback) callback();
            }
        }, speed);
    }
};

// ═══════════════════════════════════════════════════════════════════════════
// AUTO-INITIALIZE
// ═══════════════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    lessonEngine.init();
});
