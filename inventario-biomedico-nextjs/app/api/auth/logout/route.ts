import { cookies } from 'next/headers';

export async function POST() {
  cookies().set('session', '', { httpOnly: true, maxAge: 0, path: '/' });
  return Response.json({ ok: true });
}
