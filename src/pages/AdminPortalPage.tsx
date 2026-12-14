import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { Download, LogIn, LogOut, User as UserIcon, UserPlus } from 'lucide-react';
import { db, signInWithGooglePopup, signOutUser } from '../lib/firebase';

interface VisitorEntry {
  id?: string;
  uid: string;
  firstName: string;
  surname: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  country: string;
  interest: string;
}

interface AdminPortalPageProps {
  user: User | null;
  isAdmin: boolean;
}

export const AdminPortalPage: React.FC<AdminPortalPageProps> = ({ user, isAdmin }) => {
  const [visitors, setVisitors] = useState<VisitorEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [interest, setInterest] = useState('Heritage Oil Retail');

  useEffect(() => {
    if (user?.email && !email) {
      setEmail(user.email);
    }
  }, [user, email]);

  const loadVisitors = async () => {
    if (!user) return;
    setLoading(true);
    setErrorMessage('');
    try {
      const q = isAdmin
        ? query(collection(db, 'visitorLogs'), orderBy('createdAt', 'desc'), limit(50))
        : query(collection(db, 'visitorLogs'), where('uid', '==', user.uid), limit(25));
      const snap = await getDocs(q);
      setVisitors(snap.docs.map((d) => ({ id: d.id, ...(d.data() as VisitorEntry) })));
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to load visitor records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadVisitors();
  }, [user, isAdmin]);

  const handleRegisterVisitor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setStatusMessage('');
    setErrorMessage('');
    try {
      await addDoc(collection(db, 'visitorLogs'), {
        uid: user.uid,
        firstName: firstName.trim(),
        surname: surname.trim(),
        phone: phone.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        address: address.trim(),
        country: country.trim(),
        interest: interest.trim(),
        createdAt: serverTimestamp(),
      });
      setStatusMessage('Saved to Firebase Firestore successfully.');
      setFirstName('');
      setSurname('');
      setPhone('');
      setWhatsapp('');
      setAddress('');
      await loadVisitors();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not save visitor record.');
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    const headers = ['First Name', 'Surname', 'Phone', 'WhatsApp', 'Email', 'Address', 'Country', 'Interest'];
    const rows = visitors.map((v) => [
      v.firstName,
      v.surname,
      v.phone,
      v.whatsapp,
      v.email,
      v.address,
      v.country,
      v.interest,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'JHG_Visitor_Database.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#2D3B1E]/15 text-center space-y-5 shadow-sm">
          <UserIcon className="w-10 h-10 text-[#3F7D20] mx-auto" />
          <h1 className="font-display text-3xl font-bold text-[#142214]">
            Member, Customer &amp; Admin Portal
          </h1>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Sign in with your Google account to register your visitor profile in Firebase Firestore. Signing in with{' '}
            <strong className="font-mono text-[#142214]">jointheritageglobal@gmail.com</strong> automatically unlocks the Admin Visitor Database.
          </p>
          <button
            onClick={() => void signInWithGooglePopup()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2D3B1E] text-[#A3E635] hover:bg-[#3F7D20] hover:text-white text-sm font-bold transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign in with Google</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Signed-in Banner */}
      <div className="bg-[#2D3B1E] text-white p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 border border-[#A3E635]/40"><img src="/assets/aistudio/logo_1_d6519945.PNG" alt="Joint Heritage Global Ltd Logo" className="w-full h-full object-contain" /></div>
          <div>
            <p className="text-xs text-[#A3E635] font-semibold">
              {isAdmin ? 'Administrator Privileges Active' : 'Verified Member Account'}
            </p>
            <h1 className="font-display text-2xl font-bold">{user.displayName || user.email}</h1>
            <p className="text-xs text-white/75 font-mono">{user.email}</p>
          </div>
        </div>
        <button
          onClick={() => void signOutUser()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3B4D2B] hover:bg-red-700 text-white text-xs font-semibold transition-colors self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Visitor Registration Form */}
      <form
        onSubmit={handleRegisterVisitor}
        className="bg-white p-6 sm:p-8 rounded-2xl border border-[#2D3B1E]/15 space-y-4"
      >
        <div className="flex items-center gap-2">
          <UserPlus className="w-5 h-5 text-[#3F7D20]" />
          <h2 className="font-display text-xl font-bold text-[#142214]">
            Portal Visitor Registration (Live Firestore Test)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <input
            required
            minLength={2}
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="px-3 py-2 rounded-lg border border-neutral-300"
          />
          <input
            required
            minLength={2}
            placeholder="Surname"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            className="px-3 py-2 rounded-lg border border-neutral-300"
          />
          <input
            required
            minLength={6}
            placeholder="Phone (e.g. +2348023098820)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="px-3 py-2 rounded-lg border border-neutral-300"
          />
          <input
            required
            minLength={6}
            placeholder="WhatsApp (e.g. +2348023098820)"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="px-3 py-2 rounded-lg border border-neutral-300"
          />
          <input
            required
            type="email"
            minLength={3}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-2 rounded-lg border border-neutral-300"
          />
          <input
            required
            minLength={2}
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="px-3 py-2 rounded-lg border border-neutral-300"
          />
          <input
            required
            minLength={2}
            placeholder="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="px-3 py-2 rounded-lg border border-neutral-300"
          />
          <select
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="px-3 py-2 rounded-lg border border-neutral-300 bg-white"
          >
            <option value="Heritage Oil Retail">Heritage Oil Retail</option>
            <option value="Wholesale & Bulk Drum/Tote">Wholesale &amp; Bulk Drum/Tote</option>
            <option value="Share Allotment / Investor">Share Allotment / Investor</option>
            <option value="Sunflower Contract Grower">Sunflower Contract Grower</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-lg bg-[#2D3B1E] text-[#A3E635] hover:bg-[#3F7D20] hover:text-white text-xs font-bold transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving to Firestore...' : 'Save Visitor Record'}
        </button>

        {statusMessage && <p className="text-xs font-semibold text-[#3F7D20]">{statusMessage}</p>}
        {errorMessage && <p className="text-xs font-semibold text-red-600">{errorMessage}</p>}
      </form>

      {/* Saved Visitor Records Table */}
      <div className="bg-white p-6 rounded-2xl border border-[#2D3B1E]/15 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[#142214]">
              {isAdmin ? `Admin Visitor Database (${visitors.length})` : `My Registered Records (${visitors.length})`}
            </h2>
            <p className="text-xs text-neutral-500">
              Live data read directly from Firebase Firestore.
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2D3B1E] text-[#A3E635] hover:bg-[#3F7D20] hover:text-white text-xs font-bold transition-colors self-start"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Visitors CSV</span>
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#EEF3E8] text-[#142214]">
              <tr>
                <th className="p-2.5">Name</th>
                <th className="p-2.5">Phone / WhatsApp</th>
                <th className="p-2.5">Email</th>
                <th className="p-2.5">Country &amp; Address</th>
                <th className="p-2.5">Interest</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {visitors.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-neutral-500">
                    {loading ? 'Loading records from Firestore...' : 'No visitor records saved yet. Submit the form above to test!'}
                  </td>
                </tr>
              ) : (
                visitors.map((v, idx) => (
                  <tr key={v.id || idx}>
                    <td className="p-2.5 font-semibold">{v.firstName} {v.surname}</td>
                    <td className="p-2.5 font-mono">{v.phone} / {v.whatsapp}</td>
                    <td className="p-2.5">{v.email}</td>
                    <td className="p-2.5">{v.country} â€” {v.address}</td>
                    <td className="p-2.5 text-[#3F7D20] font-medium">{v.interest}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};