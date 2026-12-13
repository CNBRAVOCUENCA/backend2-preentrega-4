import jwt from 'jsonwebtoken';
import { env, isProduction } from '../config/env.js';

export const COOKIE_NAME = 'currentUser';

export const generateToken = (user) =>
  jwt.sign({ id: user.id, email: user.email, role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

export const verifyToken = (token) => jwt.verify(token, env.jwtSecret);

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  maxAge: 3600000,
  secure: isProduction,
};

export const cookieExtractor = (req) => req?.cookies?.[COOKIE_NAME] || null;
