const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'healthcare.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    console.log("--- Health News ---");
    db.all("SELECT id, title FROM health_news", (err, rows) => {
        if (err) console.error(err);
        else console.table(rows);
    });

    console.log("\n--- Users ---");
    db.all("SELECT id, username, email, full_name FROM users", (err, rows) => {
        if (err) console.error(err);
        else console.table(rows);
    });
});

db.close();
