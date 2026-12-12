import React from 'react';
import { ArrowDown, ArrowUp, Home } from 'lucide-react';
import { PageRoute } from '../types/jhg';

interface ScrollControlsProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export const ScrollControls: React.FC<ScrollControlsProps> = ({ currentPage, onNavigate }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollToBottom = () =>
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });

  return (
    <div className="fixed bottom-4 right-4 z-30 flex items-center gap-1.5 bg-[#2D3B1E]/95 p-1.5 rounded-xl border border-[#A3E635]/40 shadow-lg">
      {currentPage !== 'home' && (
        <button
          onClick={() => {
            onNavigate('home');
            scrollToTop();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#3F7D20] hover:bg-[#A3E635] hover:text-[#1C2612] text-white text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>
      )}
      <button
        onClick={scrollToTop}
        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-[#3B4D2B] hover:bg-[#A3E635] hover:text-[#1C2612] text-white text-xs font-medium transition-colors whitespace-nowrap"
      >
        <ArrowUp className="w-3.5 h-3.5" />
        <span>To Top</span>
      </button>
      <button
        onClick={scrollToBottom}
        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-[#3B4D2B] hover:bg-[#A3E635] hover:text-[#1C2612] text-white text-xs font-medium transition-colors whitespace-nowrap"
      >
        <ArrowDown className="w-3.5 h-3.5" />
        <span>To Down</span>
      </button>
    </div>
  );
};