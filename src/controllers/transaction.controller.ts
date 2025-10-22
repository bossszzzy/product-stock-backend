import { Request, Response } from 'express';
import { receiveSchema, withdrawSchema, issueSchema, returnSchema } from '../validators/transaction.validator';
import * as svc from '../services/transaction.service';

export async function postReceive(req: Request, res: Response) {
  const input = receiveSchema.parse(req.body);
  const userId = (req as any).user.userId as string;
  const result = await svc.receive(userId, input);
  res.status(201).json(result);
}
export async function postWithdraw(req: Request, res: Response) {
  const input = withdrawSchema.parse(req.body);
  const userId = (req as any).user.userId as string;
  const result = await svc.withdraw(userId, input);
  res.status(201).json(result);
}
export async function postIssue(req: Request, res: Response) {
  const input = issueSchema.parse(req.body);
  const userId = (req as any).user.userId as string;
  const result = await svc.issue(userId, input);
  res.status(201).json(result);
}
export async function postReturn(req: Request, res: Response) {
  const input = returnSchema.parse(req.body);
  const userId = (req as any).user.userId as string;
  const result = await svc.ret(userId, input);
  res.status(201).json(result);
}

export async function getTransactions(req: Request, res: Response) {
  const page = Number(req.query.page ?? 1);
  const pageSize = Number(req.query.pageSize ?? 20);
  const type = req.query.type as any;
  const productId = (req.query.productId as string) || undefined;
  const data = await svc.listTransactions({ page, pageSize, productId, type });
  res.json(data);
}

export async function getTransaction(req: Request, res: Response) {
  const data = await svc.getTransactionById(req.params.id);
  if (!data) return res.status(404).json({ message: 'Not found' });
  res.json(data);
}
