export interface SocialHandleItem {
  id: 'youtube' | 'facebook' | 'whatsapp' | 'telegram' | 'discord';
  name: string;
  handle: string;
  url: string;
  description: string;
}

export const JHG_SOCIAL_HANDLES: SocialHandleItem[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@HeritageOilJHG',
    url: 'https://www.youtube.com/@HeritageOilJHG',
    description: 'Factory tours, cold-press extraction reels & farmer field reports.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Joint Heritage Global Ltd',
    url: 'https://www.facebook.com/JointHeritageGlobal',
    description: 'Distributor updates, retail promos & Jos Plateau community news.',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '+234 806 764 8458',
    url: 'https://wa.me/2348067648458',
    description: 'Instant wholesale RFQs, retail dispatch & share desk inquiries.',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: 't.me/HeritageOilChannel',
    url: 'https://t.me/HeritageOilChannel',
    description: 'Daily commodity bulletins, harvest intake windows & investor alerts.',
  },
  {
    id: 'discord',
    name: 'Discord',
    handle: 'JHG Agronomy & Tech Hub',
    url: 'https://discord.gg/jhg-heritage-oil',
    description: 'Developer notes, distributor coordination & agronomy Q&A.',
  },
];