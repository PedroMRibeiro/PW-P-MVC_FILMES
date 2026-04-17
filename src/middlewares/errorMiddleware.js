const errorMiddleware = (err, req, res, next) => {
    console.error(err.stack); // Log do erro no terminal para debug

    // Erros específicos do Prisma (ex: registo não encontrado)
    if (err.code === 'P2025') {
        return res.status(404).json({
            status: 404,
            message: "Registo não encontrado na base de dados."
        });
    }

    // Erros de lógica de negócio (como os que lançamos nos Services)
    if (err.message === 'DIRECTOR_NOT_FOUND') {
        return res.status(404).json({ status: 404, message: "O diretor especificado não existe." });
    }

    if (err.message === 'HAS_MOVIES') {
        return res.status(409).json({ status: 409, message: "Não é possível apagar um diretor com filmes associados." });
    }

    // Erro genérico (Fallback)
    const status = err.status || 500;
    const message = err.message || "Ocorreu um erro interno no servidor.";

    res.status(status).json({
        status,
        message
    });
};

module.exports = errorMiddleware;