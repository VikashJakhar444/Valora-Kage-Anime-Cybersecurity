// IP TRACKER - EDUCATIONAL TOOL
// Reconstructed clean version

const LAB_DATA = {
    "allowedRanges": [
        {
            "network": "10.10.0.0/24",
            "name": "Lab Network A",
            "description": "Primary reconnaissance training network"
        },
        {
            "network": "10.10.1.0/24",
            "name": "Lab Network B",
            "description": "Vulnerability assessment practice pool"
        },
        {
            "network": "10.10.2.0/24",
            "name": "Lab Network C",
            "description": "Exploitation training environment"
        },
        {
            "network": "172.16.100.0/24",
            "name": "Isolated Practice Pool",
            "description": "Isolated defensive security lab"
        }
    ],
    "nodes": {
        "10.10.0.8": {
            "ip": "10.10.0.8",
            "type": "Private Lab Node",
            "allocation": "Static",
            "status": "Online",
            "role": "Recon Training Node",
            "os": "Ubuntu 20.04 LTS",
            "hostname": "dojo-recon-08.valora.local",
            "reverseDns": "dojo-recon-08",
            "asn": "Valora-Lab-AS100",
            "isp": "Valora Internal Lab",
            "region": "Valora Training Campus",
            "geoNote": "Simulated/approximate — for lab use only",
            "openPorts": "22, 80, 443",
            "publicAccess": "BLOCKED",
            "intent": "Training / Recon",
            "advisory": "Contains benign vulnerable service for Module 2 lab",
            "cve": null
        },
        "10.10.0.15": {
            "ip": "10.10.0.15",
            "type": "Private Lab Node",
            "allocation": "Static",
            "status": "Online",
            "role": "Web Application Server",
            "os": "CentOS 7",
            "hostname": "dojo-webapp-15.valora.local",
            "reverseDns": "dojo-webapp-15",
            "asn": "Valora-Lab-AS100",
            "isp": "Valora Internal Lab",
            "region": "Valora Training Campus",
            "geoNote": "Simulated/approximate — for lab use only",
            "openPorts": "80, 443, 3306",
            "publicAccess": "BLOCKED",
            "intent": "Training / Web Security",
            "advisory": "This node intentionally contains CVE-2021-44228 (Log4Shell) for training",
            "cve": "CVE-2021-44228"
        },
        "10.10.1.20": {
            "ip": "10.10.1.20",
            "type": "Private Lab Node",
            "allocation": "Static",
            "status": "Online",
            "role": "Vulnerable FTP Server",
            "os": "Debian 9",
            "hostname": "dojo-ftp-20.valora.local",
            "reverseDns": "dojo-ftp-20",
            "asn": "Valora-Lab-AS100",
            "isp": "Valora Internal Lab",
            "region": "Valora Training Campus",
            "geoNote": "Simulated/approximate — for lab use only",
            "openPorts": "21, 22",
            "publicAccess": "BLOCKED",
            "intent": "Training / Network Services",
            "advisory": "Anonymous FTP enabled for reconnaissance practice",
            "cve": null
        },
        "10.10.1.50": {
            "ip": "10.10.1.50",
            "type": "Private Lab Node",
            "allocation": "Dynamic",
            "status": "Online",
            "role": "Database Server",
            "os": "Ubuntu 18.04 LTS",
            "hostname": "dojo-db-50.valora.local",
            "reverseDns": "dojo-db-50",
            "asn": "Valora-Lab-AS100",
            "isp": "Valora Internal Lab",
            "region": "Valora Training Campus",
            "geoNote": "Simulated/approximate — for lab use only",
            "openPorts": "3306, 5432",
            "publicAccess": "BLOCKED",
            "intent": "Training / Database Security",
            "advisory": "Weak credentials configured for SQL injection practice",
            "cve": null
        },
        "10.10.2.10": {
            "ip": "10.10.2.10",
            "type": "Private Lab Node",
            "allocation": "Static",
            "status": "Online",
            "role": "Exploitation Target",
            "os": "Windows Server 2012 R2",
            "hostname": "dojo-exploit-10.valora.local",
            "reverseDns": "dojo-exploit-10",
            "asn": "Valora-Lab-AS100",
            "isp": "Valora Internal Lab",
            "region": "Valora Training Campus",
            "geoNote": "Simulated/approximate — for lab use only",
            "openPorts": "135, 139, 445, 3389",
            "publicAccess": "BLOCKED",
            "intent": "Training / Exploitation",
            "advisory": "This node intentionally contains CVE-2017-0144 (EternalBlue) for training",
            "cve": "CVE-2017-0144"
        },
        "10.10.2.25": {
            "ip": "10.10.2.25",
            "type": "Private Lab Node",
            "allocation": "Static",
            "status": "Offline",
            "role": "Retired Training Node",
            "os": "Ubuntu 16.04 LTS",
            "hostname": "dojo-retired-25.valora.local",
            "reverseDns": "dojo-retired-25",
            "asn": "Valora-Lab-AS100",
            "isp": "Valora Internal Lab",
            "region": "Valora Training Campus",
            "geoNote": "Simulated/approximate — for lab use only",
            "openPorts": "None",
            "publicAccess": "BLOCKED",
            "intent": "Archived",
            "advisory": "Node decommissioned - used for offline analysis training",
            "cve": null
        },
        "172.16.100.5": {
            "ip": "172.16.100.5",
            "type": "Private Lab Node",
            "allocation": "Static",
            "status": "Online",
            "role": "Defensive Security Node",
            "os": "Ubuntu 22.04 LTS",
            "hostname": "dojo-defense-05.valora.local",
            "reverseDns": "dojo-defense-05",
            "asn": "Valora-Lab-AS100",
            "isp": "Valora Internal Lab",
            "region": "Valora Training Campus",
            "geoNote": "Simulated/approximate — for lab use only",
            "openPorts": "22, 80, 443",
            "publicAccess": "BLOCKED",
            "intent": "Training / Blue Team",
            "advisory": "Hardened system for defensive security practice",
            "cve": null
        },
        "172.16.100.50": {
            "ip": "172.16.100.50",
            "type": "Private Lab Node",
            "allocation": "Static",
            "status": "Online",
            "role": "SIEM / Monitoring Node",
            "os": "CentOS 8",
            "hostname": "dojo-siem-50.valora.local",
            "reverseDns": "dojo-siem-50",
            "asn": "Valora-Lab-AS100",
            "isp": "Valora Internal Lab",
            "region": "Valora Training Campus",
            "geoNote": "Simulated/approximate — for lab use only",
            "openPorts": "514, 9200, 5601",
            "publicAccess": "BLOCKED",
            "intent": "Training / Detection",
            "advisory": "ELK stack configured for log analysis training",
            "cve": null
        }
    },
    "presets": [
        {
            "name": "Recon Training Node (10.10.0.8)",
            "ip": "10.10.0.8"
        },
        {
            "name": "Web App Server (10.10.0.15)",
            "ip": "10.10.0.15"
        },
        {
            "name": "FTP Server (10.10.1.20)",
            "ip": "10.10.1.20"
        },
        {
            "name": "Database Server (10.10.1.50)",
            "ip": "10.10.1.50"
        },
        {
            "name": "Exploitation Target (10.10.2.10)",
            "ip": "10.10.2.10"
        },
        {
            "name": "Retired Node (10.10.2.25)",
            "ip": "10.10.2.25"
        },
        {
            "name": "Defense Node (172.16.100.5)",
            "ip": "172.16.100.5"
        },
        {
            "name": "SIEM Node (172.16.100.50)",
            "ip": "172.16.100.50"
        }
    ]
};

