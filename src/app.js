const express = require('express');
const directorRoutes = require('./routes/directorRoutes');
const movieRoutes = require('./routes/movieRoutes');
const statsRoutes = require('./routes/statsRoutes');
const errorMiddleware = require('./middlewares/errorMiddleware');

const app = express();

app.use(express.json());

// Rotas
app.use('/directors', directorRoutes);
app.use('/movies', movieRoutes);
app.use('/stats', statsRoutes);

app.use(errorMiddleware);

module.exports = app;