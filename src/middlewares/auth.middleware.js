import { passportCall } from './passport.middleware.js';

// Autenticación: lee el JWT de la cookie currentUser (estrategia "current" de Passport),
// lo valida y deja el payload en req.user. Si no hay sesión válida responde 401.
export const auth = passportCall('current');
