import Topbar from '@/components/Topbar';
import Nav from '@/components/Nav';
import { getSession } from '@/lib/auth';

export default function AjustesPage() {
  const session = getSession()!;
  return (
    <div className="min-h-screen">
      <Topbar nombre={session.nombre} rol={session.rol}/>
      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-[220px_1fr] gap-6">
        <Nav role={session.rol}/>
        <main className="space-y-2">
          <h2 className="text-lg font-semibold">Ajustes</h2>
          <p className="text-sm text-gray-600">Aquí podrás subir logos, configurar encabezado de reportes, definir áreas/estados, etc.</p>
        </main>
      </div>
    </div>
  );
}
