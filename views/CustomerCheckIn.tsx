
import React, { useState } from 'react';
import { LogIn, LogOut, MapPin, Camera, ClipboardText } from 'lucide-react';
import { BRAND_STYLE } from '../constants';

const CustomerCheckIn: React.FC<{ navigate: (v: any) => void }> = ({ navigate }) => {
  const [status, setStatus] = useState<'idle' | 'arrived' | 'departed'>('idle');
  const [timestamp, setTimestamp] = useState<string | null>(null);

  const handleAction = (type: 'arrived' | 'departed') => {
    setStatus(type);
    setTimestamp(new Date().toLocaleTimeString('de-DE'));
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <LogIn className="text-[#009964]" size={20} />
        <h2 className="text-lg font-black text-slate-800">Kunden Check-In</h2>
      </div>

      <div className={`${BRAND_STYLE.card} bg-slate-900 text-white space-y-4`}>
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-xl">
             <MapPin size={24} className="text-blue-400" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase opacity-60">Aktueller Standort (GPS)</p>
            <p className="text-sm font-bold">Logistikpark Süd-West, Hamburg</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {status === 'idle' || status === 'departed' ? (
          <button 
            onClick={() => handleAction('arrived')}
            className="bg-green-500 hover:bg-green-600 text-white p-10 rounded-3xl flex flex-col items-center gap-4 shadow-xl shadow-green-100 transition-all active:scale-95"
          >
            <LogIn size={64} />
            <span className="text-2xl font-black">ANKUNFT</span>
          </button>
        ) : (
          <div className="space-y-6 animate-in zoom-in-95 duration-200">
            <div className="bg-white border-4 border-green-500 p-6 rounded-3xl text-center shadow-lg">
               <p className="text-[10px] font-black text-slate-400 uppercase">Eingestempelt um</p>
               <p className="text-4xl font-black text-slate-800">{timestamp}</p>
            </div>

            <div className="space-y-4">
              <button className="w-full bg-slate-100 text-slate-600 p-4 rounded-xl flex items-center justify-center gap-2 font-bold">
                <Camera size={20} /> Lieferschein fotografieren
              </button>
              <textarea 
                className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-xl outline-none focus:border-[#F47920] font-medium"
                placeholder="Notizen (z.B. Wartezeit, Rampe...)"
              />
            </div>

            <button 
              onClick={() => handleAction('departed')}
              className="w-full bg-red-500 hover:bg-red-600 text-white p-10 rounded-3xl flex flex-col items-center gap-4 shadow-xl shadow-red-100 transition-all active:scale-95"
            >
              <LogOut size={64} />
              <span className="text-2xl font-black">ABFAHRT</span>
            </button>
          </div>
        )}
      </div>

      {status === 'departed' && (
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 p-6 rounded-3xl text-center space-y-2 animate-in fade-in duration-500">
           <p className="text-slate-400 font-bold">Vorgang abgeschlossen & gespeichert.</p>
           <button onClick={() => navigate('dashboard')} className="text-[#F47920] font-black uppercase text-xs">Zurück zur Übersicht</button>
        </div>
      )}
    </div>
  );
};

export default CustomerCheckIn;
