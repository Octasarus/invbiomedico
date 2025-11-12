import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export interface Session {
  id: number;
  nombre: string;
  email: string;
  rol: 'admin' | 'usuario';
}

export function getSession(): Session | null {
  const cookie = cookies().get('session')?.value;
  if (!cookie) return null;
  try {
    const payload = jwt.verify(cookie, process.env.JWT_SECRET!) as Session;
    return payload;
  } catch {
    return null;
  }
}
