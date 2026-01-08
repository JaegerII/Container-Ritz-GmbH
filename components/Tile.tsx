
import React from 'react';
import { LucideIcon } from 'lucide-react';
import { BRAND_STYLE } from '../constants';

interface TileProps {
  icon: LucideIcon;
  label: string;
  color: string;
  onClick: () => void;
  badge?: number;
}

const Tile: React.FC<TileProps> = ({ icon: Icon, label, color, onClick, badge }) => {
  return (
    <button 
      onClick={onClick}
      className={`${BRAND_STYLE.tile} border-slate-100 hover:border-[#F47920] bg-white relative group`}
    >
      {badge && badge > 0 && (
        <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full ring-2 ring-white">
          {badge}
        </span>
      )}
      <div 
        className="p-3 rounded-2xl mb-1 group-hover:scale-110 transition-transform duration-200"
        style={{ backgroundColor: `${color}15`, color: color }}
      >
        <Icon size={32} strokeWidth={2.5} />
      </div>
      <span className="text-sm font-bold text-slate-700 leading-tight">
        {label}
      </span>
    </button>
  );
};

export default Tile;
