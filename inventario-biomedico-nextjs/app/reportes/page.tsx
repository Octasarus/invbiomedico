'use client';
import { useEffect, useState } from 'react';
import Topbar from '@/components/Topbar';
import Nav from '@/components/Nav';

export default function ReportesPage() {
  const [me, setMe] = useState<{nombre:string,rol:'admin'|'usuario'}|null>(null);
  useEffect(()=>{ fetch('/api/me').then(r=>r.json()).then(setMe); },[]);

  async function csvInventario() {
    const res = await fetch('/api/reportes/inventario');
    const blob = await res.blob();
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'inventario.csv';
    link.click();
  }

  return (
    <div className="min-h-screen">
      {me && <Topbar nombre={me.nombre} rol={me.rol}/>}
      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-[220px_1fr] gap-6">
        {me && <Nav role={me.rol}/>}
        <main className="space-y-4">
          <h2 className="text-lg font-semibold">Reportes</h2>
          <div className="card p-4">
            <p className="text-sm text-gray-600 mb-4">Descarga el inventario actual en CSV o imprime (para PDF usa la impresión del navegador).</p>
            <div className="flex gap-3">
              <button onClick={csvInventario} className="btn">Inventario CSV</button>
              <button onClick={()=>window.print()} className="btn">Imprimir/PDF</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
