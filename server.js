const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Arreglo en memoria (nuestra base de datos simulada)
let juegos = [
    { id: 1, titulo: "Zelda: Breath of the Wild", plataforma: "Nintendo Switch" }
];

// ENDPOINTS
//GET /juegos
app.get('/juegos', (req, res) => {
    // Código 200 (OK) es implícito al usar res.json
    res.status(200).json(juegos);
});

//GET /juegos/:id
app.get('/juegos/:id', (req, res) => {
    // Los parámetros de la URL siempre llegan como texto (String). 
    const idBuscado = parseInt(req.params.id);
    
    // Buscamos el juego en el arreglo
    const juego = juegos.find(j => j.id === idBuscado);

    // Si no existe, devolvemos el error 404
    if (!juego) {
        return res.status(404).json({ error: "Juego no encontrado" });
    }

    // Si existe
    res.status(200).json(juego);
});

//POST /juegos
app.post('/juegos', (req, res) => {
    const { titulo, plataforma } = req.body;

    // Validación sencilla para evitar juegos vacíos
    if (!titulo || !plataforma) {
        return res.status(400).json({ error: "El título y la plataforma son obligatorios" });
    }

    const nuevoId = juegos.length > 0 ? Math.max(...juegos.map(j => j.id)) + 1 : 1;

    const nuevoJuego = {
        id: nuevoId,
        titulo: titulo,
        plataforma: plataforma
    };

    // Agregamos el nuevo objeto al arreglo
    juegos.push(nuevoJuego);
    
    // Devolvemos código 201 (Created) y el juego que se acaba de crear
    res.status(201).json(nuevoJuego);
});

//DELETE /juegos/:id
app.delete('/juegos/:id', (req, res) => {
    const idBuscado = parseInt(req.params.id);
    
    // Encontramos la posición (índice) del juego dentro del arreglo
    const index = juegos.findIndex(j => j.id === idBuscado);

    // Si findIndex devuelve -1, significa que no lo encontró
    if (index === -1) {
        return res.status(404).json({ error: "Juego no encontrado" });
    }

    // Eliminamos 1 elemento a partir de la posición encontrada usando splice()
    juegos.splice(index, 1);
    
    res.status(200).json({ mensaje: "Juego eliminado correctamente" });
});

// INICIO DEL SERVIDOR
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Catálogo de videojuegos corriendo en http://localhost:${PORT}`);
});