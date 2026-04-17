const express = require('express');
const router = express.Router();
const directorController = require('../controllers/directorController');

router.get('/', directorController.getAllDirectors);
router.get('/:id', directorController.getDirectorById);
router.get('/:id/movies', directorController.getDirectorMovies); // Tarefa 5
router.post('/', directorController.createDirector);
router.delete('/:id', directorController.deleteDirector);

module.exports = router;