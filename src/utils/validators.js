const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD_LENGTH = 8;

export const normalizeEmail = (email) => String(email).trim().toLowerCase();

// Devuelve un mensaje de error o null si los datos son válidos.
export const validateRegisterData = ({ first_name, last_name, email, password }) => {
  if (!first_name || !last_name || !email || !password) {
    return 'Faltan campos obligatorios: first_name, last_name, email y password';
  }
  if (!EMAIL_REGEX.test(normalizeEmail(email))) {
    return 'El email no tiene un formato válido';
  }
  if (String(password).length < MIN_PASSWORD_LENGTH) {
    return `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`;
  }
  return null;
};
