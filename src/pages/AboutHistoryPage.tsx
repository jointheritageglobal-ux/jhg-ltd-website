import React from 'react';
import { Award, Building, MapPin, Users } from 'lucide-react';
import { COMPANY_INFO } from '../data/seedData';
import { PageRoute } from '../types/jhg';

interface AboutHistoryPageProps {
  onNavigate: (page: PageRoute) => void;
}

const HISTORY_MILESTONES = [
  {
    year: '2019',
    title: 'Incorporation & Agro-Incubation Foundation',
    detail:
      'Joint Heritage Global Ltd was incorporated (RC NO: 1559450) at the Incubation Center in Jos, Plateau State, focusing on high-oil sunflower cultivar testing across North-Central Nigeria.',
  },
  {
    year: '2021',
    title: 'First Mechanical Cold-Press Mill Commissioned',
    detail:
      'Installed seed cleaning, dehulling, and stainless-steel mechanical expellers—eliminating hexane chemical solvents in favor of pure cold-pressed Heritage Oil.',
  },
  {
    year: '2023',
    title: 'NAFDAC Registration & Retail Sachet Rollout',
    detail:
      'Secured NAFDAC approval (78818138333) and launched affordable 10ml, 20ml, and 50ml Heritage Oil sachets alongside 1L–4L family bottles.',
  },
  {
    year: '2025–2026',
    title: '25L Industrial Cages, Conglomerate & Share Placement',
    detail:
      'Expanded into 20L/25L steel-caged bulk containers, zero-waste biomass boilers, livestock feed cake, and structured equity participation for expansion.',
  },
];

const ORG_STRUCTURE = [
  {
    tier: 'Governance Layer',
    unit: 'Board of Trustees & Chairman',
    responsibility: 'Fiduciary oversight, capital allocation, share allotment windows, and audit governance.',
  },
  {
    tier: 'Executive Office',
    unit: 'Managing Director / CEO',
    responsibility: 'Overall plant output, strategic distributor partnerships, and regulatory compliance.',
  },
  {
    tier: 'Operations & Quality',
    unit: 'Mill Engineering & NAFDAC Lab QA',
    responsibility: 'Seed crushing, winterization, nitrogen bottling, peroxide/oleic COA testing.',
  },
  {
    tier: 'Agronomy & Silos',
    unit: 'Grower Contracting & Silo Management',
    responsibility: 'Outgrower seed distribution, moisture grading, and 5,000 MT raw seed storage.',
  },
  {
    tier: 'Commercial & Export',
    unit: 'Retail, B2B Wholesale & Logistics',
    responsibility: 'Sachet-to-cage distribution, OEM private-label accounts, and ECOWAS export clearance.',
  },
];

export const AboutHistoryPage: React.FC<AboutHistoryPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Header Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-[#2D3B1E]/12 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#3F7D20] mb-2">
            About Joint Heritage Global Ltd · RC NO: {COMPANY_INFO.rcNo}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#142214] jhg-heading-hover">
            Rooted in Jos Plateau, Engineered for Pure Nutrition
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
            Operating from the <strong>{COMPANY_INFO.address}</strong>, Joint Heritage Global Ltd transforms locally grown Nigerian sunflower seeds into crystal-clear, cholesterol-free <strong>Heritage Oil</strong> while building dignified income for smallholder growers.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-neutral-100 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#3F7D20] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#142214]">Headquarters &amp; Mill</p>
                <p className="text-neutral-600">{COMPANY_INFO.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Award className="w-4 h-4 text-[#3F7D20] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#142214]">Regulatory Compliance</p>
                <p className="font-mono text-neutral-600">RC {COMPANY_INFO.rcNo} · NAFDAC {COMPANY_INFO.nafdacNo}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#2D3B1E]/12 bg-gradient-to-br from-[#2D3B1E] to-[#142214] min-h-[260px]">
          <img
            src="/assets/agronomy_field.jpg"
            alt="Sunflower harvest on Plateau State farmland"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="w-full h-full min-h-[260px] object-cover"
          />
        </div>
      </section>

      {/* Corporate History Timeline */}
      <section>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#142214] mb-8 jhg-heading-hover">
          Corporate History &amp; Industrial Milestones
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HISTORY_MILESTONES.map((m) => (
            <div key={m.year} className="bg-white p-6 rounded-xl border border-[#2D3B1E]/12">
              <p className="font-mono text-lg font-bold text-[#3F7D20] tabular-nums">{m.year}</p>
              <h3 className="font-display text-base font-bold text-[#142214] mt-2">{m.title}</h3>
              <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Organizational Structure */}
      <section className="bg-[#EEF3E8] p-8 rounded-2xl border border-[#2D3B1E]/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#3F7D20]">Corporate Governance</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#142214] jhg-heading-hover">
              JHG Ltd Organizational Structure
            </h2>
          </div>
          <button
            onClick={() => onNavigate('trustees')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2D3B1E] text-white hover:bg-[#3F7D20] text-xs font-semibold transition-colors"
          >
            <Users className="w-4 h-4" />
            <span>Meet Board of Trustees</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ORG_STRUCTURE.map((org) => (
            <div key={org.unit} className="bg-white p-5 rounded-xl border border-[#2D3B1E]/10">
              <div className="flex items-center gap-2 text-xs font-medium text-[#3F7D20]">
                <Building className="w-3.5 h-3.5" />
                <span>{org.tier}</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#142214] mt-1">{org.unit}</h3>
              <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{org.responsibility}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};