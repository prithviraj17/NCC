const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('.'));

// Session configuration
app.use(session({
    secret: 'ncc_secret_key_2026',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true in production with HTTPS
}));

// Database setup
const db = new sqlite3.Database('./ncc.db', (err) => {
    if (err) {
        console.error('Database connection error:', err);
    } else {
        console.log('Connected to SQLite database');
        initializeDatabase();
    }
});

// Initialize database tables
function initializeDatabase() {
    // Create members table
    db.run(`CREATE TABLE IF NOT EXISTS members (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        position TEXT,
        image TEXT,
        description TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Create users table for admin
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Create NCC content table
    db.run(`CREATE TABLE IF NOT EXISTS ncc_content (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        section TEXT NOT NULL,
        title TEXT,
        content TEXT,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Insert default admin user (username: admin, password: admin123)
    const defaultPassword = bcrypt.hashSync('admin123', 10);
    db.run(`INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)`,
        ['admin', defaultPassword]);

    // Insert default members data
    const defaultMembers = [
        ['CSUO Lokeskwaran T', 'Chief Superintendent', 'member1.jpg', 'Chief officer'],
        ['CUO Nandini Rodrigues J', 'Chief Unit Officer', 'member2.png', 'Unit leader'],
        ['CUO THANGAPPAN S', 'Chief Unit Officer', 'member3.png', 'Senior officer'],
        ['CUO Karthik M', 'Chief Unit Officer', 'member4.png', 'Unit officer'],
        ['CSM Monish G', 'Chief Subedar Major', 'member5.png', 'Senior NCO'],
        ['CQMS Akkashram A', 'Company Quarter Master Sergeant', 'member6.jpg', 'Logistics'],
        ['SGT Ajith Pandi R', 'Sergeant', 'member7.jpg', 'Instructor'],
        ['SGT Aarthy Sri A', 'Sergeant', 'member8.jpg', 'Training officer'],
        ['SGT Yokesh P', 'Sergeant', 'member9.jpg', 'Operations']
    ];

    const stmt = db.prepare(`INSERT OR IGNORE INTO members (name, position, image, description) VALUES (?, ?, ?, ?)`);
    defaultMembers.forEach(member => {
        stmt.run(member);
    });
    stmt.finalize();
}

// Middleware to check if user is logged in
function requireAuth(req, res, next) {
    if (req.session.userId) {
        next();
    } else {
        res.redirect('/login');
    }
}

// Routes

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API Routes

// Get all members
app.get('/api/members', (req, res) => {
    db.all(`SELECT * FROM members ORDER BY id`, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ members: rows });
    });
});

// Get NCC content
app.get('/api/content/:section', (req, res) => {
    const section = req.params.section;
    db.get(`SELECT * FROM ncc_content WHERE section = ?`, [section], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ content: row || { section: section, title: '', content: '' } });
    });
});

// Update NCC content (admin only)
app.post('/api/content/:section', requireAuth, (req, res) => {
    const section = req.params.section;
    const { title, content } = req.body;

    db.run(`INSERT OR REPLACE INTO ncc_content (section, title, content, updated_at) 
            VALUES (?, ?, ?, CURRENT_TIMESTAMP)`,
        [section, title, content], function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ success: true, id: this.lastID });
        });
});

// Admin Routes

// Login page
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// Handle login
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    db.get(`SELECT * FROM users WHERE username = ?`, [username], (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }

        if (user && bcrypt.compareSync(password, user.password)) {
            req.session.userId = user.id;
            req.session.username = user.username;
            res.json({ success: true });
        } else {
            res.status(401).json({ error: 'Invalid credentials' });
        }
    });
});

// Logout
app.post('/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true });
});

// Admin dashboard
app.get('/admin', requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

// Get admin data
app.get('/api/admin/data', requireAuth, (req, res) => {
    db.all(`SELECT * FROM members`, [], (err, members) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }

        db.all(`SELECT * FROM ncc_content`, [], (err, content) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }

            res.json({
                members: members,
                content: content,
                user: {
                    username: req.session.username
                }
            });
        });
    });
});

// Update member
app.post('/api/members/:id', requireAuth, (req, res) => {
    const id = req.params.id;
    const { name, position, image, description } = req.body;

    db.run(`UPDATE members SET name = ?, position = ?, image = ?, description = ? WHERE id = ?`,
        [name, position, image, description, id], function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ success: true });
        });
});

// Add new member
app.post('/api/members', requireAuth, (req, res) => {
    const { name, position, image, description } = req.body;

    db.run(`INSERT INTO members (name, position, image, description) VALUES (?, ?, ?, ?)`,
        [name, position, image, description], function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ success: true, id: this.lastID });
        });
});

// Delete member
app.delete('/api/members/:id', requireAuth, (req, res) => {
    const id = req.params.id;

    db.run(`DELETE FROM members WHERE id = ?`, [id], function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ success: true });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Admin panel: http://localhost:${PORT}/admin`);
    console.log(`Default login - Username: admin, Password: admin123`);
});