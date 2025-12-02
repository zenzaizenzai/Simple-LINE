import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Users, Camera, LayoutGrid, Stethoscope } from 'lucide-react';
import { TileButton } from '../components/TileButton';
import { AppRoute } from '../types';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-raku-green text-white p-6 text-center shadow-md">
        <h1 className="text-3xl font-bold">らくらくメニュー</h1>
      </header>

      <main className="flex-grow p-4">
        {/* Grid Layout: Top 3, Bottom 2 */}
        <div className="grid grid-cols-6 gap-4 h-full">
          
          {/* Top Row: 3 items (span 2 each) */}
          <TileButton 
            icon={Mail} 
            label="メール" 
            colorClass="bg-blue-100 text-blue-900 border-2 border-blue-200"
            className="col-span-2 aspect-[4/5]"
            onClick={() => navigate(AppRoute.MESSAGES)}
            badgeCount={1}
          />
          <TileButton 
            icon={Users} 
            label="友達" 
            colorClass="bg-orange-100 text-orange-900 border-2 border-orange-200"
            className="col-span-2 aspect-[4/5]"
            onClick={() => navigate(AppRoute.FRIENDS)}
          />
          <TileButton 
            icon={Camera} 
            label="写真" 
            colorClass="bg-pink-100 text-pink-900 border-2 border-pink-200"
            className="col-span-2 aspect-[4/5]"
            onClick={() => navigate(AppRoute.PHOTOS)}
          />

          {/* Bottom Row: 2 items (span 3 each) */}
          <TileButton 
            icon={LayoutGrid} 
            label="グループ" 
            colorClass="bg-purple-100 text-purple-900 border-2 border-purple-200"
            className="col-span-3 aspect-[5/3]"
            onClick={() => navigate(AppRoute.GROUPS)}
          />
          <TileButton 
            icon={Stethoscope} 
            label="医療・手続" 
            colorClass="bg-emerald-100 text-emerald-900 border-2 border-emerald-200"
            className="col-span-3 aspect-[5/3]"
            onClick={() => navigate(AppRoute.MEDICAL)}
          />
        </div>
      </main>
    </div>
  );
};
