
import React from 'react';
import { MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { BRAND_STYLE } from '../constants';

const FuelStations: React.FC<{ navigate: (v: any) => void }> = ({ navigate }) => {
  const stations = [
    { id: 1, name: "UTA Tankstelle - TotalEnergies", dist: "1.2 km", addr: "Hansastraße 42, 20457 Hamburg", open: true },
    { id: 2, name: "Shell Station (UTA Akzeptanz)", dist: "3.5 km", addr: "Billhorner Röhrendamm, 20539 Hamburg", open: true },
    { id: 3, name: "Aral Autohof - UTA Partner", dist: "8.1 km", addr: "Peuter Elbdeich 11, 20539 Hamburg", open: false }
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <MapPin className="text-blue-500" size={20} />
        <h2 className="text-lg font-black text-slate-800">UTA Tankstellen in der Nähe</h2>
      </div>

      <div className="bg-blue-500 h-40 rounded-3xl flex items-center justify-center text-white relative overflow-hidden shadow-inner">
         {/* Simulated Map Background */}
         <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
         <div className="relative flex flex-col items-center">
            <MapPin size={48} className="animate-bounce" />
            <span className="font-black tracking-tighter text-sm uppercase mt-1">Live Karte</span>
         </div>
      </div>

      <div className="space-y-4">
        {stations.map(station => (
          <div key={station.id} className={`${BRAND_STYLE.card} space-y-4 border-l-4 ${station.open ? 'border-green-500' : 'border-slate-300'}`}>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-black text-slate-800 leading-tight">{station.name}</h4>
                <p className="text-xs text-slate-400 mt-1">{station.addr}</p>
              </div>
              <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded-lg">
                {station.dist}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold">
              <div className={`flex items-center gap-1 ${station.open ? 'text-green-600' : 'text-slate-400'}`}>
                <Clock size={14} />
                <span>{station.open ? 'Jetzt Geöffnet' : 'Geschlossen'}</span>
              </div>
              <div className="flex items-center gap-1 text-slate-400">
                <Phone size={14} />
                <span>Kontakt</span>
              </div>
            </div>

            <button className="w-full bg-slate-900 text-white p-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm">
              <Navigation size={18} />
              Navigation starten
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FuelStations;
