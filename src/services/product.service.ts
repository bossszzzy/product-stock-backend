import { prisma } from '../db/prisma';

export async function listProducts({ q, page, pageSize }:
  { q?: string; page: number; pageSize: number }) {
  const where = q ? {
    OR: [
      { name: { contains: q, mode: 'insensitive' } },
      { sku:  { contains: q, mode: 'insensitive' } },
    ],
  } : {};
  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: true },
      skip: (page-1)*pageSize,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.product.count({ where }),
  ]);
  return { items, total, page, pageSize };
}

export function createProduct(data: any) {
  return prisma.product.create({ data });
}

export function updateProduct(id: string, data: any) {
  return prisma.product.update({ where: { id }, data });
}
