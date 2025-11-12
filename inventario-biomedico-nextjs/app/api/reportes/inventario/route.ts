import { getPool } from '@/lib/db';

export async function GET() {
  const pool = await getPool();
  const [rows] = await pool.query('SELECT serie,nombre,marca,modelo,estado FROM equipos ORDER BY id DESC') as any[];
  const headers = ['serie','nombre','marca','modelo','estado'];
  const csv = [headers.join(','), ...rows.map((r:any)=> headers.map(h => `"${String(r[h]??'').replaceAll('"','"')}"`).join(','))].join('\n');
  return new Response(csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
