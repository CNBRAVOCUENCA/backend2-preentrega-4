export const notFound = (req, res) => {
  res.status(404).json({ status: 'error', message: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ status: 'error', message: 'El body no es un JSON válido' });
  }
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ status: 'error', message: err.message });
  }
  const status = err.status || 500;
  if (status === 500) console.error(err);
  return res.status(status).json({
    status: 'error',
    message: status === 500 ? 'Error interno del servidor' : err.message,
  });
};
