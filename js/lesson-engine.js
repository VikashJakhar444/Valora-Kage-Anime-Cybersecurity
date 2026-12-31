const lessonEngine = {
    currentTopic: 0,
    currentScene: 0, // 0: Intro, 1: Teach, 2: Interact, 3: Summary, 4: End
    typingSpeed: 30,
    isTyping: false,
    consoleProgress: 0,

    // Data Structure
    topics: [
        {
            id: 1,
            title: "Foundations of Shadow",
            introText: "Cyber Security Begins",
            specterIntro: "Cyber security is the art of protecting systems, data, and people.\nEvery warrior in Valora must learn how attacks work—and how to defend against them.",
            cards: [
                { title: "Threats", desc: "Viruses, Phishing, Breaches" },
                { title: "Protection", desc: "Passwords, Updates, Awareness" },
                { title: "Goal", desc: "Safety & Control" }
            ],
            quiz: {
                question: "What is the main purpose of cyber security?",
                options: [
                    { text: "To attack other people", correct: false },
                    { text: "To protect systems and data", correct: true },
                    { text: "To delete files", correct: false }
                ],
                correctMsg: "Protection. Always protection. Offense is knowledge; defense is duty.",
                wrongMsg: "Incorrect. We are guardians, not destroyers."
            },
            summary: ["Protects: People, Data, Systems", "Prevents: Attacks, Damage, Loss", "First step in your training"],
            nextLabel: "Proceed to Topic 2: Types of Hackers"
        },
        {
            id: 2,
            title: "Types of Hackers",
            introText: "Not all who walk the shadows are villains.",
            specterIntro: "Intent defines the hat—not appearance.",
            cards: [
                { title: "White Hat", desc: "Ethical. Protects systems. Follows rules." },
                { title: "Grey Hat", desc: "Neutral. Sometimes breaks rules. No harm intended." },
                { title: "Black Hat", desc: "Malicious. Steals, damages, exploits." }
            ],
            quiz: {
                question: "Which hacker type follows rules and helps organizations?",
                options: [
                    { text: "Black Hat", correct: false },
                    { text: "White Hat", correct: true },
                    { text: "Grey Hat", correct: false }
                ],
                correctMsg: "Good. They are the defenders.",
                wrongMsg: "Incorrect. White Hats are the ethical guardians."
            },
            summary: ["White Hat = Good / Ethical", "Black Hat = Malicious / Criminal", "Grey Hat = Neutral / Mixed"],
            nextLabel: "Proceed to Topic 3: The CIA Triad"
        },
        {
            id: 3,
            title: "The CIA Triad",
            introText: "The Three Pillars of Security",
            specterIntro: "A secret scroll (Confidentiality).\nUntouched and unedited (Integrity).\nAlways reachable in your dojo (Availability).",
            cards: [
                { title: "Confidentiality", desc: "Only seen by the right people." },
                { title: "Integrity", desc: "Information remains correct & unchanged." },
                { title: "Availability", desc: "Information is accessible when needed." }
            ],
            quiz: {
                question: "Which part of the CIA Triad ensures information is not altered?",
                options: [
                    { text: "Availability", correct: false },
                    { text: "Confidentiality", correct: false },
                    { text: "Integrity", correct: true }
                ],
                correctMsg: "Correct. Integrity ensures truth.",
                wrongMsg: "Incorrect. Integrity prevents unauthorized changes."
            },
            summary: ["Confidentiality = Secrecy", "Integrity = Accuracy", "Availability = Access"],
            nextLabel: "Proceed to Topic 4: Networking Basics"
        },
        {
            id: 4,
            title: "Networking Basics",
            introText: "The Digital Map",
            specterIntro: "To defend the network, you must understand how data flows.",
            cards: [
                { title: "IP Address", desc: "Your house address in the digital world." },
                { title: "Router", desc: "Forwards data between different networks." },
                { title: "Switch", desc: "Connects devices inside one network." }
            ],
            quiz: {
                question: "Which device forwards data between different networks?",
                options: [
                    { text: "Switch", correct: false },
                    { text: "Router", correct: true },
                    { text: "MAC Address", correct: false }
                ],
                correctMsg: "Correct. The Router is the gateway.",
                wrongMsg: "Incorrect. Routers connect networks; Switches connect devices."
            },
            summary: ["Router = Between Networks", "Switch = Inside Network", "IP = Digital Address"],
            nextLabel: "Proceed to Topic 5: Recon Simulation"
        },
        {
            id: 5,
            title: "Recon Simulation",
            introText: "Observation Before Action",
            specterIntro: "In this dojo, we observe before we strike.\nRecon is the art of gathering information silently.",
            cards: [
                { title: "Passive Recon", desc: "Gathering info without touching the target." },
                { title: "Active Recon", desc: "Direct interaction (Ping, Scan)." },
                { title: "Tools", desc: "Whois, NSLookup, Ping" }
            ],
            // Special handling for Topic 5 Interaction (Console)
            quiz: null,
            summary: ["Cyber Security Basics", "Hacker Types", "CIA Triad", "Networking & Recon"],
            nextLabel: "Return to Dashboard"
        }
    ],

    init: function () {
        console.log("Lesson Engine Initialized");
        this.loadTopic(0);
    },

    loadTopic: function (topicIndex) {
        this.currentTopic = topicIndex;
        this.currentScene = 0;
        this.consoleProgress = 0;
        this.renderScene();
    },

    nextScene: function () {
        this.currentScene++;
        if (this.currentScene > 3) { // End of topic
            if (this.currentTopic < this.topics.length - 1) {
                this.loadTopic(this.currentTopic + 1);
            } else {
                // End of Module
                window.location.href = 'cyber_training_dashboard.html';
            }
        } else {
            this.renderScene();
        }
    },

    renderScene: function () {
        // Hide all layers first
        document.querySelectorAll('.layer').forEach(el => el.classList.remove('active'));
        document.getElementById('btn-continue').classList.remove('visible');
        document.getElementById('btn-continue').innerText = 'Continue';

        const topic = this.topics[this.currentTopic];

        // Scene 0: Cinematic Intro
        if (this.currentScene === 0) {
            const layer = document.getElementById('cinematic-layer');
            layer.classList.add('active');

            const titleEl = document.getElementById('topic-title');
            const sweepEl = document.getElementById('title-sweep');

            titleEl.innerText = topic.title;
            titleEl.classList.remove('visible');
            sweepEl.style.width = '0';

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

        // Scene 1: Teaching (Specter + Cards)
        else if (this.currentScene === 1) {
            const layer = document.getElementById('content-layer');
            layer.classList.add('active');

            // Typewriter
            this.typewriter(topic.specterIntro, 'specter-text', () => {
                // Show cards after typing
                const container = document.getElementById('teaching-cards-container');
                container.innerHTML = '';
                topic.cards.forEach((card, index) => {
                    const cardEl = document.createElement('div');
                    cardEl.className = 'teach-card';
                    cardEl.innerHTML = `<h3>${card.title}</h3><p>${card.desc}</p>`;
                    container.appendChild(cardEl);
                    setTimeout(() => cardEl.classList.add('visible'), index * 300);
                });

                // Show Continue Button
                setTimeout(() => document.getElementById('btn-continue').classList.add('visible'), 1500);
            });
        }

        // Scene 2: Interaction (Quiz or Console)
        else if (this.currentScene === 2) {
            const layer = document.getElementById('interaction-layer');
            layer.classList.add('active');

            if (this.currentTopic === 4) { // Topic 5: Console
                document.getElementById('quiz-ui').style.display = 'none';
                document.getElementById('console-ui').style.display = 'flex';
                // Reset console
                document.getElementById('console-output').innerHTML = '> SYSTEM READY...<br>';
                const btns = document.querySelectorAll('.console-btn');
                btns.forEach(b => b.disabled = false);
            } else {
                // Standard Quiz
                document.getElementById('quiz-ui').style.display = 'block';
                document.getElementById('console-ui').style.display = 'none';

                document.getElementById('quiz-question').innerText = topic.quiz.question;
                const optionsContainer = document.getElementById('quiz-options');
                optionsContainer.innerHTML = '';

                topic.quiz.options.forEach(opt => {
                    const btn = document.createElement('button');
                    btn.className = 'quiz-btn';
                    btn.innerText = opt.text;
                    btn.onclick = (e) => this.handleQuiz(e.target, opt.correct, topic.quiz.correctMsg, topic.quiz.wrongMsg);
                    optionsContainer.appendChild(btn);
                });
            }
        }

        // Scene 3: Summary
        else if (this.currentScene === 3) {
            const layer = document.getElementById('summary-layer');
            layer.classList.add('active');

            const list = document.getElementById('summary-list');
            list.innerHTML = '';
            topic.summary.forEach(item => {
                const li = document.createElement('li');
                li.innerText = item;
                list.appendChild(li);
            });

            setTimeout(() => {
                document.querySelector('.summary-panel').classList.add('visible');
                const btn = document.getElementById('btn-continue');
                btn.innerText = topic.nextLabel;
                btn.classList.add('visible');
            }, 500);
        }
    },

    handleQuiz: function (btn, isCorrect, correctMsg, wrongMsg) {
        // Disable all buttons
        document.querySelectorAll('.quiz-btn').forEach(b => b.disabled = true);

        if (isCorrect) {
            btn.classList.add('correct');
            // Show Specter feedback
            const feedback = document.createElement('div');
            feedback.style.color = '#00ff00';
            feedback.style.marginTop = '1rem';
            feedback.style.fontSize = '1.2rem';
            feedback.innerText = correctMsg;
            document.getElementById('quiz-ui').appendChild(feedback);

            setTimeout(() => document.getElementById('btn-continue').classList.add('visible'), 1000);
        } else {
            btn.classList.add('wrong');
            const feedback = document.createElement('div');
            feedback.style.color = '#ff3333';
            feedback.style.marginTop = '1rem';
            feedback.style.fontSize = '1.2rem';
            feedback.innerText = wrongMsg;
            document.getElementById('quiz-ui').appendChild(feedback);

            // Allow retry after 2s
            setTimeout(() => {
                feedback.remove();
                btn.classList.remove('wrong');
                document.querySelectorAll('.quiz-btn').forEach(b => b.disabled = false);
            }, 2000);
        }
    },

    runConsoleCmd: function (type) {
        const consoleOut = document.getElementById('console-output');
        let output = "";

        if (type === 'whois') {
            output = "> RUNNING WHOIS...<br>> Domain: target.com<br>> Registrar: Unknown<br>> Status: Active<br>";
        } else if (type === 'dns') {
            output = "> RUNNING NSLOOKUP...<br>> Server: 8.8.8.8<br>> Address: 192.168.1.50<br>";
        } else if (type === 'ping') {
            output = "> PINGING target.com...<br>> Reply from 192.168.1.50: bytes=32 time=10ms TTL=54<br>> Packets: Sent = 4, Received = 4<br>";
        }

        // Type effect for console
        consoleOut.innerHTML += output;
        consoleOut.scrollTop = consoleOut.scrollHeight;

        // Disable clicked button
        event.target.disabled = true;
        this.consoleProgress++;

        if (this.consoleProgress >= 3) {
            setTimeout(() => {
                consoleOut.innerHTML += "<br>> ALL SCANS COMPLETE.<br>> EXCELLENT WORK, WARRIOR.<br>";
                consoleOut.scrollTop = consoleOut.scrollHeight;
                document.getElementById('btn-continue').classList.add('visible');
            }, 1000);
        }
    },

    typewriter: function (text, elementId, callback) {
        const element = document.getElementById(elementId);
        element.innerHTML = '';
        let i = 0;
        this.isTyping = true;

        function type() {
            if (i < text.length) {
                if (text.charAt(i) === '\n') {
                    element.innerHTML += '<br>';
                } else {
                    element.innerHTML += text.charAt(i);
                }
                i++;
                setTimeout(type, lessonEngine.typingSpeed);
            } else {
                lessonEngine.isTyping = false;
                if (callback) callback();
            }
        }
        type();
    }
};

window.onload = () => lessonEngine.init();
