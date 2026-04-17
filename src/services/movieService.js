const prisma = require('../prisma/client');

const movieService = {
    getAll: async () => await prisma.movie.findMany({ include: { director: true } }),
    
    getById: async (id) => await prisma.movie.findUnique({ 
        where: { id: parseInt(id) },
        include: { director: true }
    }),

    create: async (data) => {
        const director = await prisma.director.findUnique({ where: { id: data.directorId } });
        if (!director) throw new Error('DIRECTOR_NOT_FOUND');
        
        return await prisma.movie.create({ data });
    },

    update: async (id, data) => {
        if (data.directorId) {
            const director = await prisma.director.findUnique({ where: { id: data.directorId } });
            if (!director) throw new Error('DIRECTOR_NOT_FOUND');
        }
        return await prisma.movie.update({ where: { id: parseInt(id) }, data });
    },

    delete: async (id) => await prisma.movie.delete({ where: { id: parseInt(id) } }),

    getWithFilters: async (query) => {
        const { page = 1, limit = 5, title, sort } = query;
        const skip = (page - 1) * limit;

        return await prisma.movie.findMany({
            where: {
                title: title ? { contains: title, mode: 'insensitive' } : undefined,
            },
            take: parseInt(limit),
            skip: parseInt(skip),
            orderBy: sort ? { [sort]: 'asc' } : undefined,
            include: { director: true }
        });
    }
};

module.exports = movieService;