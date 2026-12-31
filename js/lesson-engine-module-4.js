// ═══════════════════════════════════════════════════════════════════════════
// MODULE 4: EXPLOITATION TACTICS - LESSON ENGINE
// Theme: The Forbidden Hall of Shadows
// Sensei: Ryu
// ═══════════════════════════════════════════════════════════════════════════

const lessonEngine = {
    currentTopic: 0,
    currentScene: 0,

    // ═══════════════════════════════════════════════════════════════════════
    // MODULE 4 CONTENT - 8 TOPICS
    // ═══════════════════════════════════════════════════════════════════════
    topics: [
        // ───────────────────────────────────────────────────────────────────
        // TOPIC 1: WHAT IS EXPLOITATION
        // ───────────────────────────────────────────────────────────────────
        {
            id: 1,
            title: "WHAT IS EXPLOITATION",
            introText: "The Art of the Breach",
            specterIntro: "When a weakness exists… exploitation is the art of turning that weakness into a doorway.",
            cards: [
                {
                    title: "Definition",
                    text: "Exploitation = Using a vulnerability to gain access, execute commands, escalate privileges, or break security barriers."
                },
                {
                    title: "The Exploit",
                    text: "An exploit is a method, code, or technique used to trigger the vulnerability."
                },
                {
                    title: "Requirements",
                    text: "Exploitation requires skill, precision, timing, and responsibility."
                }
            ],
            quiz: {
                question: "What is exploitation?",
                options: [
                    { text: "A. Finding vulnerabilities", correct: false },
                    { text: "B. Using a vulnerability to gain unauthorized access", correct: true },
                    { text: "C. Patching security flaws", correct: false }
                ],
                correctMsg: "Correct. Exploitation turns weaknesses into doorways.",
                wrongMsg: "Incorrect. Exploitation is the act of using a vulnerability, not finding or fixing it."
            },
            summary: ["Exploitation = Using vulnerabilities", "Requires skill and responsibility", "Turns weakness into access"],
            nextLabel: "Proceed to Types of Exploits"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 2: TYPES OF EXPLOITS
        // ───────────────────────────────────────────────────────────────────
        {
            id: 2,
            title: "TYPES OF EXPLOITS",
            introText: "The Arsenal of Shadows",
            specterIntro: "Exploits take many forms. Each serves a different purpose in the breach.",
            cards: [
                {
                    title: "Remote Exploits",
                    text: "Attack happens over network — no physical contact needed."
                },
                {
                    title: "Local Exploits",
                    text: "Attacker already has limited access and escalates from within."
                },
                {
                    title: "Web Exploits",
                    text: "SQLi, XSS, CSRF, file upload attacks targeting web applications."
                },
                {
                    title: "Privilege Escalation",
                    text: "Turning low-level rights into admin access."
                },
                {
                    title: "Zero-Day Exploits",
                    text: "Unknown to vendors — extremely dangerous and valuable."
                }
            ],
            quiz: {
                question: "Which exploit type requires no physical access?",
                options: [
                    { text: "A. Local Exploit", correct: false },
                    { text: "B. Remote Exploit", correct: true },
                    { text: "C. Privilege Escalation", correct: false }
                ],
                correctMsg: "Correct. Remote exploits strike from afar.",
                wrongMsg: "Incorrect. Remote exploits work over the network without physical access."
            },
            summary: ["Remote vs Local exploits", "Web exploits target applications", "Zero-days are unknown threats"],
            nextLabel: "Proceed to Exploit Lifecycle"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 3: EXPLOIT LIFECYCLE
        // ───────────────────────────────────────────────────────────────────
        {
            id: 3,
            title: "EXPLOIT LIFECYCLE",
            introText: "The Path of the Breach",
            specterIntro: "Every exploit follows a path. From discovery to execution, each step must be precise.",
            cards: [
                {
                    title: "1. Discovery",
                    text: "Finding a vulnerability in the target system."
                },
                {
                    title: "2. Creation",
                    text: "Crafting an exploit technique or payload."
                },
                {
                    title: "3. Weaponization",
                    text: "Packaging exploit into usable form."
                },
                {
                    title: "4. Delivery",
                    text: "Sending the exploit to the target."
                },
                {
                    title: "5. Execution",
                    text: "Triggering the vulnerability."
                },
                {
                    title: "6. Post-Exploitation",
                    text: "Maintaining access, pivoting, covering tracks."
                }
            ],
            quiz: {
                question: "What is the first step in the exploit lifecycle?",
                options: [
                    { text: "A. Weaponization", correct: false },
                    { text: "B. Discovery", correct: true },
                    { text: "C. Execution", correct: false }
                ],
                correctMsg: "Correct. You must find the weakness before you can exploit it.",
                wrongMsg: "Incorrect. Discovery comes first — you must find the vulnerability."
            },
            summary: ["Discovery → Creation → Weaponization", "Delivery → Execution → Post-Exploitation", "Each step requires precision"],
            nextLabel: "Proceed to Core Concepts"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 4: CORE CONCEPTS
        // ───────────────────────────────────────────────────────────────────
        {
            id: 4,
            title: "CORE CONCEPTS",
            introText: "The Language of Exploitation",
            specterIntro: "These are the words of power. Master them, and you master the craft.",
            cards: [
                {
                    title: "Payload",
                    text: "Code delivered to the system to perform malicious actions."
                },
                {
                    title: "Shell Access",
                    text: "Command-line control over the target system."
                },
                {
                    title: "RCE",
                    text: "Remote Code Execution — running code on a remote system."
                },
                {
                    title: "LPE",
                    text: "Local Privilege Escalation — gaining higher permissions."
                },
                {
                    title: "Attack Surface",
                    text: "All points in a system that can be attacked."
                },
                {
                    title: "Memory Corruption",
                    text: "Manipulating memory to break program logic."
                },
                {
                    title: "ROP",
                    text: "Return-Oriented Programming — advanced exploit technique using return addresses."
                }
            ],
            quiz: {
                question: "What does RCE stand for?",
                options: [
                    { text: "A. Remote Command Entry", correct: false },
                    { text: "B. Remote Code Execution", correct: true },
                    { text: "C. Restricted Code Environment", correct: false }
                ],
                correctMsg: "Correct. RCE allows you to run code remotely.",
                wrongMsg: "Incorrect. RCE means Remote Code Execution."
            },
            summary: ["Payload = malicious code", "Shell = command-line control", "RCE, LPE, ROP are key techniques"],
            nextLabel: "Proceed to Exploitation Tools"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 5: EXPLOITATION TOOLS
        // ───────────────────────────────────────────────────────────────────
        {
            id: 5,
            title: "EXPLOITATION TOOLS",
            introText: "The Digital Arsenal",
            specterIntro: "A hunter needs eyes that see the invisible. Tools reveal the hidden flaws. But judgment determines which to strike first.",
            cards: [
                {
                    title: "Metasploit Framework",
                    text: "The king of exploitation. Automated exploit delivery and payload generation."
                },
                {
                    title: "ExploitDB",
                    text: "Exploit database. Archive of known exploits and proof-of-concepts."
                },
                {
                    title: "Searchsploit",
                    text: "Offline exploit search tool for ExploitDB."
                },
                {
                    title: "Burp Suite Pro Intruder",
                    text: "For web exploitation. Intercepts, modifies, and tests web traffic."
                },
                {
                    title: "Impacket",
                    text: "Lateral movement & network exploitation toolkit."
                }
            ],
            quiz: {
                question: "Which tool is known as the 'king of exploitation'?",
                options: [
                    { text: "A. Burp Suite", correct: false },
                    { text: "B. Metasploit Framework", correct: true },
                    { text: "C. Searchsploit", correct: false }
                ],
                correctMsg: "Correct. Metasploit is the most powerful exploitation framework.",
                wrongMsg: "Incorrect. Metasploit Framework is the king of exploitation."
            },
            summary: ["Metasploit = exploitation king", "ExploitDB = exploit archive", "Burp Suite = web testing"],
            nextLabel: "Proceed to Impact Analysis"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 6: IMPACT ANALYSIS
        // ───────────────────────────────────────────────────────────────────
        {
            id: 6,
            title: "IMPACT ANALYSIS",
            introText: "Measuring the Damage",
            specterIntro: "Not all breaches are equal. Some are whispers. Others are earthquakes.",
            cards: [
                {
                    title: "Low Impact",
                    text: "Minor information leakage. Limited exposure."
                },
                {
                    title: "Medium Impact",
                    text: "Access to non-sensitive data. Partial system compromise."
                },
                {
                    title: "High Impact",
                    text: "Modification or loss of critical data. Significant damage."
                },
                {
                    title: "Critical Impact",
                    text: "System takeover. Full compromise. Complete control."
                }
            ],
            quiz: {
                question: "What defines a Critical impact?",
                options: [
                    { text: "A. Minor info leak", correct: false },
                    { text: "B. System takeover and full compromise", correct: true },
                    { text: "C. Access to non-sensitive data", correct: false }
                ],
                correctMsg: "Correct. Critical means total system compromise.",
                wrongMsg: "Incorrect. Critical impact means full system takeover."
            },
            summary: ["Low → Medium → High → Critical", "Impact determines severity", "Critical = full compromise"],
            nextLabel: "Proceed to Ethics & Discipline"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 7: ETHICS & DISCIPLINE
        // ───────────────────────────────────────────────────────────────────
        {
            id: 7,
            title: "ETHICS & DISCIPLINE",
            introText: "The Guardian's Code",
            specterIntro: "Knowledge can corrupt… But discipline purifies. You are not a destroyer — you are a guardian.",
            cards: [
                {
                    title: "Permission",
                    text: "Only exploit under explicit authorization."
                },
                {
                    title: "Laws",
                    text: "Follow legal frameworks and responsible disclosure."
                },
                {
                    title: "Intent",
                    text: "Never cause intentional harm or unnecessary damage."
                },
                {
                    title: "Documentation",
                    text: "Document findings professionally and thoroughly."
                },
                {
                    title: "Restraint",
                    text: "Avoid unnecessary damage during penetration tests."
                }
            ],
            quiz: {
                question: "What distinguishes an ethical hacker from a criminal?",
                options: [
                    { text: "A. The tools they use", correct: false },
                    { text: "B. Permission and intent", correct: true },
                    { text: "C. Their skill level", correct: false }
                ],
                correctMsg: "Correct. Ethics and authorization define the guardian.",
                wrongMsg: "Incorrect. Permission and ethical intent are what matter."
            },
            summary: ["Only exploit with permission", "Follow laws and disclosure", "Guardians, not destroyers"],
            nextLabel: "Proceed to Lab: Shadow Breach"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 8: LAB - SHADOW BREACH SIMULATION
        // ───────────────────────────────────────────────────────────────────
        {
            id: 8,
            title: "LAB: SHADOW BREACH SIM",
            introText: "Initiating Breach Simulation...",
            specterIntro: "The theory ends. The breach begins. Simulate an ethical exploit on a target. Identify, Exploit, Control.",
            consoleMode: true,
            consoleSteps: [
                {
                    cmd: "scan_target",
                    label: "Scan Target System",
                    output: `> TARGET IDENTIFIED: 10.0.0.50 (VulnServer_v2.1)
> SCANNING FOR VULNERABILITIES...
> [||||||||||||||||||||] 100%
> VULNERABILITY FOUND: Buffer Overflow (CVE-2024-XXXX)
> EXPLOIT AVAILABLE: Yes`
                },
                {
                    cmd: "select_exploit",
                    label: "Select Exploit Type",
                    output: `> EXPLOIT SELECTED: Remote Buffer Overflow
> PAYLOAD: Reverse Shell (TCP)
> WEAPONIZING EXPLOIT...
> [||||||||||||||||||||] 100%
> EXPLOIT READY FOR DELIVERY.`
                },
                {
                    cmd: "execute_breach",
                    label: "Execute Breach",
                    output: `> DELIVERING EXPLOIT TO TARGET...
> CONNECTION ESTABLISHED...
> TRIGGERING VULNERABILITY...
> [||||||||||||||||||||] 100%
> 
> SHELL ACCESS GAINED.
> PRIVILEGE: Administrator
> STATUS: Full System Compromise`
                },
                {
                    cmd: "post_exploit",
                    label: "Post-Exploitation",
                    output: `> MAINTAINING ACCESS...
> DOCUMENTING FINDINGS...
> CLEANING TRACES...
> 
> POST-EXPLOITATION COMPLETE.
> BREACH SIMULATION SUCCESSFUL.`
                }
            ],
            summary: [
                "Target scanned and vulnerability identified",
                "Exploit weaponized and delivered",
                "Shell access gained ethically",
                "Post-exploitation completed responsibly"
            ],
            nextLabel: "Return to Dashboard",
            isLastTopic: true
        }
    ],

    // ═══════════════════════════════════════════════════════════════════════
    // INITIALIZATION
    // ═══════════════════════════════════════════════════════════════════════
    init() {
        console.log('🔴 Module 4: Exploitation Tactics - Initialized');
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
        document.getElementById('btn-continue').textContent = 'Continue';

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
                sweepEl.style.width = '100%';
                setTimeout(() => {
                    titleEl.classList.add('visible');
                    setTimeout(() => {
                        this.nextScene();
                    }, 4000);
                }, 1000);
            }, 1000);
        }

        // Scene 1: Teaching
        if (this.currentScene === 1) {
            const contentLayer = document.getElementById('content-layer');
            const specterText = document.getElementById('specter-text');
            const cardsContainer = document.getElementById('teaching-cards-container');
            const consoleUI = document.getElementById('console-ui');
            const quizUI = document.getElementById('quiz-ui');

            consoleUI.style.display = 'none';
            quizUI.style.display = 'block';

            contentLayer.classList.add('active');

            this.typewriter(specterText, topic.specterIntro, 30);

            if (topic.consoleMode) {
                cardsContainer.innerHTML = '';
                setTimeout(() => {
                    this.showConsoleSimulation(topic);
                }, topic.specterIntro.length * 30 + 500);
            } else {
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

                setTimeout(() => {
                    document.getElementById('btn-continue').classList.add('visible');
                }, topic.cards.length * 300 + topic.specterIntro.length * 30 + 500);
            }
        }

        // Scene 2: Quiz
        if (this.currentScene === 2) {
            const interactionLayer = document.getElementById('interaction-layer');
            const quizUI = document.getElementById('quiz-ui');
            const consoleUI = document.getElementById('console-ui');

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

            summaryList.innerHTML = '';
            topic.summary.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                summaryList.appendChild(li);
            });

            continueBtn.textContent = topic.nextLabel;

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

            setTimeout(() => {
                feedback.remove();
                btn.classList.remove('wrong');
                allBtns.forEach(b => b.disabled = false);
            }, 2000);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CONSOLE SIMULATION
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
                            consoleOutput.innerHTML += '<br><span style="color: #dc143c;">Ryu: "Simulation Complete. You breached the system ethically."</span><br>';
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
