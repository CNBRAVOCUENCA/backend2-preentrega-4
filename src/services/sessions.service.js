import { userRepository } from '../repositories/user.repository.js';
import { createHash, isValidPassword } from '../utils/hash.js';
import { HttpError } from '../utils/httpError.js';
import { normalizeEmail, validateRegisterData } from '../utils/validators.js';
import { ROLES } from '../models/user.model.js';
import { toUserDTO } from '../utils/user.dto.js';

export const registerUser = async (body) => {
  const validationError = validateRegisterData(body);
  if (validationError) throw new HttpError(400, validationError);

  const email = normalizeEmail(body.email);
  const existing = await userRepository.getByEmail(email);
  if (existing) throw new HttpError(409, 'El email ya está registrado');

  const user = await userRepository.create({
    first_name: String(body.first_name).trim(),
    last_name: String(body.last_name).trim(),
    email,
    password: await createHash(body.password),
    // El rol nunca se toma del body: el registro público siempre crea usuarios comunes.
    role: ROLES.USER,
  });

  return toUserDTO(user);
};

// Devuelve el usuario (DTO) si las credenciales son válidas, o null si no.
export const validateCredentials = async (email, password) => {
  if (!email || !password) return null;
  const user = await userRepository.getByEmail(normalizeEmail(email));
  if (!user) return null;
  const ok = await isValidPassword(password, user.password);
  return ok ? toUserDTO(user) : null;
};
