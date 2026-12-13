import passport from 'passport';

// Ejecuta una estrategia de Passport y traduce sus fallas a respuestas JSON claras.
// passport-local responde "Missing credentials" si falta email o password: lo convertimos en 400/401.
export const passportCall = (strategy, { missingStatus = 400 } = {}) => (req, res, next) => {
  passport.authenticate(strategy, { session: false }, (error, user, info) => {
    if (error) return next(error);
    if (!user) {
      const status = info?.status || (strategy === 'current' ? 401 : missingStatus);
      let message = info?.message || 'No autorizado';
      if (message === 'Missing credentials') message = 'Faltan campos obligatorios';
      if (strategy === 'current') message = 'No autenticado: iniciá sesión';
      return res.status(status).json({ status: 'error', message });
    }
    req.user = user;
    return next();
  })(req, res, next);
};
