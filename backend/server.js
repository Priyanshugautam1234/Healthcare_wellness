const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const app = express();
const PORT = 5002;

app.use(cors());
app.use(express.json());

// GET /api/news - Fetch all health news from database
app.get('/api/news', (req, res) => {
    const query = 'SELECT * FROM health_news ORDER BY created_at DESC';

    db.all(query, [], (err, rows) => {
        if (err) {
            console.error('Error fetching news:', err.message);
            return res.status(500).json({ error: 'Failed to fetch news' });
        }

        // Transform snake_case to camelCase for frontend
        const news = rows.map(row => ({
            id: row.id,
            title: row.title,
            iconName: row.icon_name,
            color: row.color,
            bg: row.bg,
            content: row.content,
            createdAt: row.created_at,
            updatedAt: row.updated_at
        }));

        res.json(news);
    });
});

// POST /api/news - Add new health news (admin feature)
app.post('/api/news', (req, res) => {
    const { title, iconName, color, bg, content } = req.body;

    if (!title || !iconName || !color || !bg || !content) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const query = `
    INSERT INTO health_news (title, icon_name, color, bg, content)
    VALUES (?, ?, ?, ?, ?)
  `;

    db.run(query, [title, iconName, color, bg, content], function (err) {
        if (err) {
            console.error('Error inserting news:', err.message);
            return res.status(500).json({ error: 'Failed to add news' });
        }

        res.status(201).json({
            id: this.lastID,
            message: 'News added successfully'
        });
    });
});

// POST /api/register - Register a new user
app.post('/api/register', (req, res) => {
    const { fullName, email, password, username } = req.body;

    if (!fullName || !email || !password || !username) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const query = `
    INSERT INTO users (full_name, email, password_hash, username)
    VALUES (?, ?, ?, ?)
  `;

    // Note: In a real app, password should be hashed (e.g., using bcrypt)
    db.run(query, [fullName, email, password, username], function (err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(409).json({ error: 'Username or email already exists' });
            }
            console.error('Error registering user:', err.message);
            return res.status(500).json({ error: 'Failed to register user' });
        }

        res.status(201).json({
            id: this.lastID,
            message: 'User registered successfully'
        });
    });
});

// POST /api/appointments - Book a new appointment
app.post('/api/appointments', (req, res) => {
    const { patientName, age, disease, weight, appointmentDate, doctorName, department, notes } = req.body;

    if (!patientName || !appointmentDate) {
        return res.status(400).json({ error: 'Patient name and appointment date are required' });
    }

    const query = `
    INSERT INTO appointments (patient_name, age, disease, weight, appointment_date, doctor_name, department, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

    db.run(query, [patientName, age, disease, weight, appointmentDate, doctorName, department, notes], function (err) {
        if (err) {
            console.error('Error booking appointment:', err.message);
            return res.status(500).json({ error: 'Failed to book appointment' });
        }

        res.status(201).json({
            id: this.lastID,
            message: 'Appointment booked successfully'
        });
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

// Database check endpoint
app.get('/api/db-check', (req, res) => {
    db.get('SELECT 1', (err, row) => {
        if (err) {
            console.error('Database check failed:', err.message);
            return res.status(500).json({ status: 'Error', message: 'Database connection failed', error: err.message });
        }
        res.json({ status: 'OK', message: 'Database is connected' });
    });
});

app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
    console.log(`✅ Database: SQLite (healthcare.db)`);
});
