// ═══════════════════════════════════════════════════════════════════════════
// MODULE 2: NETWORK RECONNAISSANCE - LESSON ENGINE
// Theme: Silent Observation Protocol
// Sensei: Specter (same as Module 1)
// ═══════════════════════════════════════════════════════════════════════════

const lessonEngine = {
    currentTopic: 0,
    currentScene: 0,

    // ═══════════════════════════════════════════════════════════════════════
    // MODULE 2 CONTENT - 6 TOPICS
    // ═══════════════════════════════════════════════════════════════════════
    topics: [
        // ───────────────────────────────────────────────────────────────────
        // TOPIC 1: WHAT IS RECONNAISSANCE
        // ───────────────────────────────────────────────────────────────────
        {
            id: 1,
            title: "WHAT IS RECONNAISSANCE",
            introText: "Silent Observation Begins",
            specterIntro: "Welcome, shadow warrior. Before you strike, you must see. Reconnaissance is the art of gathering information about your target without being detected—or with minimal interaction. A ninja studies the fortress long before stepping inside.",
            cards: [
                {
                    title: "Definition",
                    text: "Reconnaissance is gathering information about a target without interacting with it—or with minimal interaction."
                },
                {
                    title: "Purpose",
                    text: "Understand the target, map weaknesses, plan attacks or defense, and avoid detection."
                },
                {
                    title: "The Ninja Way",
                    text: "A warrior observes from the shadows. Knowledge is power. Patience is strength."
                }
            ],
            quiz: {
                question: "What is the main purpose of reconnaissance?",
                options: [
                    { text: "A. Collect information silently", correct: true },
                    { text: "B. Launch attacks", correct: false },
                    { text: "C. Delete data", correct: false }
                ],
                correctMsg: "Correct! Reconnaissance is about silent observation and information gathering.",
                wrongMsg: "Not quite. Reconnaissance focuses on gathering information, not attacking or deleting."
            },
            summary: [
                "Reconnaissance = information gathering",
                "First step of any operation",
                "Low or no contact with target",
                "Foundation of strategic planning"
            ],
            nextLabel: "Proceed to Types of Reconnaissance"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 2: TYPES OF RECONNAISSANCE
        // ───────────────────────────────────────────────────────────────────
        {
            id: 2,
            title: "TYPES OF RECONNAISSANCE",
            introText: "Two Paths of Observation",
            specterIntro: "There are two ways to observe: from the shadows without a trace, or by reaching out to probe directly. Each has its purpose. Passive for silence. Active for detail.",
            cards: [
                {
                    title: "Passive Recon",
                    text: "No direct interaction. Uses OSINT (Open Source Intelligence). Very stealthy. Examples: Google search, Whois, social media analysis."
                },
                {
                    title: "Active Recon",
                    text: "Direct interaction with target. More detailed information. Higher risk of detection. Examples: Ping, Port scan, Traceroute."
                },
                {
                    title: "Choosing Your Path",
                    text: "Passive when stealth is critical. Active when you need precise details and can afford exposure."
                }
            ],
            quiz: {
                question: "Which type of recon avoids touching the target directly?",
                options: [
                    { text: "A. Active Recon", correct: false },
                    { text: "B. Passive Recon", correct: true },
                    { text: "C. Server Recon", correct: false }
                ],
                correctMsg: "Excellent! Passive reconnaissance gathers information without direct contact.",
                wrongMsg: "Remember: Passive means no direct interaction. Active means probing the target."
            },
            summary: [
                "Passive = silent, no contact",
                "Active = detailed, risky",
                "Choose based on mission needs",
                "Both are essential tools"
            ],
            nextLabel: "Proceed to Footprinting Techniques"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 3: FOOTPRINTING TECHNIQUES
        // ───────────────────────────────────────────────────────────────────
        {
            id: 3,
            title: "FOOTPRINTING TECHNIQUES",
            introText: "Mapping the Enemy's Village",
            specterIntro: "Footprinting is the art of mapping your target's digital presence. Before you enter the fortress, you must know its layout, its guards, and its weaknesses.",
            cards: [
                {
                    title: "Whois Lookup",
                    text: "Reveals domain ownership, registration details, contact information, and nameservers."
                },
                {
                    title: "DNS Lookup",
                    text: "Discovers subdomains, mail servers, and network infrastructure. Maps the digital territory."
                },
                {
                    title: "Email Harvesting",
                    text: "Finds exposed email addresses for social engineering or further reconnaissance."
                },
                {
                    title: "Metadata Extraction",
                    text: "Hidden information inside files—author names, software versions, GPS coordinates, timestamps."
                },
                {
                    title: "Social Engineering",
                    text: "Analyzing people, their roles, and connections. The human element is often the weakest link."
                }
            ],
            quiz: {
                question: "What does a Whois lookup reveal?",
                options: [
                    { text: "A. Passwords", correct: false },
                    { text: "B. Domain ownership details", correct: true },
                    { text: "C. WiFi networks", correct: false }
                ],
                correctMsg: "Correct! Whois reveals who owns a domain and their contact information.",
                wrongMsg: "Whois provides domain registration and ownership information, not passwords or WiFi."
            },
            summary: [
                "Footprinting = surface-level data mapping",
                "Multiple techniques for different data",
                "Builds a complete target profile",
                "Foundation for deeper reconnaissance"
            ],
            nextLabel: "Proceed to Scanning Methods"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 4: SCANNING METHODS
        // ───────────────────────────────────────────────────────────────────
        {
            id: 4,
            title: "SCANNING METHODS",
            introText: "Observation Shifts Into Probing",
            specterIntro: "Now we move from passive observation to active probing. Scanning reveals what services are running, which doors are open, and where the guards are stationed. Ports are doorways—some open, some guarded, some locked.",
            cards: [
                {
                    title: "Port Scanning",
                    text: "Identifies open and closed ports. Reveals which services are accessible. Foundation of network mapping."
                },
                {
                    title: "Ping Sweep",
                    text: "Discovers live hosts on a network. Quick way to map active systems."
                },
                {
                    title: "Service Enumeration",
                    text: "Identifies what software is running on open ports. Reveals versions and potential vulnerabilities."
                },
                {
                    title: "OS Detection",
                    text: "Determines the operating system type and version. Helps tailor future attacks."
                },
                {
                    title: "Traceroute",
                    text: "Maps the path packets take to reach the target. Reveals network topology and potential chokepoints."
                }
            ],
            quiz: {
                question: "What does a port scan reveal?",
                options: [
                    { text: "A. Open and closed ports", correct: true },
                    { text: "B. User passwords", correct: false },
                    { text: "C. Browser history", correct: false }
                ],
                correctMsg: "Exactly! Port scanning shows which network ports are open or closed.",
                wrongMsg: "Port scans reveal network ports, not user data like passwords or browsing history."
            },
            summary: [
                "Scanning = interactive probing",
                "Reveals services and vulnerabilities",
                "More detailed than footprinting",
                "Higher risk of detection"
            ],
            nextLabel: "Proceed to Tools of the Shadow"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 5: TOOLS OF THE SHADOW
        // ───────────────────────────────────────────────────────────────────
        {
            id: 5,
            title: "TOOLS OF THE SHADOW",
            introText: "The Warrior's Arsenal",
            specterIntro: "A warrior's strength lies not in tools, but in mastery. Yet the right tool, wielded with skill, can reveal what others cannot see. These are the instruments of the shadow.",
            cards: [
                {
                    title: "Nmap",
                    text: "The king of network scanning. Port scanning, service detection, OS fingerprinting. Essential for every warrior."
                },
                {
                    title: "Whois",
                    text: "Domain ownership and registration data. Your first step in understanding a target's identity."
                },
                {
                    title: "Nslookup / Dig",
                    text: "DNS interrogation tools. Reveal subdomains, mail servers, and network infrastructure."
                },
                {
                    title: "Shodan",
                    text: "The search engine for internet-connected devices. Discovers exposed systems worldwide."
                },
                {
                    title: "Maltego",
                    text: "Visual OSINT platform. Maps relationships between people, companies, domains, and infrastructure."
                }
            ],
            quiz: {
                question: "Which tool is best known for network scanning?",
                options: [
                    { text: "A. Photoshop", correct: false },
                    { text: "B. Nmap", correct: true },
                    { text: "C. VLC Player", correct: false }
                ],
                correctMsg: "Perfect! Nmap is the industry standard for network scanning and reconnaissance.",
                wrongMsg: "Nmap is the correct answer—it's the most powerful network scanning tool available."
            },
            summary: [
                "Know your tools, master your craft",
                "Nmap = network scanning king",
                "Combine tools for complete picture",
                "Practice makes perfect"
            ],
            nextLabel: "Proceed to Real Recon Scenario"
        },

        // ───────────────────────────────────────────────────────────────────
        // TOPIC 6: REAL RECON SCENARIO
        // ───────────────────────────────────────────────────────────────────
        {
            id: 6,
            title: "REAL RECON SCENARIO",
            introText: "The Final Test",
            specterIntro: "Now you will apply what you've learned. Our target: dojo-valora.net (fictional). Your mission: gather information without touching real systems. Observe. Learn. Master.",
            // Special: This topic uses console simulation instead of cards
            consoleMode: true,
            consoleSteps: [
                {
                    cmd: "whois",
                    label: "Run Whois Simulation",
                    output: `> whois dojo-valora.net

Domain Name: DOJO-VALORA.NET
Registrar: Shadow Registrar Inc.
Registrant: Valora Cyber Academy
Admin Email: admin@dojo-valora.net
Name Servers: ns1.valora.net, ns2.valora.net
Creation Date: 2020-01-15
Expiration Date: 2025-01-15

[Whois Complete]`
                },
                {
                    cmd: "dns",
                    label: "Run DNS Lookup Simulation",
                    output: `> nslookup dojo-valora.net

Server: 8.8.8.8
Address: 8.8.8.8#53

Name: dojo-valora.net
Address: 192.168.100.50

Subdomains discovered:
- mail.dojo-valora.net (192.168.100.51)
- ftp.dojo-valora.net (192.168.100.52)
- admin.dojo-valora.net (192.168.100.53)

[DNS Lookup Complete]`
                },
                {
                    cmd: "ping",
                    label: "Run Ping Sweep Simulation",
                    output: `> ping dojo-valora.net

PING dojo-valora.net (192.168.100.50): 56 data bytes
64 bytes from 192.168.100.50: icmp_seq=0 ttl=64 time=12.4 ms
64 bytes from 192.168.100.50: icmp_seq=1 ttl=64 time=11.8 ms
64 bytes from 192.168.100.50: icmp_seq=2 ttl=64 time=12.1 ms

--- dojo-valora.net ping statistics ---
3 packets transmitted, 3 packets received, 0% packet loss
round-trip min/avg/max = 11.8/12.1/12.4 ms

[Ping Complete - Host is ALIVE]`
                }
            ],
            summary: [
                "Reconnaissance definition mastered",
                "Passive vs Active understood",
                "Footprinting basics learned",
                "Scanning methods practiced",
                "Tools overview completed",
                "Realistic scenario executed"
            ],
            nextLabel: "Return to Dashboard",
            isLastTopic: true
        }
    ],

    // ═══════════════════════════════════════════════════════════════════════
    // INITIALIZATION
    // ═══════════════════════════════════════════════════════════════════════
    init() {
        console.log('🟢 Module 2: Network Reconnaissance - Initialized');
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

            // If console mode (Topic 6)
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

        questionEl.textContent = quiz.question;
        optionsEl.innerHTML = '';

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

            setTimeout(() => document.getElementById('btn-continue').classList.add('visible'), 1000);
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
    // CONSOLE SIMULATION (Topic 6)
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
                            consoleOutput.innerHTML += '<br><span style="color: #C9A961;">Specter: "Observation complete. You now see what others overlook."</span><br>';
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
