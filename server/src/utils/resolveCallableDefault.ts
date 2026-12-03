/**
 * Unwraps ESM/CommonJS default-exported middleware factories across NodeNext,
 * CommonJS, and serverless bundler interop layers.
 */
export function resolveCallableDefault<T>(mod: unknown): T {
  let current: unknown = mod;

  for (let depth = 0; depth < 3; depth += 1) {
    if (typeof current === 'function') {
      return current as T;
    }
    if (current && typeof current === 'object' && 'default' in current) {
      current = (current as { default: unknown }).default;
      continue;
    }
    break;
  }

  throw new TypeError('Expected callable default export from module');
}
