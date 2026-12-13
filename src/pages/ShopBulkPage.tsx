import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, ImagePlus, Package, Search, ShieldCheck, ShoppingBag } from 'lucide-react';
import { db, signInWithGooglePopup } from '../lib/firebase';
import { BatchRecord, ProductItem } from '../types/jhg';

export const HERITAGE_PRODUCTS: ProductItem[] = [
  {
    id: 'heritage-10ml',
    name: 'Heritage Oil Micro Sachet',
    volumeLabel: '10 ml',
    packagingType: 'Sachet',
    oldPriceNaira: 200,
    currentPriceNaira: 150,
    description: 'Single-meal convenience sachet of pure cold-pressed sun seed oil for everyday Nigerian kitchens.',
    smokePoint: '225°C',
    culinaryNotes: 'Light stir-fry, egg sautéing, quick household seasoning',
    imageUrl: '/assets/sachets.jpg',
    inStock: true,
    sortOrder: 1,
  },
  {
    id: 'heritage-20ml',
    name: 'Heritage Oil Kitchen Sachet',
    volumeLabel: '20 ml',
    packagingType: 'Sachet',
    oldPriceNaira: 280,
    currentPriceNaira: 200,
    description: 'Double-portion sealed laminated sachet preserving vitamin E and natural golden clarity.',
    smokePoint: '225°C',
    culinaryNotes: 'Stews, jollof base preparation, light frying',
    imageUrl: '/assets/sachets.jpg',
    inStock: true,
    sortOrder: 2,
  },
  {
    id: 'heritage-50ml',
    name: 'Heritage Oil Family Sachet',
    volumeLabel: '50 ml',
    packagingType: 'Sachet',
    oldPriceNaira: 2000,
    currentPriceNaira: 1800,
    description: 'Value multi-meal pouch designed for neighborhood grocers, campers, and daily cooking.',
    smokePoint: '227°C',
    culinaryNotes: 'Pan-frying fish, plantain, and rich family sauces',
    imageUrl: '/assets/sachets.jpg',
    inStock: true,
    sortOrder: 3,
  },
  {
    id: 'heritage-1l',
    name: 'Heritage Oil Virgin Table Bottle',
    volumeLabel: '1 Liter',
    packagingType: 'Bottle',
    oldPriceNaira: 6000,
    currentPriceNaira: 5500,
    description: 'Crystal-clear 1L food-grade PET bottle, nitrogen-flushed for extended pantry freshness.',
    smokePoint: '230°C',
    culinaryNotes: 'Salads, baking, roasting, and clean high-heat frying',
    imageUrl: '/assets/bottles.jpg',
    inStock: true,
    sortOrder: 4,
  },
  {
    id: 'heritage-2l',
    name: 'Heritage Oil Home Chef Bottle',
    volumeLabel: '2 Liters',
    packagingType: 'Bottle',
    oldPriceNaira: 8000,
    currentPriceNaira: 7800,
    description: 'Ergonomic grip 2-Liter household bottle for high-oleic, cholesterol-free daily cooking.',
    smokePoint: '232°C',
    culinaryNotes: 'Deep frying, pastry baking, everyday family meals',
    imageUrl: '/assets/bottles.jpg',
    inStock: true,
    sortOrder: 5,
  },
  {
    id: 'heritage-4l',
    name: 'Heritage Oil Pantry Value Bottle',
    volumeLabel: '4 Liters',
    packagingType: 'Bottle',
    oldPriceNaira: 25500,
    currentPriceNaira: 22800,
    description: 'Large household and catering 4-Liter dispenser with tamper-evident green safety seal.',
    smokePoint: '232°C',
    culinaryNotes: 'Event catering, bakeries, multi-generational kitchens',
    imageUrl: '/assets/bottles.jpg',
    inStock: true,
    sortOrder: 6,
  },
  {
    id: 'heritage-20l',
    name: 'Heritage Oil Commercial Cage',
    volumeLabel: '20 Liters',
    packagingType: 'Cage',
    oldPriceNaira: 68000,
    currentPriceNaira: 56000,
    description: 'Heavy-duty 20L food-grade container inside a protective steel cage for hotels and restaurants.',
    smokePoint: '235°C',
    culinaryNotes: 'High-volume commercial fryers, industrial food service',
    imageUrl: '/assets/bulk_cages.jpg',
    inStock: true,
    sortOrder: 7,
  },
  {
    id: 'heritage-25l',
    name: 'Heritage Oil Industrial Master Cage',
    volumeLabel: '25 Liters',
    packagingType: 'Cage',
    oldPriceNaira: 84000,
    currentPriceNaira: 70000,
    description: 'Maximum-value 25L reinforced bulk cage engineered for food manufacturers and regional depots.',
    smokePoint: '235°C',
    culinaryNotes: 'Snack manufacturing, commercial bakeries, wholesale resale',
    imageUrl: '/assets/bulk_cages.jpg',
    inStock: true,
    sortOrder: 8,
  },
];

