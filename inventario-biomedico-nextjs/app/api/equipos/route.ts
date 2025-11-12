import { getPool } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const serie = url.searchParams.get('serie');
  const pool = await getPool();
  if (serie) {
    const [rows] = await pool.query('SELECT id, serie, nombre, marca, modelo, estado FROM equipos WHERE serie LIKE ?', [`%${serie}%`]) as any[];
    return Response.json(rows);
  }
  const [rows] = await pool.query('SELECT id, serie, nombre, marca, modelo, estado FROM equipos ORDER BY id DESC') as any[];
  return Response.json(rows);
}

export async function POST(req: Request) {
  const s = getSession();
  if (!s || s.rol !== 'admin') return new Response('Forbidden', { status: 403 });
  const body = await req.json();
  const { serie, nombre, marca, modelo, estado } = body;
  if (!serie || !nombre) return new Response('Bad Request', { status: 400 });
  const pool = await getPool();
  await pool.query('INSERT INTO equipos (serie, nombre, marca, modelo, estado) VALUES (?,?,?,?,?)', [serie, nombre, marca||'', modelo||'', estado||'activo']);
  return Response.json({ ok: true });
}
