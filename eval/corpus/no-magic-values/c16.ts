export enum HttpStatus {
  Ok = 200,
  NotFound = 404,
  TooManyRequests = 429,
  ServiceUnavailable = 503,
}

export function isRetryable(status: number): boolean {
  return status === HttpStatus.TooManyRequests || status === HttpStatus.ServiceUnavailable;
}
