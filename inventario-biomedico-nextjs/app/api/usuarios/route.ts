import { getPool } from '@/lib/db';
import { getSession } from '@/lib/auth';
import bcrypt from 'bcryptjs';

export async function GET() {
  const s = getSession();
  if (!s || s.rol !== 'admin') return new Response('Forbidden', { status: 403 });
  const pool = await getPool();
  const [rows] = await pool.query('SELECT u.id, u.nombre, u.email, r.nombre as rol FROM usuarios u JOIN roles r ON r.id = u.rol_id ORDER BY u.id DESC') as any[];
  return Response.json(rows);
}

export async function POST(req: Request) {
  const s = getSession();
  if (!s || s.rol !== 'admin') return new Response('Forbidden', { status: 403 });
  const { nombre, email, password, rol } = await req.json();
  const rolId = rol === 'admin' ? 1 : 2;
  const hash = await bcrypt.hash(password, 10);
  const pool = await getPool();
  await pool.query('INSERT INTO usuarios (nombre,email,hash_password,rol_id,activo) VALUES (?,?,?,?,1)', [nombre, email, hash, rolId]);
  return Response.json({ ok: true });
}
