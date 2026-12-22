/** An error that is safe to show to the user. */
export class AppError extends Error {
  constructor(message, { status = 500, type = 'internal_error', retryable = false, cause } = {}) {
    super(message, { cause })
    this.name = 'AppError'
    this.status = status
    this.type = type
    this.retryable = retryable
  }
}

/** Translates a failed call to an external API into an AppError. */
export function toUpstreamError(error, serviceName) {
  const options = { status: 503, retryable: true, cause: error }
  const upstreamStatus = error.response?.status

  if (upstreamStatus === 401 || upstreamStatus === 402 || upstreamStatus === 403) {
    return new AppError(`O serviço de ${serviceName} recusou o pedido do servidor. Tenta mais tarde.`, { ...options, type: 'auth_error' })
  }
  if (upstreamStatus === 429) {
    return new AppError(`O serviço de ${serviceName} atingiu o limite de pedidos. Tenta daqui a pouco.`, { ...options, type: 'server_error' })
  }
  if (upstreamStatus) {
    return new AppError(`O serviço de ${serviceName} está temporariamente indisponível.`, { ...options, type: 'server_error' })
  }
  return new AppError(`Não foi possível contactar o serviço de ${serviceName}.`, { ...options, type: 'connection_error' })
}
