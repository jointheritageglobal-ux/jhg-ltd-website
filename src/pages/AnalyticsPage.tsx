import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, FileSpreadsheet, TrendingUp } from 'lucide-react';
import { downloadCsv, downloadProspectusPdf } from '../lib/pdfExport';

const ANNUAL_PERFORMANCE_DATA = [
  { year: '2022', revenueMillions: 145, seedCrushedMT: 920, domesticPct: 92, exportPct: 8 },
  { year: '2023', revenueMillions: 268, seedCrushedMT: 1640, domesticPct: 85, exportPct: 15 },
  { year: '2024', revenueMillions: 430, seedCrushedMT: 2580, domesticPct: 78, exportPct: 22 },
  { year: '2025', revenueMillions: 695, seedCrushedMT: 3890, domesticPct: 71, exportPct: 29 },
  { year: '2026 (Proj)', revenueMillions: 1040, seedCrushedMT: 5400, domesticPct: 64, exportPct: 36 },
];

const QUARTERLY_VOLUME_DATA = [
  { quarter: 'Q1 2025', retailLiters: 185000, bulkLiters: 310000 },
  { quarter: 'Q2 2025', retailLiters: 215000, bulkLiters: 355000 },
  { quarter: 'Q3 2025', retailLiters: 248000, bulkLiters: 420000 },
  { quarter: 'Q4 2025', retailLiters: 290000, bulkLiters: 485000 },
  { quarter: 'Q1 2026', retailLiters: 335000, bulkLiters: 540000 },
  { quarter: 'Q2 2026', retailLiters: 380000, bulkLiters: 615000 },
];

const EXPANSION_ROADMAP = [
  {
    phase: 'Q1–Q2 2027',
    project: 'Mechanical Expeller Line 2 (+40 MT/Day)',
    capex: '₦185M Target',
    impact: 'Doubles cold-press sun seed oil output and reduces unit pressing cost by 18%.',
  },
  {
    phase: 'Q3 2027',
    project: 'Plateau Silo Expansion (+5,000 MT)',
    capex: '₦120M Target',
    impact: 'Locks in dry-season raw sunflower seed inventory from 2,500+ outgrower farmers.',
  },
  {
    phase: 'Q4 2027',
    project: 'ECOWAS Export Bottling Corridor',
    capex: '₦95M Target',
    impact: 'Dedicated Halal & Phytosanitary certified export runs for 20L/25L bulk cages.',
  },
];

export const AnalyticsPage: React.FC = () => {
  const handleCsvDownload = () => {
    downloadCsv(
      'JHG_Ltd_Financial_Performance.csv',
      ['Year', 'Revenue (NGN Millions)', 'Seed Crushed (MT)', 'Domestic %', 'Export %'],
      ANNUAL_PERFORMANCE_DATA.map((d) => [
        d.year,
        d.revenueMillions,
        d.seedCrushedMT,
        d.domesticPct,
        d.exportPct,
      ])
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#3F7D20] mb-1">
            Statistics, Data Analysis &amp; Investor Relations
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#142214]">
            Sales Performance &amp; Expansion Analytics
          </h1>
          <p className="text-sm text-neutral-600 mt-2 max-w-2xl">
            Verified production metrics, metric tons of sunflower seed crushed, export-to-domestic ratios, and downloadable investor prospectus documentation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={downloadProspectusPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2D3B1E] text-[#A3E635] hover:bg-[#3F7D20] hover:text-white text-xs font-bold transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Prospectus (PDF)</span>
          </button>
          <button
            onClick={handleCsvDownload}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#2D3B1E]/25 text-[#142214] hover:bg-[#EEF3E8] text-xs font-semibold transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-[#3F7D20]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-[#2D3B1E]/12">
          <p className="text-xs text-neutral-500">2025 Verified Revenue</p>
          <p className="font-mono text-2xl font-bold text-[#2D3B1E] tabular-nums mt-1">₦695M</p>
          <p className="text-[11px] text-[#3F7D20] mt-1">+61.6% YoY Growth</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-[#2D3B1E]/12">
          <p className="text-xs text-neutral-500">2026 Projected Revenue</p>
          <p className="font-mono text-2xl font-bold text-[#2D3B1E] tabular-nums mt-1">₦1.04B</p>
          <p className="text-[11px] text-[#3F7D20] mt-1">49.6% Expansion Target</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-[#2D3B1E]/12">
          <p className="text-xs text-neutral-500">Seed Crushed (2025)</p>
          <p className="font-mono text-2xl font-bold text-[#2D3B1E] tabular-nums mt-1">3,890 MT</p>
          <p className="text-[11px] text-[#3F7D20] mt-1">Plateau &amp; North-Central</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-[#2D3B1E]/12">
          <p className="text-xs text-neutral-500">Export Sales Share (2026)</p>
          <p className="font-mono text-2xl font-bold text-[#2D3B1E] tabular-nums mt-1">36%</p>
          <p className="text-[11px] text-[#3F7D20] mt-1">Up from 8% in 2022</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-[#2D3B1E]/12">
          <h2 className="font-display text-lg font-bold text-[#142214] mb-1">
            Multi-Year Revenue (₦M) &amp; Seed Crushed (MT)
          </h2>
          <p className="text-xs text-neutral-500 mb-4">Annual growth from 2022 to 2026 projection</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANNUAL_PERFORMANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenueMillions" name="Revenue (₦ Millions)" fill="#2D3B1E" radius={[4, 4, 0, 0]} />
                <Bar dataKey="seedCrushedMT" name="Seed Crushed (MT)" fill="#84CC16" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#2D3B1E]/12">
          <h2 className="font-display text-lg font-bold text-[#142214] mb-1">
            Quarterly Retail vs Bulk Volume Trends (Liters)
          </h2>
          <p className="text-xs text-neutral-500 mb-4">Sachets/Bottles vs 20L–25L Cages &amp; Drums</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={QUARTERLY_VOLUME_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="quarter" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="retailLiters" name="Retail Volume (L)" stroke="#3F7D20" strokeWidth={2.5} />
                <Line type="monotone" dataKey="bulkLiters" name="Bulk B2B Volume (L)" stroke="#2D3B1E" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <section className="bg-[#EEF3E8] p-8 rounded-2xl border border-[#2D3B1E]/10">
        <div className="flex items-center gap-2 text-[#3F7D20] text-xs font-semibold mb-1">
          <TrendingUp className="w-4 h-4" />
          <span>Investor Capital Allocation</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-[#142214] mb-6">
          Expansion &amp; Capital Roadmap
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPANSION_ROADMAP.map((item) => (
            <div key={item.project} className="bg-white p-6 rounded-xl border border-[#2D3B1E]/12">
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-[#3F7D20] font-bold">{item.phase}</span>
                <span className="text-[#2D3B1E] font-semibold">{item.capex}</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#142214]">{item.project}</h3>
              <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{item.impact}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};