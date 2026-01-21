import express from 'express';
import passport from 'passport';
import connectDB from './src/config/database.js';
import './src/config/passport.js';
import sessionsRouter from './src/routes/sessions.router.js';

const app = express();
const PORT = 8080;

// Conectar a MongoDB
connectDB();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

// Routes
app.use('/api/sessions', sessionsRouter);

// Manejo de errores
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: err.message });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});