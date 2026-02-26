const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Ruta raíz para verificar conexión
app.get('/', (req, res) => {
    res.send('Servidor EcoTrackr funcionando 🚀');
});

// =============================
// OPERACIONES MATEMÁTICAS
// =============================

app.get('/api/sumar', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    res.json({ resultado: a + b });
});

app.get('/api/restar', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    res.json({ resultado: a - b });
});

app.get('/api/multiplicar', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    res.json({ resultado: a * b });
});

app.get('/api/dividir', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    if (b === 0) {
        return res.status(400).json({ error: "No se puede dividir por cero" });
    }

    res.json({ resultado: a / b });
});

app.get('/api/porcentaje', (req, res) => {
    const total = Number(req.query.total);
    const porcentaje = Number(req.query.porcentaje);

    const resultado = (total * porcentaje) / 100;

    res.json({ resultado });
});

app.get('/api/saludar', (req, res) => {
    const nombre = req.query.nombre || "Visitante";

    res.json({ mensaje: `Hola ${nombre}, bienvenida a EcoTrackr 🌱` });
});

// =============================
// IoT SIMULADO
// =============================

app.get('/api/iot', (req, res) => {
    res.json({
        temperatura: (20 + Math.random() * 10).toFixed(1),
        humedad: (40 + Math.random() * 30).toFixed(1),
        calidadAire: Math.floor(30 + Math.random() * 50)
    });
});

// =============================

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});