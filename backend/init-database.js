const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'healthcare.db');
const db = new sqlite3.Database(dbPath);

// Create tables
db.serialize(() => {
    // Create health_news table
    db.run(`
    CREATE TABLE IF NOT EXISTS health_news (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      icon_name TEXT NOT NULL,
      color TEXT NOT NULL,
      bg TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
        if (err) {
            console.error('Error creating health_news table:', err.message);
        } else {
            console.log('✅ health_news table created');
        }
    });

    // Create users table
    db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      full_name TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
        if (err) {
            console.error('Error creating users table:', err.message);
        } else {
            console.log('✅ users table created');
        }
    });

    // Create appointments table
    db.run(`
    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      appointment_date DATETIME NOT NULL,
      doctor_name TEXT,
      department TEXT,
      status TEXT DEFAULT 'scheduled',
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `, (err) => {
        if (err) {
            console.error('Error creating appointments table:', err.message);
        } else {
            console.log('✅ appointments table created');
        }
    });

    // Insert sample health news data
    const newsData = [
        {
            title: 'COVID-19 Updates',
            icon_name: 'ShieldAlert',
            color: '#ef4444',
            bg: '#fef2f2',
            content: 'Stay updated with the latest booster shot guidelines. Health authorities recommend an annual booster for vulnerable groups. Keep your vaccination status current.'
        },
        {
            title: 'Seasonal Flu Prevention',
            icon_name: 'ThermometerSnowflake',
            color: '#3b82f6',
            bg: '#eff6ff',
            content: 'Flu season is approaching. The best prevention is the annual flu vaccine. Wash hands frequently and stay home if you feel unwell to protect others.'
        },
        {
            title: 'Mental Health Awareness',
            icon_name: 'BrainCircuit',
            color: '#8b5cf6',
            bg: '#f5f3ff',
            content: 'Mental health is just as important as physical health. Practice mindfulness, get adequate sleep, and don\'t hesitate to reach out to a professional if you need support.'
        }
    ];

    const insertStmt = db.prepare(`
    INSERT OR IGNORE INTO health_news (title, icon_name, color, bg, content)
    VALUES (?, ?, ?, ?, ?)
  `);

    newsData.forEach(news => {
        insertStmt.run(news.title, news.icon_name, news.color, news.bg, news.content);
    });

    insertStmt.finalize((err) => {
        if (err) {
            console.error('Error inserting sample data:', err.message);
        } else {
            console.log('✅ Sample health news data inserted');
        }
    });
});

db.close((err) => {
    if (err) {
        console.error('Error closing database:', err.message);
    } else {
        console.log('✅ Database initialized successfully!');
    }
});
