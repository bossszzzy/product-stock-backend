import { prisma } from '../db/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { envConfig } from '../config/env.config';

export async function register(data: { email: string; fullName: string; password: string; role: any }) {
  const hashed = await bcrypt.hash(data.password, 10);
  const user = await prisma.user.create({ data: { email: data.email, fullName: data.fullName, role: data.role } });
  await prisma.credential.create({ data: { userId: user.id, passwordHash: hashed } });
  return user;
}

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const cred = await prisma.credential.findUnique({ where: { userId: user.id } });
  if (!cred) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const ok = await bcrypt.compare(password, cred.passwordHash);
  if (!ok) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const token = jwt.sign({ userId: user.id, role: user.role }, envConfig.JWT_SECRET, { expiresIn: '8h' });
  return { token, user };
}
