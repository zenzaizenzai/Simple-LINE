import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Send, Image as ImageIcon, Mic, Sparkles } from 'lucide-react';
import { NavigationHeader } from '../components/NavigationHeader';
import { MOCK_MESSAGES, MOCK_USERS, CURRENT_USER_ID, INITIAL_THREADS } from '../constants';
import { Message, User } from '../types';
import { generateSmartReplies } from '../services/geminiService';

export const ChatRoom: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [participant, setParticipant] = useState<User | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load Initial Data
  useEffect(() => {
    if (id && MOCK_MESSAGES[id]) {
      setMessages(MOCK_MESSAGES[id]);
      
      const thread = INITIAL_THREADS.find(t => t.id === id);
      if (thread) {
        setParticipant(thread.participant);
      }
    }
  }, [id]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Generate suggestions when the last message is not from me
  useEffect(() => {
    const lastMsg = messages[messages.length - 1];
    if (lastMsg && lastMsg.senderId !== CURRENT_USER_ID && !lastMsg.imageUrl && lastMsg.text) {
        setIsThinking(true);
        generateSmartReplies(lastMsg.text).then(replies => {
            setSuggestions(replies);
            setIsThinking(false);
        });
    } else {
        setSuggestions([]);
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      senderId: CURRENT_USER_ID,
      timestamp: Date.now(),
      isRead: false
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newMessage: Message = {
            id: Date.now().toString(),
            imageUrl: reader.result as string,
            senderId: CURRENT_USER_ID,
            timestamp: Date.now(),
            isRead: false
        };
        setMessages([...messages, newMessage]);
      };
      reader.readAsDataURL(file);
    }
  };

  const useSuggestion = (text: string) => {
      setInputText(text);
      setSuggestions([]); // Clear suggestions after selection
  };

  if (!participant) return <div>読み込み中...</div>;

  return (
    <div className="flex flex-col h-screen bg-slate-100">
      <NavigationHeader title={participant.name} />

      {/* Messages Area */}
      <div className="flex-grow overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => {
          const isMe = msg.senderId === CURRENT_USER_ID;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              {!isMe && (
                <img 
                  src={participant.avatarUrl} 
                  className="w-14 h-14 rounded-full mr-3 self-end mb-1" 
                  alt="" 
                />
              )}
              <div 
                className={`max-w-[80%] p-5 rounded-3xl text-2xl leading-relaxed ${
                  isMe 
                    ? 'bg-raku-green text-white rounded-br-none' 
                    : 'bg-white text-gray-900 border-2 border-gray-200 rounded-bl-none'
                }`}
              >
                {msg.imageUrl ? (
                    <img src={msg.imageUrl} alt="送信画像" className="rounded-lg w-full" />
                ) : (
                    msg.text
                )}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      {suggestions.length > 0 && (
          <div className="bg-slate-100 p-2 overflow-x-auto whitespace-nowrap border-t border-gray-300 flex gap-2 no-scrollbar">
               <div className="flex items-center text-gray-500 font-bold px-2">
                   <Sparkles size={20} className="mr-1" />
                   返信案:
               </div>
               {suggestions.map((s, idx) => (
                   <button 
                    key={idx}
                    onClick={() => useSuggestion(s)}
                    className="bg-white border-2 border-blue-400 text-blue-800 px-6 py-3 rounded-full text-xl font-bold shadow-sm active:bg-blue-100"
                   >
                       {s}
                   </button>
               ))}
          </div>
      )}

      {/* Input Area */}
      <div className="bg-white p-4 border-t-2 border-gray-200 sticky bottom-0 pb-safe">
        <div className="flex items-center gap-3">
            {/* Hidden File Input */}
            <input 
                type="file" 
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
            />
            
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-4 rounded-full bg-gray-100 text-gray-600 border-2 border-gray-300 active:bg-gray-200"
                aria-label="写真を送る"
            >
                <ImageIcon size={32} />
            </button>

            {/* Voice Input Simulator (Visual Only) */}
            <button 
                className="p-4 rounded-full bg-gray-100 text-gray-600 border-2 border-gray-300 active:bg-gray-200"
                aria-label="音声入力"
                onClick={() => alert('音声入力は現在準備中です')}
            >
                <Mic size={32} />
            </button>

            <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="メッセージを入力"
                className="flex-grow h-16 rounded-full border-2 border-gray-400 px-6 text-2xl focus:border-raku-green focus:outline-none"
            />

            <button
                onClick={handleSend}
                disabled={!inputText.trim() && !isThinking}
                className={`p-4 rounded-full ${
                    inputText.trim() ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-500'
                } transition-colors`}
                aria-label="送信"
            >
                <Send size={32} />
            </button>
        </div>
      </div>
    </div>
  );
};
