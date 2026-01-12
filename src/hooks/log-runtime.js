import { logger } from '../logger.js'

export const logRuntime = async (context, next) => {
  const startTime = Date.now()
  // run everything else (other hooks and the main method)
  await next()

  const duration = Date.now() - startTime
  logger.info(
    `Calling ${context.method} on ${context.path} took ${duration}ms`
  )
}
