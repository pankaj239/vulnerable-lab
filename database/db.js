const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/app.db");

db.run(`DROP TABLE IF EXISTS users`);
db.run(`DROP TABLE IF EXISTS posts`);

db.serialize(() => {

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,

      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,

      password TEXT NOT NULL,

      role TEXT DEFAULT 'user',

      bio TEXT,
      avatar TEXT,

      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,

      user_id INTEGER,
      title TEXT,
      content TEXT,

      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

});

module.exports = db;