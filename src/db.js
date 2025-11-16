import sqlite3 from "sqlite3";
sqlite3.verbose();

const db = new sqlite3.Database("./database.sqlite");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS conductores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      apellido TEXT NOT NULL,
      licencia TEXT NOT NULL,
      telefono TEXT NOT NULL
    )
  `);
});

export default db;
