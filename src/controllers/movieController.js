const movieService = require('../services/movieService');

const movieController = {

    getAllMovies: async (req, res, next) => {
        try {
            // Extrai query params da URL: ?page=1&limit=5&sort=releaseYear
            const movies = await movieService.getWithFilters(req.query);
            res.status(200).json(movies);
        } catch (error) {
            next(error);
        }
    },

    searchMovies: async (req, res, next) => {
        try {
            const movies = await movieService.getWithFilters(req.query);
            res.status(200).json(movies);
        } catch (error) {
            next(error);
        }
    },

    getMovieById: async (req, res, next) => {
        try {
            const movie = await movieService.getById(req.params.id);
            if (!movie) throw new Error('NOT_FOUND');
            res.status(200).json(movie);
        } catch (error) {
            next(error);
        }
    },

    createMovie: async (req, res, next) => {
        try {
            const movie = await movieService.create(req.body);
            res.status(201).json(movie);
        } catch (error) {
            next(error);
        }
    },

    updateMovie: async (req, res, next) => {
        try {
            const updatedMovie = await movieService.update(req.params.id, req.body);
            res.status(200).json(updatedMovie);
        } catch (error) {
            next(error);
        }
    },

    deleteMovie: async (req, res, next) => {
        try {
            await movieService.delete(req.params.id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }
};

module.exports = movieController;