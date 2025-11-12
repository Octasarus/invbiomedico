'use client';
import { LogOut, Shield } from 'lucide-react';

export default function Topbar({ nombre, rol }: { nombre: string; rol: 'admin'|'usuario' }) {
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    location.href = '/login';
  }
  return (
    <header className="sticky top-0 z-10 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5"/>
          <span className="font-medium">Inventario Biomédico</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-600">{nombre} · <span className="uppercase">{rol}</span></div>
          <button onClick={logout} className="btn"><LogOut className="w-4 h-4"/>Salir</button>
        </div>
      </div>
    </header>
  );
}
