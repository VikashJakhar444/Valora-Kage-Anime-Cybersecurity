/**
 * VALORA KAGE - Sound Manager
 * Unified Audio System with Dual-Layer BGM Support
 * Handles background music layers and sound effects
 */

class SoundManager {
    constructor() {
        // Background Music Layers
        this.bgmPrimary = null;      // firstpageaudio.mp3 (permanent)
        this.bgmAmbient = null;      // wind-flow.mp3 (path onwards)
        
        // Sound Effects Library
        this.sfx = {};
        
        // State Management
        this.isMuted = false;
        this.primaryVolume = 0.3;    // 30% for cyber/hook
        this.primaryVolumeLow = 0.2; // 20% for path/initiation
        this.ambientVolume = 0.7;    // 70% for wind-flow
        this.sfxVolume = 0.5;        // 50% for sound effects
        this.initialized = false;
        
        // Current page tracking
        this.currentPage = 'cyber';  // cyber, hook, path, initiation
        
        // Load saved preferences
        this.loadPreferences();
    }

    /**
     * Initialize the sound system
     * Call this after user interaction (required for autoplay)
     */
    async init() {
        if (this.initialized) return;
        
        try {
            // Create audio context for better control
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.initialized = true;
            console.log('🎵 Sound Manager initialized');
        } catch (error) {
            console.warn('Audio context not supported:', error);
        }
    }

