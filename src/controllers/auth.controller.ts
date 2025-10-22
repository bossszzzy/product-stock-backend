import { Request, Response } from 'express';
import * as svc from '../services/auth.service';
import { registerSchema, loginSchema } from '../validators/auth.validator';

export async function postRegister(req: Request, res: Response) {
  const data = registerSchema.parse(req.body);
  const user = await svc.register(data);
  res.status(201).json(user);
}
export async function postLogin(req: Request, res: Response) {
  const { email, password } = loginSchema.parse(req.body);
  const auth = await svc.login(email, password);
  res.json(auth);
}
