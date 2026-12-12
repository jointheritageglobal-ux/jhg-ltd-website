import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Calendar, Check, CheckCircle2, Clock, Copy, CreditCard, Landmark, Lock, Unlock } from 'lucide-react';
import { db, signInWithGooglePopup } from '../lib/firebase';
import { launchPaystackPopup } from '../lib/paystack';
import { SiteSettings } from '../types/jhg';

interface ShareAllotmentPageProps {
  settings: SiteSettings;
  isAdmin: boolean;
  user: User | null;
  onUpdateShareSettings: (partial: Partial<SiteSettings>) => Promise<void>;
}

const ZENITH_BANK = {
  bankName: 'Zenith Bank',
  accountName: 'Joint Heritage Global Ltd.',
  accountNumber: '1228858356',
};

export const ShareAllotmentPage: React.FC<ShareAllotmentPageProps> = ({
  settings,
  isAdmin,
  user,
  onUpdateShareSettings,
}) => {
  const [unitsRequested, setUnitsRequested] = useState(settings.minUnits || 10);
  const [applicantName, setApplicantName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [investorMethod, setInvestorMethod] = useState<'Paystack' | 'Direct Bank Transfer'>(
    settings.paymentGatewayProvider === 'Direct Bank Transfer' ? 'Direct Bank Transfer' : 'Paystack'
  );
  const [bankReference, setBankReference] = useState('');
  const [copiedAcct, setCopiedAcct] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const [openDT, setOpenDT] = useState(settings.shareOpenDateTime);
  const [closeDT, setCloseDT] = useState(settings.shareCloseDateTime);
  const [gateway, setGateway] = useState(settings.paymentGatewayProvider);
  const [savingAdmin, setSavingAdmin] = useState(false);
  const [adminSavedMsg, setAdminSavedMsg] = useState('');

  const totalNaira = (Number(unitsRequested) || 0) * settings.sharePricePerUnit;

  const handleCopyAccount = () => {
    void navigator.clipboard.writeText(ZENITH_BANK.accountNumber);
    setCopiedAcct(true);
    setTimeout(() => setCopiedAcct(false), 2000);
  };

  const handleToggleOpenClose = async () => {
    setSavingAdmin(true);
    setAdminSavedMsg('');
    try {
      await onUpdateShareSettings({ shareAllotmentOpen: !settings.shareAllotmentOpen });
      setAdminSavedMsg(
        !settings.shareAllotmentOpen
          ? 'Share Allotment & Payment Gateway are now OPEN.'
          : 'Share Allotment & Payment Gateway are now CLOSED.'
      );
    } finally {
      setSavingAdmin(false);
    }
  };

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAdmin(true);
    setAdminSavedMsg('');
    try {
      await onUpdateShareSettings({
        shareOpenDateTime: openDT,
        shareCloseDateTime: closeDT,
        paymentGatewayProvider: gateway,
      });
      setAdminSavedMsg('Schedule & Payment Gateway saved to Firestore.');
    } finally {
      setSavingAdmin(false);
    }
  };

  const saveShareApplication = async (
    usedMethod: 'Paystack' | 'Direct Bank Transfer',
    referenceCode: string
  ) => {
    if (!user) return;
    setSubmitting(true);
    try {
      const ref = await addDoc(collection(db, 'shareApplications'), {
        uid: user.uid,
        applicantName: applicantName.trim() || user.displayName || 'Investor',
        email: email.trim() || user.email || '',
        phone: phone.trim(),
        unitsRequested: Number(unitsRequested),
        totalAmountNaira: totalNaira,
        paymentGateway: usedMethod,
        bankReference: referenceCode,
        status: 'submitted',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubmittedId(`${ref.id.slice(0, 8).toUpperCase()} · Ref: ${referenceCode}`);
      setBankReference('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to submit application. Ensure Admin has saved Share Settings in Firestore.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleApplyShares = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!settings.shareAllotmentOpen) return;
    if (!user) {
      await signInWithGooglePopup();
      return;
    }

    if (investorMethod === 'Direct Bank Transfer') {
      const autoOrEnteredRef =
        bankReference.trim().length >= 2
          ? bankReference.trim()
          : `ZB-${Date.now().toString().slice(-6)}`;
      await saveShareApplication('Direct Bank Transfer', autoOrEnteredRef);
      return;
    }

    setSubmitting(true);
    launchPaystackPopup({
      email: email.trim() || user.email || 'investor@jhg.ng',
      amountNaira: totalNaira,
      label: `JHG Share Allotment (${unitsRequested} units)`,
      onSuccess: (paystackRef) => {
        void saveShareApplication('Paystack', paystackRef);
      },
      onCancel: () => {
        setSubmitting(false);
        setErrorMsg('Paystack window closed before payment completed.');
      },
      onError: (msg) => {
        setSubmitting(false);
        setErrorMsg(msg);
      },
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#3F7D20] mb-1">
            Equity Placement &amp; Capital Participation
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#142214] jhg-heading-hover">
            Share Placement &amp; Allotment Portal
          </h1>
          <p className="text-sm text-neutral-600 mt-2 max-w-2xl">
            Pay online via Paystack or send a Direct Bank Transfer to Zenith Bank. Both options open and close automatically based on Administration control.
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-bold ${
            settings.shareAllotmentOpen
              ? 'bg-[#A3E635] text-[#1C2612]'
              : 'bg-amber-100 text-amber-900 border border-amber-300'
          }`}
        >
          {settings.shareAllotmentOpen ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          <span>ALLOTMENT STATUS: {settings.shareAllotmentOpen ? 'OPEN' : 'CLOSED'}</span>
        </div>
      </div>

      {isAdmin && (
        <section className="bg-[#1C2612] text-white p-6 sm:p-8 rounded-2xl border border-[#A3E635]/40 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#A3E635]">Administrator Control Panel</p>
              <h2 className="font-display text-xl font-bold">
                1-Click Share Allotment &amp; Gateway Switch
              </h2>
            </div>
            <button
              disabled={savingAdmin}
              onClick={handleToggleOpenClose}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs transition-colors ${
                settings.shareAllotmentOpen
                  ? 'bg-amber-300 text-[#1C2612] hover:bg-amber-200'
                  : 'bg-[#A3E635] text-[#1C2612] hover:bg-[#4E8C2B] hover:text-white'
              }`}
            >
              {settings.shareAllotmentOpen ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
              <span>
                {settings.shareAllotmentOpen ? 'Click to CLOSE Sales / Allotment' : 'Click to OPEN Sales / Allotment'}
              </span>
            </button>
          </div>

          <form onSubmit={handleSaveSchedule} className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 border-t border-white/15">
            <div>
              <label className="block text-xs text-white/80 mb-1">Opening Date &amp; Time</label>
              <input
                type="datetime-local"
                value={openDT}
                onChange={(e) => setOpenDT(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white text-[#142214] text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-white/80 mb-1">Closing Date &amp; Time</label>
              <input
                type="datetime-local"
                value={closeDT}
                onChange={(e) => setCloseDT(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white text-[#142214] text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-white/80 mb-1">Default Online Gateway</label>
              <select
                value={gateway}
                onChange={(e) => setGateway(e.target.value as SiteSettings['paymentGatewayProvider'])}
                className="w-full px-3 py-2 rounded-lg bg-white text-[#142214] text-xs font-medium"
              >
                <option value="Paystack">Paystack + Direct Bank Transfer</option>
                <option value="Direct Bank Transfer">Direct Zenith Bank Transfer Only</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={savingAdmin}
                className="w-full py-2 px-4 rounded-lg bg-[#3F7D20] hover:bg-[#A3E635] hover:text-[#1C2612] text-white text-xs font-bold transition-colors"
              >
                {savingAdmin ? 'Updating...' : 'Save Schedule & Gateway'}
              </button>
            </div>
          </form>
          {adminSavedMsg && <p className="text-xs text-[#A3E635] font-semibold">{adminSavedMsg}</p>}
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#2D3B1E]/15 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#142214]">Allotment Window Schedule</h2>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#F6F8F3]">
                <span className="flex items-center gap-2 text-neutral-600">
                  <Calendar className="w-4 h-4 text-[#3F7D20]" /> Opening Window
                </span>
                <span className="font-mono font-semibold text-[#142214]">
                  {settings.shareOpenDateTime.replace('T', ' ')}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#F6F8F3]">
                <span className="flex items-center gap-2 text-neutral-600">
                  <Clock className="w-4 h-4 text-[#3F7D20]" /> Closing Window
                </span>
                <span className="font-mono font-semibold text-[#142214]">
                  {settings.shareCloseDateTime.replace('T', ' ')}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#F6F8F3]">
                <span className="text-neutral-600">Share Unit Price</span>
                <span className="font-mono font-bold text-[#2D3B1E] tabular-nums">
                  ₦{settings.sharePricePerUnit.toLocaleString()} / Share
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#EEF3E8] p-6 rounded-2xl border border-[#2D3B1E]/15 space-y-3">
            <div className="flex items-center gap-2 text-[#2D3B1E] font-display text-lg font-bold">
              <Landmark className="w-5 h-5 text-[#3F7D20]" />
              <h2>Direct Bank Transfer Account</h2>
            </div>
            {settings.shareAllotmentOpen ? (
              <div className="bg-white p-4 rounded-xl border border-[#2D3B1E]/10 font-mono text-xs space-y-2">
                <p>
                  <span className="text-neutral-500">Bank:</span>{' '}
                  <strong className="text-[#142214]">{ZENITH_BANK.bankName}</strong>
                </p>
                <p>
                  <span className="text-neutral-500">Account Name:</span>{' '}
                  <strong className="text-[#142214]">{ZENITH_BANK.accountName}</strong>
                </p>
                <div className="flex items-center justify-between pt-1">
                  <p>
                    <span className="text-neutral-500">Account No:</span>{' '}
                    <strong className="text-[#3F7D20] text-sm">{ZENITH_BANK.accountNumber}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EEF3E8] text-[#142214] font-sans font-semibold text-[11px]"
                  >
                    {copiedAcct ? <Check className="w-3 h-3 text-[#3F7D20]" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedAcct ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-amber-900">
                Payment settlement channels are automatically suspended while Share Allotment is CLOSED.
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#2D3B1E]/15">
          {!settings.shareAllotmentOpen ? (
            <div className="py-12 text-center space-y-4">
              <Lock className="w-10 h-10 text-amber-600 mx-auto" />
              <h2 className="font-display text-2xl font-bold text-[#142214]">
                Share Allotment &amp; Payment Gateway Closed
              </h2>
              <p className="text-sm text-neutral-600 max-w-md mx-auto">
                Both Paystack and Direct Bank Transfer subscriptions are locked because Share Placement is currently closed by Administration.
              </p>
            </div>
          ) : submittedId ? (
            <div className="py-8 space-y-4">
              <div className="flex items-center gap-2 text-[#3F7D20] font-bold text-lg">
                <CheckCircle2 className="w-6 h-6" />
                <span>Share Application #{submittedId} Logged</span>
              </div>
              <p className="text-sm text-neutral-700">
                Your share allotment subscription has been recorded. If paying by Direct Bank Transfer, send <strong>₦{totalNaira.toLocaleString()}</strong> using your reference above to:
              </p>
              <div className="p-4 rounded-xl bg-[#F6F8F3] border border-[#2D3B1E]/15 font-mono text-xs space-y-1">
                <p>Bank: <strong>{ZENITH_BANK.bankName}</strong></p>
                <p>Account Name: <strong>{ZENITH_BANK.accountName}</strong></p>
                <p>Account Number: <strong className="text-[#3F7D20]">{ZENITH_BANK.accountNumber}</strong></p>
              </div>
              <button
                onClick={() => setSubmittedId(null)}
                className="px-4 py-2 rounded-lg bg-[#2D3B1E] text-white text-xs font-semibold hover:bg-[#3F7D20]"
              >
                Submit Another Allotment
              </button>
            </div>
          ) : (
            <form onSubmit={handleApplyShares} className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-neutral-100">
                <h2 className="font-display text-xl font-bold text-[#142214]">
                  Share Subscription &amp; Payment
                </h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F7D20]">
                  <CreditCard className="w-4 h-4" />
                  <span>Gateway Active</span>
                </span>
              </div>

              {errorMsg && <p className="text-xs text-red-600 font-medium">{errorMsg}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Applicant Full Name</label>
                  <input
                    required
                    minLength={2}
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Full legal name"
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
                    placeholder="investor@domain.com"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Phone / WhatsApp</label>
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
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Share Units (Min {settings.minUnits})
                  </label>
                  <input
                    type="number"
                    min={settings.minUnits}
                    required
                    value={unitsRequested}
                    onChange={(e) => setUnitsRequested(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg font-mono focus:outline-none focus:border-[#3F7D20]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium text-neutral-700">Choose Payment Method</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {settings.paymentGatewayProvider !== 'Direct Bank Transfer' && (
                    <button
                      type="button"
                      onClick={() => setInvestorMethod('Paystack')}
                      className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border text-xs font-bold transition-colors ${
                        investorMethod === 'Paystack'
                          ? 'bg-[#2D3B1E] text-[#A3E635] border-[#2D3B1E]'
                          : 'bg-white text-neutral-700 border-neutral-300'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Pay Online via Paystack</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setInvestorMethod('Direct Bank Transfer')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border text-xs font-bold transition-colors ${
                      investorMethod === 'Direct Bank Transfer'
                        ? 'bg-[#2D3B1E] text-[#A3E635] border-[#2D3B1E]'
                        : 'bg-white text-neutral-700 border-neutral-300'
                    }`}
                  >
                    <Landmark className="w-4 h-4" />
                    <span>Direct Zenith Bank Transfer</span>
                  </button>
                </div>
              </div>

              {investorMethod === 'Direct Bank Transfer' && (
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Zenith Bank Transfer Reference / Sender Name (Optional)
                  </label>
                  <input
                    value={bankReference}
                    onChange={(e) => setBankReference(e.target.value)}
                    placeholder="Leave blank to auto-generate a Zenith Bank Reference, or enter bank receipt ref"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg font-mono focus:outline-none focus:border-[#3F7D20]"
                  />
                </div>
              )}

              <div className="p-4 rounded-xl bg-[#F6F8F3] border border-[#2D3B1E]/15 flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-700">Total Allotment Subscription</span>
                <span className="font-mono text-xl font-bold text-[#2D3B1E] tabular-nums">
                  ₦{totalNaira.toLocaleString()}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-lg bg-[#2D3B1E] hover:bg-[#3F7D20] text-white text-sm font-bold transition-colors"
              >
                {!user
                  ? 'Sign in with Google to Subscribe for Shares'
                  : submitting
                    ? 'Processing...'
                    : investorMethod === 'Paystack'
                      ? `Pay ₦${totalNaira.toLocaleString()} Online via Paystack`
                      : `Submit Direct Zenith Bank Transfer (₦${totalNaira.toLocaleString()})`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};