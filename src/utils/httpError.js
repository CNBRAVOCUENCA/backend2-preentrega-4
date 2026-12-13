// Error con código HTTP para que el middleware de errores responda con el status correcto.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
