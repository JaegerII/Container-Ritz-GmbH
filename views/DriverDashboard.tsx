
import React from 'react';
import { Profile } from '../types';
import Tile from '../components/Tile';
import { 
  BookOpen, 
  HelpCircle, 
  CheckCircle2, 
  Star, 
  AlertTriangle, 
  MapPin, 
  ClipboardCheck, 
  LogIn, 
  History,
  Calendar
} from 'lucide-react';
import { COLORS } from '../constants';

interface DriverDashboardProps {
  user: Profile;
  navigate: (view: any) => void;
}

const DriverDashboard: React.FC<DriverDashboardProps> = ({ user, navigate }) => {
  return (
    <div className="p-4 space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border-l-8 border-[#009964] shadow-sm">
        <div className="bg-slate-100 p-3 rounded-full">
          <div className="w-8 h-8 font-black flex items-center justify-center text-[#009964]">
            {user.full_name.charAt(0)}
          }</div>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Gute Fahrt,</p>
          <h2 className="text-xl font-black text-slate-800">{user.full_name}</h2>
        </div>
      </div>

      {/* Mandatory Trainings Alert */}
      <button 
        onClick={() => navigate('knowledge')}
        className="w-full bg-[#F47920] text-white p-4 rounded-2xl flex items-center justify-between shadow-lg shadow-orange-100 group overflow-hidden relative"
      >
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-xl">
            <Calendar className="animate-pulse" size={24} />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black uppercase tracking-wider opacity-80">Nächste Schulung fällig</p>
            <p className="text-lg font-bold">Ladungssicherung IV</p>
          </div>
        </div>
        <div className="bg-white/10 p-2 rounded-full group-hover:translate-x-1 transition-transform">
          <CheckCircle2 size={24} />
        </div>
      </button>

      {/* Feature Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Tile 
          icon={HelpCircle} 
          label="Schnell-Fragen" 
          color={COLORS.ORANGE} 
          onClick={() => navigate('faqs')} 
        />
        <Tile 
          icon={BookOpen} 
          label="Wissensbasis" 
          color={COLORS.ORANGE} 
          onClick={() => navigate('knowledge')} 
          badge={3}
        />
        <Tile 
          icon={ClipboardCheck} 
          label="Abfahrtskontrolle" 
          color={COLORS.GREEN} 
          onClick={() => navigate('vehicle')} 
        />
        <Tile 
          icon={LogIn} 
          label="Kunden Check-In" 
          color={COLORS.GREEN} 
          onClick={() => navigate('checkin')} 
        />
        <Tile 
          icon={MapPin} 
          label="UTA Tankstellen" 
          color="#3b82f6" 
          onClick={() => navigate('fuel')} 
        />
        <Tile 
          icon={AlertTriangle} 
          label="Schadensmeldung" 
          color="#ef4444" 
          onClick={() => navigate('accident')} 
        />
        <Tile 
          icon={Star} 
          label="Favoriten" 
          color="#facc15" 
          onClick={() => {}} 
        />
        <Tile 
          icon={History} 
          label="Verlauf" 
          color="#94a3b8" 
          onClick={() => {}} 
        />
      </div>

      {/* Deadline Info */}
      <div className="bg-slate-100 p-4 rounded-2xl space-y-3">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Wichtige Termine</h3>
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-600 font-medium">TÜV / HU:</span>
          <span className="font-bold text-red-500">24.05.2024 (In 12 Tagen)</span>
        </div>
        <div className="flex justify-between items-center text-sm border-t border-slate-200 pt-3">
          <span className="text-slate-600 font-medium">Führerschein:</span>
          <span className="font-bold text-slate-800">12.11.2025</span>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
