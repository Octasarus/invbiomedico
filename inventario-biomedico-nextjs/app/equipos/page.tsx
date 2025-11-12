'use client';
import { useEffect, useState } from 'react';
import Topbar from '@/components/Topbar';
import Nav from '@/components/Nav';
import TableEquipos, { type Equipo } from '@/components/TableEquipos';

export default function EquiposPage() {
  const [me, setMe] = useState<{nombre:string,rol:'admin'|'usuario'}|null>(null);
  const [equipos, setEquipos] = useState<Equipo[]>([]);
  const [serie, setSerie] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  useEffect(()=>{
    fetch('/api/me').then(r=>r.json()).then(setMe);
    refresh();
  },[]);

  async function refresh(query?: string) {
    const url = query ? `/api/equipos?serie=${encodeURIComponent(query)}` : '/api/equipos';
    const res = await fetch(url);
    const data = await res.json();
    setEquipos(data);
  }

  async function addEquipo(form: any) {
    const res = await fetch('/api/equipos', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
    if (res.ok) { setShowAdd(false); setSerie(''); refresh(); }
    else alert('No autorizado o error al guardar');
  }

  return (
    <div className="min-h-screen">
      {me && <Topbar nombre={me.nombre} rol={me.rol}/>}
      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-[220px_1fr] gap-6">
        {me && <Nav role={me.rol}/>}
        <main className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Equipos</h2>
            {me?.rol==='admin' && <button onClick={()=>setShowAdd(true)} className="btn-primary">Añadir equipo</button>}
          </div>
          <div className="flex items-center gap-3">
            <input value={serie} onChange={(e)=>{setSerie(e.target.value);}} onKeyDown={(e)=>{ if(e.key==='Enter') refresh(serie); }} placeholder="Buscar por número de serie..." className="input flex-1"/>
            <button onClick={()=>refresh(serie)} className="btn">Buscar</button>
          </div>
          <TableEquipos data={equipos}/>

          {showAdd && (
            <Modal title="Añadir equipo" onClose={()=>setShowAdd(false)}>
              <FormAdd onSave={addEquipo}/>
            </Modal>
          )}
        </main>
      </div>
    </div>
  );
}

function Modal({ title, onClose, children }: any) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-lg">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">{title}</h3>
          <button onClick={onClose} className="text-sm text-gray-600">Cerrar</button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

function FormAdd({ onSave }: any) {
  const [form, setForm] = useState({ serie:'', nombre:'', marca:'', modelo:'', estado:'activo' });
  return (
    <form className="space-y-3" onSubmit={(e)=>{ e.preventDefault(); onSave(form); }}>
      <div className="grid md:grid-cols-2 gap-3">
        <Field label="N° de serie" value={form.serie} onChange={(v:string)=>setForm({...form, serie:v})} required/>
        <Field label="Nombre" value={form.nombre} onChange={(v:string)=>setForm({...form, nombre:v})} required/>
        <Field label="Marca" value={form.marca} onChange={(v:string)=>setForm({...form, marca:v})}/>
        <Field label="Modelo" value={form.modelo} onChange={(v:string)=>setForm({...form, modelo:v})}/>
        <div>
          <label className="text-sm text-gray-600">Estado</label>
          <select value={form.estado} onChange={(e)=>setForm({...form, estado: e.target.value})} className="input mt-1">
            <option value="activo">Activo</option>
            <option value="en_mantenimiento">En mantenimiento</option>
            <option value="inactivo">Inactivo</option>
            <option value="baja">Baja</option>
          </select>
        </div>
      </div>
      <div className="pt-2 flex justify-end">
        <button className="btn-primary">Guardar</button>
      </div>
    </form>
  );
}

function Field({ label, value, onChange, required=false }: any) {
  return (
    <div>
      <label className="text-sm text-gray-600">{label}{required && <span className="text-red-500"> *</span>}</label>
      <input value={value} onChange={(e)=>onChange(e.target.value)} className="input mt-1" required={required}/>
    </div>
  );
}
