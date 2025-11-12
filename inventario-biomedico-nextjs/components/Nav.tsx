'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Wrench, FileText, Users, Settings } from 'lucide-react';

export default function Nav({ role }: { role: 'admin' | 'usuario' }) {
  const pathname = usePathname();
  const Item = ({ href, label, icon }: any) => (
    <Link href={href} className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm ${pathname===href ? 'bg-black text-white' : 'hover:bg-gray-50 border'}`}>
      {icon}<span>{label}</span>
    </Link>
  );
  return (
    <aside className="card p-3 h-fit">
      <nav className="space-y-1">
        <Item href="/" label="Inicio" icon={<Home className="w-4 h-4" />} />
        <Item href="/equipos" label="Equipos" icon={<Wrench className="w-4 h-4" />} />
        <Item href="/reportes" label="Reportes" icon={<FileText className="w-4 h-4" />} />
        {role === 'admin' && (
          <>
            <div className="pt-2 pb-1 text-xs uppercase tracking-wide text-gray-400">Administración</div>
            <Item href="/usuarios" label="Usuarios" icon={<Users className="w-4 h-4" />} />
            <Item href="/ajustes" label="Ajustes" icon={<Settings className="w-4 h-4" />} />
          </>
        )}
      </nav>
    </aside>
  );
}
