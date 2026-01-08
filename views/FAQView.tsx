
import React, { useState } from 'react';
import { BRAND_STYLE, COLORS } from '../constants';
import { Search, Info, HelpCircle, ChevronRight, Calculator } from 'lucide-react';

const FAQView: React.FC<{ navigate: (v: any) => void }> = ({ navigate }) => {
  const [hours, setHours] = useState<string>('');
  const [breakTaken, setBreakTaken] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    { q: "Wie lange darf ich heute noch fahren?", a: "Die tägliche Lenkzeit beträgt max. 9 Stunden (2x pro Woche 10 Stunden)." },
    { q: "Was tun bei einem Unfall?", a: "1. Absichern, 2. Hilfe leisten, 3. Polizei rufen, 4. Schadensmeldung in der App ausfüllen." },
    { q: "Wo finde ich UTA Tankstellen?", a: "Nutze das Karten-Modul 'UTA Tankstellen' im Hauptmenü." },
    { q: "Wann ist die nächste Unterweisung fällig?", a: "Dies wird dir im Dashboard unter 'Wichtige Termine' angezeigt." }
  ];

  const calculateRemaining = () => {
    const h = parseFloat(hours) || 0;
    const remaining = Math.max(0, 9 - h);
    return remaining.toFixed(1);
  };

  return (
    <div className="p-4 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Driving Time Helper */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Calculator className="text-[#F47920]" size={20} />
          <h2 className="text-lg font-black text-slate-800">Lenkzeit Helfer</h2>
        </div>
        
        <div className={`${BRAND_STYLE.card} space-y-6`}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Heute gefahren (h)</label>
              <input 
                type="number" 
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold text-xl outline-none focus:border-[#F47920]"
                placeholder="0.0"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Pause gemacht?</label>
              <button 
                onClick={() => setBreakTaken(!breakTaken)}
                className={`w-full h-16 rounded-xl font-bold transition-all border-2 ${breakTaken ? 'bg-[#009964] text-white border-[#009964]' : 'bg-slate-50 text-slate-400 border-slate-100'}`}
              >
                {breakTaken ? 'JA' : 'NEIN'}
              </button>
            </div>
          </div>

          <div className="bg-[#F47920] text-white p-4 rounded-xl flex items-center justify-between">
            <div className="text-left">
              <p className="text-[10px] uppercase font-black opacity-80">Restzeit ca.</p>
              <p className="text-3xl font-black">{calculateRemaining()} Std.</p>
            </div>
            <Info size={32} opacity={0.3} />
          </div>

          <p className="text-[10px] text-slate-400 italic leading-snug">
            HINWEIS: Dies ist nur eine Orientierung. Der Tachograph und die gesetzlichen Vorschriften sind maßgeblich.
          </p>
        </div>
      </section>

      {/* FAQ Search */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <HelpCircle className="text-[#F47920]" size={20} />
          <h2 className="text-lg font-black text-slate-800">Häufige Fragen (FAQ)</h2>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Suche nach Themen..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-[#F47920] shadow-sm font-medium"
          />
        </div>

        <div className="space-y-3">
          {faqs.filter(f => f.q.toLowerCase().includes(searchTerm.toLowerCase())).map((faq, idx) => (
            <details key={idx} className="group bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all shadow-sm">
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-slate-50">
                <span className="font-bold text-slate-700 pr-4">{faq.q}</span>
                <ChevronRight className="text-slate-400 group-open:rotate-90 transition-transform" size={20} />
              </summary>
              <div className="p-5 pt-0 text-slate-500 text-sm leading-relaxed border-t border-slate-50">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FAQView;
