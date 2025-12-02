import React from 'react';
import { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  label: string;
  colorClass: string;
  onClick: () => void;
  badgeCount?: number;
  className?: string;
}

export const TileButton: React.FC<Props> = ({ icon: Icon, label, colorClass, onClick, badgeCount, className }) => {
  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center p-4 rounded-3xl shadow-lg active:scale-95 transition-transform duration-100 ${colorClass} ${className}`}
    >
      <Icon size={64} className="mb-4" strokeWidth={2} />
      <span className="text-2xl font-bold">{label}</span>
      
      {badgeCount !== undefined && badgeCount > 0 && (
        <div className="absolute top-4 right-4 bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold border-4 border-white">
          {badgeCount > 9 ? '9+' : badgeCount}
        </div>
      )}
    </button>
  );
};
