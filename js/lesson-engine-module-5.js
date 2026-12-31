// ═══════════════════════════════════════════════════════════════════════════
// MODULE 5: DEFENSE & COUNTERMEASURES - LESSON ENGINE
// Theme: The Fortress Hall
// Sensei: Ryu
// ═══════════════════════════════════════════════════════════════════════════

const lessonEngine = {
    currentTopic: 0,
    currentScene: 0,

    // ═══════════════════════════════════════════════════════════════════════
    // MODULE 5 CONTENT - 8 TOPICS
    // ═══════════════════════════════════════════════════════════════════════
    topics: [
        // ───────────────────────────────────────────────────────────────────
        // TOPIC 1: DEFENSE MINDSET
        // ───────────────────────────────────────────────────────────────────
        {
            id: 1,
            title: "DEFENSE MINDSET",
            introText: "The Fortress of the Mind",
            specterIntro: "To defend, you must think like water: Flexible, patient, ever-watching.",
            cards: [
                {
                    title: "Assume Breach",
                    text: "Always operate as if attackers are already present inside the network."
                },
                {
                    title: "Least Privilege",
                    text: "Users and systems should have only the minimum access necessary."
                },
                {
                    title: "Zero Trust",
                    text: "Never trust, always verify. Every request must be authenticated."
                },
                {
                    title: "Vigilance",
                    text: "Monitoring before reacting. Prevention + Detection + Response."
                }
            ],
            quiz: {
                question: "What does 'Least Privilege' mean?",
                options: [
                    { text: "A. Giving admin access to everyone", correct: false },
                    { text: "B. Only minimum necessary access", correct: true },
                    { text: "C. Blocking all access", correct: false }
                ],
                correctMsg: "Correct. Only grant the access that is absolutely required.",
                wrongMsg: "Incorrect. Least Privilege means minimizing access rights."
            },
            summary: ["Assume Breach mindset", "Least Privilege & Zero Trust", "Vigilance is key"],
            nextLabel: "Proceed to Defense Layers"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 2: DEFENSE LAYERS
        // ───────────────────────────────────────────────────────────────────
        {
            id: 2,
            title: "DEFENSE LAYERS",
            introText: "The Walls of the Fortress",
            specterIntro: "A single wall is easily breached. A fortress relies on layers.",
            cards: [
                {
                    title: "1. Perimeter Defense",
                    text: "Firewalls, gateways, WAFs protecting the outer edge."
                },
                {
                    title: "2. Network Defense",
                    text: "Segmentation, VLANs, and internal monitoring."
                },
                {
                    title: "3. Host Defense",
                    text: "Antivirus, patching, and endpoint protection."
                },
                {
                    title: "4. Application Defense",
                    text: "Secure coding, input validation, and testing."
                },
                {
                    title: "5. Data Defense",
                    text: "Encryption at rest and in transit, backups."
                },
                {
                    title: "6. Monitoring",
                    text: "SIEM, alerts, and anomaly detection."
                }
            ],
            quiz: {
                question: "Which layer protects the outer edge of the network?",
                options: [
                    { text: "A. Host Defense", correct: false },
                    { text: "B. Perimeter Defense", correct: true },
                    { text: "C. Data Defense", correct: false }
                ],
                correctMsg: "Correct. The perimeter is the first line of defense.",
                wrongMsg: "Incorrect. Perimeter defense protects the outer edge."
            },
            summary: ["Defense in Depth strategy", "Multiple layers of protection", "From perimeter to data"],
            nextLabel: "Proceed to System Hardening"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 3: SYSTEM HARDENING
        // ───────────────────────────────────────────────────────────────────
        {
            id: 3,
            title: "SYSTEM HARDENING",
            introText: "Gardening the System",
            specterIntro: "You remove weeds so nothing harmful can grow. Hardening is the art of reduction.",
            cards: [
                {
                    title: "Disable Services",
                    text: "Turn off any services or features not required."
                },
                {
                    title: "Close Ports",
                    text: "Block unused network ports to reduce attack surface."
                },
                {
                    title: "Strong Passwords",
                    text: "Enforce complexity and rotation policies."
                },
                {
                    title: "Patching",
                    text: "Apply updates regularly to fix vulnerabilities."
                },
                {
                    title: "Restrict Access",
                    text: "Limit user permissions and disable default accounts."
                }
            ],
            quiz: {
                question: "Why should you close unused ports?",
                options: [
                    { text: "A. To save power", correct: false },
                    { text: "B. To reduce the attack surface", correct: true },
                    { text: "C. To improve internet speed", correct: false }
                ],
                correctMsg: "Correct. Fewer open ports means fewer entry points for attackers.",
                wrongMsg: "Incorrect. Closing ports reduces the attack surface."
            },
            summary: ["Remove unnecessary services", "Close unused ports", "Patch and update regularly"],
            nextLabel: "Proceed to Detection Techniques"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 4: DETECTION TECHNIQUES
        // ───────────────────────────────────────────────────────────────────
        {
            id: 4,
            title: "DETECTION TECHNIQUES",
            introText: "The Watchful Eye",
            specterIntro: "Defense requires seeing the invisible. You must spot the shadow before it strikes.",
            cards: [
                {
                    title: "IDS / IPS",
                    text: "Intrusion Detection/Prevention Systems monitor traffic for attacks."
                },
                {
                    title: "SIEM",
                    text: "Security Information and Event Management. Aggregates logs and alerts."
                },
                {
                    title: "Anomaly Detection",
                    text: "Identifying unusual behavior patterns that deviate from the norm."
                },
                {
                    title: "Honeypots",
                    text: "Decoy systems designed to trap and study attackers."
                },
                {
                    title: "Threat Intel",
                    text: "Feeds of known malicious actors and indicators of compromise."
                }
            ],
            quiz: {
                question: "What is a Honeypot used for?",
                options: [
                    { text: "A. Storing passwords", correct: false },
                    { text: "B. Trapping and studying attackers", correct: true },
                    { text: "C. Speeding up the network", correct: false }
                ],
                correctMsg: "Correct. Honeypots are decoys to lure attackers.",
                wrongMsg: "Incorrect. Honeypots are traps for attackers."
            },
            summary: ["IDS/IPS monitor traffic", "SIEM aggregates logs", "Honeypots trap attackers"],
            nextLabel: "Proceed to Incident Response"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 5: INCIDENT RESPONSE
        // ───────────────────────────────────────────────────────────────────
        {
            id: 5,
            title: "INCIDENT RESPONSE",
            introText: "The Battle Plan",
            specterIntro: "When the alarm sounds, chaos is the enemy. Order is the weapon.",
            cards: [
                {
                    title: "1. Identification",
                    text: "Detecting and confirming a security incident."
                },
                {
                    title: "2. Containment",
                    text: "Isolating affected systems to stop the spread."
                },
                {
                    title: "3. Eradication",
                    text: "Removing the root cause and malware."
                },
                {
                    title: "4. Recovery",
                    text: "Restoring systems and data to normal operation."
                },
                {
                    title: "5. Lessons Learned",
                    text: "Analyzing the incident to improve future defense."
                }
            ],
            quiz: {
                question: "What is the first step after detecting an incident?",
                options: [
                    { text: "A. Eradication", correct: false },
                    { text: "B. Containment", correct: true },
                    { text: "C. Recovery", correct: false }
                ],
                correctMsg: "Correct. You must contain the threat to prevent spread.",
                wrongMsg: "Incorrect. Containment comes first to stop the bleeding."
            },
            summary: ["Identify → Contain → Eradicate", "Recover → Lessons Learned", "Order amidst chaos"],
            nextLabel: "Proceed to Countermeasures"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 6: COUNTERMEASURES
        // ───────────────────────────────────────────────────────────────────
        {
            id: 6,
            title: "COUNTERMEASURES",
            introText: "The Shield Wall",
            specterIntro: "Defense is not one action — it is a continuous cycle of adaptation.",
            cards: [
                {
                    title: "Patching",
                    text: "Fixing known vulnerabilities immediately."
                },
                {
                    title: "Blocking IPs",
                    text: "Denying access to known malicious sources."
                },
                {
                    title: "WAF Rules",
                    text: "Web Application Firewall rules to block specific attacks."
                },
                {
                    title: "MFA",
                    text: "Multi-Factor Authentication to prevent unauthorized access."
                },
                {
                    title: "Rate Limiting",
                    text: "Preventing brute force and DoS attacks."
                }
            ],
            quiz: {
                question: "What does MFA stand for?",
                options: [
                    { text: "A. Multiple Firewall Access", correct: false },
                    { text: "B. Multi-Factor Authentication", correct: true },
                    { text: "C. Main File Access", correct: false }
                ],
                correctMsg: "Correct. MFA adds a critical layer of security.",
                wrongMsg: "Incorrect. MFA means Multi-Factor Authentication."
            },
            summary: ["Patching and Blocking", "MFA and WAF rules", "Continuous adaptation"],
            nextLabel: "Proceed to Red vs Blue"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 7: RED TEAM VS BLUE TEAM
        // ───────────────────────────────────────────────────────────────────
        {
            id: 7,
            title: "RED VS BLUE TEAM",
            introText: "The War Games",
            specterIntro: "Iron sharpens iron. The attacker teaches the defender. The defender challenges the attacker.",
            cards: [
                {
                    title: "Red Team",
                    text: "Offensive specialists. They simulate attackers to find weaknesses."
                },
                {
                    title: "Blue Team",
                    text: "Defensive specialists. They protect systems, detect attacks, and respond."
                },
                {
                    title: "Purple Team",
                    text: "Collaboration between Red and Blue teams to maximize learning."
                }
            ],
            quiz: {
                question: "Which team is responsible for defending the system?",
                options: [
                    { text: "A. Red Team", correct: false },
                    { text: "B. Blue Team", correct: true },
                    { text: "C. Green Team", correct: false }
                ],
                correctMsg: "Correct. The Blue Team are the guardians.",
                wrongMsg: "Incorrect. The Blue Team defends; Red Team attacks."
            },
            summary: ["Red Team attacks (Offense)", "Blue Team defends (Defense)", "Purple Team collaborates"],
            nextLabel: "Proceed to Lab: Fortress Defense"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 8: LAB - FORTRESS DEFENSE SIMULATION
        // ───────────────────────────────────────────────────────────────────
        {
            id: 8,
            title: "LAB: FORTRESS DEFENSE",
            introText: "Initiating Defense Protocol...",
            specterIntro: "The system is under siege. Defend the fortress. Contain the threat. Restore stability.",
            consoleMode: true,
            consoleSteps: [
                {
                    cmd: "analyze_alert",
                    label: "Identify Attack",
                    output: `> ALERT RECEIVED: High Traffic Volume (Port 80)
> SOURCE IP: 192.168.1.105 (Suspicious)
> ATTACK TYPE: DDoS / Brute Force Attempt
> STATUS: Active`
                },
                {
                    cmd: "contain_breach",
                    label: "Contain Breach",
                    output: `> INITIATING CONTAINMENT...
> BLOCKING IP: 192.168.1.105... [SUCCESS]
> ISOLATING AFFECTED SERVER... [SUCCESS]
> TRAFFIC NORMALIZING...`
                },
                {
                    cmd: "harden_system",
                    label: "Close Vulnerabilities",
                    output: `> SCANNING FOR OPEN PORTS...
> PORT 23 (Telnet) OPEN - [CLOSING...]
> PORT 3389 (RDP) EXPOSED - [RESTRICTING...]
> ENFORCING PASSWORD POLICY...
> SYSTEM HARDENING COMPLETE.`
                },
                {
                    cmd: "restore_service",
                    label: "Restore System",
                    output: `> VERIFYING SYSTEM INTEGRITY...
> RESTARTING SERVICES...
> MONITORING ACTIVE...
> 
> THREAT NEUTRALIZED.
> FORTRESS SECURE.`
                }
            ],
            summary: [
                "Attack identified and analyzed",
                "Threat contained and blocked",
                "System hardened and ports closed",
                "Services restored securely"
            ],
            nextLabel: "Return to Dashboard",
            isLastTopic: true
        }
    ],

    // ═══════════════════════════════════════════════════════════════════════
    // INITIALIZATION
    // ═══════════════════════════════════════════════════════════════════════
    init() {
        console.log('🔵 Module 5: Defense & Countermeasures - Initialized');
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
            feedback.style.color = '#00bfff'; // Blue for correct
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

        consoleOutput.innerHTML = '> FORTRESS MONITORING ACTIVE...<br>';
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
                            consoleOutput.innerHTML += '<br><span style="color: #00bfff;">Ryu: "Simulation Complete. You defended the fortress with honor."</span><br>';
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
