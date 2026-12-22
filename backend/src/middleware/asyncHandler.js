/** Sends rejected promises to the error handler (Express 4 does not do it by itself). */
export const asyncHandler = (handler) => (req, res, next) => handler(req, res, next).catch(next)
