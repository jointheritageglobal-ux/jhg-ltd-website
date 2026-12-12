/// <reference types="vite/client" />

declare global {
  interface Window {
    PaystackPop?: {
      setup: (options: {
        key: string;
        email: string;
        amount: number;
        currency?: string;
        ref?: string;
        metadata?: Record<string, unknown>;
        callback: (response: { reference: string }) => void;
        onClose: () => void;
      }) => {
        openIframe: () => void;
      };
    };
  }
}

export function launchPaystackPopup(options: {
  email: string;
  amountNaira: number;
  reference?: string;
  customerName?: string;
  label?: string;
  purpose?: string;
  onSuccess: (paystackRef: string) => void;
  onCancel?: () => void;
  onError: (message: string) => void;
}) {
  const publicKey = (import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '').trim();

  if (!publicKey || publicKey.includes('paste_your') || !publicKey.startsWith('pk_')) {
    options.onError(
      'Paystack Test Public Key is not loaded yet. Save VITE_PAYSTACK_PUBLIC_KEY=pk_test_... (lowercase pk_test_) in .env.local and restart the server.'
    );
    return;
  }

  if (!window.PaystackPop) {
    options.onError(
      'Paystack script did not finish loading. Refresh the page or use Direct Zenith Bank Transfer.'
    );
    return;
  }

  const handler = window.PaystackPop.setup({
    key: publicKey,
    email: options.email,
    amount: Math.round(options.amountNaira * 100),
    currency: 'NGN',
    ref: options.reference || `JHG-${Date.now()}`,
    metadata: {
      customer_name: options.customerName || 'Heritage Customer',
      purpose: options.label || options.purpose || 'Joint Heritage Global Ltd Payment',
    },
    callback: (response) => {
      options.onSuccess(response.reference);
    },
    onClose: () => {
      options.onCancel?.();
    },
  });

  handler.openIframe();
}