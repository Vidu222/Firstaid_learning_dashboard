const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'settings.json');

app.use(cors());
app.use(express.json());

function defaultSettingsFor(email) {
    return {
        fullName: "User",
        email: email,
        learningLevel: "Beginner",
        theme: "Default"
    };
}

// The file now stores an OBJECT keyed by email, e.g.
// { "alice@example.com": {...}, "bob@example.com": {...} }
// instead of one flat settings object shared by everyone.
function readAllSettings() {
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify({}, null, 2));
        return {};
    }
    try {
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        // Migrate an old-style flat settings file (one shared record,
        // pre-email-keying) into the new per-email shape so it doesn't
        // just get silently discarded.
        const looksOldStyle = parsed && typeof parsed.fullName === 'string' && typeof parsed.email === 'string';
        if (looksOldStyle) {
            return { [parsed.email.toLowerCase().trim()]: parsed };
        }
        return parsed || {};
    } catch (e) {
        return {};
    }
}

function writeAllSettings(all) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(all, null, 2));
}

app.get('/api/settings', (req, res) => {
    const email = (req.query.email || '').toLowerCase().trim();
    if (!email) {
        return res.status(400).json({ error: "email query param is required" });
    }

    const all = readAllSettings();
    res.json(all[email] || defaultSettingsFor(email));
});

app.post('/api/settings', (req, res) => {
    const email = (req.body.email || '').toLowerCase().trim();
    if (!email) {
        return res.status(400).json({ error: "email is required in the request body" });
    }

    const all = readAllSettings();
    const current = all[email] || defaultSettingsFor(email);
    const updated = { ...current, ...req.body, email };
    all[email] = updated;

    try {
        writeAllSettings(all);
        res.json({ message: "Settings saved", settings: updated });
    } catch (err) {
        res.status(500).json({ error: "Failed to save settings" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});