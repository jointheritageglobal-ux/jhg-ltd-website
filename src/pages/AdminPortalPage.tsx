import React, { useEffect, useState } from 'react';
import { sendEmailVerification, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  AlertCircle,
  Download,
  LogOut,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { LampLoginPanel } from '../components/LampLoginPanel';
import { db, signOutUser } from '../lib/firebase';
import { downloadCsv } from '../lib/pdfExport';
import {
  BulkRFQRecord,
  OrderRecord,
  ShareApplicationRecord,
  VisitorRecord,
} from '../types/jhg';

interface AdminPortalPageProps {
  user: User | null;
  isAdmin: boolean;
}

export const AdminPortalPage: React.FC<AdminPortalPageProps> = ({ user, isAdmin }) => {
  const [visitors, setVisitors] = useState<VisitorRecord[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [rfqs, setRfqs] = useState<BulkRFQRecord[]>([]);
  const [shareApps, setShareApps] = useState<ShareApplicationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [verificationNote, setVerificationNote] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !user.emailVerified) return;
    const loadData = async () => {
      setLoading(true);
      try {
        if (isAdmin) {
          const [vSnap, oSnap, rSnap, sSnap] = await Promise.all([
            getDocs(query(collection(db, 'visitorLogs'), orderBy('createdAt', 'desc'), limit(50))),
            getDocs(query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(50))),
            getDocs(query(collection(db, 'rfqs'), orderBy('createdAt', 'desc'), limit(50))),
            getDocs(query(collection(db, 'shareApplications'), orderBy('createdAt', 'desc'), limit(50))),
          ]);
          setVisitors(vSnap.docs.map((d) => ({ id: d.id, ...(d.data() as VisitorRecord) })));
          setOrders(oSnap.docs.map((d) => ({ id: d.id, ...(d.data() as OrderRecord) })));
          setRfqs(rSnap.docs.map((d) => ({ id: d.id, ...(d.data() as BulkRFQRecord) })));
          setShareApps(sSnap.docs.map((d) => ({ id: d.id, ...(d.data() as ShareApplicationRecord) })));
        } else {
          const [oSnap, rSnap, sSnap] = await Promise.all([
            getDocs(query(collection(db, 'orders'), where('uid', '==', user.uid), limit(25))),
            getDocs(query(collection(db, 'rfqs'), where('uid', '==', user.uid), limit(25))),
            getDocs(query(collection(db, 'shareApplications'), where('uid', '==', user.uid), limit(25))),
          ]);
          setOrders(oSnap.docs.map((d) => ({ id: d.id, ...(d.data() as OrderRecord) })));
          setRfqs(rSnap.docs.map((d) => ({ id: d.id, ...(d.data() as BulkRFQRecord) })));
          setShareApps(sSnap.docs.map((d) => ({ id: d.id, ...(d.data() as ShareApplicationRecord) })));
        }
      } catch (err) {
        console.error('Portal load error:', err);
      } finally {
        setLoading(false);
      }
    };
    void loadData();
  }, [user, isAdmin]);

  const exportVisitorsCsv = () => {
    downloadCsv(
      'JHG_Visitor_Database.csv',
      ['First Name', 'Surname', 'Phone', 'WhatsApp', 'Email', 'Address', 'Country', 'Interest'],
      visitors.map((v) => [
        v.firstName,
        v.surname,
        v.phone,
        v.whatsapp,
        v.email,
        v.address,
        v.country,
        v.interest,
      ])
    );
  };

  const updateOrderStatus = async (orderId: string, status: OrderRecord['status']) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status, updatedAt: serverTimestamp() });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    } catch (err) {
      console.error('Failed to update order status:', err);
    }
  };

  const handleResendVerification = async () => {
    if (!user) return;
    try {
      await sendEmailVerification(user);
      setVerificationNote(`Verification link sent to ${user.email}. Check your inbox or spam folder.`);
    } catch {
      setVerificationNote('Verification email was sent recently. Please check your inbox and try again shortly.');
    }
  };

  const handleRefreshVerification = async () => {
    if (!user) return;
    await user.reload();
    if (user.emailVerified) {
      window.location.reload();
    } else {
      setVerificationNote('Email is still unverified. Click the link in your inbox first, then refresh.');
    }
  };

  if (!user) {
    return <LampLoginPanel />;
  }

  if (!user.emailVerified) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white p-8 rounded-2xl border border-[#2D3B1E]/15 space-y-5">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
            <MailCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#142214]">
              Verify Your Email Address
            </h1>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              You are signed in as <strong className="text-[#142214]">{user.email}</strong>. To protect Joint Heritage Global Ltd records, please click the verification link we sent to your inbox before accessing orders, quotes, or admin controls.
            </p>
          </div>

          {verificationNote && (
            <div className="p-3 rounded-lg bg-[#EEF3E8] border border-[#3F7D20]/20 text-xs text-[#142214] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#3F7D20] shrink-0" />
              <span>{verificationNote}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => void handleRefreshVerification()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2D3B1E] text-[#A3E635] hover:bg-[#3F7D20] hover:text-white text-xs font-bold transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>I&apos;ve Verified — Continue</span>
            </button>
            <button
              onClick={() => void handleResendVerification()}
              className="px-4 py-2.5 rounded-lg bg-[#EEF3E8] text-[#142214] hover:bg-[#dfe8d6] text-xs font-semibold transition-colors"
            >
              Resend Verification Email
            </button>
            <button
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-neutral-300 text-neutral-700 hover:bg-neutral-100 text-xs font-semibold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="bg-[#2D3B1E] text-white p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#A3E635] text-[#1C2612] flex items-center justify-center font-bold">
            {isAdmin ? <ShieldCheck className="w-6 h-6" /> : <UserIcon className="w-6 h-6" />}
          </div>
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

      {isAdmin && (
        <section className="space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-[#2D3B1E]/15 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-[#142214]">
                  Portal Visitor Database ({visitors.length})
                </h2>
                <p className="text-xs text-neutral-500">
                  All registered portal visitors with Name, Phone, WhatsApp, Email, Country &amp; Interest.
                </p>
              </div>
              <button
                onClick={exportVisitorsCsv}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2D3B1E] text-[#A3E635] hover:bg-[#3F7D20] hover:text-white text-xs font-bold transition-colors self-start"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Visitors CSV</span>
              </button>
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
                        {loading ? 'Loading visitor records...' : 'No visitor registrations yet.'}
                      </td>
                    </tr>
                  ) : (
                    visitors.map((v, idx) => (
                      <tr key={v.id || idx}>
                        <td className="p-2.5 font-semibold">
                          {v.firstName} {v.surname}
                        </td>
                        <td className="p-2.5 font-mono">
                          {v.phone} / {v.whatsapp}
                        </td>
                        <td className="p-2.5">{v.email}</td>
                        <td className="p-2.5">
                          {v.country} — {v.address}
                        </td>
                        <td className="p-2.5 text-[#3F7D20] font-medium">{v.interest}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-[#2D3B1E]/15 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#142214]">Retail Orders ({orders.length})</h2>
          {orders.length === 0 ? (
            <p className="text-xs text-neutral-500">No retail orders recorded yet.</p>
          ) : (
            orders.map((o) => (
              <div key={o.id} className="p-3 rounded-lg bg-[#F6F8F3] text-xs space-y-1">
                <p className="font-semibold text-[#142214]">{o.customerName}</p>
                <p className="text-neutral-600">{o.itemsSummary}</p>
                <p className="font-mono font-bold text-[#3F7D20] tabular-nums">
                  ₦{o.totalAmountNaira.toLocaleString()} · {o.paymentMethod}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono uppercase text-[11px]">{o.status}</span>
                  {isAdmin && o.id && (
                    <button
                      onClick={() =>
                        void updateOrderStatus(o.id!, o.status === 'pending' ? 'verified' : 'dispatched')
                      }
                      className="text-[11px] font-semibold text-[#2D3B1E] underline"
                    >
                      Advance Status
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#2D3B1E]/15 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#142214]">Bulk RFQs ({rfqs.length})</h2>
          {rfqs.length === 0 ? (
            <p className="text-xs text-neutral-500">No wholesale quote requests yet.</p>
          ) : (
            rfqs.map((r) => (
              <div key={r.id} className="p-3 rounded-lg bg-[#F6F8F3] text-xs space-y-1">
                <p className="font-semibold text-[#142214]">{r.companyName}</p>
                <p className="text-neutral-600">
                  {r.containerSize} · Qty: {r.quantity}
                </p>
                <p className="font-mono text-[11px] text-[#3F7D20] uppercase">{r.status}</p>
              </div>
            ))
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#2D3B1E]/15 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#142214]">
            Share Subscriptions ({shareApps.length})
          </h2>
          {shareApps.length === 0 ? (
            <p className="text-xs text-neutral-500">No share applications yet.</p>
          ) : (
            shareApps.map((s) => (
              <div key={s.id} className="p-3 rounded-lg bg-[#F6F8F3] text-xs space-y-1">
                <p className="font-semibold text-[#142214]">{s.applicantName}</p>
                <p className="font-mono text-[#3F7D20] font-bold tabular-nums">
                  {s.unitsRequested} Units · ₦{s.totalAmountNaira.toLocaleString()}
                </p>
                <p className="text-neutral-600 font-mono text-[11px]">
                  {s.paymentGateway} · Ref: {s.bankReference}
                </p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};