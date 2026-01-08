
import React from 'react';
import { Profile } from '../types';
// Added ChevronRight to the import list
import { 
  BarChart3, 
  Users, 
  Settings, 
  FilePlus, 
  Truck, 
  Bell, 
  Download,
  AlertOctagon,
  ChevronRight
} from 'lucide-react';
import { BRAND_STYLE } from '../constants';

interface AdminDashboardProps {
  user: Profile;
  navigate: (view: any) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, navigate }) => {
  const stats = [
    { label: 'Offene Schulungen', val: '12', color: 'text-orange-500' },
    { label: 'Fahrzeuge Defekt', val: '2', color: 'text-red-500' },
    { label: 'Incidents (7d)', val: '1', color: 'text-slate-700' }
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Admin-Panel</p>
        <h2 className="text-2xl font-black">Zentrale Verwaltung</h2>
        
        <div className="grid grid-cols-3 gap-4 mt-6">
          {stats.map(s => (
            <div key={s.label} className="bg-white/5 p-3 rounded-2xl text-center">
              <p className={`text-xl font-black ${s.color}`}>{s.val}</p>
              <p className="text-[8px] uppercase font-bold opacity-60 leading-tight">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className={`${BRAND_STYLE.card} flex flex-col items-center gap-3 active:scale-95 transition-all border-2 border-slate-50`}>
          <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl">
            <FilePlus size={28} />
          </div>
          <span className="font-bold text-sm">Content-Mgmt</span>
        </button>
        
        <button className={`${BRAND_STYLE.card} flex flex-col items-center gap-3 active:scale-95 transition-all border-2 border-slate-50`}>
          <div className="p-3 bg-green-50 text-[#009964] rounded-2xl">
            <Users size={28} />
          </div>
          <span className="font-bold text-sm">Benutzer</span>
        </button>

        <button className={`${BRAND_STYLE.card} flex flex-col items-center gap-3 active:scale-95 transition-all border-2 border-slate-50`}>
          <div className="p-3 bg-red-50 text-red-500 rounded-2xl">
            <Truck size={28} />
          </div>
          <span className="font-bold text-sm">Fahrzeugpark</span>
        </button>

        <button className={`${BRAND_STYLE.card} flex flex-col items-center gap-3 active:scale-95 transition-all border-2 border-slate-50`}>
          <div className="p-3 bg-purple-50 text-purple-500 rounded-2xl">
            <Bell size={28} />
          </div>
          <span className="font-bold text-sm">Fristen</span>
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Aktuelle Vorfälle</h3>
        <div className="bg-white border-2 border-red-100 p-4 rounded-2xl flex items-center gap-4">
           <AlertOctagon className="text-red-500 shrink-0" />
           <div className="flex-1">
             <p className="text-xs font-bold text-slate-800">Unfallbericht #721</p>
             <p className="text-[10px] text-slate-400">Fahrer: Hans Trucker • Vor 2h</p>
           </div>
           <ChevronRight size={18} className="text-slate-300" />
        </div>
      </div>

      <div className="pt-4">
        <button className="w-full bg-slate-100 text-slate-500 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2">
           <Download size={16} />
           Export CSV / PDF (Monat)
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
