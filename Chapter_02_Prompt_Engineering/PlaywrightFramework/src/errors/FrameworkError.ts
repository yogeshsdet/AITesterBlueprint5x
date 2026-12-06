export class FrameworkError extends Error {
  constructor(message: string, cause?: unknown) {
    const detail = cause instanceof Error ? `: ${cause.message.split('\n')[0]}` : '';
    super(`${message}${detail}`, { cause });
    this.name = 'FrameworkError';
  }
}
