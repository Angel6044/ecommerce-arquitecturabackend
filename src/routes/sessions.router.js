import express from 'express';
import passport from 'passport';
import { generateToken } from '../config/passport.js';
import User from '../models/User.js';
import Cart from '../models/Cart.js';

const router = express.Router();

// POST /api/sessions/register - Registrar nuevo usuario
router.post('/register', async (req, res) => {
    try {
        const { first_name, last_name, email, age, password } = req.body;

        // Validar que todos los campos estén presentes
        if (!first_name || !last_name || !email || !age || !password) {
            return res.status(400).json({ message: 'Todos los campos son requeridos' });
        }

        // Verificar si el usuario ya existe
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'El usuario ya existe' });
        }

        // Crear carrito para el usuario
        const newCart = new Cart({ products: [] });
        await newCart.save();

        // Crear usuario
        const newUser = new User({
            first_name,
            last_name,
            email,
            age,
            password,
            cart: newCart._id,
            role: 'user'
        });

        await newUser.save();

        // Generar JWT
        const token = generateToken(newUser);

        res.status(201).json({
            message: 'Usuario registrado exitosamente',
            token,
            user: newUser.toJSON()
        });
    } catch (error) {
        console.error('Error en registro:', error);
        res.status(500).json({ message: 'Error al registrar usuario' });
    }
});

// POST /api/sessions/login - Iniciar sesión
router.post('/login', passport.authenticate('local', { session: false }), (req, res) => {
    try {
        const token = generateToken(req.user);

        res.json({
            message: 'Sesión iniciada exitosamente',
            token,
            user: req.user.toJSON()
        });
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ message: 'Error al iniciar sesión' });
    }
});

// GET /api/sessions/current - Obtener datos del usuario actual
router.get('/current', passport.authenticate('current', { session: false }), (req, res) => {
    try {
        res.json({
            message: 'Usuario validado correctamente',
            user: req.user.toJSON()
        });
    } catch (error) {
        console.error('Error al obtener usuario actual:', error);
        res.status(500).json({ message: 'Error al validar usuario' });
    }
});

export default router;
