import { prisma } from '../db/prisma';
import { Prisma, TransactionType } from '../../prisma/generated/prisma';

function deltaByType(type: TransactionType, qty: number) {
  switch (type) {
    case 'RECEIVE':
    case 'RETURN': return qty;
    case 'WITHDRAW':
    case 'ISSUE':  return -qty;
  }
}

async function applyMovement(
  userId: string,
  type: TransactionType,
  d: { productId: string; quantity: number; note?: string; transactionDate: Date },
) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUnique({ where: { id: d.productId } });
    if (!product) throw Object.assign(new Error('Product not found'), { status: 404 });

    const newQty = product.quantity + deltaByType(type, d.quantity);
    if (newQty < 0) {
      throw Object.assign(new Error('Insufficient stock'), {
        status: 400, details: { available: product.quantity, requested: d.quantity },
      });
    }

    await tx.product.update({ where: { id: product.id }, data: { quantity: newQty } });

    const trx = await tx.transaction.create({
      data: {
        productId: product.id,
        userId,
        type,
        quantity: d.quantity,
        note: d.note,
        transactionDate: d.transactionDate,
      },
    });

    return { transaction: trx, balance: newQty };
  }, { isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted });
}

export const receive  = (userId: string, d: any) => applyMovement(userId, 'RECEIVE', d);
export const withdraw = (userId: string, d: any) => applyMovement(userId, 'WITHDRAW', d);
export const issue    = (userId: string, d: any) => applyMovement(userId, 'ISSUE', d);
export const ret      = (userId: string, d: any) => applyMovement(userId, 'RETURN', d);

export async function listTransactions(
  { page, pageSize, productId, type }:
  { page: number; pageSize: number; productId?: string; type?: TransactionType }
) {
  const where: any = {};
  if (productId) where.productId = productId;
  if (type) where.type = type;

  const [items, total] = await Promise.all([
    prisma.transaction.findMany({
      where,
      include: { product: true, user: { select: { id: true, email: true, fullName: true } } },
      skip: (page-1)*pageSize, take: pageSize, orderBy: { createdAt: 'desc' },
    }),
    prisma.transaction.count({ where }),
  ]);
  return { items, total, page, pageSize };
}

export function getTransactionById(id: string) {
  return prisma.transaction.findUnique({
    where: { id },
    include: { product: true, user: { select: { id: true, email: true, fullName: true } } },
  });
}
