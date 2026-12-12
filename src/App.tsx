import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollControls } from './components/ScrollControls';
import { auth, BOOTSTRAPPED_ADMIN_EMAIL, db } from './lib/firebase';
import { AboutHistoryPage } from './pages/AboutHistoryPage';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ConglomeratePage } from './pages/ConglomeratePage';
import { HomePage } from './pages/HomePage';
import { NewsEventsContactPage } from './pages/NewsEventsContactPage';
import { ShareAllotmentPage } from './pages/ShareAllotmentPage';
import { HERITAGE_PRODUCTS, ShopBulkPage } from './pages/ShopBulkPage';
import { SupplyChainPage } from './pages/SupplyChainPage';
import { TrusteesPage } from './pages/TrusteesPage';
import { CartEntry, PageRoute, ProductItem, SiteSettings, TrusteeItem } from './types/jhg';

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  shareAllotmentOpen: true,
  shareOpenDateTime: '2026-12-01T08:00',
  shareCloseDateTime: '2027-03-31T17:00',
  sharePricePerUnit: 5000,
  minUnits: 10,
  paymentGatewayProvider: 'Paystack',
  conglomeratePages: {
    agribusiness: {
      title: 'JHG Agro-Commodities & Seed Silos',
      subtitle: 'Outgrower Contracts & 5,000 MT Grain Storage Division',
      description:
        'Coordinates contract sunflower farming across Plateau, Kaduna, and Nasarawa States—supplying certified high-oleic seeds, moisture testing, and climate-controlled silo warehousing.',
      isOpen: true,
    },
    logistics: {
      title: 'Heritage Haulage & Export Logistics',
      subtitle: 'Domestic Distribution & West African Freight Corridor',
      description:
        'Operates dedicated palletized transport linking the Jos processing mill to Abuja, Lagos, Kano, Port Harcourt, and ECOWAS export ports with real-time batch tracking.',
      isOpen: true,
    },
    renewableEnergy: {
      title: 'Plateau SunBio Energy & Livestock Feed',
      subtitle: 'Zero-Waste Hull Biomass & High-Protein Press Cake',
      description:
        'Converts 100% of sunflower seed hulls into clean thermal boiler energy for our refinery while pelleted sunflower press cake supplies commercial poultry and dairy feed mills.',
      isOpen: true,
    },
  },
};

