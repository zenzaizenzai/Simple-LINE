import React from 'react';
import { useNavigate } from 'react-router-dom';
import { NavigationHeader } from '../components/NavigationHeader';
import { INITIAL_THREADS } from '../constants';

export const MessageList: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <NavigationHeader title="メール一覧" />
      
      <div className="divide-y divide-gray-200">
        {INITIAL_THREADS.map((thread) => (
          <button
            key={thread.id}
            onClick={() => navigate(`/chat/${thread.id}`)}
            className="w-full flex items-center p-6 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors"
          >
            {/* Avatar */}
            <div className="relative flex-shrink-0 mr-6">
                <img 
                    src={thread.participant.avatarUrl} 
                    alt={thread.participant.name}
                    className="w-20 h-20 rounded-full bg-gray-300 object-cover"
                />
                {thread.unreadCount > 0 && (
                    <div className="absolute -top-1 -right-1 bg-red-600 w-6 h-6 rounded-full border-2 border-white" />
                )}
            </div>

            {/* Text Content */}
            <div className="flex-grow min-w-0">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-2xl font-bold text-gray-900 truncate">
                  {thread.participant.name}
                </h3>
                <span className="text-lg text-gray-500 font-medium">
                  {new Date(thread.lastMessage.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
              <p className={`text-xl truncate ${thread.unreadCount > 0 ? 'font-bold text-black' : 'text-gray-600'}`}>
                {thread.lastMessage.imageUrl ? '📷 写真が届きました' : thread.lastMessage.text}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
