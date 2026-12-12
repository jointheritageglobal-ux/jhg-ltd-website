import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Facebook,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Users,
  Youtube,
} from 'lucide-react';
import { JHG_SOCIAL_HANDLES } from '../data/socials';
import { PageRoute } from '../types/jhg';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const DEVELOPER_SOCIALS = [
  { label: 'WhatsApp', url: 'https://wa.me/2348067648458' },
  { label: 'YouTube', url: 'https://www.youtube.com/@clackingstonetech' },
  { label: 'Facebook', url: 'https://www.facebook.com/clackingstonetech' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderJhgIcon = (id: string) => {
    switch (id) {
      case 'youtube':
        return <Youtube className="w-4 h-4 text-[#A3E635] shrink-0" />;
      case 'facebook':
        return <Facebook className="w-4 h-4 text-[#A3E635] shrink-0" />;
      case 'whatsapp':
        return <MessageCircle className="w-4 h-4 text-[#A3E635] shrink-0" />;
      case 'telegram':
        return <Send className="w-4 h-4 text-[#A3E635] shrink-0" />;
      default:
        return <Users className="w-4 h-4 text-[#A3E635] shrink-0" />;
    }
  };

  return (
    <footer className="bg-[#1C2612] text-white border-t border-[#84CC16]/30 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/logo_1.png"
                alt="Joint Heritage Global Ltd Logo"
                className="h-12 w-12 object-contain bg-white rounded-lg p-1"
              />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Joint Heritage Global Ltd
                </h3>
                <p className="text-xs text-[#A3E635] font-mono">
                  RC NO: 1559450 · NAFDAC: 78818138333
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-4">
              Producers of pure cold-pressed <strong>Heritage Oil</strong> extracted from Nigerian sunflower seeds.
            </p>
            <div className="space-y-1.5 text-xs text-white/80 mb-5">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#A3E635] shrink-0" />
                <span>Incubation Center, Jos, Plateau State, Nigeria</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#A3E635] shrink-0" />
                <span className="font-mono">+2348023098820 · +2348067648458 · +2349077266631</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#A3E635] shrink-0" />
                <span>joint.heritage23@gmail.com</span>
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2">
              <p className="text-xs font-semibold text-[#A3E635]">
                Official JHG Ltd Social Handles
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {JHG_SOCIAL_HANDLES.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#2D3B1E] hover:bg-[#3F7D20] text-xs text-white/90 transition-colors"
                  >
                    {renderJhgIcon(soc.id)}
                    <span className="truncate">
                      <strong>{soc.name}:</strong> {soc.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#A3E635] mb-4">
              Corporate &amp; Commercial Pages
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {(
                [
                  ['Home', 'home'],
                  ['About & History', 'about'],
                  ['Products & Bulk RFQ', 'shop'],
                  ['Conglomerate (3 Units)', 'conglomerate'],
                  ['Board of Trustees', 'trustees'],
                  ['Share Allotment', 'shares'],
                  ['Statistics & Data', 'analytics'],
                  ['Mill & Supply Chain', 'supply-chain'],
                  ['News, Events & Contact', 'news-contact'],
                  ['Member / Admin Portal', 'admin'],
                ] as [string, PageRoute][]
              ).map(([label, page]) => (
                <button
                  key={page}
                  onClick={() => go(page)}
                  className="text-left py-1.5 px-2 rounded text-white/80 hover:bg-[#3F7D20] hover:text-[#A3E635] transition-colors whitespace-nowrap truncate"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#A3E635] mb-4">
              Wholesale &amp; Investor Settlement
            </h4>
            <p className="text-xs text-white/75 leading-relaxed mb-3">
              Official corporate bank account for bulk Heritage Oil procurement and approved Share Allotment subscriptions:
            </p>
            <div className="p-3 rounded-lg bg-[#2D3B1E] border border-white/10 font-mono text-xs text-white/90 space-y-1 mb-4">
              <p>Bank: Zenith Bank</p>
              <p>Name: Joint Heritage Global Ltd.</p>
              <p className="text-[#A3E635] font-bold">Acct: 1228858356</p>
            </div>
            <button
              onClick={() => go('shares')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#3F7D20] hover:bg-[#A3E635] hover:text-[#1C2612] text-white text-xs font-semibold transition-colors"
            >
              <Landmark className="w-4 h-4" />
              <span>Share Allotment Portal</span>
            </button>
          </div>
        </div>

        {/* Bottom Row: Clackingingstone Technologies Ltd Advertising Banner */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <img
              src="/assets/logo_2.png"
              alt="Clackingingstone Technologies Ltd Logo"
              className="h-20 w-20 object-contain bg-white rounded-xl p-1.5 shrink-0"
            />
            <div>
              <p className="text-xs text-[#A3E635] font-medium">Engineered &amp; Powered By</p>
              <h4 className="font-display text-lg font-bold text-white">
                Clackingingstone Technologies Ltd
              </h4>
              <p className="text-xs italic text-white/85 mb-1">
                “Technologies at its best”
              </p>
              <p className="text-xs text-white/80 font-mono">
                Tel &amp; WhatsApp: +2348067648458 · +2349077266631
              </p>
              <p className="text-xs text-white/80">
                Email: clackingstonetechnology@gmail.com
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {DEVELOPER_SOCIALS.map((soc) => (
              <a
                key={soc.label}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center bg-[#2D3B1E] hover:bg-[#3F7D20] p-2.5 rounded-lg border border-white/10 transition-colors"
              >
                <div className="bg-white p-1 rounded">
                  <QRCodeSVG value={soc.url} size={52} fgColor="#1C2612" />
                </div>
                <span className="mt-1.5 text-[11px] font-medium text-white">{soc.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};