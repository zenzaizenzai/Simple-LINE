import React from 'react';
import { NavigationHeader } from '../components/NavigationHeader';
import { Users } from 'lucide-react';

export const Groups: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <NavigationHeader title="グループ" />
      
      <div className="p-6 text-center text-gray-600 mb-4">
          <p className="text-xl">家族や趣味のグループ一覧です。<br/>新しいグループは家族に頼んで作ってもらいましょう。</p>
      </div>

      <div className="px-4 space-y-4">
          {['田中家 家族', 'カラオケ同好会', 'ゲートボール会'].map((group, idx) => (
              <div key={idx} className="flex items-center p-6 bg-purple-50 rounded-3xl border-2 border-purple-100">
                  <div className="bg-purple-200 p-4 rounded-full mr-6">
                      <Users size={32} className="text-purple-700" />
                  </div>
                  <span className="text-2xl font-bold text-gray-800">{group}</span>
              </div>
          ))}
      </div>
    </div>
  );
};
