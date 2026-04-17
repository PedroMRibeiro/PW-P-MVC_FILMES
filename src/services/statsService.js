const prisma = require('../prisma/client');

const statsService = {
    getStats: async () => {
        const totalMovies = await prisma.movie.count();
        const totalDirectors = await prisma.director.count();

        const average = totalDirectors > 0 ? (totalMovies / totalDirectors).toFixed(2) : 0;

        return {
            totalMovies,
            totalDirectors,
            averageMoviesPerDirector: parseFloat(average)
        };
    }
};

module.exports = statsService;