import React, { useState } from 'react';
import { Building2, Lock, Unlock } from 'lucide-react';
import { SiteSettings } from '../types/jhg';

interface ConglomeratePageProps {
  settings: SiteSettings;
  isAdmin: boolean;
  onToggleDivision: (key: 'agribusiness' | 'logistics' | 'renewableEnergy') => Promise<void>;
}

const DIVISION_META = {
  agribusiness: {
    image: '/assets/agronomy_field.jpg',
    highlights: [
      '5,000 MT climate-monitored sunflower seed silo complex in Plateau State',
      'Certified high-oleic planting seed distribution to 1,400+ outgrowers',
      'Moisture & oil-content laboratory grading at farm gate intake',
    ],
  },
  logistics: {
    image: '/assets/bulk_cages.jpg',
    highlights: [
      'Dedicated palletized freight fleet linking Jos to Abuja, Lagos, Kano & Port Harcourt',
      '20L & 25L steel-cage shock-protected bulk delivery protocols',
      'ECOWAS cross-border phytosanitary & customs export desk',
    ],
  },
  renewableEnergy: {
    image: '/assets/mill_lines.jpg',
    highlights: [
      'Sunflower seed hull biomass boilers powering plant thermal steam',
      'High-protein sunflower press cake pelletized for poultry & dairy feed mills',
      'Zero-landfill circular agro-processing architecture',
    ],
  },
};

export const ConglomeratePage: React.FC<ConglomeratePageProps> = ({
  settings,
  isAdmin,
  onToggleDivision,
}) => {
  const [activeKey, setActiveKey] = useState<'agribusiness' | 'logistics' | 'renewableEnergy'>('agribusiness');
  const [toggling, setToggling] = useState(false);

  const keys: ('agribusiness' | 'logistics' | 'renewableEnergy')[] = [
    'agribusiness',
    'logistics',
    'renewableEnergy',
  ];

  const current = settings.conglomeratePages[activeKey];
  const meta = DIVISION_META[activeKey];

  const handleToggle = async (key: 'agribusiness' | 'logistics' | 'renewableEnergy') => {
    setToggling(true);
    try {
      await onToggleDivision(key);
    } finally {
      setToggling(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div>
        <p className="text-xs font-semibold text-[#3F7D20] mb-1">
          Joint Heritage Global Ltd · Multi-Sector Operations
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#142214] jhg-heading-hover">
          JHG Conglomerate Divisions
        </h1>
        <p className="text-sm text-neutral-600 mt-2 max-w-2xl">
          Three complementary subsidiary operations supporting Heritage Oil extraction, distribution, and zero-waste sustainability. Site Administrators control Open/Closed visibility for each division.
        </p>
      </div>

      {/* 3 Sub-Page Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {keys.map((key, index) => {
          const div = settings.conglomeratePages[key];
          const isActive = activeKey === key;
          return (
            <div
              key={key}
              className={`rounded-xl border p-4 transition-colors ${
                isActive
                  ? 'bg-[#2D3B1E] text-white border-[#A3E635]'
                  : 'bg-white text-[#142214] border-[#2D3B1E]/15 hover:border-[#3F7D20]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`font-mono text-xs ${isActive ? 'text-[#A3E635]' : 'text-[#3F7D20]'}`}>
                  0{index + 1}. {div.isOpen ? 'OPEN' : 'CLOSED'}
                </span>
                {isAdmin && (
                  <button
                    disabled={toggling}
                    onClick={() => handleToggle(key)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                      div.isOpen
                        ? 'bg-[#A3E635] text-[#1C2612] hover:bg-amber-300'
                        : 'bg-amber-200 text-[#1C2612] hover:bg-[#A3E635]'
                    }`}
                  >
                    {div.isOpen ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                    <span>{div.isOpen ? 'Close Page' : 'Open Page'}</span>
                  </button>
                )}
              </div>
              <button
                onClick={() => setActiveKey(key)}
                className="w-full text-left font-display text-base font-bold leading-snug"
              >
                {div.title}
              </button>
            </div>
          );
        })}
      </div>

      {/* Active Sub-Page Content */}
      {!current.isOpen && !isAdmin ? (
        <div className="bg-white border border-amber-300 rounded-2xl p-10 text-center space-y-3">
          <Lock className="w-8 h-8 text-amber-600 mx-auto" />
          <h2 className="font-display text-2xl font-bold text-[#142214]">{current.title}</h2>
          <p className="text-sm text-neutral-600 max-w-md mx-auto">
            This Conglomerate division portal is currently closed by Joint Heritage Global Ltd Administration. Please check back later or explore our other open divisions.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#2D3B1E]/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-gradient-to-br from-[#2D3B1E] to-[#1C2612] min-h-[260px]">
            <img
              src={meta.image}
              alt={current.title}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="w-full h-full min-h-[260px] object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 space-y-5 flex flex-col justify-center">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F7D20]">
                <Building2 className="w-4 h-4" />
                <span>{current.subtitle}</span>
              </span>
              {isAdmin && (
                <span className="font-mono text-xs font-semibold text-[#2D3B1E]">
                  Admin Status: {current.isOpen ? 'OPEN TO PUBLIC' : 'CLOSED TO PUBLIC'}
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#142214] jhg-heading-hover">
              {current.title}
            </h2>
            <p className="text-sm text-neutral-700 leading-relaxed">{current.description}</p>
            <ul className="space-y-2 pt-2 border-t border-neutral-100">
              {meta.highlights.map((h) => (
                <li key={h} className="text-xs text-neutral-700 flex items-start gap-2">
                  <span className="text-[#3F7D20] font-bold">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};