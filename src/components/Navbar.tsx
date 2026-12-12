import React, { useState } from 'react';
import { Menu, ShoppingBag, ShieldCheck, User, X } from 'lucide-react';
import { PageRoute } from '../types/jhg';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
  isSignedIn: boolean;
  isAdmin: boolean;
}

const PRIMARY_NAV: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Shop & Bulk', page: 'shop' },
  { label: 'Conglomerate', page: 'conglomerate' },
  { label: 'Investors', page: 'shares' },
  { label: 'Supply Chain', page: 'supply-chain' },
];

const SECONDARY_NAV: { label: string; page: PageRoute }[] = [
  { label: 'About & History', page: 'about' },
  { label: 'Board of Trustees', page: 'trustees' },
  { label: 'Statistics & Data', page: 'analytics' },
  { label: 'News & Contact', page: 'news-contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  cartCount,
  onOpenCart,
  isSignedIn,
  isAdmin,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleGo = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#2D3B1E] text-white border-b border-[#84CC16]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          onClick={() => handleGo('home')}
          className="flex items-center gap-3 text-left shrink-0 whitespace-nowrap group focus-visible:outline-2 focus-visible:outline-[#A3E635] rounded"
        >
          <img
            src="/assets/logo_1.png"
            alt="Joint Heritage Global Ltd Logo"
            className="h-9 w-9 object-contain bg-white rounded p-0.5 shrink-0"
          />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-[#A3E635] transition-colors whitespace-nowrap">
            Joint Heritage Global Ltd
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {PRIMARY_NAV.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => handleGo(item.page)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? 'border-[#A3E635] text-[#A3E635]'
                    : 'border-transparent text-white/90 hover:text-[#A3E635] hover:border-[#A3E635]/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {cartCount > 0 && (
            <button
              onClick={onOpenCart}
              aria-label="Open Cart"
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#3F7D20] hover:bg-[#84CC16] hover:text-[#1C2612] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">{cartCount}</span>
            </button>
          )}
          <button
            onClick={() => handleGo('admin')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#A3E635] text-[#1C2612] hover:bg-[#4E8C2B] hover:text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            {isAdmin ? <ShieldCheck className="w-4 h-4" /> : <User className="w-4 h-4" />}
            <span>{isAdmin ? 'Admin Console' : isSignedIn ? 'Member Portal' : 'Member Login'}</span>
          </button>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg text-white hover:bg-[#3B4D2B] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-[#1C2612] border-t border-[#84CC16]/20 px-4 sm:px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs text-[#A3E635] font-medium mb-3">Complete Portal Directory</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {[
                ...PRIMARY_NAV,
                ...SECONDARY_NAV,
                { label: isAdmin ? 'Admin Console' : 'Member / Admin Portal', page: 'admin' as PageRoute },
              ].map((item) => (
                <button
                  key={item.page}
                  onClick={() => handleGo(item.page)}
                  className={`text-left px-3 py-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap truncate ${
                    currentPage === item.page
                      ? 'bg-[#A3E635] text-[#1C2612] font-bold'
                      : 'bg-[#2D3B1E] text-white/90 hover:bg-[#3F7D20] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
                className="text-left px-3 py-2.5 rounded-lg text-xs font-medium bg-[#3B4D2B] text-[#A3E635] hover:bg-[#3F7D20] hover:text-white transition-colors whitespace-nowrap"
              >
                Shopping Bag ({cartCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};