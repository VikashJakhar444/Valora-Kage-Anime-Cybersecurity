/**
 * VALORA KAGE - Audio Control UI
 * Mute/Unmute Toggle Button
 */

(function () {
    'use strict';

    // Wait for DOM and soundManager to be ready
    function initAudioControl() {
        if (!window.soundManager) {
            console.warn('Sound Manager not loaded, retrying...');
            setTimeout(initAudioControl, 100);
            return;
        }

        createMuteButton();
    }

    function createMuteButton() {
        // Create button container
        const button = document.createElement('button');
        button.id = 'audioControlBtn';
        button.className = 'audio-control-btn';
        button.setAttribute('aria-label', 'Toggle audio mute');
        button.setAttribute('title', 'Toggle audio');

        // Add SVG icons
        button.innerHTML = `
            <svg class="icon-unmuted" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M15.54 8.46C16.4774 9.39764 17.0039 10.6692 17.0039 11.995C17.0039 13.3208 16.4774 14.5924 15.54 15.53" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg class="icon-muted" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="23" y1="9" x2="17" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="17" y1="9" x2="23" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;

        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .audio-control-btn {
                position: fixed;
                top: 2rem;
                right: 2rem;
                width: 50px;
                height: 50px;
                background: rgba(0, 0, 0, 0.8);
                border: 2px solid #C9A961;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                transition: all 0.3s ease;
                backdrop-filter: blur(10px);
                box-shadow: 0 4px 15px rgba(201, 169, 97, 0.3);
            }

            .audio-control-btn:hover {
                background: rgba(201, 169, 97, 0.2);
                border-color: #C9A961;
                box-shadow: 0 6px 20px rgba(201, 169, 97, 0.5);
                transform: translateY(-2px);
            }

            .audio-control-btn:active {
                transform: translateY(0);
            }

            .audio-control-btn svg {
                width: 24px;
                height: 24px;
                color: #C9A961;
                transition: all 0.3s ease;
            }

            .audio-control-btn .icon-muted {
                display: none;
            }

            .audio-control-btn.muted .icon-unmuted {
                display: none;
            }

            .audio-control-btn.muted .icon-muted {
                display: block;
            }

            .audio-control-btn.muted {
                border-color: #ff6b6b;
            }

            .audio-control-btn.muted svg {
                color: #ff6b6b;
            }

            /* Mobile responsive */
            @media (max-width: 768px) {
                .audio-control-btn {
                    top: 1rem;
                    right: 1rem;
                    width: 45px;
                    height: 45px;
                }

                .audio-control-btn svg {
                    width: 20px;
                    height: 20px;
                }
            }

            /* Pulse animation for unmute prompt */
            @keyframes pulse {
                0%, 100% {
                    box-shadow: 0 4px 15px rgba(201, 169, 97, 0.3);
                }
                50% {
                    box-shadow: 0 4px 25px rgba(201, 169, 97, 0.6);
                }
            }
        `;

        // Add click handler
        button.addEventListener('click', () => {
            const isMuted = window.soundManager.toggleMute();
            button.classList.toggle('muted', isMuted);

            // Visual feedback
            button.style.transform = 'scale(0.9)';
            setTimeout(() => {
                button.style.transform = '';
            }, 100);
        });

        // Set initial state
        if (window.soundManager.isMuted) {
            button.classList.add('muted');
        }

        // Add to page
        document.head.appendChild(style);
        document.body.appendChild(button);

        console.log('🎛️ Audio control button created');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAudioControl);
    } else {
        initAudioControl();
    }
})();
