const directorService = require('../services/directorService');

const getAllDirectors = async (req, res, next) => {
    try {
        const directors = await directorService.getAll();
        res.status(200).json(directors);
    } catch (error) {
        next(error); // Envia para o middleware de erro
    }
};

const getDirectorById = async (req, res, next) => {
    try {
        const director = await directorService.getById(req.params.id);
        if (!director) {
            const error = new Error('NOT_FOUND');
            error.status = 404;
            throw error;
        }
        res.status(200).json(director);
    } catch (error) {
        next(error);
    }
};

const createDirector = async (req, res, next) => {
    try {
        const newDirector = await directorService.create(req.body);
        res.status(201).json(newDirector);
    } catch (error) {
        next(error);
    }
};

const deleteDirector = async (req, res, next) => {
    try {
        await directorService.delete(req.params.id);
        res.status(204).send();
    } catch (error) {
        next(error); // O middleware já trata o 'HAS_MOVIES' ou 'P2025'
    }
};

const getDirectorMovies = async (req, res, next) => {
    try {
        const movies = await directorService.getMoviesByDirector(req.params.id);
        res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
};

module.exports = { 
    getAllDirectors, 
    getDirectorById, 
    createDirector, 
    deleteDirector, 
    getDirectorMovies 
};