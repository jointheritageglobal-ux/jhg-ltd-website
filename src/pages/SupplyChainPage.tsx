import React from 'react';
import { Factory, Flame, Globe2, Sprout } from 'lucide-react';
import { PageRoute } from '../types/jhg';

interface SupplyChainPageProps {
  onNavigate: (page: PageRoute) => void;
}

const MILL_STAGES = [
  {
    step: '01. Seed Cleaning & Grading',
    desc: 'Vibratory sieves, air-aspirators, and magnetic separators remove field stones, chaff, and dust before moisture verification.',
  },
  {
    step: '02. Mechanical Dehulling',
    desc: 'Impact hullers gently crack sunflower achenes, separating fibrous outer hulls from oil-rich kernels for superior clarity.',
  },
  {
    step: '03. Cold-Press Extraction',
    desc: 'Low-temperature stainless-steel screw expellers extract virgin sun seed oil without hexane or petroleum solvents.',
  },
  {
    step: '04. Winterization & Filtration',
    desc: 'Chilled plate-and-frame polishing removes natural waxes so Heritage Oil remains crystal clear in cold storage.',
  },
  {
    step: '05. Nitrogen-Sealed Bottling',
    desc: 'Automated fillers purge headspace oxygen with food-grade nitrogen across 10ml sachets, 1L–4L bottles, and 20L–25L cages.',
  },
];

export const SupplyChainPage: React.FC<SupplyChainPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <section className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-white p-8 rounded-2xl border border-[#2D3B1E]/12 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3F7D20] mb-2">
              <Factory className="w-4 h-4" />
              <span>Our Processing Mill · Factory Tour</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#142214]">
              From Plateau Harvest to Nitrogen-Sealed Purity
            </h1>
            <p className="text-sm text-neutral-700 mt-4 leading-relaxed">
              Every drop of Heritage Oil passes through five closed-loop stainless-steel stages at our Jos Incubation Center processing facility, guaranteeing low peroxide values and locked-in vitamin E.
            </p>
          </div>
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#2D3B1E]/12 bg-[#1C2612]">
            <img
              src="/assets/mill_lines.jpg"
              alt="Sun seed oil cold-press processing mill interior"
              className="w-full h-full min-h-[260px] object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {MILL_STAGES.map((stage) => (
            <div key={stage.step} className="bg-white p-5 rounded-xl border border-[#2D3B1E]/12">
              <h2 className="font-display text-sm font-bold text-[#2D3B1E]">{stage.step}</h2>
              <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{stage.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#EEF3E8] p-8 rounded-2xl border border-[#2D3B1E]/10">
        <div className="lg:col-span-5 rounded-xl overflow-hidden bg-[#2D3B1E]">
          <img
            src="/assets/agronomy_field.jpg"
            alt="Nigerian sunflower outgrower farm"
            className="w-full h-full min-h-[240px] object-cover"
          />
        </div>
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
            <Sprout className="w-4 h-4" />
            <span>Grower &amp; Farmer Contracting Portal</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#142214]">
            Guaranteed Off-Take for Nigerian Sunflower Farmers
          </h2>
          <p className="text-sm text-neutral-700 leading-relaxed">
            JHG Ltd partners with cooperatives across Plateau, Kaduna, Bauchi, and Nasarawa States—providing certified high-oleic sunflower seeds, agronomic field visits, and transparent forward-contract pricing at harvest intake.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="bg-white p-3.5 rounded-lg border border-[#2D3B1E]/10">
              <p className="font-semibold text-[#142214]">Seed Moisture Standard</p>
              <p className="font-mono text-[#3F7D20] font-bold mt-1">&le; 9.0% Moisture</p>
            </div>
            <div className="bg-white p-3.5 rounded-lg border border-[#2D3B1E]/10">
              <p className="font-semibold text-[#142214]">Purity &amp; Admixture</p>
              <p className="font-mono text-[#3F7D20] font-bold mt-1">&ge; 98% Clean Seed</p>
            </div>
            <div className="bg-white p-3.5 rounded-lg border border-[#2D3B1E]/10">
              <p className="font-semibold text-[#142214]">Settlement Turnaround</p>
              <p className="font-mono text-[#3F7D20] font-bold mt-1">48 Hours Bank Pay</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('news-contact')}
            className="self-start px-5 py-2.5 rounded-lg bg-[#2D3B1E] text-white hover:bg-[#3F7D20] text-xs font-semibold transition-colors"
          >
            Register as a Contract Grower
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-[#2D3B1E]/12 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
            <Flame className="w-4 h-4" />
            <span>By-Products &amp; Zero-Waste Valorization</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-[#142214]">
            100% Seed Utilization: Biomass &amp; Protein Feed
          </h2>
          <p className="text-sm text-neutral-700 leading-relaxed">
            Nothing leaves the JHG mill as landfill waste. Fibrous sunflower seed hulls fuel our clean biomass steam boilers—cutting grid diesel expenses by 42%—while oil-extracted sunflower press cake (32%–36% crude protein) is pelleted and sold to commercial poultry and dairy feed mills.
          </p>
        </div>

        <div className="bg-[#2D3B1E] text-white p-8 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#A3E635]">
            <Globe2 className="w-4 h-4" />
            <span>Export &amp; Logistics Network</span>
          </div>
          <h2 className="font-display text-2xl font-bold">
            Domestic Hubs &amp; ECOWAS Export Corridors
          </h2>
          <p className="text-sm text-white/85 leading-relaxed">
            Palletized 20L/25L bulk cages and 1,000L IBC totes dispatch from Jos to Abuja (4 hrs), Kano (5 hrs), Lagos Apapa Port (18 hrs), and Port Harcourt Onne Port (14 hrs) with complete Halal, Kosher, Non-GMO, NAFDAC, and Phytosanitary export certificates.
          </p>
        </div>
      </section>
    </div>
  );
};