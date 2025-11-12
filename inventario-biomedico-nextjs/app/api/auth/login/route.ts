import { getPool } from '@/lib/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  const { email, password } = await req.json();
  if (!email || !password) return Response.json({ message: 'Credenciales inválidas.' }, { status: 400 });

  const pool = await getPool();
  const [rows] = await pool.query('SELECT u.id, u.nombre, u.email, u.hash_password, r.nombre AS rol FROM usuarios u JOIN roles r ON r.id = u.rol_id WHERE u.email=? AND u.activo=1 LIMIT 1', [email]) as any[];
  const user = rows[0];
  if (!user) return Response.json({ message: 'Credenciales inválidas. Verifique e intente nuevamente.' }, { status: 401 });
  const ok = await bcrypt.compare(password, user.hash_password);
  if (!ok) return Response.json({ message: 'Credenciales inválidas. Verifique e intente nuevamente.' }, { status: 401 });

  const token = jwt.sign({ id: user.id, nombre: user.nombre, email: user.email, rol: user.rol }, process.env.JWT_SECRET!, { expiresIn: '1d' });
  cookies().set('session', token, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60*60*24 });
  return Response.json({ ok: true });
}
