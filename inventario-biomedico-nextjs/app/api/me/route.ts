import { getSession } from '@/lib/auth';

export async function GET() {
  const s = getSession();
  if (!s) return new Response('Unauthorized', { status: 401 });
  return Response.json({ nombre: s.nombre, rol: s.rol });
}
