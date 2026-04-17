const prisma = require('../prisma/client');

const directorService = {
    getAll: async () => await prisma.director.findMany(),

    getById: async (id) => await prisma.director.findUnique({
        where: { id: parseInt(id) }
    }),

    create: async (data) => await prisma.director.create({ data }),

    update: async (id, data) => await prisma.director.update({
        where: { id: parseInt(id) },
        data
    }),

    delete: async (id) => {
        const director = await prisma.director.findUnique({
            where: { id: parseInt(id) },
            include: { _count: { select: { movies: true } } }
        });

        if (director._count.movies > 0) {
            throw new Error('HAS_MOVIES');
        }

        return await prisma.director.delete({ where: { id: parseInt(id) } });
    }, // Certifica-te que esta vírgula existe!

    // ESTA FUNÇÃO TEM DE ESTAR AQUI DENTRO:
    getMoviesByDirector: async (directorId) => {
        return await prisma.movie.findMany({
            where: { directorId: parseInt(directorId) }
        });
    }
}; // A chaveta de fecho do objeto tem de ser DEPOIS de todas as funções

module.exports = directorService;