const BATCH_RECORDS: BatchRecord[] = [
  {
    batchCode: 'JHG-2026-A104',
    productVolume: '1 Liter & 4 Liter Bottles',
    pressingDate: '2026-11-18',
    farmOrigin: 'Bokkos & Barkin Ladi Cooperative, Plateau State',
    peroxideValue: '1.8 meq O2/kg (Pass < 5.0)',
    oleicAcidPercent: '82.4% High-Oleic',
    nafdacStatus: 'NAFDAC 78818138333 Verified',
    verified: true,
  },
  {
    batchCode: 'JHG-2026-B209',
    productVolume: '20L & 25L Bulk Cages',
    pressingDate: '2026-11-29',
    farmOrigin: 'Mangu Sun Seed Cluster, Plateau State',
    peroxideValue: '1.5 meq O2/kg (Pass < 5.0)',
    oleicAcidPercent: '83.1% High-Oleic',
    nafdacStatus: 'NAFDAC 78818138333 Verified · Halal & Non-GMO',
    verified: true,
  },
  {
    batchCode: 'JHG-2026-C315',
    productVolume: '10ml, 20ml & 50ml Sachets',
    pressingDate: '2026-12-04',
    farmOrigin: 'Pankshin & Keffi Outgrower Belt',
    peroxideValue: '1.6 meq O2/kg (Pass < 5.0)',
    oleicAcidPercent: '81.9% High-Oleic',
    nafdacStatus: 'NAFDAC 78818138333 Verified',
    verified: true,
  },
];

interface ShopBulkPageProps {
  products: ProductItem[];
  onAddToCart: (product: ProductItem) => void;
  onUpdateProductImage: (productId: string, previewDataUrl: string) => void;
  isAdmin: boolean;
  user: User | null;
}

