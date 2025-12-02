import React, { useState } from 'react';
import { NavigationHeader } from '../components/NavigationHeader';
import { MOCK_USERS } from '../constants';
import { QrCode, User as UserIcon } from 'lucide-react';

export const Friends: React.FC = () => {
  const [showQr, setShowQr] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <NavigationHeader title="友達" />

      {/* Action Buttons */}
      <div className="p-4 grid grid-cols-2 gap-4 border-b border-gray-200">
        <button 
            onClick={() => setShowQr(true)}
            className="flex flex-col items-center justify-center bg-gray-100 p-6 rounded-2xl active:bg-gray-200"
        >
            <QrCode size={48} className="mb-2 text-gray-700" />
            <span className="text-xl font-bold">自分のQR</span>
        </button>
        <button className="flex flex-col items-center justify-center bg-gray-100 p-6 rounded-2xl active:bg-gray-200">
            <UserIcon size={48} className="mb-2 text-gray-700" />
            <span className="text-xl font-bold">友達追加</span>
        </button>
      </div>

      {showQr && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setShowQr(false)}>
              <div className="bg-white p-8 rounded-3xl text-center w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
                  <h2 className="text-2xl font-bold mb-6">これを相手に見せてください</h2>
                  <div className="bg-gray-200 w-64 h-64 mx-auto mb-6 flex items-center justify-center rounded-xl">
                      <QrCode size={180} />
                  </div>
                  <button 
                    onClick={() => setShowQr(false)}
                    className="w-full bg-raku-green text-white py-4 rounded-full text-2xl font-bold"
                  >
                      閉じる
                  </button>
              </div>
          </div>
      )}

      {/* List */}
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-500 mb-4 px-2">友達リスト</h2>
        <div className="space-y-4">
            {Object.values(MOCK_USERS).map(user => (
                <div key={user.id} className="flex items-center p-4 bg-gray-50 rounded-2xl border border-gray-200">
                    <img src={user.avatarUrl} alt={user.name} className="w-16 h-16 rounded-full mr-4 bg-gray-300" />
                    <span className="text-2xl font-bold">{user.name}</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