const IPTracker = {
    // STATE
    labData: null,
    queryHistory: [],
    rateLimitWindow: 30000,
    maxQueriesPerWindow: 5,
    isTracing: false,
    currentTraceLog: null,
    audioContext: null,

    // INITIALIZATION
    async init() {
        console.log('🎯 IP Tracker initializing...');

        if (!this.audioContext) {
            try {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            } catch (e) {
                console.warn('AudioContext not supported');
            }
        }

        // Load lab data (INLINED)
        this.labData = LAB_DATA;
        console.log('✅ Lab data loaded:', Object.keys(this.labData.nodes).length, 'nodes');

        // Load saved history
        const saved = localStorage.getItem('valora_iptracker_history');
        if (saved) {
            try {
                this.queryHistory = JSON.parse(saved);
            } catch (e) {
                this.queryHistory = [];
            }
        }

        // Setup UI
        this.setupEventListeners();
        this.populatePresets();

        // Initialize Soul Enhancements
        if (typeof SoulEnhancements !== 'undefined') {
            console.log('🔮 Found SoulEnhancements, initializing...');
            SoulEnhancements.init();
        } else {
            console.error('❌ SoulEnhancements NOT found during IPTracker init');
        }

        // Auto-focus input
        setTimeout(() => {
            const input = document.getElementById('ip-input');
            if (input) input.focus();
        }, 400);
    },

    // EVENT LISTENERS
    setupEventListeners() {
        const input = document.getElementById('ip-input');
        const trackBtn = document.getElementById('track-btn');
        const presetSelect = document.getElementById('preset-select');
        const closeBtn = document.getElementById('close-panel');
        const helpBtn = document.getElementById('help-btn');
        const resetBtn = document.getElementById('reset-btn');

        if (trackBtn) trackBtn.addEventListener('click', () => this.handleTrack());

        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.handleTrack();
                }
            });
        }

        if (presetSelect) {
            presetSelect.addEventListener('change', (e) => {
                if (e.target.value) {
                    input.value = e.target.value;
                    input.focus();
                    e.target.value = ''; // Reset dropdown
                }
            });
        }

        if (closeBtn) closeBtn.addEventListener('click', () => this.closePanel());
        if (helpBtn) helpBtn.addEventListener('click', () => this.showHelp());
        if (resetBtn) resetBtn.addEventListener('click', () => this.reset());

        const copyBtn = document.getElementById('copy-btn');
        if (copyBtn) copyBtn.addEventListener('click', () => this.copySummary());

        const saveBtn = document.getElementById('save-btn');
        if (saveBtn) saveBtn.addEventListener('click', () => this.saveToNotebook());

        const traceToggle = document.getElementById('trace-details-toggle');
        if (traceToggle) traceToggle.addEventListener('click', () => this.toggleTraceDetails());

        // Notebook button listener
        const notebookBtn = document.getElementById('notebook-btn');
        if (notebookBtn) {
            notebookBtn.addEventListener('click', () => {
                if (typeof openNotebook === 'function') {
                    openNotebook();
                } else {
                    console.error('openNotebook function not found');
                }
            });
        }
    },

    // PRESET POPULATION
    populatePresets() {
        const select = document.getElementById('preset-select');
        if (!select) return;

        select.innerHTML = '<option value="">-- Choose Lab Node --</option>';

        this.labData.presets.forEach(preset => {
            const option = document.createElement('option');
            option.value = preset.ip;
            option.textContent = preset.name;
            select.appendChild(option);
        });
    },

    // MAIN TRACK HANDLER
    async handleTrack() {
        if (this.isTracing) return;

        const input = document.getElementById('ip-input');
        const ip = input.value.trim();

        this.clearResults();

        // Step 1: Validate format
        this.setStatus('Validating input...', 'validating');
        await this.delay(200);

        if (!this.isValidIPFormat(ip)) {
            this.showToast('Invalid IP format. Example: 10.10.0.8', 'error');
            input.focus();
            this.setStatus('Lab-only queries. Unauthorized targets blocked.', 'idle');
            return;
        }

        // Step 2: Check rate limiting
        if (this.isRateLimited()) {
            this.showRateLimitMessage();
            return;
        }

        // Step 3: Check if IP is in allowed ranges
        if (!this.isAllowedIP(ip)) {
            this.logAttempt(ip, false, 'blocked');
            this.showBlockedModal(ip);
            // Soul Enhancement: Dramatic blocked response
            if (typeof SoulEnhancements !== 'undefined') {
                SoulEnhancements.showDramaticBlockedModal(ip);
            }
            this.setStatus('Lab-only queries. Unauthorized targets blocked.', 'idle');
            return;
        }

        // Step 4: Execute trace
        this.logAttempt(ip, true, 'success');
        // Soul Enhancement: Increment scan count
        if (typeof SoulEnhancements !== 'undefined') {
            SoulEnhancements.incrementScanCount();
        }
        await this.executeTrace(ip);
    },

    // IP VALIDATION
    isValidIPFormat(ip) {
        const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
        if (ipv4Regex.test(ip)) {
            const parts = ip.split('.');
            return parts.every(part => {
                const num = parseInt(part, 10);
                return num >= 0 && num <= 255;
            });
        }
        return false;
    },

    // ALLOWED IP CHECK
    isAllowedIP(ip) {
        for (const range of this.labData.allowedRanges) {
            if (this.ipInRange(ip, range.network)) {
                return true;
            }
        }
        return false;
    },

    ipInRange(ip, cidr) {
        const [range, bits] = cidr.split('/');
        const mask = ~(2 ** (32 - parseInt(bits)) - 1);
        const ipNum = this.ipToNumber(ip);
        const rangeNum = this.ipToNumber(range);
        return (ipNum & mask) === (rangeNum & mask);
    },

    ipToNumber(ip) {
        return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
    },

    // RATE LIMITING
    isRateLimited() {
        const now = Date.now();
        const recentQueries = this.queryHistory.filter(q =>
            q.allowed && (now - q.timestamp < this.rateLimitWindow)
        );
        return recentQueries.length >= this.maxQueriesPerWindow;
    },

    showRateLimitMessage() {
        const trackBtn = document.getElementById('track-btn');
        trackBtn.disabled = true;
        trackBtn.style.opacity = '0.5';

        const now = Date.now();
        const recentQueries = this.queryHistory.filter(q =>
            q.allowed && (now - q.timestamp < this.rateLimitWindow)
        );
        const oldestQuery = Math.min(...recentQueries.map(q => q.timestamp));
        const waitTime = Math.ceil((this.rateLimitWindow - (now - oldestQuery)) / 1000);

        const statusEl = document.getElementById('status-text');
        statusEl.innerHTML = `<span class="spinner"></span>You are querying too fast. Patience is a warrior's virtue — wait ${waitTime}s.`;

        setTimeout(() => {
            trackBtn.disabled = false;
            trackBtn.style.opacity = '1';
            this.setStatus('Lab-only queries. Unauthorized targets blocked.', 'idle');
        }, waitTime * 1000);
    },

    // LOGGING
    logAttempt(ip, allowed, status) {
        const entry = {
            timestamp: Date.now(),
            ip: ip,
            allowed: allowed,
            status: status,
            date: new Date().toISOString()
        };

        this.queryHistory.push(entry);

        if (this.queryHistory.length > 100) {
            this.queryHistory = this.queryHistory.slice(-100);
        }

        localStorage.setItem('valora_iptracker_history', JSON.stringify(this.queryHistory));
    },

    // EXECUTE TRACE (CINEMATIC SEQUENCE)
    async executeTrace(ip) {
        this.isTracing = true;
        const startTime = Date.now();
        const traceLog = [];

        // Soul Enhancement: Show dramatic trace overlay
        if (typeof SoulEnhancements !== 'undefined') {
            SoulEnhancements.showDramaticTrace(ip);
        }

        document.getElementById('ip-input').disabled = true;
        document.getElementById('track-btn').disabled = true;
        document.getElementById('preset-select').disabled = true;

        const statusEl = document.getElementById('status-text');
        const hologramArea = document.getElementById('hologram-area');
        if (hologramArea) hologramArea.classList.add('scanning');

        // Phase 1: Resolve (2s)
        statusEl.innerHTML = '<span class="spinner"></span>Resolving target...';
        await this.delay(2000);
        traceLog.push({ time: this.getElapsed(startTime), message: 'validated input' });

        // Phase 2: Registry Query (2.5s)
        statusEl.innerHTML = '<span class="spinner"></span>Querying registry & node metadata...';
        await this.delay(2500);
        traceLog.push({ time: this.getElapsed(startTime), message: 'matched lab node' });

        // Phase 3: Hologram Build (1.5s)
        statusEl.innerHTML = '<span class="spinner"></span>Building hologram...';
        this.animateHologram(ip);
        await this.delay(1500);
        traceLog.push({ time: this.getElapsed(startTime), message: 'fetched metadata' });

        // Phase 4: Assemble Cards
        statusEl.textContent = 'Assembling result cards...';
        await this.renderResultCards(ip, startTime);
        traceLog.push({ time: this.getElapsed(startTime), message: 'assembled result cards' });

        // Phase 5: Ping Pulse
        this.playPingSFX();
        this.pulseHologram();

        // Soul Enhancement: Success sound and sensei feedback
        if (typeof SoulEnhancements !== 'undefined') {
            SoulEnhancements.playSuccessSound();
            SoulEnhancements.showRandomSenseiQuote();
        }

        this.currentTraceLog = traceLog;
        this.setStatus('Trace complete. The shadows reveal their face.', 'success');

        if (hologramArea) hologramArea.classList.remove('scanning');

        document.getElementById('ip-input').disabled = false;
        document.getElementById('track-btn').disabled = false;
        document.getElementById('preset-select').disabled = false;

        this.isTracing = false;
    },

    // RENDER CARDS
    async renderResultCards(ip, startTime) {
        const container = document.getElementById('results-container');
        container.innerHTML = '';
        container.style.display = 'block';

        // Autoscroll to results area
        setTimeout(() => {
            container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);

        const nodeData = this.labData.nodes[ip];

        if (!nodeData) {
            const card = this.createCard('warning', 'Metadata Not Available',
                'Metadata not available for this node. Contact instructor.');
            container.appendChild(card);
            await this.delay(400);
            card.classList.add('visible');

            this.currentTraceLog = [
                { time: this.getElapsed(startTime), message: 'validated input' },
                { time: this.getElapsed(startTime + 500), message: 'IP in allowed range' },
                { time: this.getElapsed(startTime + 1000), message: 'metadata not found' }
            ];
            return;
        }

        const cards = [
            this.createIPSummaryCard(nodeData),
            this.createNodeRoleCard(nodeData),
            this.createHostnameCard(nodeData),
            this.createASNCard(nodeData),
            this.createGeolocationCard(nodeData),
            this.createSecurityCard(nodeData),
            this.createHistoryCard(nodeData)
        ];

        for (let i = 0; i < cards.length; i++) {
            container.appendChild(cards[i]);
            await this.delay(400);
            cards[i].classList.add('visible');

            // Autoscroll to show new card
            if (i > 2) {
                cards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }

        // Final scroll to action buttons
        setTimeout(() => {
            const actionRow = document.querySelector('.action-row');
            if (actionRow) actionRow.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 500);
    },

    createIPSummaryCard(data) {
        const statusClass = data.status === 'Online' ? 'status-online' : 'status-offline';
        const statusIcon = data.status === 'Online' ? '●' : '○';

        return this.createCard('terminal', 'IP Summary', `
            <div class="data-row"><span class="label">IP:</span> <span class="value">${data.ip}</span></div>
            <div class="data-row"><span class="label">Type:</span> <span class="value">${data.type}</span></div>
            <div class="data-row"><span class="label">Allocation:</span> <span class="value">${data.allocation}</span></div>
            <div class="data-row"><span class="label">Status:</span> 
                <span class="value ${statusClass}">${statusIcon} ${data.status}</span>
            </div>
        `);
    },

    createNodeRoleCard(data) {
        return this.createCard('server', 'Node Role', `
            <div class="data-row"><span class="label">Role:</span> <span class="value">${data.role}</span></div>
            <div class="data-row"><span class="label">OS:</span> <span class="value">${data.os}</span></div>
        `);
    },

    createHostnameCard(data) {
        return this.createCard('globe', 'Hostname / Reverse DNS', `
            <div class="data-row"><span class="label">Hostname:</span> <span class="value">${data.hostname}</span></div>
            <div class="data-row"><span class="label">Reverse DNS:</span> <span class="value">${data.reverseDns}</span></div>
        `);
    },

    createASNCard(data) {
        return this.createCard('network', 'ASN & ISP', `
            <div class="data-row"><span class="label">ASN:</span> <span class="value">${data.asn}</span></div>
            <div class="data-row"><span class="label">ISP:</span> <span class="value">${data.isp}</span></div>
        `);
    },

    createGeolocationCard(data) {
        return this.createCard('map-pin', 'Geolocation (Educational)', `
            <div class="data-row"><span class="label">Region:</span> <span class="value">${data.region}</span></div>
            <div class="data-row note"><span class="value">${data.geoNote}</span></div>
        `);
    },

    createSecurityCard(data) {
        // Parse open ports and add educational tooltips
        const ports = data.openPorts.split(',').map(p => p.trim());
        const portExplanations = {
            '22': 'SSH - Secure Shell for remote administration',
            '80': 'HTTP - Unencrypted web traffic (vulnerable to interception)',
            '443': 'HTTPS - Encrypted web traffic (secure)',
            '21': 'FTP - File Transfer Protocol (often insecure)',
            '3306': 'MySQL - Database server (common attack target)',
            '5432': 'PostgreSQL - Database server',
            '135': 'RPC - Windows Remote Procedure Call',
            '139': 'NetBIOS - Windows file sharing',
            '445': 'SMB - Server Message Block (EternalBlue vulnerability)',
            '3389': 'RDP - Remote Desktop Protocol',
            '514': 'Syslog - System logging',
            '9200': 'Elasticsearch - Search engine',
            '5601': 'Kibana - Data visualization'
        };

        const portHTML = ports.map(port => {
            const explanation = portExplanations[port] || 'Service port';
            return `<span class="info-tooltip" data-tooltip="${explanation}">${port}</span>`;
        }).join(', ');

        return this.createCard('shield', 'Security Notes', `
            <div class="data-row"><span class="label">Open Ports:</span> <span class="value">${portHTML}</span></div>
            <div class="data-row"><span class="label">Public Access:</span> <span class="value blocked">${data.publicAccess}</span></div>
            <div class="data-row"><span class="label">Intent:</span> <span class="value">${data.intent}</span></div>
            ${data.advisory ? `<div class="advisory-note">💡 ${data.advisory}</div>` : ''}
            ${data.cve ? `<div class="advisory-badge">⚠️ Contains ${data.cve} - Research this vulnerability!</div>` : ''}
        `);
    },

    createHistoryCard(data) {
        const lastQuery = this.queryHistory.filter(q => q.ip === data.ip && q.allowed).slice(-1)[0];
        const queryCount = this.queryHistory.filter(q => q.ip === data.ip && q.allowed).length;

        return this.createCard('clock', 'Historical Log', `
            <div class="data-row"><span class="label">Total Queries:</span> <span class="value">${queryCount}</span></div>
            <div class="data-row"><span class="label">Last Query:</span> <span class="value">${lastQuery ? new Date(lastQuery.timestamp).toLocaleString() : 'First query'}</span></div>
        `);
    },

    createCard(icon, title, content) {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
            <div class="card-header">
                <i class="fas fa-${icon} card-icon"></i>
                <h3 class="card-title">${title}</h3>
            </div>
            <div class="card-content">
                ${content}
            </div>
        `;
        return card;
    },

    // HOLOGRAM ANIMATIONS
    animateHologram(ip) {
        const hologram = document.getElementById('hologram-area');
        hologram.classList.add('building');

        setTimeout(() => {
            hologram.classList.remove('building');
            hologram.classList.add('active');

            const pin = document.getElementById('hologram-pin');
            pin.style.display = 'block';
            pin.classList.add('drop');
        }, 350);
    },

    pulseHologram() {
        const pin = document.getElementById('hologram-pin');
        pin.classList.add('pulse');
        setTimeout(() => pin.classList.remove('pulse'), 1000);
    },

    // MODALS
    showBlockedModal(ip) {
        const modal = document.getElementById('blocked-modal');
        const ipSpan = document.getElementById('blocked-ip');
        ipSpan.textContent = ip;

        modal.style.display = 'flex';
        modal.classList.add('show');

        setTimeout(() => {
            document.getElementById('modal-preset-btn').focus();
        }, 300);
    },

    closeBlockedModal() {
        const modal = document.getElementById('blocked-modal');
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 250);
    },

    // ACTIONS
    copySummary() {
        const ip = document.getElementById('ip-input').value.trim();
        const nodeData = this.labData.nodes[ip];

        if (!nodeData) {
            this.showToast('No data to copy', 'error');
            return;
        }

        const summary = this.generateTextSummary(nodeData);

        navigator.clipboard.writeText(summary).then(() => {
            this.showToast('Summary copied to clipboard', 'success');
        }).catch(() => {
            this.showToast('Failed to copy', 'error');
        });
    },

    generateTextSummary(data) {
        const traceText = this.currentTraceLog
            ? this.currentTraceLog.map(entry => `${entry.time} ${entry.message}`).join('\n')
            : 'No trace data available';

        return `IP TRACKER SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IP Summary
IP: ${data.ip} — Type: ${data.type} — Status: ${data.status}

Node Role
Role: ${data.role}
OS: ${data.os}
Hostname: ${data.hostname}

ASN & ISP
ASN: ${data.asn}
ISP: ${data.isp}

Geolocation (lab)
Region: ${data.region}
Geo NOTE: ${data.geoNote}

Security Notes
Open Ports: ${data.openPorts}
Public Access: ${data.publicAccess}
Intent: ${data.intent}
${data.advisory ? 'Advisory: ' + data.advisory : ''}

Trace
${traceText}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Generated by Valora IP Tracker (Lab-Only Tool)`;
    },

    saveToNotebook() {
        const ip = document.getElementById('ip-input').value.trim();
        const nodeData = this.labData.nodes[ip];

        if (!nodeData) {
            this.showToast('No data to save', 'error');
            return;
        }

        const entry = {
            timestamp: Date.now(),
            date: new Date().toISOString(),
            ip: ip,
            data: nodeData,
            trace: this.currentTraceLog
        };

        let notebook = [];
        const saved = localStorage.getItem('valora_notebook_iptracker');
        if (saved) {
            try {
                notebook = JSON.parse(saved);
            } catch (e) {
                notebook = [];
            }
        }

        notebook.push(entry);
        localStorage.setItem('valora_notebook_iptracker', JSON.stringify(notebook));

        this.showToast('Saved to Notebook — check your training log.', 'success');
    },

    toggleTraceDetails() {
        const panel = document.getElementById('trace-details-panel');
        const toggle = document.getElementById('trace-details-toggle');

        if (panel.classList.contains('expanded')) {
            panel.classList.remove('expanded');
            toggle.textContent = 'View Trace Details ▼';
        } else {
            panel.classList.add('expanded');
            toggle.textContent = 'Hide Trace Details ▲';
            this.renderTraceDetails();
        }
    },

    renderTraceDetails() {
        const content = document.getElementById('trace-content');
        if (!this.currentTraceLog) {
            content.textContent = 'No trace data available';
            return;
        }

        content.innerHTML = this.currentTraceLog.map(entry =>
            `<div class="trace-line">${entry.time} – ${entry.message}</div>`
        ).join('');
    },

    // UI HELPERS
    setStatus(message, type) {
        const status = document.getElementById('status-text');
        status.textContent = message;
        status.className = `status-${type}`;
    },

    showToast(message, type) {
        document.querySelectorAll('.toast').forEach(t => t.remove());

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    showError(message) {
        this.showToast(message, 'error');
    },

    clearResults() {
        const container = document.getElementById('results-container');
        const cards = container.querySelectorAll('.result-card');

        cards.forEach((card, i) => {
            setTimeout(() => {
                card.classList.remove('visible');
            }, i * 50);
        });

        setTimeout(() => {
            container.innerHTML = '';
            container.style.display = 'none';
        }, cards.length * 50 + 300);

        const hologram = document.getElementById('hologram-area');
        hologram.classList.remove('active', 'building');

        const pin = document.getElementById('hologram-pin');
        pin.style.display = 'none';
        pin.classList.remove('drop', 'pulse');

        this.currentTraceLog = null;

        const tracePanel = document.getElementById('trace-details-panel');
        if (tracePanel) tracePanel.classList.remove('expanded');
        const traceToggle = document.getElementById('trace-details-toggle');
        if (traceToggle) traceToggle.textContent = 'View Trace Details ▼';
    },

    reset() {
        document.getElementById('ip-input').value = '';
        document.getElementById('preset-select').value = '';
        this.clearResults();
        this.setStatus('Lab-only queries. Unauthorized targets blocked.', 'idle');
        document.getElementById('ip-input').focus();
    },

    closePanel() {
        window.location.href = '../cyber_training_dashboard.html';
    },

    showHelp() {
        const modal = document.getElementById('help-modal');
        if (modal) {
            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('show'), 10);
        }
    },

    // SOUND EFFECTS
    playPingSFX() {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.3);
    },

    // UTILITIES
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    getElapsed(startTime) {
        const elapsed = Date.now() - startTime;
        return `00:${String(Math.floor(elapsed / 1000)).padStart(2, '0')}.${String(elapsed % 1000).padStart(3, '0')}`;
    }
};

// GLOBAL FUNCTIONS
async function openIPTracker() {
    const panel = document.getElementById('ip-tracker-panel');
    panel.style.display = 'flex';
    setTimeout(() => panel.classList.add('show'), 10);
    await IPTracker.init();
}

function closeBlockedModal() {
    IPTracker.closeBlockedModal();
}

function choosePresetFromModal() {
    IPTracker.closeBlockedModal();
    document.getElementById('preset-select').focus();
}

// ==========================================
// NOTEBOOK FUNCTIONS
// ==========================================

function openNotebook() {
    const modal = document.getElementById('notebook-modal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
    loadNotebookEntries();
}

function closeNotebook() {
    const modal = document.getElementById('notebook-modal');
    modal.classList.remove('show');
    setTimeout(() => modal.style.display = 'none', 300);
}

function loadNotebookEntries() {
    const saved = localStorage.getItem('valora_notebook_iptracker');
    let notebook = [];

    if (saved) {
        try {
            notebook = JSON.parse(saved);
        } catch (e) {
            notebook = [];
        }
    }

    const tbody = document.getElementById('notebook-tbody');
    const countEl = document.getElementById('notebook-count');

    if (countEl) countEl.textContent = `${notebook.length} ${notebook.length === 1 ? 'entry' : 'entries'}`;

    if (notebook.length === 0) {
        if (tbody) tbody.innerHTML = '<tr><td colspan="5" class="notebook-empty">No tracking logs saved yet. Click "Save to Notebook" after tracking an IP.</td></tr>';
        return;
    }

    // Sort by timestamp (newest first)
    notebook.sort((a, b) => b.timestamp - a.timestamp);

    if (tbody) {
        tbody.innerHTML = notebook.map((entry, index) => {
            const date = new Date(entry.timestamp);
            const dateStr = date.toLocaleString();
            const statusClass = entry.data.status === 'Online' ? 'online' : 'offline';

            return `
                <tr>
                    <td>${dateStr}</td>
                    <td><code>${entry.ip}</code></td>
                    <td>${entry.data.role || 'Unknown'}</td>
                    <td><span class="status-badge ${statusClass}">${entry.data.status || 'Unknown'}</span></td>
                    <td>
                        <button class="notebook-entry-btn" onclick="viewEntry(${index})" title="View details">
                            <i class="fas fa-eye"></i> View
                        </button>
                        <button class="notebook-entry-btn delete" onclick="deleteEntry(${index})" title="Delete entry">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }
}

function viewEntry(index) {
    const saved = localStorage.getItem('valora_notebook_iptracker');
    if (!saved) return;

    try {
        const notebook = JSON.parse(saved);
        notebook.sort((a, b) => b.timestamp - a.timestamp);
        const entry = notebook[index];

        if (entry) {
            closeNotebook();
            document.getElementById('ip-input').value = entry.ip;
            IPTracker.handleTrack();
        }
    } catch (e) {
        console.error('Error viewing entry:', e);
    }
}

function deleteEntry(index) {
    if (!confirm('Delete this tracking log entry?')) return;

    const saved = localStorage.getItem('valora_notebook_iptracker');
    if (!saved) return;

    try {
        let notebook = JSON.parse(saved);
        notebook.sort((a, b) => b.timestamp - a.timestamp);
        notebook.splice(index, 1);
        localStorage.setItem('valora_notebook_iptracker', JSON.stringify(notebook));
        loadNotebookEntries();
        IPTracker.showToast('Entry deleted', 'success');
    } catch (e) {
        console.error('Error deleting entry:', e);
        IPTracker.showToast('Failed to delete entry', 'error');
    }
}

function exportNotebook() {
    const saved = localStorage.getItem('valora_notebook_iptracker');
    if (!saved) {
        IPTracker.showToast('No data to export', 'error');
        return;
    }

    try {
        const notebook = JSON.parse(saved);
        const dataStr = JSON.stringify(notebook, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `valora-ip-tracker-notebook-${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
        IPTracker.showToast('Notebook exported successfully', 'success');
    } catch (e) {
        console.error('Error exporting:', e);
        IPTracker.showToast('Failed to export notebook', 'error');
    }
}

function clearNotebook() {
    if (!confirm('Are you sure you want to clear ALL tracking logs? This cannot be undone.')) return;

    localStorage.removeItem('valora_notebook_iptracker');
    loadNotebookEntries();
    IPTracker.showToast('Notebook cleared', 'success');
}

function closeHelpModal() {
    const modal = document.getElementById('help-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.style.display = 'none', 300);
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    IPTracker.init();
});
