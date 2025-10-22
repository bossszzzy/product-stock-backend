import { NextFunction, Request, Response } from "express";
import z, { ZodType } from "zod";
import { validateError } from "../utils/validate-error";

export const validate =
  (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const { success, error, data } = schema.safeParse(req.body);
    if (!success) {
      throw new validateError(z.flattenError(error));
    }
    req.body = data;
    next();
  };
