import type { RetryConfig } from '@/utils/types/employeeType';

export const sleep = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms))

export async function withRetry<T>(
  fn: () => Promise<T>,
  config: RetryConfig = { maxAttempts: 3, delay: 1000 }
): Promise<T> {
  let lastError: Error
  
  for (let attempt = 1; attempt <= config.maxAttempts; attempt++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error as Error
      
      if (attempt < config.maxAttempts) {
        const backoffDelay = config.delay * Math.pow(2, attempt - 1)
        console.warn(
          `API request failed (attempt ${attempt}/${config.maxAttempts}). ` +
          `Retrying in ${backoffDelay}ms...`,
          error
        )
        await sleep(backoffDelay)
      }
    }
  }
  throw lastError!
}