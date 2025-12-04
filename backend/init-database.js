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
    db.run('DROP TABLE IF EXISTS appointments', () => {
        db.run(`
        CREATE TABLE IF NOT EXISTS appointments (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER,
          patient_name TEXT NOT NULL,
          age INTEGER,
          disease TEXT,
          weight REAL,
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
            
            // Close database after all operations are done
            db.close((err) => {
                if (err) {
                    console.error('Error closing database:', err.message);
                } else {
                    console.log('✅ Database initialized successfully!');
                }
            });
        });
    });
});
