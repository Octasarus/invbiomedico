'use client';
import { useEffect, useState } from 'react';
import Topbar from '@/components/Topbar';
import Nav from '@/components/Nav';

export default function UsuariosPage() {
  const [me, setMe] = useState<{nombre:string,rol:'admin'|'usuario'}|null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ nombre:'', email:'', rol:'usuario', password:'' });

  useEffect(()=>{
    fetch('/api/me').then(r=>r.json()).then(setMe);
    refresh();
  },[]);

  async function refresh() {
    const res = await fetch('/api/usuarios');
    setUsers(await res.json());
  }
  async function add() {
    const res = await fetch('/api/usuarios', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
    if (res.ok) { setShow(false); setForm({ nombre:'', email:'', rol:'usuario', password:'' }); refresh(); }
    else alert('No autorizado o error');
  }

  return (
    <div className="min-h-screen">
      {me && <Topbar nombre={me.nombre} rol={me.rol}/>}
      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-[220px_1fr] gap-6">
        {me && <Nav role={me.rol}/>}
        <main className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Usuarios</h2>
            <button onClick={()=>setShow(true)} className="btn">Nuevo usuario</button>
          </div>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr><th className="text-left p-3">Nombre</th><th className="text-left p-3">Correo</th><th className="text-left p-3">Rol</th></tr>
              </thead>
              <tbody>
                {users.map((u:any)=> (
                  <tr key={u.id} className="border-t">
                    <td className="p-3">{u.nombre}</td>
                    <td className="p-3">{u.email}</td>
                    <td className="p-3 uppercase">{u.rol}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {show && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
              <div className="bg-white w-full max-w-xl rounded-2xl shadow-lg">
                <div className="flex items-center justify-between p-4 border-b">
                  <h3 className="font-semibold">Registrar usuario</h3>
                  <button onClick={()=>setShow(false)} className="text-sm text-gray-600">Cerrar</button>
                </div>
                <div className="p-4 space-y-3">
                  <Field label="Nombre" value={form.nombre} onChange={(v:string)=>setForm({...form, nombre:v})}/>
                  <Field label="Correo" value={form.email} onChange={(v:string)=>setForm({...form, email:v})}/>
                  <div>
                    <label className="text-sm text-gray-600">Rol</label>
                    <select value={form.rol} onChange={(e)=>setForm({...form, rol: e.target.value})} className="input mt-1">
                      <option value="usuario">Usuario</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <Field label="Contraseña" type="password" value={form.password} onChange={(v:string)=>setForm({...form, password:v})}/>
                  <div className="pt-2 flex justify-end"><button onClick={add} className="btn-primary">Crear usuario</button></div>
                  <p className="text-xs text-gray-500">En producción, aplicar políticas de complejidad y MFA si aplica.</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type='text' }: any) {
  return (
    <div>
      <label className="text-sm text-gray-600">{label}</label>
      <input type={type} value={value} onChange={(e)=>onChange(e.target.value)} className="input mt-1"/>
    </div>
  );
}
