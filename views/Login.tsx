
import React, { useState } from 'react';
import { UserRole, Profile } from '../types';
import { BRAND_STYLE } from '../constants';
import { Lock, Mail } from 'lucide-react';

interface LoginProps {
  onLogin: (profile: Profile) => void;
}

const LoginView: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('driver@demo.com');
  const [role, setRole] = useState<UserRole>(UserRole.EMPLOYEE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: Math.random().toString(36).substr(2, 9),
      email: email,
      full_name: role === UserRole.ADMIN ? 'Admin User' : 'Hans Trucker',
      role: role
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-8 pt-20">
      <div className="flex flex-col items-center mb-12">
        <div className="mb-8 w-full flex justify-center">
          <img 
            src="https://container-ritz.de/wp-content/uploads/2021/05/logo.png" 
            alt="Container Ritz Logo" 
            className="w-64 h-auto object-contain"
          />
        </div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Mitarbeiter Portal</h1>
        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">
          Containerdienst & Logistik
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase ml-1">E-Mail Adresse</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl py-4 pl-12 pr-4 focus:border-[#F47920] outline-none transition-all font-medium"
              placeholder="name@container-ritz.de"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase ml-1">Passwort</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="password" 
              defaultValue="password"
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl py-4 pl-12 pr-4 focus:border-[#F47920] outline-none transition-all font-medium"
              placeholder="••••••••"
            />
          </div>
        </div>

        <div className="flex p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setRole(UserRole.EMPLOYEE)}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${role === UserRole.EMPLOYEE ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}
          >
            Fahrer
          </button>
          <button
            type="button"
            onClick={() => setRole(UserRole.ADMIN)}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${role === UserRole.ADMIN ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}
          >
            Verwaltung
          </button>
        </div>

        <button type="submit" className={`w-full ${BRAND_STYLE.primaryButton} mt-4`}>
          Anmelden
        </button>
      </form>

      <div className="mt-auto text-center pt-8">
        <p className="text-slate-400 text-xs font-medium">
          Passwort vergessen? <span className="text-[#F47920] font-bold cursor-pointer">Support anfordern</span>
        </p>
      </div>
    </div>
  );
};

export default LoginView;
