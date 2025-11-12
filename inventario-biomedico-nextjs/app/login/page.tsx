'use client';
import { useState } from 'react';
import { Shield } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (res.ok) location.href = '/';
    else {
      const j = await res.json().catch(()=>({message:'Credenciales inválidas'}));
      setError(j.message || 'Credenciales inválidas. Verifique e intente nuevamente.');
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md card p-8">
        <div className="flex items-center gap-2 mb-6">
          <Shield className="w-6 h-6"/>
          <h1 className="text-xl font-semibold">Inventario Biomédico</h1>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Correo</label>
            <input type="email" className="input mt-1" placeholder="admin@hospital.mx" value={email} onChange={e=>setEmail(e.target.value)} required/>
          </div>
          <div>
            <label className="text-sm text-gray-600">Contraseña</label>
            <input type="password" className="input mt-1" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} required/>
          </div>
          {error && <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">{error}</div>}
          <button className="btn-primary w-full py-3">Iniciar sesión</button>
          <p className="text-xs text-gray-500">* El error es genérico; no revela si fue usuario o contraseña.</p>
          <p className="text-xs text-gray-500">Demo: admin@hospital.mx / admin123 · tecnico@hospital.mx / user123</p>
        </form>
      </div>
    </div>
  );
}
