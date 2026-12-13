import { COOKIE_NAME, cookieOptions, generateToken } from '../utils/jwt.js';

// La estrategia "register" ya creó el usuario y lo dejó en req.user (sin password).
export const register = (req, res) => {
  res.status(201).json({ status: 'success', message: 'Usuario registrado', payload: req.user });
};

// La estrategia "login" validó las credenciales. El controller genera el JWT y setea la cookie.
export const login = (req, res) => {
  const token = generateToken(req.user);
  res
    .cookie(COOKIE_NAME, token, cookieOptions)
    .status(200)
    .json({ status: 'success', message: 'Login exitoso', payload: req.user });
};

export const current = (req, res) => {
  const { id, email, role } = req.user;
  res.status(200).json({ status: 'success', payload: { id, email, role } });
};

export const logout = (req, res) => {
  const { maxAge, ...clearOptions } = cookieOptions;
  res.clearCookie(COOKIE_NAME, clearOptions).status(200).json({ status: 'success', message: 'Sesión cerrada' });
};
