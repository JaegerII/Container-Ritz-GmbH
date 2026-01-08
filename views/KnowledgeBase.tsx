
import React, { useState } from 'react';
import { BRAND_STYLE } from '../constants';
import { BookOpen, Search, Filter, AlertCircle, CheckCircle2, Star, ChevronRight, FileText } from 'lucide-react';

const KnowledgeBase: React.FC<{ navigate: (v: any) => void }> = ({ navigate }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'mandatory'>('all');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const items = [
    { id: 1, title: "Ladungssicherung IV", category: "Sicherheit", mandatory: true, status: 'open', date: '2024-05-30' },
    { id: 2, title: "Arbeitszeitgesetz (Europäisch)", category: "Recht", mandatory: true, status: 'completed', date: '2024-02-15' },
    { id: 3, title: "Umgang mit Gefahrgut (ADR)", category: "Spezial", mandatory: false, status: 'open', date: 'Optional' },
    { id: 4, title: "Eco-Driving Tipps", category: "Fahrweise", mandatory: false, status: 'open', date: 'Freiwillig' },
    { id: 5, title: "Kundenauftreten & Knigge", category: "Service", mandatory: false, status: 'completed', date: '2024-01-10' }
  ];

  if (selectedItem) {
    return (
      <div className="animate-in slide-in-from-right-4 duration-300 min-h-full bg-white">
        <header className="p-4 bg-slate-50 border-b flex items-center justify-between">
           <button onClick={() => setSelectedItem(null)} className="text-slate-500 font-bold flex items-center gap-1">
             <ChevronRight className="rotate-180" size={20} /> Zurück
           </button>
           <button className="text-yellow-500"><Star size={24} /></button>
        </header>
        <div className="p-6 space-y-6 pb-24">
           <div className="space-y-2">
             <span className="bg-[#F47920] text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">{selectedItem.category}</span>
             <h2 className="text-3xl font-black text-slate-800 leading-tight">{selectedItem.title}</h2>
           </div>
           
           <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
             <p className="font-bold text-slate-900">Kurzbeschreibung:</p>
             <p>Diese Unterweisung behandelt die gesetzlichen Grundlagen der Ladungssicherung im Containerdienst. Fokus liegt auf der Sicherung von Absetzmulden und dem korrekten Einsatz von Zurrketten.</p>
             
             <div className="bg-slate-50 p-4 rounded-xl border-l-4 border-slate-200 mt-6 flex items-center gap-3">
               <FileText className="text-slate-400" />
               <div className="flex-1">
                 <p className="text-xs font-bold text-slate-800">PDF-Anhang: Richtlinien_LS_2024.pdf</p>
                 <p className="text-[10px] text-slate-400">1.4 MB - Stand 01/2024</p>
               </div>
               <button className="text-[#F47920] font-bold text-xs">Öffnen</button>
             </div>
           </div>

           <div className="pt-8 border-t border-slate-100">
             <button 
              onClick={() => {
                setSelectedItem(null);
                // Mock logic for status update
              }}
              className={`w-full ${BRAND_STYLE.secondaryButton} flex items-center justify-center gap-3`}
             >
               <CheckCircle2 size={24} />
               Gelesen & Verstanden
             </button>
             <p className="text-[10px] text-center text-slate-400 mt-3 font-medium">
               Mit Klick auf diesen Button bestätigen Sie die Kenntnisnahme digital.
             </p>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <BookOpen className="text-[#F47920]" size={20} />
          <h2 className="text-lg font-black text-slate-800">Wissensbasis</h2>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Anleitungen durchsuchen..."
          className="w-full bg-white border-2 border-slate-100 rounded-2xl py-3 pl-11 pr-4 outline-none focus:border-[#F47920]"
        />
      </div>

      <div className="flex p-1 bg-slate-100 rounded-xl mb-4">
        <button 
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${activeTab === 'all' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400'}`}
        >
          ALLE
        </button>
        <button 
          onClick={() => setActiveTab('mandatory')}
          className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${activeTab === 'mandatory' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400'}`}
        >
          PFLICHT-SCHULUNGEN
        </button>
      </div>

      <div className="space-y-4">
        {items
          .filter(i => activeTab === 'all' || i.mandatory)
          .map(item => (
          <button 
            key={item.id} 
            onClick={() => setSelectedItem(item)}
            className={`${BRAND_STYLE.card} w-full text-left flex items-center gap-4 hover:border-[#F47920] group transition-all`}
          >
            <div className={`p-3 rounded-2xl ${item.status === 'completed' ? 'bg-green-50 text-[#009964]' : 'bg-orange-50 text-[#F47920]'}`}>
              {item.status === 'completed' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">{item.category}</span>
                {item.mandatory && <span className="text-[8px] font-black bg-red-100 text-red-600 px-1.5 py-0.5 rounded uppercase">Pflicht</span>}
              </div>
              <h4 className="font-bold text-slate-800 leading-tight group-hover:text-[#F47920] transition-colors">{item.title}</h4>
              <p className="text-[10px] text-slate-400 mt-1 font-bold italic">Fällig: {item.date}</p>
            </div>
            <ChevronRight size={20} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default KnowledgeBase;
