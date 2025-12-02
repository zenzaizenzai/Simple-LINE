import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface Props {
  title: string;
  showBack?: boolean;
}

export const NavigationHeader: React.FC<Props> = ({ title, showBack = true }) => {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-50 bg-raku-green text-white shadow-md p-4 flex items-center h-20">
      {showBack && (
        <button 
          onClick={() => navigate(-1)}
          className="mr-4 p-2 active:bg-green-700 rounded-full transition-colors"
          aria-label="戻る"
        >
          <ArrowLeft size={40} strokeWidth={3} />
        </button>
      )}
      <h1 className="text-3xl font-bold tracking-wide flex-grow">{title}</h1>
    </div>
  );
};
