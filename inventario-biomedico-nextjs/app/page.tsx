import Topbar from '@/components/Topbar';
import Nav from '@/components/Nav';
import TableEquipos from '@/components/TableEquipos';
import { getSession } from '@/lib/auth';
import { getPool } from '@/lib/db';

export default async function Page() {
  const session = getSession()!;
  const pool = await getPool();
  const [equipos] = await pool.query('SELECT id, serie, nombre, marca, modelo, estado FROM equipos ORDER BY id DESC LIMIT 6') as any[];

  const [[stats]] = await pool.query('SELECT COUNT(*) as total, SUM(estado="activo") as activos, SUM(estado="en_mantenimiento") as enMant, SUM(estado="baja") as baja FROM equipos') as any[];

  return (
    <div className="min-h-screen">
      <Topbar nombre={session.nombre} rol={session.rol}/>
      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-[220px_1fr] gap-6">
        <Nav role={session.rol}/>
        <main className="space-y-6">
          <div className="grid md:grid-cols-4 gap-4">
            <KPICard title="Total equipos" value={String(stats.total||0)}/>
            <KPICard title="Activos" value={String(stats.activos||0)}/>
            <KPICard title="En mantenimiento" value={String(stats.enMant||0)}/>
            <KPICard title="Baja" value={String(stats.baja||0)}/>
          </div>
          <section className="card p-4">
            <h3 className="font-medium mb-2">Últimos equipos</h3>
            <TableEquipos data={equipos}/>
          </section>
        </main>
      </div>
    </div>
  );
}

function KPICard({ title, value }: { title: string; value: string }) {
  return (
    <div className="card p-4">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  );
}
