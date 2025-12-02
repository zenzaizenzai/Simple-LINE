import React from 'react';
import { NavigationHeader } from '../components/NavigationHeader';
import { Activity } from 'lucide-react';

export const Medical: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <NavigationHeader title="医療・手続き" />
      
      <div className="flex flex-col items-center justify-center p-10 mt-10 text-center">
          <div className="bg-emerald-100 p-8 rounded-full mb-8">
            <Activity size={80} className="text-emerald-600" />
          </div>
          <h2 className="text-3xl font-bold mb-6">準備中です</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
              ここでは、病院の予約や<br/>
              市役所の手続きができるようになる予定です。<br/>
              <br/>
              もうしばらくお待ちください。
          </p>
      </div>
    </div>
  );
};
