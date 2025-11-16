// src/routes/conductores.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// Registrar Conductor (POST) - recibe JSON con campos
// { nombre, apellido, licencia, telefono }
router.post('/', async (req, res) => {
  try {
    const { nombre, apellido, licencia, telefono } = req.body;
    if (!nombre || !apellido || !licencia) {
      return res.status(400).json({ error: 'nombre, apellido y licencia son requeridos' });
    }

    const insertQuery = `
      INSERT INTO conductores (nombre, apellido, licencia, telefono)
      VALUES ($1, $2, $3, $4)
      RETURNING id, nombre, apellido, licencia, telefono, fecha_registro
    `;
    const { rows } = await db.query(insertQuery, [nombre, apellido, licencia, telefono || null]);
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') { // unique_violation
      return res.status(409).json({ error: 'Licencia ya registrada' });
    }
    console.error(err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Consulta Conductor (GET) - recibe como parámetro licencia
// GET /conductores/consulta?licencia=ABC123
router.get('/consulta', async (req, res) => {
  try {
    const { licencia } = req.query;
    if (!licencia) return res.status(400).json({ error: 'Parámetro licencia requerido' });

    const q = 'SELECT id, nombre, apellido, licencia, telefono, fecha_registro FROM conductores WHERE licencia = $1';
    const { rows } = await db.query(q, [licencia]);
    if (rows.length === 0) return res.status(404).json({ error: 'Conductor no encontrado' });

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Enlista Conductores (GET) - devuelve todos los conductores en JSON
// GET /conductores
router.get('/', async (req, res) => {
  try {
    const q = 'SELECT id, nombre, apellido, licencia, telefono, fecha_registro FROM conductores ORDER BY id';
    const { rows } = await db.query(q);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;
