const express = require('express');
const axios = require('axios');
const cors = require('cors'); // El escudo contra errores de CORS
const app = express();
const PORT = 3000;

app.use(cors()); // Permitimos que cualquier Front acceda a esta API

// Ruta 1: Obtener todos
app.get('/characters', async (req, res) => {
    try {
        const response = await axios.get('https://rickandmortyapi.com/api/character');
        res.json(response.data.results);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al conectar con la API oficial' });
    }
});

// Ruta 2: Obtener por nombre
app.get('/characters/:name', async (req, res) => {
    const name = req.params.name;
    try {
        const response = await axios.get(`https://rickandmortyapi.get/api/character/?name=${name}`);
        res.json(response.data.results);
    } catch (error) {
        res.status(404).json({ mensaje: 'Personaje no encontrado' });
    }
});

app.listen(PORT, () => console.log(`Backend corriendo en http://localhost:${PORT}`));