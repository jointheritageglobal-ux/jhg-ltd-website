import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { addDoc, collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { QRCodeSVG } from 'qrcode.react';
import {
  Calendar,
  CheckCircle2,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Newspaper,
  Phone,
  Send,
  Share2,
  Users,
  Youtube,
} from 'lucide-react';
import { db, signInWithGooglePopup } from '../lib/firebase';

interface NewsEventsContactPageProps {
  user: User | null;
}

const NEWS_AND_EVENTS = [
  {
    id: 'news-1',
    type: 'Press Release',
    date: 'December 2026',
    title: 'Joint Heritage Global Ltd Expands Plateau Cold-Press Line to 40 MT/Day',
    summary:
      'New mechanical expeller and nitrogen-sealed bottling infrastructure installed at the Incubation Center facility in Jos to serve growing 25L cage demand.',
  },
  {
    id: 'news-2',
    type: 'Certification',
    date: 'November 2026',
    title: 'Annual NAFDAC & Phytosanitary Export Audit Completed with Zero Non-Conformities',
    summary:
      'Heritage Oil batches recorded peroxide values under 1.8 meq/kg and oleic acid levels above 81%, reinforcing export readiness across ECOWAS.',
  },
  {
    id: 'event-1',
    type: 'Events Calendar',
    date: 'January 22, 2027 · 10:00 AM WAT',
    title: 'Plateau Sunflower Growers Forward-Contract Summit (Jos Incubation Center)',
    summary:
      'Registration of dry-season and wet-season sunflower farming cooperatives for guaranteed off-take pricing and certified seed distribution.',
  },
  {
    id: 'event-2',
    type: 'Events Calendar',
    date: 'February 14, 2027 · 11:00 AM WAT',
    title: 'Prospective Shareholders & Wholesale Distributors Open Mill Tour',
    summary:
      'Guided inspection of seed silos, dehulling units, cold-press expellers, and briefing on the 2027 expansion roadmap.',
  },
];

const JHG_SOCIAL_HANDLES = [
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

export const NewsEventsContactPage: React.FC<NewsEventsContactPageProps> = ({ user }) => {
  const [firstName, setFirstName] = useState(user?.displayName?.split(' ')[0] || '');
  const [surname, setSurname] = useState(user?.displayName?.split(' ').slice(1).join(' ') || '');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [interest, setInterest] = useState('Retail Buyer');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleVisitorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!user) {
      await signInWithGooglePopup();
      return;
    }

    setSaving(true);
    try {
      await addDoc(collection(db, 'visitorLogs'), {
        uid: user.uid,
        firstName: firstName.trim(),
        surname: surname.trim(),
        phone: phone.trim(),
        whatsapp: whatsapp.trim() || phone.trim(),
        email: email.trim() || user.email || '',
        address: address.trim(),
        country: country.trim(),
        interest,
        notes: notes.trim(),
        createdAt: serverTimestamp(),
      });

      await setDoc(
        doc(db, 'users', user.uid),
        {
          uid: user.uid,
          firstName: firstName.trim(),
          surname: surname.trim(),
          phone: phone.trim(),
          whatsapp: whatsapp.trim() || phone.trim(),
          email: email.trim() || user.email || '',
          address: address.trim(),
          country: country.trim(),
          interest,
          role: 'member',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setSavedOk(true);
      setNotes('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save visitor profile. Please check all fields.');
    } finally {
      setSaving(false);
    }
  };

  const renderSocialIcon = (id: string) => {
    switch (id) {
      case 'youtube':
        return <Youtube className="w-5 h-5 text-red-600" />;
      case 'facebook':
        return <Facebook className="w-5 h-5 text-blue-600" />;
      case 'whatsapp':
        return <MessageCircle className="w-5 h-5 text-green-600" />;
      case 'telegram':
        return <Send className="w-5 h-5 text-sky-600" />;
      default:
        return <Users className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <section>
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#3F7D20] mb-1">
            Newsroom, Harvest Blog &amp; Events Calendar
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#142214]">
            Announcements, Press &amp; Upcoming Events
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {NEWS_AND_EVENTS.map((item) => (
            <article key={item.id} className="bg-white p-6 rounded-xl border border-[#2D3B1E]/12">
              <div className="flex items-center gap-2 text-xs text-[#3F7D20] font-medium">
                {item.type === 'Events Calendar' ? (
                  <Calendar className="w-4 h-4" />
                ) : (
                  <Newspaper className="w-4 h-4" />
                )}
                <span>{item.type}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-neutral-500">{item.date}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#142214] mt-2">
                {item.title}
              </h2>
              <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-[#2D3B1E] text-white p-8 rounded-2xl space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#A3E635]">Direct Corporate Desk</p>
            <h2 className="font-display text-2xl font-bold mt-1">
              Contact Joint Heritage Global Ltd
            </h2>
          </div>

          <div className="space-y-4 text-sm text-white/90">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#A3E635] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Factory &amp; Corporate Office</p>
                <p className="text-xs text-white/80">Incubation Center, Jos, Plateau State, Nigeria</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#A3E635] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Telephone &amp; Trade Lines</p>
                <p className="font-mono text-xs text-white/80">+2348023098820 · +2348067648458 · +2349077266631</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#A3E635] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Official Email</p>
                <p className="text-xs text-white/80">joint.heritage23@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 font-mono text-xs text-[#A3E635] space-y-1">
            <p>RC NO: 1559450</p>
            <p>NAFDAC NO: 78818138333</p>
          </div>
        </div>

        <form
          onSubmit={handleVisitorSubmit}
          className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#2D3B1E]/15 space-y-4"
        >
          <div>
            <h2 className="font-display text-2xl font-bold text-[#142214]">
              Visitor &amp; Member Registration Portal
            </h2>
            <p className="text-xs text-neutral-600 mt-1">
              Register your details in the JHG Ltd portal database so our team can assist your retail, bulk, farming, or investment inquiry.
            </p>
          </div>

          {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

          {savedOk && (
            <div className="p-3 rounded-lg bg-[#EEF3E8] border border-[#3F7D20]/30 text-xs text-[#2D3B1E] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3F7D20]" />
              <span>Your visitor profile has been saved securely to our Firestore database.</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">First Name</label>
              <input
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Surname</label>
              <input
                required
                value={surname}
                onChange={(e) => setSurname(e.target.value)}
                placeholder="Surname"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Phone Number</label>
              <input
                required
                minLength={6}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">WhatsApp Number</label>
              <input
                required
                minLength={6}
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Country</label>
              <input
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Nigeria"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Street / City Address</label>
              <input
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Address"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Primary Interest</label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-[#3F7D20]"
              >
                <option value="Retail Buyer">Retail Buyer (10ml – 4L)</option>
                <option value="Wholesale / Bulk">Wholesale / Bulk (20L – 1,000L)</option>
                <option value="Shareholder / Investor">Shareholder / Investor</option>
                <option value="Sunflower Farmer / Grower">Sunflower Farmer / Grower</option>
                <option value="Private Label OEM">Private Label OEM</option>
                <option value="General Visitor">General Visitor</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1">Inquiry Notes (Optional)</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any message for Joint Heritage Global Ltd..."
              className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 rounded-lg bg-[#2D3B1E] hover:bg-[#3F7D20] text-white text-sm font-bold transition-colors"
          >
            {user
              ? saving
                ? 'Saving Visitor Record...'
                : 'Submit & Register in JHG Portal'
              : 'Sign in with Google & Register Visit'}
          </button>
        </form>
      </section>

      <section className="bg-[#EEF3E8] p-8 rounded-2xl border border-[#2D3B1E]/10">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#3F7D20] mb-1">
          <Share2 className="w-4 h-4" />
          <span>Official Social Channels (Scan QR or Click)</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-[#142214] mb-6">
          Connect with Heritage Oil Across Every Platform
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {JHG_SOCIAL_HANDLES.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-5 rounded-xl border border-[#2D3B1E]/12 hover:border-[#3F7D20] flex flex-col items-center text-center transition-colors group"
            >
              <div className="flex items-center gap-2 mb-3">
                {renderSocialIcon(soc.id)}
                <span className="font-display text-base font-bold text-[#142214] group-hover:text-[#3F7D20]">
                  {soc.name}
                </span>
              </div>
              <div className="p-2 bg-white rounded-lg border border-neutral-200">
                <QRCodeSVG value={soc.url} size={104} fgColor="#2D3B1E" />
              </div>
              <p className="mt-3 text-xs font-mono font-semibold text-[#3F7D20] break-all">{soc.handle}</p>
              <p className="mt-1 text-[11px] text-neutral-600 leading-snug">{soc.description}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};