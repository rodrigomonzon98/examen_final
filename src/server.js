const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Base de datos
const db = new Database(path.join(__dirname, "../conductores.db"));

// Ruta principal
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// Obtener todos los conductores
app.get("/conductores", (req, res) => {
  try {
    const rows = db.prepare("SELECT * FROM conductores").all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Agregar un conductor
app.post("/conductores", (req, res) => {
  try {
    const { nombre, apellido, licencia } = req.body;

    const stmt = db.prepare(
      "INSERT INTO conductores (nombre, apellido, licencia) VALUES (?, ?, ?)"
    );

    const result = stmt.run(nombre, apellido, licencia);

    res.json({ id: result.lastInsertRowid, nombre, apellido, licencia });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar un conductor
app.delete("/conductores/:id", (req, res) => {
  try {
    const id = req.params.id;

    const stmt = db.prepare("DELETE FROM conductores WHERE id = ?");
    stmt.run(id);

    res.json({ message: "Conductor eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar conductor
app.put("/conductores/:id", (req, res) => {
  try {
    const { nombre, apellido, licencia } = req.body;
    const id = req.params.id;

    const stmt = db.prepare(
      "UPDATE conductores SET nombre = ?, apellido = ?, licencia = ? WHERE id = ?"
    );

    stmt.run(nombre, apellido, licencia, id);

    res.json({ message: "Conductor actualizado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Puerto para local y Render
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
