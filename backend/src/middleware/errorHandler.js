import { AppError } from '../errors.js'

export function notFoundHandler(_req, _res, next) {
  next(new AppError('Rota não encontrada.', { status: 404, type: 'not_found' }))
}

function toAppError(error) {
  if (error instanceof AppError) return error
  if (error.type === 'entity.parse.failed') {
    return new AppError('O pedido não contém JSON válido.', { status: 400, type: 'validation_error' })
  }
  return new AppError('Erro interno do servidor. Tenta novamente.', { retryable: true, cause: error })
}

// Express only recognises error handlers that declare four parameters.
// eslint-disable-next-line no-unused-vars
export function errorHandler(error, _req, res, _next) {
  const { status, message, type, retryable, cause } = toAppError(error)
  // Log the message only: axios errors carry the API key in their config.
  if (status >= 500) console.error(`[${type}] ${message}`, cause?.message ?? '')
  res.status(status).json({ error: message, type, retryable })
}
