import { AppError } from '../errors.js'

/** Checks the request against a schema and exposes the clean values in req.valid. */
export const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse({ body: req.body, params: req.params })
  if (!result.success) {
    next(new AppError('Os dados enviados não são válidos.', { status: 400, type: 'validation_error' }))
    return
  }
  req.valid = result.data
  next()
}
