# VALORA ACADEMY - AUDIO SYSTEM MANUAL
**Version:** 2.0  
**Last Updated:** 2025-11-28  
**Status:** Production Ready

---

## 📋 TABLE OF CONTENTS
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Sound Files Inventory](#sound-files-inventory)
4. [Implementation Guide](#implementation-guide)
5. [API Reference](#api-reference)
6. [Page-Specific Usage](#page-specific-usage)
7. [Troubleshooting](#troubleshooting)

---

## 🎵 OVERVIEW

The Valora Academy audio system provides a centralized, iframe-compatible sound management solution with support for:
- **Primary Background Music (BGM)** - Main theme music
- **Ambient Background Music** - Environmental sounds (wind)
- **Sound Effects (SFX)** - User interaction feedback
- **Volume Control** - Independent volume levels
- **Page Context Management** - Seamless transitions

---

## 🏗️ ARCHITECTURE

### System Design
```
cyber.html (Parent Window)
    ├── soundManager.js (Core Engine)
    ├── audioControl.js (UI Controls)
    └── Child Pages (iframes)
        ├── hook.html
        ├── path.html
        ├── cyber_initiation_hall.html
        ├── cyber_training_dashboard.html
        └── theory-module-1.html
```

### Communication Pattern
- **Parent:** `window.soundManager`
- **Children:** `window.parent.soundManager`

---

## 📦 SOUND FILES INVENTORY

### Location: `/music/`

| File | Type | Size | Usage | Volume |
|------|------|------|-------|--------|
| `firstpageaudio.mp3` | Primary BGM | 7.5 MB | All pages | 30% |
| `wind-flow.mp3` | Ambient BGM | 9.6 MB | All except hook.html | 70% |
| `sword-swipe.mp3` | SFX | 70 KB | hook.html transition | 100% |
| `metallic_thump.mp3` | SFX | 48 KB | Card clicks | 100% |
| `deep_heartbeat.mp3` | SFX | 71 KB | Initiation drama | 100% |
| `digital_unlock_sfx.mp3` | SFX | 21 KB | UI interactions | 100% |
| `page_flip.mp3` | SFX | 38 KB | Theory navigation | 100% |
| `section_unlock.mp3` | SFX | 154 KB | Achievements | 100% |

**Total:** 8 files, **17.3 MB**  
**Status:** All files actively used ✅

---

## 🛠️ IMPLEMENTATION GUIDE

### 1. Initialization (cyber.html)

```javascript
// In cyber.html enterSite() function
function enterSite() {
    if (window.soundManager) {
        // Set page context
        window.soundManager.setCurrentPage('cyber');
        
        // Start primary BGM
        window.soundManager.playPrimaryBGM('music/firstpageaudio.mp3', 0.3);
        
        // Start ambient wind sound
        window.soundManager.playAmbientBGM('music/wind-flow.mp3', true, 0.7);
        
        // Preload all SFX
        window.soundManager.preloadSFX({
            'page_flip': 'music/page_flip.mp3',
            'section_unlock': 'music/section_unlock.mp3',
            'success': 'music/section_unlock.mp3',
            'ui_click': 'music/digital_unlock_sfx.mp3',
            'sword_slash': 'music/sword-swipe.mp3',
            'card_click': 'music/metallic_thump.mp3',
            'heartbeat': 'music/deep_heartbeat.mp3'
        });
    }
}
```

### 2. Child Page Implementation

```javascript
// In any child page (iframe)
document.addEventListener('DOMContentLoaded', () => {
    // Start wind ambient sound (if needed)
    if (window.parent && window.parent.soundManager) {
        window.parent.soundManager.playAmbientBGM('music/wind-flow.mp3', true, 0.7);
    }
});

// Play SFX on user interaction
button.addEventListener('click', () => {
    if (window.parent && window.parent.soundManager) {
        window.parent.soundManager.playSFX('ui_click');
    }
    // Your button logic here
});
```

---

## 📚 API REFERENCE

### Core Methods

#### `playPrimaryBGM(src, volume)`
Plays the main background music.
```javascript
window.soundManager.playPrimaryBGM('music/firstpageaudio.mp3', 0.3);
```
- **src:** Path to audio file
- **volume:** 0.0 to 1.0 (default: 0.3)

#### `playAmbientBGM(src, loop, volume)`
Plays ambient background sound.
```javascript
window.parent.soundManager.playAmbientBGM('music/wind-flow.mp3', true, 0.7);
```
- **src:** Path to audio file
- **loop:** Boolean (default: true)
- **volume:** 0.0 to 1.0 (default: 0.7)

#### `playSFX(name)`
Plays a preloaded sound effect.
```javascript
window.parent.soundManager.playSFX('ui_click');
```
- **name:** SFX identifier from preloadSFX

#### `preloadSFX(soundMap)`
Preloads sound effects for instant playback.
```javascript
window.soundManager.preloadSFX({
    'ui_click': 'music/digital_unlock_sfx.mp3',
    'success': 'music/section_unlock.mp3'
});
```

#### `setCurrentPage(pageName)`
Sets the current page context.
```javascript
window.soundManager.setCurrentPage('theory-module-1');
```

---

## 🎯 PAGE-SPECIFIC USAGE

### cyber.html (Entry Point)
```javascript
✓ Initializes soundManager
✓ Plays primary BGM (0.3 volume)
✓ Plays wind ambient (0.7 volume)
✓ Preloads all SFX
```

### hook.html (Landing Page)
```javascript
✓ No wind sound (intentional)
✓ Plays sword_slash on "BEGIN YOUR JOURNEY"
```

### path.html (Path Selection)
```javascript
✓ Wind ambient (0.7 volume)
✓ Plays card_click on "BEGIN CYBER QUEST"
✓ Fades down primary BGM
```

### cyber_initiation_hall.html
```javascript
✓ Wind ambient (0.7 volume)
✓ Plays card_click on level selection
✓ Plays heartbeat on initiation message
```

### cyber_training_dashboard.html
```javascript
✓ Wind ambient (0.7 volume)
✓ Plays ui_click on "View Theory" button
```

### theory-module-1.html
```javascript
✓ Wind ambient (0.7 volume)
✓ Plays page_flip on sidebar navigation
✓ Plays success + section_unlock on "Mark as Learned"
```

---

## 🔧 TROUBLESHOOTING

### Sound Not Playing

**Check:**
1. ✅ Using `window.parent.soundManager` in iframes
2. ✅ Using `window.soundManager` only in cyber.html
3. ✅ SFX is preloaded in cyber.html
4. ✅ File path is correct (`music/filename.mp3`)

**Example Fix:**
```javascript
// ❌ Wrong (in iframe)
window.soundManager.playSFX('ui_click');

// ✅ Correct (in iframe)
window.parent.soundManager.playSFX('ui_click');
```

### Volume Issues

**Standard Volumes:**
- Primary BGM: `0.3` (30%)
- Ambient BGM: `0.7` (70%)
- SFX: `1.0` (100%)

**Example:**
```javascript
// Correct wind volume
window.parent.soundManager.playAmbientBGM('music/wind-flow.mp3', true, 0.7);
```

### Missing SFX

**Ensure SFX is preloaded in cyber.html:**
```javascript
window.soundManager.preloadSFX({
    'your_sfx_name': 'music/your-file.mp3'
});
```

---

## ✅ BEST PRACTICES

1. **Always check for soundManager existence:**
   ```javascript
   if (window.parent && window.parent.soundManager) {
       window.parent.soundManager.playSFX('ui_click');
   }
   ```

2. **Use consistent volume levels:**
   - Primary BGM: 0.3
   - Ambient: 0.7
   - SFX: 1.0 (default)

3. **Preload all SFX in cyber.html** for instant playback

4. **Use descriptive SFX names:**
   - `ui_click`, `page_flip`, `success`, etc.

5. **Add sound delays for navigation:**
   ```javascript
   button.addEventListener('click', (e) => {
       e.preventDefault();
       window.parent.soundManager.playSFX('ui_click');
       setTimeout(() => {
           window.location.href = 'next-page.html';
       }, 150);
   });
   ```

---

## 📊 SYSTEM STATUS

**Current Version:** 2.0  
**Status:** ✅ Production Ready  
**Last Updated:** 2025-11-28  
**Sound Files:** 8/8 Active  
**Implementation:** Complete  

---

## 🎓 QUICK REFERENCE

### Common Patterns

**Play Click Sound:**
```javascript
if (window.parent && window.parent.soundManager) {
    window.parent.soundManager.playSFX('ui_click');
}
```

**Start Wind Sound:**
```javascript
if (window.parent && window.parent.soundManager) {
    window.parent.soundManager.playAmbientBGM('music/wind-flow.mp3', true, 0.7);
}
```

**Play Achievement Sound:**
```javascript
if (window.parent && window.parent.soundManager) {
    window.parent.soundManager.playSFX('success');
    window.parent.soundManager.playSFX('section_unlock');
}
```

---

**For technical support or questions, refer to the soundManager.js source code.**
