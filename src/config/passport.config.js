import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy } from 'passport-jwt';
import { env } from './env.js';
import { cookieExtractor } from '../utils/jwt.js';
import { registerUser, validateCredentials } from '../services/sessions.service.js';
import { HttpError } from '../utils/httpError.js';

// Todas las estrategias viven acá. Para sumar un provider externo (Google, GitHub, etc.)
// se agrega una función más y se la llama dentro de initializePassport(), sin tocar app.js.

const registerStrategy = () =>
  new LocalStrategy(
    { usernameField: 'email', passReqToCallback: true, session: false },
    async (req, _email, _password, done) => {
      try {
        const user = await registerUser(req.body);
        return done(null, user);
      } catch (error) {
        if (error instanceof HttpError) {
          return done(null, false, { status: error.status, message: error.message });
        }
        return done(error);
      }
    }
  );

const loginStrategy = () =>
  new LocalStrategy({ usernameField: 'email', session: false }, async (email, password, done) => {
    try {
      const user = await validateCredentials(email, password);
      if (!user) return done(null, false, { status: 401, message: 'Credenciales inválidas' });
      return done(null, user);
    } catch (error) {
      return done(error);
    }
  });

const currentStrategy = () =>
  new JwtStrategy(
    { jwtFromRequest: cookieExtractor, secretOrKey: env.jwtSecret },
    (payload, done) => done(null, { id: payload.id, email: payload.email, role: payload.role })
  );

export const initializePassport = () => {
  passport.use('register', registerStrategy());
  passport.use('login', loginStrategy());
  passport.use('current', currentStrategy());
};