const DEFAULT_TRUSTEES: TrusteeItem[] = [
  {
    id: 'trustee-chairman',
    fullName: 'Chief Dr. Emmanuel Gyang Pam',
    roleTitle: 'Chairman, Board of Trustees',
    committee: 'Governance, Strategy & Capital Allocation Committee',
    bio: 'Over 28 years steering West African agribusiness, agricultural incubation hubs, and commodity export enterprises from Plateau State.',
    trackRecord: 'Led 3 commercial grain & oilseed mill expansions across North-Central Nigeria.',
    portraitUrl: '',
    isVisible: true,
    displayOrder: 1,
  },
  {
    id: 'trustee-md',
    fullName: 'Engr. Hauwa Musa Dantata',
    roleTitle: 'Managing Director & Chief Executive',
    committee: 'Executive Operations & NAFDAC Compliance Committee',
    bio: 'Process engineer specializing in mechanical cold-pressing, winterization, and automated nitrogen-sealed edible oil bottling.',
    trackRecord: 'Commissioned 40 MT/day oilseed extraction lines meeting ISO 22000 & NAFDAC standards.',
    portraitUrl: '',
    isVisible: true,
    displayOrder: 2,
  },
  {
    id: 'trustee-agronomy',
    fullName: 'Prof. Samuel O. Adebayo',
    roleTitle: 'Trustee & Director of Agronomy',
    committee: 'Outgrower Supply Chain & Seed Genetics Committee',
    bio: 'Agronomist overseeing high-oleic sunflower seed trials, soil fertility protocols, and forward contracts with 1,400+ smallholder farmers.',
    trackRecord: 'Published 35+ peer-reviewed studies on tropical oilseed yield optimization.',
    portraitUrl: '',
    isVisible: true,
    displayOrder: 3,
  },
  {
    id: 'trustee-finance',
    fullName: 'Mrs. Grace Ngozi Okafor, FCA',
    roleTitle: 'Trustee & Head of Investor Relations',
    committee: 'Audit, Share Placement & Treasury Committee',
    bio: 'Fellow of ICAN with deep expertise in corporate treasury, share allotment administration, and export trade finance.',
    trackRecord: 'Structured ₦2.8B+ in agro-industrial working capital and commercial bank facilities.',
    portraitUrl: '',
    isVisible: true,
    displayOrder: 4,
  },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [trustees, setTrustees] = useState<TrusteeItem[]>(DEFAULT_TRUSTEES);
  const [products, setProducts] = useState<ProductItem[]>(HERITAGE_PRODUCTS);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsAdmin(
        Boolean(firebaseUser?.emailVerified && firebaseUser.email === BOOTSTRAPPED_ADMIN_EMAIL)
      );
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'siteConfig', 'settings'),
      (snap) => {
        if (snap.exists()) {
          setSettings(snap.data() as SiteSettings);
        }
      },
      (err) => console.error('Settings listener:', err)
    );
    return unsub;
  }, []);

  useEffect(() => {
    if (!authReady) return;
    const loadTrustees = async () => {
      try {
        const q = isAdmin
          ? query(collection(db, 'trustees'), limit(50))
          : query(collection(db, 'trustees'), where('isVisible', '==', true), limit(50));
        const snap = await getDocs(q);
        if (!snap.empty) {
          const list = snap.docs
            .map((d) => d.data() as TrusteeItem)
            .sort((a, b) => a.displayOrder - b.displayOrder);
          setTrustees(list);
        }
      } catch (err) {
        console.error('Trustees load:', err);
      }
    };
    void loadTrustees();
  }, [authReady, isAdmin]);

  const persistSettings = async (next: SiteSettings) => {
    setSettings(next);
    await setDoc(doc(db, 'siteConfig', 'settings'), {
      ...next,
      updatedAt: serverTimestamp(),
    });
  };

  const handleToggleDivision = async (key: 'agribusiness' | 'logistics' | 'renewableEnergy') => {
    const next: SiteSettings = {
      ...settings,
      conglomeratePages: {
        ...settings.conglomeratePages,
        [key]: {
          ...settings.conglomeratePages[key],
          isOpen: !settings.conglomeratePages[key].isOpen,
        },
      },
    };
    await persistSettings(next);
  };

  const handleUpdateShareSettings = async (partial: Partial<SiteSettings>) => {
    const next: SiteSettings = { ...settings, ...partial };
    await persistSettings(next);
  };

  const handleToggleTrustee = async (member: TrusteeItem) => {
    const updated: TrusteeItem = { ...member, isVisible: !member.isVisible };
    setTrustees((prev) => prev.map((t) => (t.id === member.id ? updated : t)));
    await setDoc(doc(db, 'trustees', updated.id), {
      ...updated,
      updatedAt: serverTimestamp(),
    });
  };

  const handleAddTrustee = async (newMember: Omit<TrusteeItem, 'id'>) => {
    const id = `trustee-${Date.now()}`;
    const full: TrusteeItem = { ...newMember, id };
    setTrustees((prev) => [...prev, full]);
    await setDoc(doc(db, 'trustees', id), {
      ...full,
      updatedAt: serverTimestamp(),
    });
  };

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.product.id === product.id);
      if (existing) {
        return prev.map((e) =>
          e.product.id === product.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) =>
          e.product.id === productId ? { ...e, quantity: Math.max(0, e.quantity + delta) } : e
        )
        .filter((e) => e.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((e) => e.product.id !== productId));
  };

  const handleUpdateProductImage = (productId: string, previewDataUrl: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, imageUrl: previewDataUrl } : p))
    );
  };

  const cartCount = cart.reduce((acc, e) => acc + e.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F3] text-[#142214]">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        isSignedIn={Boolean(user)}
        isAdmin={isAdmin}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'about' && <AboutHistoryPage onNavigate={setCurrentPage} />}
        {currentPage === 'shop' && (
          <ShopBulkPage
            products={products}
            onAddToCart={handleAddToCart}
            onUpdateProductImage={handleUpdateProductImage}
            isAdmin={isAdmin}
            user={user}
          />
        )}
        {currentPage === 'conglomerate' && (
          <ConglomeratePage
            settings={settings}
            isAdmin={isAdmin}
            onToggleDivision={handleToggleDivision}
          />
        )}
        {currentPage === 'trustees' && (
          <TrusteesPage
            trustees={trustees}
            isAdmin={isAdmin}
            onToggleTrustee={handleToggleTrustee}
            onAddTrustee={handleAddTrustee}
          />
        )}
        {currentPage === 'shares' && (
          <ShareAllotmentPage
            settings={settings}
            isAdmin={isAdmin}
            user={user}
            onUpdateShareSettings={handleUpdateShareSettings}
          />
        )}
        {currentPage === 'analytics' && <AnalyticsPage />}
        {currentPage === 'supply-chain' && <SupplyChainPage onNavigate={setCurrentPage} />}
        {currentPage === 'news-contact' && <NewsEventsContactPage user={user} />}
        {currentPage === 'admin' && <AdminPortalPage user={user} isAdmin={isAdmin} />}
      </main>

      <Footer onNavigate={setCurrentPage} />
      <ScrollControls currentPage={currentPage} onNavigate={setCurrentPage} />
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onClear={() => setCart([])}
        user={user}
      />
    </div>
  );
}