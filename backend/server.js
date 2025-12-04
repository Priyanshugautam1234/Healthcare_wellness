const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const app = express();
const PORT = 5001;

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

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
    console.log(`✅ Database: SQLite (healthcare.db)`);
});
