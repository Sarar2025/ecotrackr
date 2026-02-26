const express = require('express');
const cors = require('cors');
const ecoCalculadora = require('./ecoCalculadora');

const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // 🔥 Sirve el HTML



// SUMAR
app.get('/api/sumar', (req, res) => {
    const { a, b } = req.query;
    res.json({ resultado: ecoCalculadora.sumar(Number(a), Number(b)) });
});

// RESTAR
app.get('/api/restar', (req, res) => {
    const { a, b } = req.query;
    res.json({ resultado: ecoCalculadora.restar(Number(a), Number(b)) });
});

// MULTIPLICAR
app.get('/api/multiplicar', (req, res) => {
    const { a, b } = req.query;
    res.json({ resultado: ecoCalculadora.multiplicar(Number(a), Number(b)) });
});

// DIVIDIR
app.get('/api/dividir', (req, res) => {
    const { a, b } = req.query;

    if (Number(b) === 0) {
        return res.status(400).json({ error: "No se puede dividir por cero" });
    }

    res.json({ resultado: ecoCalculadora.dividir(Number(a), Number(b)) });
});

// PORCENTAJE
app.get('/api/porcentaje', (req, res) => {
    const { total, porcentaje } = req.query;
    res.json({
        resultado: ecoCalculadora.calcularPorcentaje(
            Number(total),
            Number(porcentaje)
        )
    });
});

// SALUDAR
app.get('/api/saludar', (req, res) => {
    const { nombre } = req.query;
    res.json({ mensaje: ecoCalculadora.saludar(nombre) });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});