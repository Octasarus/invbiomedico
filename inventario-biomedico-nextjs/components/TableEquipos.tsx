export interface Equipo {
  id: number;
  serie: string;
  marca: string;
  modelo: string;
  nombre: string;
  area?: string;
  estado: 'activo'|'en_mantenimiento'|'inactivo'|'baja';
  responsable?: string;
}

export default function TableEquipos({ data }: { data: Equipo[] }) {
  const badge = (estado: Equipo['estado']) => {
    const base = 'badge';
    if (estado==='activo') return base + ' bg-green-100 text-green-700';
    if (estado==='en_mantenimiento') return base + ' bg-yellow-100 text-yellow-700';
    if (estado==='baja') return base + ' bg-red-100 text-red-700';
    return base + ' bg-gray-100 text-gray-700';
  };
  return (
    <div className="card overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="text-left p-3">Serie</th>
            <th className="text-left p-3">Nombre</th>
            <th className="text-left p-3">Marca/Modelo</th>
            <th className="text-left p-3">Área</th>
            <th className="text-left p-3">Estado</th>
          </tr>
        </thead>
        <tbody>
          {data.map((e) => (
            <tr key={e.id} className="border-t hover:bg-gray-50">
              <td className="p-3 font-mono">{e.serie}</td>
              <td className="p-3">{e.nombre}</td>
              <td className="p-3">{e.marca} · {e.modelo}</td>
              <td className="p-3">{e.area||'-'}</td>
              <td className="p-3"><span className={badge(e.estado)}>{e.estado}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
