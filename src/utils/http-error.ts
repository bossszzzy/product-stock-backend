export abstract class HttpError extends Error {
  abstract statusCode: number;
  constructor(message: string, public details?: any) {
    super(message);
  }
}
