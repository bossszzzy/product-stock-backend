import { Request, Response } from 'express';
import * as svc from '../services/product.service';
import { createProductSchema, updateProductSchema } from '../validators/product.validator';

export async function getProducts(req: Request, res: Response) {
  const page = Number(req.query.page ?? 1);
  const pageSize = Number(req.query.pageSize ?? 20);
  const q = (req.query.q as string) || undefined;
  const data = await svc.listProducts({ q, page, pageSize });
  res.json(data);
}

export async function postProduct(req: Request, res: Response) {
  const parsed = createProductSchema.parse(req.body);
  const created = await svc.createProduct(parsed);
  res.status(201).json(created);
}

export async function patchProduct(req: Request, res: Response) {
  const parsed = updateProductSchema.parse(req.body);
  const updated = await svc.updateProduct(req.params.id, parsed);
  res.json(updated);
}
