const express = require('express');

const router = express.Router();

let movies = [
    { id: 1, title: 'Donnie Darko', director: 'Richard Kelly', year: 2001, category: 'Sci-Fi' },
    { id: 2, title: 'The Godfather', director: 'Francis Ford Coppola', year: 1972, category: 'Crime' },
    { id: 3, title: 'The Dark Knight', director: 'Christopher Nolan', year: 2008, category: 'Action' },
    { id: 4, title: 'Spider-Man 2', director: 'Sam Raimi', year: 2004, category: 'Action' },
    {id: 6, title: 'Arrival', director: 'Denis Villeneuve', year: 2016, category: 'Sci-Fi' },
    {id: 7, title: 'Inception', director: 'Christopher Nolan', year: 2010, category: 'Action' },
    {id: 8, title: 'The Matrix', director: 'The Wachowskis', year: 1999, category: 'Sci-Fi' },
    {id: 9, title: 'Dune: Part One', director: 'Denis Villeneuve', year: 2021, category: 'Sci-Fi' },
    {id: 10, title: 'Dune: Part Two', director: 'Denis Villeneuve', year: 2023, category: 'Sci-Fi' }
]

// Obtrener todas las peliculas
router.get('/', (req, res) => {
    res.json(movies);
});

// Obtener una pelicula por su ID
router.get('/:id', (req, res) => {
    const {id} = req.params;
    const movie = movies.find(m => m.id == parseInt(id));
    if (movie) {
        res.json(movie);
    } else {
        res.status(404).json({ error: 'Pelicula no encontrada' });

    }
});

// Crea una nueva pelicula
router.post('/', (req, res) => {
    const { title, director, year, category } = req.body;
    const newMovie = {
        id: movies.length + 1,
        title,
        director,
        year,
        category
    };
    movies.push(newMovie);
    res.status(201).json({
        message: 'Pelicula creada exitosamente',
        data: newMovie
    });
        
});

// Actualizar una pelicula por su ID

router.patch('/:id', (req, res) => {
    const { id } = req.params;
    const { title, director, year, category } = req.body;
    const movie = movies.find(m => m.id == parseInt(id));
    if (movie) {
        movie.title = title || movie.title;
        movie.director = director || movie.director;
        movie.year = year || movie.year;
        movie.category = category || movie.category;
        res.json({
            message: 'Pelicula actualizada exitosamente',
            data: movie
        });
    } else {
        res.status(404).json({ error: 'Pelicula no encontrada' });
    }
});

// Eliminar una pelicula por su ID
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const index = movies.findIndex(m => m.id == parseInt(id));
    if (index !== -1) {
        movies.splice(index, 1);
        res.json({ message: 'Pelicula eliminada exitosamente' });
    } else {
        res.status(404).json({ error: 'Pelicula no encontrada' });
    }
});

module.exports = router;