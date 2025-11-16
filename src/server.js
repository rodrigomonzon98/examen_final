const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conexión a SQLite (archivo local)
const db = new sqlite3.Database("./conductores.db");

// Crear tabla si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS conductores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    apellido TEXT,
    licencia TEXT,
    telefono TEXT
  )
`);

// Crear conductor
app.post("/conductores", (req, res) => {
  const { nombre, apellido, licencia, telefono } = req.body;

  db.run(
    `INSERT INTO conductores (nombre, apellido, licencia, telefono)
     VALUES (?, ?, ?, ?)`,
    [nombre, apellido, licencia, telefono],
    function (error) {
      if (error) return res.status(500).json({ error: "Error al insertar" });

      return res.json({
        message: "Conductor registrado",
        id: this.lastID,
      });
    }
  );
});

// Consultar por licencia
app.get("/conductores/consulta", (req, res) => {
  const licencia = req.query.licencia;

  db.get(
    `SELECT * FROM conductores WHERE licencia = ?`,
    [licencia],
    (error, row) => {
      if (error) return res.status(500).json({ error: "Error interno" });
      if (!row) return res.json({ message: "No encontrado" });

      res.json(row);
    }
  );
});

// Listar todos
app.get("/conductores", (req, res) => {
  db.all(`SELECT * FROM conductores`, [], (error, rows) => {
    if (error) return res.status(500).json({ error: "Error interno" });

    res.json(rows);
  });
});

app.listen(3000, () => {
  console.log("Servidor funcionando en http://localhost:3000");
});