export const ShopBulkPage: React.FC<ShopBulkPageProps> = ({
  products,
  onAddToCart,
  onUpdateProductImage,
  isAdmin,
  user,
}) => {
  const [filterType, setFilterType] = useState<'All' | 'Sachet' | 'Bottle' | 'Cage'>('All');
  const [batchInput, setBatchInput] = useState('JHG-2026-A104');
  const [batchResult, setBatchResult] = useState<BatchRecord | null>(BATCH_RECORDS[0]);
  const [batchSearched, setBatchSearched] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [containerSize, setContainerSize] = useState<'20L Pail' | '200L Drum' | '1000L IBC Tote' | 'OEM Private Label'>('20L Pail');
  const [quantity, setQuantity] = useState(10);
  const [notes, setNotes] = useState('');
  const [rfqSaved, setRfqSaved] = useState(false);
  const [rfqError, setRfqError] = useState('');
  const [rfqSubmitting, setRfqSubmitting] = useState(false);

  const visibleProducts =
    filterType === 'All' ? products : products.filter((p) => p.packagingType === filterType);

  const handleBatchSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = batchInput.trim().toUpperCase();
    setBatchResult(BATCH_RECORDS.find((b) => b.batchCode === cleaned) || null);
    setBatchSearched(true);
  };

  const handleImageFile = (productId: string, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateProductImage(productId, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRfqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRfqError('');
    if (!user) {
      await signInWithGooglePopup();
      return;
    }
    setRfqSubmitting(true);
    try {
      await addDoc(collection(db, 'rfqs'), {
        uid: user.uid,
        companyName: companyName.trim(),
        contactName: contactName.trim() || user.displayName || 'Buyer',
        email: email.trim() || user.email || '',
        phone: phone.trim(),
        containerSize,
        quantity: Number(quantity) || 1,
        notes: notes.trim(),
        status: 'submitted',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setRfqSaved(true);
      setCompanyName('');
      setNotes('');
    } catch (err) {
      setRfqError(err instanceof Error ? err.message : 'Unable to save RFQ.');
    } finally {
      setRfqSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* 1. Factory-Direct Retail Shop */}
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#3F7D20] mb-1">
              Factory-Direct Shop · Pure Cold-Pressed Sun Seed Oil
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#142214] jhg-heading-hover">
              Heritage Oil Packaging Sizes &amp; Pricing
            </h1>
            <p className="text-sm text-neutral-600 mt-2 max-w-2xl">
              From ₦100 10ml convenience sachets to ₦70,000 25-Liter industrial cages. Every unit shows previous market pricing alongside current factory-direct rates.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EEF3E8] rounded-lg self-start">
            {(['All', 'Sachet', 'Bottle', 'Cage'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilterType(tab)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  filterType === tab
                    ? 'bg-[#2D3B1E] text-[#A3E635]'
                    : 'text-[#142214] hover:bg-[#3F7D20] hover:text-white'
                }`}
              >
                {tab === 'All' ? 'All Sizes (8)' : `${tab}s`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-[#2D3B1E]/12 overflow-hidden flex flex-col hover:shadow-md transition-all"
            >
              <div className="relative aspect-[4/3] bg-gradient-to-br from-[#EEF3E8] to-[#DCE8CE] flex items-center justify-center overflow-hidden">
                <span className="font-mono text-2xl font-bold text-[#2D3B1E]/35">
                  {product.volumeLabel}
                </span>
                <img
                  src={product.imageUrl}
                  alt={`${product.name} (${product.volumeLabel})`}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {isAdmin && (
                  <label className="absolute bottom-2 right-2 cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#1C2612]/85 text-[#A3E635] text-[11px] font-medium hover:bg-[#3F7D20] hover:text-white transition-colors">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Replace Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageFile(product.id, e.target.files?.[0])}
                    />
                  </label>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#3F7D20] font-medium">
                    <span>{product.packagingType}</span>
                    <span>·</span>
                    <span className="font-mono">{product.volumeLabel}</span>
                    <span>·</span>
                    <span>Smoke {product.smokePoint}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#142214] mt-1 jhg-heading-hover">
                    {product.name}
                  </h2>
                  <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">{product.description}</p>
                  <p className="text-[11px] text-neutral-500 mt-2">
                    <strong>Pairing:</strong> {product.culinaryNotes}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <div className="font-mono tabular-nums">
                    <p className="text-xs text-neutral-400 line-through">
                      ₦{product.oldPriceNaira.toLocaleString()}
                    </p>
                    <p className="text-xl font-bold text-[#2D3B1E]">
                      ₦{product.currentPriceNaira.toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2D3B1E] hover:bg-[#3F7D20] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Wholesale Bulk & OEM Bottling */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#3F7D20]">Commercial &amp; Industrial Supply</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#142214] mt-1 jhg-heading-hover">
              Wholesale Bulk Procurement &amp; OEM Bottling
            </h2>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              Dedicated B2B pricing for hotels, bakeries, snack manufacturers, and regional supermarket private labels.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#2D3B1E]/12 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#2D3B1E] text-white">
                <tr>
                  <th className="p-3 font-semibold">Format</th>
                  <th className="p-3 font-semibold">MOQ</th>
                  <th className="p-3 font-semibold">Target Tier Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-mono tabular-nums">
                <tr>
                  <td className="p-3 font-sans font-semibold text-[#142214]">20L HDPE Pail / Cage</td>
                  <td className="p-3">10 Units</td>
                  <td className="p-3 text-[#3F7D20] font-bold">₦52,500 / unit</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold text-[#142214]">25L Master Cage</td>
                  <td className="p-3">10 Units</td>
                  <td className="p-3 text-[#3F7D20] font-bold">₦66,000 / unit</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold text-[#142214]">200L Steel/HDPE Drum</td>
                  <td className="p-3">4 Drums</td>
                  <td className="p-3 text-[#3F7D20] font-bold">₦510,000 / drum</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold text-[#142214]">1,000L IBC Tote</td>
                  <td className="p-3">1 Tote</td>
                  <td className="p-3 text-[#3F7D20] font-bold">₦2,420,000 / tote</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#EEF3E8] p-6 rounded-xl border border-[#2D3B1E]/10">
            <div className="flex items-center gap-2 text-[#2D3B1E] font-display text-lg font-bold">
              <Package className="w-5 h-5 text-[#3F7D20]" />
              <h3>Private Label &amp; Contract Bottling (OEM)</h3>
            </div>
            <p className="text-xs text-neutral-700 mt-2 leading-relaxed">
              Supermarkets and regional food distributors can leverage JHG Ltd’s automated nitrogen-sealed bottling line for custom branded 1L, 2L, and 4L PET runs (MOQ 1,500 bottles per batch) backed by our NAFDAC &amp; ISO lab documentation.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleRfqSubmit}
          className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-[#2D3B1E]/15 space-y-4"
        >
          <h3 className="font-display text-xl font-bold text-[#142214]">
            Request a Wholesale or OEM Quote (RFQ)
          </h3>
          {rfqSaved && (
            <div className="p-3 rounded-lg bg-[#EEF3E8] border border-[#3F7D20]/30 text-xs text-[#2D3B1E] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3F7D20]" />
              <span>Your RFQ has been recorded in Firestore. Our commercial desk will respond within 24 hours.</span>
            </div>
          )}
          {rfqError && <p className="text-xs text-red-600">{rfqError}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Company / Organization</label>
              <input
                required
                minLength={2}
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Plateau Foods Ltd"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Contact Name</label>
              <input
                required
                minLength={2}
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Business Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="procurement@company.com"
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
              <label className="block text-xs font-medium text-neutral-700 mb-1">Container / OEM Format</label>
              <select
                value={containerSize}
                onChange={(e) =>
                  setContainerSize(
                    e.target.value as '20L Pail' | '200L Drum' | '1000L IBC Tote' | 'OEM Private Label'
                  )
                }
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-[#3F7D20]"
              >
                <option value="20L Pail">20L Pail / Cage</option>
                <option value="200L Drum">200L Drum</option>
                <option value="1000L IBC Tote">1000L IBC Tote</option>
                <option value="OEM Private Label">OEM Private Label Bottling</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Estimated Quantity</label>
              <input
                type="number"
                min={1}
                required
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg font-mono focus:outline-none focus:border-[#3F7D20]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1">Delivery Location &amp; Notes</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Specify destination city, recurring monthly schedule, or OEM label specs..."
              className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
            />
          </div>

          <button
            type="submit"
            disabled={rfqSubmitting}
            className="w-full py-3 rounded-lg bg-[#2D3B1E] hover:bg-[#3F7D20] text-white text-sm font-semibold transition-colors"
          >
            {user
              ? rfqSubmitting
                ? 'Submitting RFQ...'
                : 'Submit Wholesale Quote Request'
              : 'Sign in with Google to Submit RFQ'}
          </button>
        </form>
      </section>

      {/* 3. Batch Traceability & COA */}
      <section className="bg-[#2D3B1E] text-white p-8 rounded-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 text-[#A3E635] text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Batch Traceability &amp; Certificate of Analysis (COA)</span>
            </div>
            <h2 className="font-display text-2xl font-bold jhg-heading-hover-light">
              Verify Any Bottle or Bulk Drum Batch
            </h2>
            <p className="text-xs text-white/80 leading-relaxed">
              Enter the batch stamp printed on your Heritage Oil seal (try <code className="text-[#A3E635]">JHG-2026-A104</code>, <code className="text-[#A3E635]">JHG-2026-B209</code>, or <code className="text-[#A3E635]">JHG-2026-C315</code>).
            </p>
            <form onSubmit={handleBatchSearch} className="flex gap-2 pt-2">
              <input
                value={batchInput}
                onChange={(e) => setBatchInput(e.target.value)}
                placeholder="e.g. JHG-2026-A104"
                className="flex-1 px-3 py-2 rounded-lg bg-white text-[#142214] font-mono text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A3E635] text-[#1C2612] hover:bg-[#4E8C2B] hover:text-white text-xs font-bold transition-colors"
              >
                <Search className="w-4 h-4" />
                <span>Verify</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-[#1C2612] p-6 rounded-xl border border-[#A3E635]/25">
            {batchResult ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-white/60">Batch Code</p>
                  <p className="font-mono text-sm font-bold text-[#A3E635]">{batchResult.batchCode}</p>
                </div>
                <div>
                  <p className="text-white/60">Packaging Run</p>
                  <p className="font-semibold text-white">{batchResult.productVolume}</p>
                </div>
                <div>
                  <p className="text-white/60">Pressing Date</p>
                  <p className="font-mono text-white">{batchResult.pressingDate}</p>
                </div>
                <div>
                  <p className="text-white/60">Farm Origin</p>
                  <p className="text-white">{batchResult.farmOrigin}</p>
                </div>
                <div>
                  <p className="text-white/60">Peroxide Value</p>
                  <p className="font-mono text-[#A3E635]">{batchResult.peroxideValue}</p>
                </div>
                <div>
                  <p className="text-white/60">Oleic Acid &amp; NAFDAC</p>
                  <p className="font-mono text-white">
                    {batchResult.oleicAcidPercent} · {batchResult.nafdacStatus}
                  </p>
                </div>
              </div>
            ) : batchSearched ? (
              <p className="text-sm text-amber-300">
                No batch record matched "{batchInput}". Try JHG-2026-A104, JHG-2026-B209, or JHG-2026-C315.
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
};