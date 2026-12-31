/**
 * VALORA KAGE - GAMIFICATION SYSTEM
 * Manages XP, Levels, Achievements, and User Progression
 */

class GamificationSystem {
    constructor() {
        this.userData = this.loadUserData();
        this.achievements = this.initAchievements();
        this.motivationalMessages = this.initMessages();
    }

    // Initialize user data
    loadUserData() {
        const defaultData = {
            cyberName: localStorage.getItem('cyberName') || 'Warrior',
            rank: localStorage.getItem('cyberLevel') || 'novice',
            level: 1,
            xp: 0,
            totalXP: 0,
            lastVisit: null,
            visitStreak: 0,
            completedLessons: [],
            completedLabs: [],
            achievements: [],
            activityScore: 0
        };

        const saved = localStorage.getItem('valoraUserData');
        return saved ? { ...defaultData, ...JSON.parse(saved) } : defaultData;
    }

    // Save user data
    saveUserData() {
        localStorage.setItem('valoraUserData', JSON.stringify(this.userData));
    }

    // XP System
    getXPForLevel(level) {
        return 100 + (level - 1) * 50; // Level 1: 100 XP, Level 2: 150 XP, etc.
    }

    addXP(amount, reason = '') {
        this.userData.xp += amount;
        this.userData.totalXP += amount;
        this.userData.activityScore += amount;

        console.log(`+${amount} XP: ${reason}`);

        // Check for level up
        const xpNeeded = this.getXPForLevel(this.userData.level);
        if (this.userData.xp >= xpNeeded) {
            this.levelUp();
        }

        this.saveUserData();
        this.updateUI();
    }

    // Level Up System
    levelUp() {
        const xpNeeded = this.getXPForLevel(this.userData.level);
        this.userData.xp -= xpNeeded;
        this.userData.level++;

        // Check for rank promotion
        this.checkRankPromotion();

        // Show level up animation
        this.showLevelUpAnimation();

        this.saveUserData();
    }

    // Rank Promotion System
    checkRankPromotion() {
        const currentRank = this.userData.rank;
        let newRank = currentRank;

        if (this.userData.level >= 15 && currentRank === 'novice') {
            newRank = 'adept';
        } else if (this.userData.level >= 30 && currentRank === 'adept') {
            newRank = 'shadow';
        }

        if (newRank !== currentRank) {
            this.userData.rank = newRank;
            localStorage.setItem('cyberLevel', newRank);
            this.showPromotionEvent(newRank);
            this.unlockAchievement('rank_promotion_' + newRank);
        }
    }

    // Daily Visit System
    checkDailyVisit() {
        const today = new Date().toDateString();
        const lastVisit = this.userData.lastVisit;

        if (lastVisit !== today) {
            this.addXP(5, 'Daily Visit');
            this.userData.lastVisit = today;

            // Check streak
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            if (lastVisit === yesterday.toDateString()) {
                this.userData.visitStreak++;
            } else {
                this.userData.visitStreak = 1;
            }

            this.saveUserData();
        }
    }

    // Lesson Completion
    completeLesson(lessonId) {
        if (!this.userData.completedLessons.includes(lessonId)) {
            this.userData.completedLessons.push(lessonId);
            this.addXP(10, 'Lesson Completed');
            this.checkAchievements();
        }
    }

    // Lab Completion
    completeLab(labId) {
        if (!this.userData.completedLabs.includes(labId)) {
            this.userData.completedLabs.push(labId);
            this.addXP(25, 'Lab Completed');
            this.checkAchievements();
        }
    }

    // Achievement System
    initAchievements() {
        return {
            shadow_initiate: {
                id: 'shadow_initiate',
                name: 'Shadow Initiate',
                description: 'Complete your first lesson',
                icon: '🎓',
                unlocked: false
            },
            firewall_breaker: {
                id: 'firewall_breaker',
                name: 'Firewall Breaker',
                description: 'Complete 5 labs',
                icon: '🔥',
                unlocked: false
            },
            network_phantom: {
                id: 'network_phantom',
                name: 'Network Phantom',
                description: 'Reach Level 10',
                icon: '👻',
                unlocked: false
            },
            digital_ronin: {
                id: 'digital_ronin',
                name: 'Digital Ronin',
                description: 'Complete Module 1',
                icon: '⚔️',
                unlocked: false
            },
            rank_promotion_adept: {
                id: 'rank_promotion_adept',
                name: 'Rising Adept',
                description: 'Promoted to Adept rank',
                icon: '🌟',
                unlocked: false
            },
            rank_promotion_shadow: {
                id: 'rank_promotion_shadow',
                name: 'Shadow Master',
                description: 'Promoted to Shadow rank',
                icon: '👑',
                unlocked: false
            }
        };
    }