    /**
     * Start primary BGM (firstpageaudio.mp3)
     * This plays continuously across all pages
     */
    playPrimaryBGM(src, volume = this.primaryVolume) {
        try {
            // Stop existing primary BGM if playing
            if (this.bgmPrimary) {
                this.bgmPrimary.pause();
                this.bgmPrimary.currentTime = 0;
            }

            // Create new audio element
            this.bgmPrimary = new Audio(src);
            this.bgmPrimary.loop = true;
            this.bgmPrimary.volume = this.isMuted ? 0 : volume;

            // Play with error handling
            const playPromise = this.bgmPrimary.play();
            
            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        console.log('🎵 Primary BGM playing:', src);
                    })
                    .catch(error => {
                        console.warn('Primary BGM autoplay blocked:', error);
                        this.showUnmutePrompt();
                    });
            }
        } catch (error) {
            console.error('Error playing primary BGM:', error);
        }
    }

    /**
     * Start ambient BGM (wind-flow.mp3)
     * This plays from path.html onwards
     */
    playAmbientBGM(src, fadeIn = true) {
        try {
            // Stop existing ambient BGM if playing
            if (this.bgmAmbient) {
                this.bgmAmbient.pause();
                this.bgmAmbient.currentTime = 0;
            }

            // Create new audio element
            this.bgmAmbient = new Audio(src);
            this.bgmAmbient.loop = true;
            
            // Start at 0 if fading in, otherwise at target volume
            this.bgmAmbient.volume = fadeIn ? 0 : (this.isMuted ? 0 : this.ambientVolume);

            // Play with error handling
            const playPromise = this.bgmAmbient.play();
            
            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        console.log('🌊 Ambient BGM playing:', src);
                        
                        // Fade in if requested
                        if (fadeIn) {
                            this.fadeAmbientIn(2000); // 2 second fade in
                        }
                    })
                    .catch(error => {
                        console.warn('Ambient BGM autoplay blocked:', error);
                    });
            }
        } catch (error) {
            console.error('Error playing ambient BGM:', error);
        }
    }

    /**
     * Stop ambient BGM (when leaving path/initiation section)
     */
    stopAmbientBGM(fadeOut = true) {
        if (!this.bgmAmbient) return;

        if (fadeOut) {
            this.fadeAmbientOut(1000); // 1 second fade out
        } else {
            this.bgmAmbient.pause();
            this.bgmAmbient.currentTime = 0;
        }
    }

    /**
     * Adjust primary BGM volume (for page transitions)
     */
    setPrimaryVolume(volume) {
        this.primaryVolume = Math.max(0, Math.min(1, volume));
        if (this.bgmPrimary && !this.isMuted) {
            this.bgmPrimary.volume = this.primaryVolume;
        }
    }

    /**
     * Fade primary BGM to lower volume (for path/initiation pages)
     */
    fadePrimaryToLow(duration = 1000) {
        if (!this.bgmPrimary) return;

        const startVolume = this.bgmPrimary.volume;
        const targetVolume = this.isMuted ? 0 : this.primaryVolumeLow;
        const startTime = Date.now();

        const fade = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            this.bgmPrimary.volume = startVolume + (targetVolume - startVolume) * progress;

            if (progress < 1) {
                requestAnimationFrame(fade);
            }
        };

        fade();
    }

    /**
     * Fade primary BGM back to normal volume
     */
    fadePrimaryToNormal(duration = 1000) {
        if (!this.bgmPrimary) return;

        const startVolume = this.bgmPrimary.volume;
        const targetVolume = this.isMuted ? 0 : this.primaryVolume;
        const startTime = Date.now();

        const fade = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            this.bgmPrimary.volume = startVolume + (targetVolume - startVolume) * progress;

            if (progress < 1) {
                requestAnimationFrame(fade);
            }
        };

        fade();
    }

    /**
     * Fade in ambient BGM
     */
    fadeAmbientIn(duration = 2000) {
        if (!this.bgmAmbient) return;

        const targetVolume = this.isMuted ? 0 : this.ambientVolume;
        const startTime = Date.now();

        const fade = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            this.bgmAmbient.volume = targetVolume * progress;

            if (progress < 1) {
                requestAnimationFrame(fade);
            }
        };

        fade();
    }

    /**
     * Fade out ambient BGM
     */
    fadeAmbientOut(duration = 1000) {
        if (!this.bgmAmbient) return;

        const startVolume = this.bgmAmbient.volume;
        const startTime = Date.now();

        const fade = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            this.bgmAmbient.volume = startVolume * (1 - progress);

            if (progress < 1) {
                requestAnimationFrame(fade);
            } else {
                this.bgmAmbient.pause();
                this.bgmAmbient.currentTime = 0;
            }
        };

        fade();
    }

    /**
     * Lower both BGM layers for dramatic moments
     */
    lowerBGMForDrama(duration = 500) {
        const dramaticVolume = 0.15; // 15% for both layers

        if (this.bgmPrimary && !this.isMuted) {
            const startVolume = this.bgmPrimary.volume;
            const startTime = Date.now();

            const fade = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                this.bgmPrimary.volume = startVolume + (dramaticVolume - startVolume) * progress;

                if (progress < 1) {
                    requestAnimationFrame(fade);
                }
            };

            fade();
        }

        if (this.bgmAmbient && !this.isMuted) {
            const startVolume = this.bgmAmbient.volume;
            const startTime = Date.now();

            const fade = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                this.bgmAmbient.volume = startVolume + (dramaticVolume - startVolume) * progress;

                if (progress < 1) {
                    requestAnimationFrame(fade);
                }
            };

            fade();
        }
    }

    /**
     * Restore BGM volumes after dramatic moment
     */
    restoreBGMVolumes(duration = 1000) {
        if (this.bgmPrimary && !this.isMuted) {
            const targetVolume = this.currentPage === 'cyber' || this.currentPage === 'hook' 
                ? this.primaryVolume 
                : this.primaryVolumeLow;
            
            const startVolume = this.bgmPrimary.volume;
            const startTime = Date.now();

            const fade = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                this.bgmPrimary.volume = startVolume + (targetVolume - startVolume) * progress;

                if (progress < 1) {
                    requestAnimationFrame(fade);
                }
            };

            fade();
        }

        if (this.bgmAmbient && !this.isMuted) {
            const startVolume = this.bgmAmbient.volume;
            const targetVolume = this.ambientVolume;
            const startTime = Date.now();

            const fade = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                this.bgmAmbient.volume = startVolume + (targetVolume - startVolume) * progress;

                if (progress < 1) {
                    requestAnimationFrame(fade);
                }
            };

            fade();
        }
    }

    /**
     * Play a sound effect
     * @param {string} name - Name of the sound effect
     * @param {string} src - Path to sound file (optional if already loaded)
     */
    playSFX(name, src = null) {
        try {
            // Load sound if not cached
            if (!this.sfx[name] && src) {
                this.sfx[name] = new Audio(src);
            }

            if (this.sfx[name]) {
                // Clone audio for overlapping sounds
                const sound = this.sfx[name].cloneNode();
                sound.volume = this.isMuted ? 0 : this.sfxVolume;
                
                sound.play().catch(error => {
                    console.warn(`SFX ${name} blocked:`, error);
                });

                // Cleanup after playing
                sound.addEventListener('ended', () => {
                    sound.remove();
                });
            }
        } catch (error) {
            console.error(`Error playing SFX ${name}:`, error);
        }
    }

    /**
     * Preload sound effects for instant playback
     * @param {Object} sounds - Object with {name: src} pairs
     */
    preloadSFX(sounds) {
        Object.entries(sounds).forEach(([name, src]) => {
            try {
                this.sfx[name] = new Audio(src);
                this.sfx[name].preload = 'auto';
                this.sfx[name].volume = this.sfxVolume;
            } catch (error) {
                console.warn(`Failed to preload ${name}:`, error);
            }
        });
        console.log('🔊 SFX preloaded:', Object.keys(sounds).length);
    }

    /**
     * Toggle mute/unmute
     */
    toggleMute() {
        this.isMuted = !this.isMuted;
        
        // Update primary BGM volume
        if (this.bgmPrimary) {
            this.bgmPrimary.volume = this.isMuted ? 0 : 
                (this.currentPage === 'cyber' || this.currentPage === 'hook' ? this.primaryVolume : this.primaryVolumeLow);
        }

        // Update ambient BGM volume
        if (this.bgmAmbient) {
            this.bgmAmbient.volume = this.isMuted ? 0 : this.ambientVolume;
        }

        // Save preference
        this.savePreferences();
        
        console.log(this.isMuted ? '🔇 Muted' : '🔊 Unmuted');
        return this.isMuted;
    }

    /**
     * Set current page (for volume management)
     */
    setCurrentPage(page) {
        this.currentPage = page;
        console.log('📍 Current page:', page);
    }

    /**
     * Save audio preferences to localStorage
     */
    savePreferences() {
        try {
            localStorage.setItem('valoraAudioPrefs', JSON.stringify({
                isMuted: this.isMuted,
                primaryVolume: this.primaryVolume,
                ambientVolume: this.ambientVolume,
                sfxVolume: this.sfxVolume
            }));
        } catch (error) {
            console.warn('Could not save audio preferences:', error);
        }
    }

    /**
     * Load audio preferences from localStorage
     */
    loadPreferences() {
        try {
            const prefs = localStorage.getItem('valoraAudioPrefs');
            if (prefs) {
                const { isMuted, primaryVolume, ambientVolume, sfxVolume } = JSON.parse(prefs);
                this.isMuted = isMuted || false;
                this.primaryVolume = primaryVolume || 0.3;
                this.ambientVolume = ambientVolume || 0.7;
                this.sfxVolume = sfxVolume || 0.5;
            }
        } catch (error) {
            console.warn('Could not load audio preferences:', error);
        }
    }

    /**
     * Show unmute prompt if audio is blocked
     */
    showUnmutePrompt() {
        // Create unmute button if it doesn't exist
        if (document.getElementById('unmutePrompt')) return;

        const prompt = document.createElement('div');
        prompt.id = 'unmutePrompt';
        prompt.innerHTML = `
            <div style="
                position: fixed;
                bottom: 2rem;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(0, 0, 0, 0.9);
                border: 2px solid #C9A961;
                padding: 1rem 2rem;
                border-radius: 4px;
                z-index: 10000;
                font-family: 'Rajdhani', sans-serif;
                color: #C9A961;
                cursor: pointer;
                animation: pulse 2s infinite;
            ">
                🔊 Click to Enable Sound
            </div>
        `;

        prompt.addEventListener('click', () => {
            this.init();
            if (this.bgmPrimary) {
                this.bgmPrimary.play();
            }
            if (this.bgmAmbient) {
                this.bgmAmbient.play();
            }
            prompt.remove();
        });

        document.body.appendChild(prompt);
    }
}

// Create global instance
window.soundManager = new SoundManager();

// Initialize on first user interaction
document.addEventListener('click', () => {
    window.soundManager.init();
}, { once: true });

console.log('🎮 Sound Manager loaded (Dual-Layer BGM System)');
