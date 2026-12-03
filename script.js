console.log("App script loaded");

// ==========================================
// USERNAME & WELCOME UI REFRESH
// ==========================================
function refreshUIUsername() {
    const savedName = localStorage.getItem("username");
    if (!savedName) return;

    // 1. Sidebar name
    const sidebarName = document.getElementById("sidebarName");
    if (sidebarName) {
        sidebarName.textContent = savedName;
    }

    // 2. Dashboard welcome message ("Welcome, [Name]")
    const welcome = document.getElementById("welcome");
    if (welcome) {
        welcome.textContent = "Welcome, " + savedName;
    }
}

// ==========================================
// THEME APPLICATION & SYNC
// ==========================================
function applyTheme(theme) {
    if (theme === 'Dark') {
        document.documentElement.classList.add('dark-theme');
        document.body.classList.add('dark-theme');
    } else {
        document.documentElement.classList.remove('dark-theme');
        document.body.classList.remove('dark-theme');
    }
}

(function initThemeImmediately() {
    const savedTheme = localStorage.getItem('appTheme') || 'Default';
    applyTheme(savedTheme);
})();

// ==========================================
// LOGIN FORM HANDLING
// ==========================================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault(); 

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();

        localStorage.setItem("username", name);
        localStorage.setItem("email", email);

        window.location.href = "dashboard.html";
    });
}

// ==========================================
// GUIDE SEARCH
// ==========================================
const guideSearch = document.getElementById("guideSearch");
const guideCards = document.querySelectorAll(".guide-card");

function filterGuides() {
    const query = guideSearch.value.trim().toLowerCase();

    guideCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const text = card.querySelector("p").textContent.toLowerCase();

        if (title.includes(query) || text.includes(query) || query === "") {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

if (guideSearch) {
    guideSearch.addEventListener("input", filterGuides);
}

// ==========================================
// SETTINGS TAB SWITCHING & PILLS
// ==========================================
function switchTab(tabName) {
    const profileTab = document.getElementById('profile-tab');
    const appearanceTab = document.getElementById('appearance-tab');
    const tabBtns = document.querySelectorAll('.settings-nav .tab-btn');

    if (!profileTab || !appearanceTab) return;

    if (tabName === 'profile') {
        profileTab.classList.add('active');
        appearanceTab.classList.remove('active');
        tabBtns[0].classList.add('active');
        tabBtns[1].classList.remove('active');
    } else {
        profileTab.classList.remove('active');
        appearanceTab.classList.add('active');
        tabBtns[0].classList.remove('active');
        tabBtns[1].classList.add('active');
    }
}

function setPillActive(buttonElement, groupType) {
    const parentGroup = buttonElement.parentElement;
    const buttons = parentGroup.querySelectorAll('.pill-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    buttonElement.classList.add('active');
}

function setSelectedPill(groupId, value) {
    const group = document.getElementById(groupId);
    if (!group) return;
    const buttons = group.querySelectorAll('.pill-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('data-value') === value) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// ==========================================
// LOAD & SAVE SETTINGS
// ==========================================
async function loadUserSettings() {
    // 1. Pre-fill inputs and pills from localStorage first
    const fullNameInput = document.getElementById('fullNameInput');
    const emailInput = document.getElementById('emailInput');

    const email = (localStorage.getItem('email') || '').toLowerCase().trim();

    if (fullNameInput) fullNameInput.value = localStorage.getItem('username') || '';
    if (emailInput) emailInput.value = email;

    const currentLocalTheme = localStorage.getItem('appTheme') || 'Default';
    applyTheme(currentLocalTheme);
    setSelectedPill('theme-pills', currentLocalTheme);

    const currentLocalLevel = localStorage.getItem('learningLevel') || 'Beginner';
    setSelectedPill('learning-level-pills', currentLocalLevel);

    if (!email) return;

    // 2. Fetch THIS user's settings from the backend, keyed by email
    try {
        const response = await fetch(`http://localhost:3000/api/settings?email=${encodeURIComponent(email)}`);
        if (response.ok) {
            const data = await response.json();
            
            if (fullNameInput && data.fullName) fullNameInput.value = data.fullName;
            if (emailInput && data.email) emailInput.value = data.email;

            if (data.theme && (data.theme === 'Dark' || data.theme === 'Default')) {
                localStorage.setItem('appTheme', data.theme);
                applyTheme(data.theme);
                setSelectedPill('theme-pills', data.theme);
            }

            if (data.learningLevel) {
                setSelectedPill('learning-level-pills', data.learningLevel);
            }
        }
    } catch (err) {
        console.warn('Backend API offline, using local storage values');
    }
}

async function saveSettings(type) {
    // 1. Read existing saved theme as base fallback
    let theme = localStorage.getItem('appTheme') || 'Default';

    const activeThemeBtn = document.querySelector('#theme-pills .pill-btn.active');
    if (activeThemeBtn) {
        theme = activeThemeBtn.getAttribute('data-value');
    }

    // 2. Get active learning level
    const activeLevelBtn = document.querySelector('#learning-level-pills .pill-btn.active');
    const learningLevel = activeLevelBtn ? activeLevelBtn.getAttribute('data-value') : 'Beginner';

    // 3. Get profile details
    const fullNameInput = document.getElementById('fullNameInput');
    const emailInput = document.getElementById('emailInput');
    
    const fullName = fullNameInput ? fullNameInput.value.trim() : (localStorage.getItem('username') || '');
    const email = (emailInput ? emailInput.value.trim() : (localStorage.getItem('email') || '')).toLowerCase();

    // Persist local state
    localStorage.setItem('appTheme', theme);
    applyTheme(theme);
    localStorage.setItem('learningLevel', learningLevel);

    if (fullName) {
        localStorage.setItem('username', fullName);
        refreshUIUsername();
        window.dispatchEvent(new CustomEvent('usernameUpdated', { detail: fullName }));
    }

    if (email) {
        localStorage.setItem('email', email);
    }

    if (!email) {
        alert('Please add an email so your settings save to your account.');
        return;
    }

    // 4. Save to backend API, keyed by email so each account gets its own record
    try {
        await fetch('http://localhost:3000/api/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, fullName, learningLevel, theme })
        });
    } catch (err) {
        console.log('Backend server unreachable, saved locally.');
    }

    alert('Settings saved successfully!');
}

// ==========================================
// DOM LOAD & REAL-TIME LISTENERS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Refresh username on current page
    refreshUIUsername();

    // 2. Apply theme
    const savedTheme = localStorage.getItem('appTheme') || 'Default';
    applyTheme(savedTheme);

    // 3. Load user settings if on settings page
    if (document.getElementById('profile-tab')) {
        loadUserSettings();
    }
});

window.addEventListener('storage', (e) => {
    if (e.key === 'appTheme') {
        applyTheme(e.newValue);
    }
    if (e.key === 'username') {
        refreshUIUsername();
    }
});

window.addEventListener('usernameUpdated', () => {
    refreshUIUsername();
});

window.addEventListener('focus', () => {
    refreshUIUsername();
});