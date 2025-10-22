import { HttpError } from "./http-error";

export class validateError extends HttpError {
  readonly statusCode = 401;
  constructor(details: unknown) {
    super("Validation failed", details);
  }
}
