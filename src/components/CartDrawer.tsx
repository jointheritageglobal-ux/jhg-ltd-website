import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Check, CheckCircle2, Copy, CreditCard, Landmark, Minus, Plus, Trash2, X } from 'lucide-react';
import { db, signInWithGooglePopup } from '../lib/firebase';
import { launchPaystackPopup } from '../lib/paystack';
import { CartEntry } from '../types/jhg';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  user: User | null;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
  user,
}) => {
  const [customerName, setCustomerName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Paystack' | 'Zenith Bank Transfer'>('Paystack');
  const [transferRef, setTransferRef] = useState('');
  const [copiedAcct, setCopiedAcct] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, e) => acc + e.product.currentPriceNaira * e.quantity, 0);

  const handleCopyAccount = () => {
    void navigator.clipboard.writeText('1228858356');
    setCopiedAcct(true);
    setTimeout(() => setCopiedAcct(false), 2000);
  };

  const saveOrderToFirestore = async (method: 'Paystack' | 'Zenith Bank Transfer', refCode: string) => {
    if (!user) return;
    setSubmitting(true);
    const rawSummary = items
      .map((i) => `${i.product.volumeLabel} x${i.quantity} (₦${(i.product.currentPriceNaira * i.quantity).toLocaleString()})`)
      .join('; ');
    const itemsSummary = `${rawSummary} | Ref: ${refCode}`.slice(0, 780);

    try {
      const ref = await addDoc(collection(db, 'orders'), {
        uid: user.uid,
        customerName: customerName.trim() || user.displayName || 'Heritage Customer',
        email: user.email || 'customer@jhg.ng',
        phone: phone.trim(),
        deliveryAddress: deliveryAddress.trim(),
        itemsSummary,
        totalAmountNaira: subtotal,
        paymentMethod: method,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setConfirmedRef(`${ref.id.slice(0, 8).toUpperCase()} (${refCode})`);
      setTransferRef('');
      onClear();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save order.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!user) {
      try {
        await signInWithGooglePopup();
      } catch {
        setErrorMsg('Please sign in with Google to save your order securely.');
      }
      return;
    }

    if (items.length === 0) return;

    if (paymentMethod === 'Zenith Bank Transfer') {
      const autoOrEnteredRef =
        transferRef.trim().length >= 2
          ? transferRef.trim()
          : `ZB-${Date.now().toString().slice(-6)}`;
      await saveOrderToFirestore('Zenith Bank Transfer', autoOrEnteredRef);
      return;
    }

    setSubmitting(true);
    launchPaystackPopup({
      email: user.email || 'customer@jhg.ng',
      amountNaira: subtotal,
      label: 'Heritage Oil Retail Order',
      onSuccess: (paystackRef) => {
        void saveOrderToFirestore('Paystack', paystackRef);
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
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#2D3B1E]/15">
        <div className="px-6 py-4 bg-[#2D3B1E] text-white flex items-center justify-between">
          <h3 className="font-display text-lg font-bold">Heritage Oil Order Bag</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#3F7D20] transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmedRef ? (
            <div className="p-6 rounded-xl bg-[#F6F8F3] border border-[#3F7D20]/30 space-y-3">
              <div className="flex items-center gap-2 text-[#3F7D20] font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Order #{confirmedRef} Recorded</span>
              </div>
              <p className="text-xs text-neutral-700 leading-relaxed">
                If paying by Direct Bank Transfer, transfer the order total using the reference above to:
              </p>
              <div className="p-3 bg-white rounded-lg border border-[#2D3B1E]/15 font-mono text-xs space-y-1">
                <p>Bank: Zenith Bank</p>
                <p>Name: Joint Heritage Global Ltd.</p>
                <p>Account: 1228858356</p>
              </div>
              <button
                onClick={() => {
                  setConfirmedRef(null);
                  onClose();
                }}
                className="w-full py-2.5 rounded-lg bg-[#2D3B1E] text-white text-xs font-semibold hover:bg-[#3F7D20] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12 text-neutral-500 text-sm">
              Your Heritage Oil shopping bag is currently empty. Add 10ml sachets, bottles, or 25L cages from the shop.
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[#F6F8F3] border border-[#2D3B1E]/10"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#142214] truncate">{product.volumeLabel}</p>
                      <p className="text-xs text-neutral-500 truncate">{product.name}</p>
                      <p className="text-xs font-mono font-semibold text-[#3F7D20] tabular-nums mt-0.5">
                        ₦{(product.currentPriceNaira * quantity).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="p-1.5 rounded bg-white border border-neutral-200 hover:bg-[#A3E635]/40"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-mono font-bold tabular-nums">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        className="p-1.5 rounded bg-white border border-neutral-200 hover:bg-[#A3E635]/40"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="p-1.5 rounded text-red-600 hover:bg-red-50 ml-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleCheckout} className="space-y-3 pt-4 border-t border-neutral-200">
                <div className="flex items-center justify-between text-sm font-bold text-[#142214]">
                  <span>Total Payable</span>
                  <span className="font-mono text-lg text-[#2D3B1E] tabular-nums">
                    ₦{subtotal.toLocaleString()}
                  </span>
                </div>

                {errorMsg && <p className="text-xs text-red-600 font-medium">{errorMsg}</p>}

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Full Name</label>
                  <input
                    required
                    minLength={2}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Musa Ibrahim"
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
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Delivery Address</label>
                  <input
                    required
                    minLength={4}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Street, City, State"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
                  />
                </div>

                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-medium text-neutral-700">Choose Payment Option</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Paystack')}
                      className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border text-xs font-bold transition-colors ${
                        paymentMethod === 'Paystack'
                          ? 'bg-[#2D3B1E] text-[#A3E635] border-[#2D3B1E]'
                          : 'bg-white text-neutral-700 border-neutral-300'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Paystack</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Zenith Bank Transfer')}
                      className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border text-xs font-bold transition-colors ${
                        paymentMethod === 'Zenith Bank Transfer'
                          ? 'bg-[#2D3B1E] text-[#A3E635] border-[#2D3B1E]'
                          : 'bg-white text-neutral-700 border-neutral-300'
                      }`}
                    >
                      <Landmark className="w-3.5 h-3.5" />
                      <span>Bank Transfer</span>
                    </button>
                  </div>
                </div>

                {paymentMethod === 'Zenith Bank Transfer' && (
                  <div className="p-3.5 rounded-xl bg-[#EEF3E8] border border-[#2D3B1E]/15 space-y-2.5">
                    <div className="font-mono text-xs space-y-1 text-[#142214]">
                      <p>Bank: <strong>Zenith Bank</strong></p>
                      <p>Name: <strong>Joint Heritage Global Ltd.</strong></p>
                      <div className="flex items-center justify-between pt-1">
                        <span>Acct: <strong className="text-[#3F7D20] text-sm">1228858356</strong></span>
                        <button
                          type="button"
                          onClick={handleCopyAccount}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-[#2D3B1E]/20 text-[11px] font-sans font-semibold"
                        >
                          {copiedAcct ? <Check className="w-3 h-3 text-[#3F7D20]" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedAcct ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>
                    <input
                      value={transferRef}
                      onChange={(e) => setTransferRef(e.target.value)}
                      placeholder="Optional: Transfer Ref / Sender Name (auto-created if blank)"
                      className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg font-mono focus:outline-none focus:border-[#3F7D20]"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-lg bg-[#2D3B1E] hover:bg-[#3F7D20] text-white text-sm font-semibold transition-colors disabled:opacity-60"
                >
                  {!user
                    ? 'Sign in with Google to Complete Order'
                    : submitting
                      ? 'Processing...'
                      : paymentMethod === 'Paystack'
                        ? `Pay ₦${subtotal.toLocaleString()} with Paystack`
                        : `Confirm Bank Transfer Order (₦${subtotal.toLocaleString()})`}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};