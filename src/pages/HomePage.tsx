import React from 'react';
import {
  ArrowRight,
  Building2,
  Droplets,
  Factory,
  LineChart,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { PageRoute } from '../types/jhg';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

const FEATURED_SIZES = [
  {
    id: '10ml',
    title: 'Heritage Oil Micro Sachet',
    badge: 'Sachet · 10 ml',
    oldPrice: '₦150',
    newPrice: '₦100',
    image: '/assets/sachets.jpg',
    desc: 'Single-meal convenience sachet of pure cold-pressed sun seed oil.',
  },
  {
    id: '1l',
    title: 'Heritage Oil Virgin Bottle',
    badge: 'Bottle · 1 Liter',
    oldPrice: '₦4,200',
    newPrice: '₦3,400',
    image: '/assets/bottles.jpg',
    desc: 'Crystal-clear 1L food-grade PET bottle, nitrogen-flushed for freshness.',
  },
  {
    id: '4l',
    title: 'Heritage Oil Pantry Value Bottle',
    badge: 'Bottle · 4 Liters',
    oldPrice: '₦15,500',
    newPrice: '₦12,800',
    image: '/assets/bottles.jpg',
    desc: 'Large household and catering 4-Liter dispenser with tamper-evident seal.',
  },
  {
    id: '25l',
    title: 'Heritage Oil Industrial Master Cage',
    badge: 'Cage · 25 Liters',
    oldPrice: '₦84,000',
    newPrice: '₦70,000',
    image: '/assets/bulk_cages.jpg',
    desc: 'Maximum-value 25L reinforced bulk cage engineered for food manufacturers.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Hero Section with Full Background Picture & Top-Left Logo 1 + RC / NAFDAC */}
      <section className="relative bg-[#1C2612] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/home_bg.jpg"
            alt="Joint Heritage Global Ltd Sunflower Plantation and Processing Mill"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/assets/sunseedflower.jpg';
            }}
            className="w-full h-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C2612]/65 via-[#1C2612]/35 to-[#1C2612]/15" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
          {/* Top-Left Regulatory Identity directly under Logo 1 */}
          <div className="mb-10 inline-flex flex-col items-start bg-white/95 text-[#142214] p-4 rounded-xl border border-[#A3E635] shadow-md">
            <img
              src="/assets/logo_1.png"
              alt="Joint Heritage Global Ltd Official Logo"
              className="h-16 w-auto object-contain"
            />
            <div className="mt-2 pt-2 border-t border-[#2D3B1E]/15 font-mono text-xs font-semibold text-[#2D3B1E] space-y-0.5 tabular-nums">
              <p>RC NO: 1559450</p>
              <p>NAFDAC NO: 78818138333</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#A3E635] mb-3">
                Incubation Center · Jos, Plateau State, Nigeria · Sun Seed Oil Extraction
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                Pure Heritage Oil from Nigerian Sunflower Harvests
              </h1>
              <p className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
                Joint Heritage Global Ltd cold-presses, refines, and packages pure sun seed oil from 10ml household sachets to 25-Liter industrial cages—serving families, commercial kitchens, and global investors.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#A3E635] text-[#1C2612] hover:bg-[#4E8C2B] hover:text-white font-bold text-sm transition-colors"
                >
                  <span>Shop Heritage Oil &amp; Bulk RFQ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('shares')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#3B4D2B]/90 text-white hover:bg-[#3F7D20] border border-[#A3E635]/40 font-semibold text-sm transition-colors"
                >
                  <span>Share Allotment Portal</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-[#2D3B1E]/90 backdrop-blur-xs border border-[#A3E635]/25 rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-[#A3E635] mb-2">
                  Our Mission
                </h2>
                <p className="text-sm text-white/90 leading-relaxed">
                  To extract, refine, and distribute pure, cold-pressed Nigerian sun seed oil that elevates household nutrition, strengthens local sunflower farmers, and delivers zero-waste agro-industrial value across domestic and export markets.
                </p>
              </div>
              <div className="pt-5 border-t border-white/15">
                <h2 className="font-display text-xl font-bold text-[#A3E635] mb-2">
                  Our Vision
                </h2>
                <p className="text-sm text-white/90 leading-relaxed">
                  To become West Africa’s benchmark integrated sun seed oil conglomerate—uniting modern mechanical extraction, transparent governance, farmer prosperity, and sustainable bio-energy.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-white/15">
            <div className="bg-[#2D3B1E]/80 p-4 rounded-xl border border-white/10">
              <p className="text-xs text-white/75">Packaging Range</p>
              <p className="font-mono text-xl font-bold text-[#A3E635] tabular-nums mt-1">10ml – 25L</p>
            </div>
            <div className="bg-[#2D3B1E]/80 p-4 rounded-xl border border-white/10">
              <p className="text-xs text-white/75">Factory-Direct Range</p>
              <p className="font-mono text-xl font-bold text-[#A3E635] tabular-nums mt-1">₦100 – ₦70,000</p>
            </div>
            <div className="bg-[#2D3B1E]/80 p-4 rounded-xl border border-white/10">
              <p className="text-xs text-white/75">Extraction Purity</p>
              <p className="font-mono text-xl font-bold text-[#A3E635] tabular-nums mt-1">82%+ Oleic</p>
            </div>
            <div className="bg-[#2D3B1E]/80 p-4 rounded-xl border border-white/10">
              <p className="text-xs text-white/75">Farmer Network</p>
              <p className="font-mono text-xl font-bold text-[#A3E635] tabular-nums mt-1">1,400+ Growers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Heritage Oil Sizes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#3F7D20] mb-1">Factory-Direct Pricing</p>
            <h2 className="font-display text-3xl font-bold text-[#142214]">
              Heritage Oil Packaging Showcase
            </h2>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2D3B1E] text-white hover:bg-[#3F7D20] text-xs font-semibold transition-colors self-start sm:self-auto"
          >
            <span>View All 8 Sizes &amp; Bulk Portals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_SIZES.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-[#2D3B1E]/12 overflow-hidden flex flex-col hover:-translate-y-0.5 hover:shadow-md transition-all"
            >
              <div className="aspect-[4/3] bg-[#EEF3E8] overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#3F7D20] font-medium">{item.badge}</p>
                  <h3 className="font-display text-base font-bold text-[#142214] mt-1">{item.title}</h3>
                  <p className="text-xs text-neutral-600 mt-1.5">{item.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <div className="font-mono tabular-nums">
                    <span className="text-xs text-neutral-400 line-through block">{item.oldPrice}</span>
                    <span className="text-lg font-bold text-[#2D3B1E]">{item.newPrice}</span>
                  </div>
                  <button
                    onClick={() => onNavigate('shop')}
                    className="px-3 py-2 rounded-lg bg-[#3F7D20] hover:bg-[#A3E635] hover:text-[#1C2612] text-white text-xs font-semibold transition-colors"
                  >
                    Order in Shop
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Three Strategic Pillars Directory */}
      <section className="bg-[#EEF3E8] border-y border-[#2D3B1E]/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#3F7D20] mb-1">Integrated Agro-Industrial Ecosystem</p>
            <h2 className="font-display text-3xl font-bold text-[#142214]">
              Explore Every Division of Joint Heritage Global Ltd
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              onClick={() => onNavigate('shop')}
              className="text-left bg-white p-6 rounded-xl border border-[#2D3B1E]/12 hover:border-[#3F7D20] transition-colors group"
            >
              <Droplets className="w-6 h-6 text-[#3F7D20] mb-4" />
              <h3 className="font-display text-lg font-bold text-[#142214] group-hover:text-[#3F7D20] transition-colors">
                01. Commercial &amp; Revenue Hub
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Factory-direct Heritage Oil retail sizes, 20L–1,000L wholesale RFQ procurement, private-label OEM bottling, and live batch COA verification.
              </p>
            </button>

            <button
              onClick={() => onNavigate('analytics')}
              className="text-left bg-white p-6 rounded-xl border border-[#2D3B1E]/12 hover:border-[#3F7D20] transition-colors group"
            >
              <LineChart className="w-6 h-6 text-[#3F7D20] mb-4" />
              <h3 className="font-display text-lg font-bold text-[#142214] group-hover:text-[#3F7D20] transition-colors">
                02. Investor Relations &amp; Statistics
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Multi-year crushing output charts, expansion roadmap, Board of Trustees governance, Prospectus PDFs, and Zenith Bank share placement.
              </p>
            </button>

            <button
              onClick={() => onNavigate('supply-chain')}
              className="text-left bg-white p-6 rounded-xl border border-[#2D3B1E]/12 hover:border-[#3F7D20] transition-colors group"
            >
              <Sprout className="w-6 h-6 text-[#3F7D20] mb-4" />
              <h3 className="font-display text-lg font-bold text-[#142214] group-hover:text-[#3F7D20] transition-colors">
                03. Processing Mill &amp; Agronomy
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Cold-press factory tour, smallholder sunflower farmer contracts, zero-waste biomass/feed valorization, and ECOWAS export logistics.
              </p>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => onNavigate('conglomerate')}
              className="flex items-center justify-between px-5 py-4 rounded-xl bg-[#2D3B1E] text-white hover:bg-[#3F7D20] transition-colors text-sm font-semibold"
            >
              <span className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#A3E635]" />
                Conglomerate (3 Divisions)
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('trustees')}
              className="flex items-center justify-between px-5 py-4 rounded-xl bg-[#2D3B1E] text-white hover:bg-[#3F7D20] transition-colors text-sm font-semibold"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#A3E635]" />
                Board of Trustees
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('news-contact')}
              className="flex items-center justify-between px-5 py-4 rounded-xl bg-[#2D3B1E] text-white hover:bg-[#3F7D20] transition-colors text-sm font-semibold"
            >
              <span className="flex items-center gap-2">
                <Factory className="w-4 h-4 text-[#A3E635]" />
                Visitor Portal &amp; QR Socials
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};