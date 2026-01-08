
import React, { useState } from 'react';
import { BRAND_STYLE } from '../constants';
import { Camera, Check, X, ClipboardList, Info } from 'lucide-react';

const VehicleCheck: React.FC<{ navigate: (v: any) => void }> = ({ navigate }) => {
  const [step, setStep] = useState(0);
  const items = [
    { id: 1, label: "Reifen & Felgen (Zustand/Druck)", icon: "🛞" },
    { id: 2, label: "Beleuchtung (Scheinwerfer/Blinker)", icon: "💡" },
    { id: 3, label: "Bremsanlage (Funktionstest)", icon: "🛑" },
    { id: 4, label: "Betriebsflüssigkeiten (Öl/Wasser)", icon: "🧪" },
    { id: 5, label: "Ladungssicherungsmittel (Gurte/Hölzer)", icon: "⛓️" }
  ];

  const [results, setResults] = useState<Record<number, boolean>>({});

  const handleToggle = (id: number, ok: boolean) => {
    setResults(prev => ({ ...prev, [id]: ok }));
    if (step < items.length - 1) {
      setTimeout(() => setStep(step + 1), 200);
    }
  };

  const isFinished = Object.keys(results).length === items.length;

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <ClipboardList className="text-[#009964]" size={20} />
          <h2 className="text-lg font-black text-slate-800">Abfahrtskontrolle</h2>
        </div>
        <span className="text-[10px] font-black text-white bg-slate-900 px-3 py-1 rounded-full uppercase tracking-widest">
          LKW-ID: HH-DH-123
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-[#009964] h-full transition-all duration-300"
          style={{ width: `${(Object.keys(results).length / items.length) * 100}%` }}
        />
      </div>

      {!isFinished ? (
        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
          <div className={`${BRAND_STYLE.card} text-center py-12 space-y-4`}>
            <div className="text-6xl mb-4">{items[step].icon}</div>
            <h3 className="text-2xl font-black text-slate-800 px-4">{items[step].label}</h3>
            <p className="text-sm text-slate-400 px-8">Prüfen Sie den Zustand visuell und akustisch auf Mängel.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => handleToggle(items[step].id, false)}
              className="bg-red-50 text-red-600 p-6 rounded-2xl border-2 border-red-100 flex flex-col items-center gap-2 active:scale-95 transition-all"
            >
              <X size={40} />
              <span className="font-bold">DEFEKT</span>
            </button>
            <button 
              onClick={() => handleToggle(items[step].id, true)}
              className="bg-green-50 text-[#009964] p-6 rounded-2xl border-2 border-green-100 flex flex-col items-center gap-2 active:scale-95 transition-all"
            >
              <Check size={40} />
              <span className="font-bold">I.O.</span>
            </button>
          </div>

          <button className="w-full bg-slate-100 text-slate-500 p-4 rounded-xl flex items-center justify-center gap-2 font-bold">
            <Camera size={20} />
            Foto hinzufügen
          </button>
        </div>
      ) : (
        <div className="animate-in zoom-in-95 duration-300 space-y-6">
          <div className="bg-green-50 border-2 border-green-100 p-8 rounded-3xl text-center space-y-4">
            <div className="bg-[#009964] w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-100">
              <Check size={48} color="white" />
            </div>
            <h3 className="text-2xl font-black text-slate-800">Kontrolle beendet</h3>
            <p className="text-slate-500 text-sm">Alle Punkte wurden geprüft. Ihre Bestätigung wird digital signiert.</p>
          </div>

          <div className="bg-white border border-slate-100 p-4 rounded-2xl flex items-start gap-3">
            <Info className="text-[#F47920] shrink-0" size={20} />
            <p className="text-[10px] text-slate-400 font-medium leading-normal">
              Mit dem Absenden bestätige ich die ordnungsgemäße Durchführung der Abfahrtskontrolle gemäß § 36 StVZO und DGUV Vorschrift 70.
            </p>
          </div>

          <button 
            onClick={() => navigate('dashboard')}
            className={`w-full ${BRAND_STYLE.secondaryButton}`}
          >
            Digital Signieren & Senden
          </button>
        </div>
      )}
    </div>
  );
};

export default VehicleCheck;
