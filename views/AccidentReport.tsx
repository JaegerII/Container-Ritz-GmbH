
import React, { useState } from 'react';
import { BRAND_STYLE } from '../constants';
import { AlertCircle, Camera, Users, MapPin, CheckCircle } from 'lucide-react';

const AccidentReport: React.FC<{ navigate: (v: any) => void }> = ({ navigate }) => {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold">1. Art des Vorfalls</h3>
            <div className="grid grid-cols-1 gap-3">
              {['Auffahrunfall', 'Parkschaden', 'Ladungsschaden', 'Technischer Defekt', 'Sonstiges'].map(type => (
                <button key={type} onClick={() => setStep(2)} className="text-left p-5 border-2 border-slate-100 rounded-2xl font-bold hover:border-[#F47920] active:bg-slate-50">
                  {type}
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold">2. Fotos aufnehmen</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="aspect-square bg-slate-100 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-300">
                <Camera size={32} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-400 uppercase">Nahaufnahme</span>
              </button>
              <button className="aspect-square bg-slate-100 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-300">
                <Camera size={32} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-400 uppercase">Übersicht</span>
              </button>
            </div>
            <button onClick={() => setStep(3)} className={`w-full ${BRAND_STYLE.primaryButton}`}>Weiter</button>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold">3. Beteiligte Personen</h3>
            <textarea 
              className="w-full h-32 bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl outline-none focus:border-[#F47920]"
              placeholder="Namen, Kennzeichen, Versicherung..."
            />
            <button onClick={() => setStep(4)} className={`w-full ${BRAND_STYLE.primaryButton}`}>Weiter</button>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-red-600">4. Sofortmaßnahmen</h3>
            <div className="space-y-3">
              {['Warnweste anlegen', 'Unfallstelle absichern', 'Erste Hilfe leisten', 'Polizei gerufen'].map(m => (
                <label key={m} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-xl cursor-pointer">
                  <input type="checkbox" className="w-6 h-6 rounded-lg border-2 border-slate-200 accent-[#009964]" />
                  <span className="font-bold text-slate-700">{m}</span>
                </label>
              ))}
            </div>
            <button onClick={() => setStep(5)} className={`w-full ${BRAND_STYLE.primaryButton}`}>Abschließen</button>
          </div>
        );
      case 5:
        return (
          <div className="text-center py-10 space-y-6">
            <div className="bg-green-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-green-100">
               <CheckCircle size={56} color="white" />
            </div>
            <h3 className="text-2xl font-black text-slate-800">Bericht gesendet</h3>
            <p className="text-slate-500">Die Zentrale wurde informiert. Ein Disponent wird sich in Kürze bei Ihnen melden.</p>
            <button onClick={() => navigate('dashboard')} className={`w-full ${BRAND_STYLE.primaryButton}`}>Zurück zum Dashboard</button>
          </div>
        );
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertCircle className="text-red-500" size={20} />
          <h2 className="text-lg font-black text-slate-800">Schadensmeldung</h2>
        </div>
        <div className="text-[10px] font-black text-slate-400">SCHRITT {step}/{totalSteps}</div>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-6">
        <div className="bg-[#F47920] h-full transition-all duration-300" style={{ width: `${(step/totalSteps)*100}%` }} />
      </div>

      {renderStep()}
    </div>
  );
};

export default AccidentReport;
