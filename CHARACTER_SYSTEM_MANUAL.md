# VALORA ACADEMY - CHARACTER SYSTEM MANUAL
**Version:** 2.0  
**Last Updated:** 2025-11-28  
**Status:** Production Ready

---

## 📋 TABLE OF CONTENTS
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Character Selection Flow](#character-selection-flow)
4. [Data Storage](#data-storage)
5. [Implementation Guide](#implementation-guide)
6. [API Reference](#api-reference)
7. [Troubleshooting](#troubleshooting)

---

## 🎭 OVERVIEW

The Valora Academy character system manages user identity and progression through:
- **Name Selection** - User chooses their cyber warrior name
- **Difficulty Level** - Novice, Warrior, or Shadow
- **Persistent Storage** - localStorage for session persistence
- **Cross-Page Access** - Available throughout the application

---

## 🏗️ ARCHITECTURE

### System Components
```
Character System
├── characterManager.js (Core Logic)
├── character.css (Styling)
└── Pages
    ├── hook.html (Name Input)
    ├── cyber_initiation_hall.html (Level Selection)
    └── All other pages (Display)
```

### Data Flow
```
hook.html (Input Name)
    ↓
localStorage.setItem('cyberName')
    ↓
cyber_initiation_hall.html (Select Level)
    ↓
localStorage.setItem('cyberLevel')
    ↓
All Pages (Read & Display)
```

---

## 🎯 CHARACTER SELECTION FLOW

### Step 1: Name Selection (hook.html)

**User Journey:**
1. User lands on hook.html
2. Enters their cyber warrior name
3. Clicks "BEGIN YOUR JOURNEY"
4. Name saved to localStorage
5. Redirected to path.html

**Code:**
```javascript
const nameInput = document.getElementById('cyberNameInput');
const beginButton = document.getElementById('beginJourney');

beginButton.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name) {
        localStorage.setItem('cyberName', name);
        // Play sound effect
        if (window.parent && window.parent.soundManager) {
            window.parent.soundManager.playSFX('sword_slash');
        }
        // Navigate
        setTimeout(() => {
            window.location.href = 'path.html';
        }, 500);
    }
});
```

### Step 2: Level Selection (cyber_initiation_hall.html)

**Difficulty Levels:**

| Level | Description | XP Multiplier | Recommended For |
|-------|-------------|---------------|-----------------|
| **Novice** | Beginner-friendly | 1.0x | New to cybersecurity |
| **Warrior** | Balanced challenge | 1.5x | Some experience |
| **Shadow** | Expert mode | 2.0x | Advanced users |

**Code:**
```javascript
const levelCards = document.querySelectorAll('.character-card');

levelCards.forEach(card => {
    card.addEventListener('click', () => {
        const level = card.dataset.level; // 'Novice', 'Warrior', 'Shadow'
        localStorage.setItem('cyberLevel', level);
        
        // Play sound
        if (window.parent && window.parent.soundManager) {
            window.parent.soundManager.playSFX('card_click');
        }
        
        // Show initiation message
        showInitiationMessage(level);
    });
});
```

---

## 💾 DATA STORAGE

### localStorage Keys

| Key | Type | Example | Set By | Used By |
|-----|------|---------|--------|---------|
| `cyberName` | String | "ShadowHunter" | hook.html | All pages |
| `cyberLevel` | String | "Warrior" | cyber_initiation_hall.html | All pages |
| `completedSections_module1` | Array | ["1","2","3"] | theory-module-1.html | theory-module-1.html |

### Data Persistence

**Storage:**
```javascript
// Save
localStorage.setItem('cyberName', 'ShadowHunter');
localStorage.setItem('cyberLevel', 'Warrior');

// Read
const name = localStorage.getItem('cyberName') || 'Warrior';
const level = localStorage.getItem('cyberLevel') || 'Novice';

// Clear (logout)
localStorage.removeItem('cyberName');
localStorage.removeItem('cyberLevel');
```

---

## 🛠️ IMPLEMENTATION GUIDE

### Display User Info on Any Page

```javascript
document.addEventListener('DOMContentLoaded', () => {
    // Get user data
    const userName = localStorage.getItem('cyberName') || 'Warrior';
    const userLevel = localStorage.getItem('cyberLevel') || 'Novice';
    
    // Display in UI
    document.getElementById('displayCyberName').textContent = userName;
    document.getElementById('displayRank').textContent = userLevel;
});
```

### Example: cyber_training_dashboard.html

```html
<header class="status-strip">
    <div class="profile-section">
        <div class="cyber-name" id="displayCyberName">WARRIOR</div>
        <div class="rank-badge" id="displayRank">NOVICE</div>
        <div class="level-info">LVL: 01</div>
    </div>
</header>
```

```javascript
// Initialize
const userName = localStorage.getItem('cyberName') || 'Warrior';
const userLevel = localStorage.getItem('cyberLevel') || 'Novice';

document.getElementById('displayCyberName').textContent = userName;
document.getElementById('displayRank').textContent = userLevel;
```

---

## 📚 API REFERENCE

### Character Manager Methods

#### `setCharacterName(name)`
Stores the user's chosen name.
```javascript
localStorage.setItem('cyberName', name);
```

#### `getCharacterName()`
Retrieves the user's name with fallback.
```javascript
const name = localStorage.getItem('cyberName') || 'Warrior';
```

#### `setCharacterLevel(level)`
Stores the difficulty level.
```javascript
localStorage.setItem('cyberLevel', level);
```

#### `getCharacterLevel()`
Retrieves the difficulty level with fallback.
```javascript
const level = localStorage.getItem('cyberLevel') || 'Novice';
```

#### `clearCharacterData()`
Clears all character data (logout).
```javascript
localStorage.removeItem('cyberName');
localStorage.removeItem('cyberLevel');
localStorage.removeItem('completedSections_module1');
```

---

## 🎨 STYLING GUIDE

### Character Display Elements

**CSS Classes:**
```css
.cyber-name {
    /* User's chosen name */
    font-size: 1.2rem;
    color: #C9A961;
    font-weight: 700;
    text-transform: uppercase;
}

.rank-badge {
    /* Difficulty level badge */
    background: rgba(201, 169, 97, 0.2);
    border: 1px solid #C9A961;
    padding: 0.25rem 0.75rem;
    font-size: 0.75rem;
    text-transform: uppercase;
}

.level-info {
    /* Experience level */
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
}
```

### Level-Specific Colors

```css
/* Novice - Green */
.rank-badge.novice {
    border-color: #4CAF50;
    color: #4CAF50;
}

/* Warrior - Gold */
.rank-badge.warrior {
    border-color: #C9A961;
    color: #C9A961;
}

/* Shadow - Purple */
.rank-badge.shadow {
    border-color: #9C27B0;
    color: #9C27B0;
}
```

---

## 🎯 PAGE-SPECIFIC IMPLEMENTATION

### hook.html (Name Input)
```javascript
✓ Input field for cyber name
✓ Validation (min 3 characters)
✓ Save to localStorage
✓ Play sword_slash SFX
✓ Navigate to path.html
```

### cyber_initiation_hall.html (Level Selection)
```javascript
✓ Display 3 difficulty cards
✓ Show character name from localStorage
✓ Save selected level
✓ Play card_click + heartbeat SFX
✓ Show initiation message
✓ Navigate to cyber_training_dashboard.html
```

### cyber_training_dashboard.html (Display)
```javascript
✓ Show cyber name in header
✓ Show rank badge
✓ Display level info
✓ Show XP progress bar
```

### theory-module-1.html (Progress Tracking)
```javascript
✓ Track completed sections
✓ Save to localStorage
✓ Progressive unlocking
✓ XP notifications
```

---

## 🔧 TROUBLESHOOTING

### Name Not Displaying

**Check:**
1. ✅ Name was saved in hook.html
2. ✅ Using correct localStorage key: `cyberName`
3. ✅ Element ID matches: `displayCyberName`
4. ✅ Fallback value is set

**Example Fix:**
```javascript
// ❌ Wrong
const name = localStorage.getItem('userName');

// ✅ Correct
const name = localStorage.getItem('cyberName') || 'Warrior';
```

### Level Not Saving

**Check:**
1. ✅ Click event is firing
2. ✅ Using correct key: `cyberLevel`
3. ✅ Value is one of: 'Novice', 'Warrior', 'Shadow'

**Example:**
```javascript
// Correct implementation
card.addEventListener('click', () => {
    const level = card.dataset.level;
    console.log('Saving level:', level); // Debug
    localStorage.setItem('cyberLevel', level);
});
```

### Data Persisting Across Sessions

**This is expected behavior!** localStorage persists until:
- User clears browser data
- You explicitly call `localStorage.clear()`
- User uses incognito/private mode

**To reset for testing:**
```javascript
// Clear all character data
localStorage.removeItem('cyberName');
localStorage.removeItem('cyberLevel');
localStorage.removeItem('completedSections_module1');
```

---

## ✅ BEST PRACTICES

1. **Always provide fallback values:**
   ```javascript
   const name = localStorage.getItem('cyberName') || 'Warrior';
   ```

2. **Validate input before saving:**
   ```javascript
   const name = nameInput.value.trim();
   if (name.length >= 3) {
       localStorage.setItem('cyberName', name);
   }
   ```

3. **Use consistent key names:**
   - `cyberName` (not userName, name, etc.)
   - `cyberLevel` (not level, difficulty, etc.)

4. **Display user info on every page:**
   ```javascript
   // In DOMContentLoaded
   document.getElementById('displayCyberName').textContent = 
       localStorage.getItem('cyberName') || 'Warrior';
   ```

5. **Capitalize level names consistently:**
   - ✅ 'Novice', 'Warrior', 'Shadow'
   - ❌ 'novice', 'WARRIOR', 'shadow'

---

## 📊 SYSTEM STATUS

**Current Version:** 2.0  
**Status:** ✅ Production Ready  
**Last Updated:** 2025-11-28  
**Storage Keys:** 3 active  
**Implementation:** Complete  

---

## 🎓 QUICK REFERENCE

### Common Patterns

**Get User Name:**
```javascript
const userName = localStorage.getItem('cyberName') || 'Warrior';
```

**Get User Level:**
```javascript
const userLevel = localStorage.getItem('cyberLevel') || 'Novice';
```

**Display User Info:**
```javascript
document.getElementById('displayCyberName').textContent = userName;
document.getElementById('displayRank').textContent = userLevel;
```

**Save Character Data:**
```javascript
localStorage.setItem('cyberName', 'ShadowHunter');
localStorage.setItem('cyberLevel', 'Shadow');
```

**Clear All Data:**
```javascript
localStorage.clear(); // Clears everything
// OR
localStorage.removeItem('cyberName');
localStorage.removeItem('cyberLevel');
```

---

## 🔐 SECURITY NOTES

- localStorage is **client-side only** (not sent to server)
- Data is **domain-specific** (isolated per website)
- **Not encrypted** (don't store sensitive data)
- **Persistent** (survives page reloads and browser restarts)
- **Max size:** ~5-10 MB per domain

---

**For technical support or questions, refer to the characterManager.js source code.**