    checkAchievements() {
        // Shadow Initiate
        if (this.userData.completedLessons.length >= 1) {
            this.unlockAchievement('shadow_initiate');
        }

        // Firewall Breaker
        if (this.userData.completedLabs.length >= 5) {
            this.unlockAchievement('firewall_breaker');
        }

        // Network Phantom
        if (this.userData.level >= 10) {
            this.unlockAchievement('network_phantom');
        }

        // Digital Ronin
        if (this.userData.completedLessons.length >= 5 && this.userData.completedLabs.length >= 1) {
            this.unlockAchievement('digital_ronin');
        }
    }

    unlockAchievement(achievementId) {
        if (!this.userData.achievements.includes(achievementId)) {
            this.userData.achievements.push(achievementId);
            this.achievements[achievementId].unlocked = true;
            this.showAchievementUnlock(this.achievements[achievementId]);
            this.saveUserData();
        }
    }

    // Motivational Message System
    initMessages() {
        return {
            low_activity: [
                "Even the sharpest blade rusts without practice.",
                "The network waits for no one.",
                "Your enemies train while you rest.",
                "Discipline is the path to mastery."
            ],
            high_activity: [
                "The shadows acknowledge your discipline.",
                "Your skills sharpen with each session.",
                "The network bends to your will.",
                "You walk the path of the elite."
            ],
            level_up: [
                "Rank Progressing...",
                "Power Increasing...",
                "Evolution Complete."
            ],
            promotion: {
                adept: "You are no longer a Novice.",
                shadow: "You have become one with the shadows."
            }
        };
    }

    getMotivationalMessage() {
        const recentActivity = this.userData.activityScore;
        
        if (recentActivity < 50) {
            const messages = this.motivationalMessages.low_activity;
            return messages[Math.floor(Math.random() * messages.length)];
        } else {
            const messages = this.motivationalMessages.high_activity;
            return messages[Math.floor(Math.random() * messages.length)];
        }
    }

    // UI Update Methods
    updateUI() {
        // Update XP Bar
        const xpFill = document.querySelector('.xp-fill');
        const xpText = document.querySelector('.xp-text');
        const xpNeeded = this.getXPForLevel(this.userData.level);
        const xpPercent = (this.userData.xp / xpNeeded) * 100;

        if (xpFill) {
            xpFill.style.width = xpPercent + '%';
        }
        if (xpText) {
            xpText.textContent = `${this.userData.xp}/${xpNeeded} XP`;
        }

        // Update Level
        const levelInfo = document.querySelector('.level-info');
        if (levelInfo) {
            levelInfo.textContent = `LVL: ${String(this.userData.level).padStart(2, '0')}`;
        }

        // Update Rank
        const rankBadge = document.getElementById('displayRank');
        if (rankBadge) {
            rankBadge.textContent = this.userData.rank.toUpperCase();
        }
    }

    // Animation Methods
    showLevelUpAnimation() {
        const overlay = document.createElement('div');
        overlay.className = 'level-up-overlay';
        overlay.innerHTML = `
            <div class="level-up-content">
                <div class="sword-swipe"></div>
                <div class="level-up-text">
                    <div class="level-up-title">LEVEL UP!</div>
                    <div class="level-up-subtitle">${this.motivationalMessages.level_up[Math.floor(Math.random() * 3)]}</div>
                    <div class="new-level">Level ${this.userData.level}</div>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        // Play sound effect
        if (window.parent && window.parent.soundManager) {
            window.parent.soundManager.playSFX('sword_slash');
        }

        setTimeout(() => {
            overlay.remove();
        }, 3000);
    }

    showPromotionEvent(newRank) {
        const overlay = document.createElement('div');
        overlay.className = 'promotion-overlay';
        overlay.innerHTML = `
            <div class="promotion-content">
                <div class="promotion-title">RANK PROMOTION</div>
                <div class="promotion-message">${this.motivationalMessages.promotion[newRank]}</div>
                <div class="new-rank">${newRank.toUpperCase()}</div>
            </div>
        `;
        document.body.appendChild(overlay);

        // Play sound effect
        if (window.parent && window.parent.soundManager) {
            window.parent.soundManager.playSFX('heartbeat');
        }

        setTimeout(() => {
            overlay.remove();
        }, 4000);
    }

    showAchievementUnlock(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-info">
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-desc">${achievement.description}</div>
            </div>
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 500);
        }, 4000);
    }

    // Initialize on page load
    init() {
        this.checkDailyVisit();
        this.updateUI();
        
        // Display motivational message
        const messageEl = document.getElementById('motivationalMessage');
        if (messageEl) {
            messageEl.textContent = this.getMotivationalMessage();
        }

        // Decay activity score over time (reset weekly)
        const lastReset = localStorage.getItem('lastActivityReset');
        const now = Date.now();
        const weekInMs = 7 * 24 * 60 * 60 * 1000;
        
        if (!lastReset || (now - parseInt(lastReset)) > weekInMs) {
            this.userData.activityScore = 0;
            localStorage.setItem('lastActivityReset', now.toString());
            this.saveUserData();
        }
    }
}

// Export for use in dashboard
window.gamificationSystem = new GamificationSystem();
