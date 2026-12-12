import { jsPDF } from 'jspdf';

const PERFORMANCE_ROWS = [
  { year: '2022', revenueMillions: 145, seedCrushedMT: 920, domesticPct: 92, exportPct: 8 },
  { year: '2023', revenueMillions: 268, seedCrushedMT: 1640, domesticPct: 85, exportPct: 15 },
  { year: '2024', revenueMillions: 430, seedCrushedMT: 2580, domesticPct: 78, exportPct: 22 },
  { year: '2025', revenueMillions: 695, seedCrushedMT: 3890, domesticPct: 71, exportPct: 29 },
  { year: '2026 (Proj)', revenueMillions: 1040, seedCrushedMT: 5400, domesticPct: 64, exportPct: 36 },
];

export function downloadProspectusPdf() {
  const doc = new jsPDF();
  doc.setFillColor(45, 59, 30);
  doc.rect(0, 0, 210, 32, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text('JOINT HERITAGE GLOBAL LTD — COMPANY PROSPECTUS', 14, 15);
  doc.setFontSize(10);
  doc.text(
    'RC NO: 1559450  |  NAFDAC NO: 78818138333  |  Incubation Center, Jos, Plateau State',
    14,
    24
  );

  let y = 44;
  doc.setTextColor(20, 34, 20);
  doc.setFontSize(12);
  doc.text('1. Corporate Mission & Vision', 14, y);
  y += 7;
  doc.setFontSize(10);
  const mLines = doc.splitTextToSize(
    'Mission: To extract, refine, and distribute pure, cold-pressed Nigerian sun seed oil that elevates household nutrition, strengthens local sunflower farmers, and delivers zero-waste agro-industrial value across domestic and export markets.',
    182
  );
  doc.text(mLines, 14, y);
  y += mLines.length * 5 + 4;
  const vLines = doc.splitTextToSize(
    'Vision: To become West Africa’s benchmark integrated sun seed oil conglomerate—uniting modern mechanical extraction, transparent governance, farmer prosperity, and sustainable bio-energy.',
    182
  );
  doc.text(vLines, 14, y);
  y += vLines.length * 5 + 8;

  doc.setFontSize(12);
  doc.text('2. Multi-Year Financial & Processing Performance', 14, y);
  y += 8;
  doc.setFontSize(9.5);
  doc.text('Year            Revenue (NGN M)      Sun Seed Crushed (MT)      Domestic %      Export %', 14, y);
  y += 5;
  PERFORMANCE_ROWS.forEach((row) => {
    doc.text(
      `${row.year.padEnd(15)} NGN ${String(row.revenueMillions).padEnd(16)} ${String(row.seedCrushedMT).padEnd(24)} ${row.domesticPct}%             ${row.exportPct}%`,
      14,
      y
    );
    y += 6;
  });

  y += 6;
  doc.setFontSize(12);
  doc.text('3. Share Placement Settlement Bank Account', 14, y);
  y += 7;
  doc.setFontSize(10);
  doc.text('Bank: Zenith Bank', 14, y);
  doc.text('Account Name: Joint Heritage Global Ltd.', 14, y + 6);
  doc.text('Account Number: 1228858356', 14, y + 12);

  doc.save('JHG_Ltd_Heritage_Oil_Prospectus.pdf');
}

export function downloadCsv(
  filename: string,
  headers: string[],
  rows: (string | number)[][]
) {
  const escape = (val: string | number) =>
    `"${String(val ?? '').replace(/"/g, '""')}"`;
  const csv = [
    headers.map(escape).join(','),
    ...rows.map((r) => r.map(escape).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}