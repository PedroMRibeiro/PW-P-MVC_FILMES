const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

// Listar todos os filmes (suporta paginação/ordenação via query params)
router.get('/', movieController.getAllMovies);

// Pesquisar filmes (Tarefa 6) - DEVE vir antes da rota de :id
router.get('/search', movieController.searchMovies);

// Obter um filme por ID
router.get('/:id', movieController.getMovieById);

// Criar um filme (Tarefa 4)
router.post('/', movieController.createMovie);

// Atualizar um filme
router.put('/:id', movieController.updateMovie);

// Eliminar um filme
router.delete('/:id', movieController.deleteMovie);

module.exports = router;