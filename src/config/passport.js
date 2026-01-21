import passport from 'passport';
import LocalStrategy from 'passport-local';
import JWTStrategy from 'passport-jwt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const JWT_SECRET = 'your-secret-key'; // Cambiar en producción

// Estrategia Local (Email + Contraseña)
passport.use(
    'local',
    new LocalStrategy.Strategy(
        {
            usernameField: 'email',
            passwordField: 'password'
        },
        async (email, password, done) => {
            try {
                const user = await User.findOne({ email });
                
                if (!user) {
                    return done(null, false, { message: 'Usuario no encontrado' });
                }

                if (!user.comparePassword(password)) {
                    return done(null, false, { message: 'Contraseña incorrecta' });
                }

                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    )
);

// Estrategia JWT
passport.use(
    'jwt',
    new JWTStrategy.Strategy(
        {
            jwtFromRequest: JWTStrategy.ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: JWT_SECRET
        },
        async (payload, done) => {
            try {
                const user = await User.findById(payload.sub);
                
                if (!user) {
                    return done(null, false);
                }

                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    )
);

// Estrategia Current (JWT desde el header Authorization)
passport.use(
    'current',
    new JWTStrategy.Strategy(
        {
            jwtFromRequest: JWTStrategy.ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: JWT_SECRET
        },
        async (payload, done) => {
            try {
                const user = await User.findById(payload.sub).populate('cart');
                
                if (!user) {
                    return done(null, false);
                }

                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    )
);

// Serializar usuario
passport.serializeUser((user, done) => {
    done(null, user._id);
});

// Deserializar usuario
passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error);
    }
});

// Función para generar JWT
export const generateToken = (user) => {
    return jwt.sign(
        { sub: user._id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '24h' }
    );
};

export const JWT_SECRET_KEY = JWT_SECRET;
export default passport;
