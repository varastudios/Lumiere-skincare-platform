import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  BrandId,
  CartItem,
  CustomerReview,
  Order,
  OrderItemSnapshot,
  PageRoute,
  ProductCategory,
  SavedSkinProfile,
  UserAccount,
} from '../types';
import { PRODUCTS } from '../data/products';
import { INITIAL_REVIEWS } from '../data/reviews';

export const COMPLIMENTARY_SAMPLES = [
  'LUMIÈRE Paris · Sérum d’Éclat (3 ml)',
  'VALAIS LABS · Crème Velours (5 ml)',
  'SOLAIRE HAUTE · Mineral SPF 50 (5 ml)',
  'CELLULE 09 · Bakuchiol Drop (3 ml)',
];

interface StoreContextValue {
  route: PageRoute;
  selectedProductSlug: string;
  collectionCategoryFilter: ProductCategory | 'all';
  collectionBrandFilter: BrandId | 'all';
  highlightedIngredientId: string | null;
  navigateTo: (
    page: PageRoute,
    options?: {
      productSlug?: string;
      category?: ProductCategory | 'all';
      brand?: BrandId | 'all';
      ingredientId?: string | null;
    }
  ) => void;
  setCollectionCategoryFilter: (cat: ProductCategory | 'all') => void;
  setCollectionBrandFilter: (brand: BrandId | 'all') => void;

  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (productId: string, variantId?: string, quantity?: number, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  promoCode: string;
  promoError: string;
  applyPromoCode: (code: string) => boolean;
  clearPromoCode: () => void;
  discount: number;
  shippingMethod: 'standard' | 'express';
  setShippingMethod: (method: 'standard' | 'express') => void;
  shippingCost: number;
  tax: number;
  total: number;
  selectedSamples: string[];
  toggleSample: (sample: string) => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Account & Orders
  account: UserAccount;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  updateAddress: (address: NonNullable<UserAccount['defaultAddress']>) => void;
  saveSkinProfile: (profile: SavedSkinProfile) => void;
  orders: Order[];
  lastOrder: Order | null;
  placeOrder: (details: {
    shippingAddress: Order['shippingAddress'];
    paymentMethod: 'Card' | 'Cash on Delivery';
  }) => Order;

  // Reviews & Newsletter
  reviews: CustomerReview[];
  addReview: (review: Omit<CustomerReview, 'id' | 'date' | 'helpfulCount' | 'verifiedPurchase'>) => void;
  markReviewHelpful: (reviewId: string) => void;
  newsletterEmail: string | null;
  subscribeNewsletter: (email: string) => void;

  // Feedback toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEY = 'lumiere_atelier_store_v2';

const DEFAULT_ACCOUNT: UserAccount = {
  signedIn: false,
  name: 'Guest Client',
  email: '',
  memberTier: 'Atelier Member',
};

const SEEDED_ORDER: Order = {
  id: 'ord-seed-1042',
  orderNumber: 'LUM-2026-1042',
  createdAt: 'November 10, 2026',
  status: 'Shipped',
  items: [
    {
      productId: 'lum-serum-eclat',
      productName: 'Sérum d’Éclat Cellular Concentrate',
      brandName: 'LUMIÈRE PARIS',
      variantSize: '30 ml',
      price: 165,
      quantity: 1,
      image: '/src/assets/images/product_serum_atelier_1796096644870.jpg',
    },
    {
      productId: 'lum-cream-velours',
      productName: 'Crème Velours Barrier Moisturizer',
      brandName: 'VALAIS LABS',
      variantSize: '50 ml',
      price: 145,
      quantity: 1,
      image: '/src/assets/images/product_cream_ritual_1796096644984.jpg',
    },
  ],
  samples: ['SOLAIRE HAUTE · Mineral SPF 50 (5 ml)', 'CELLULE 09 · Bakuchiol Drop (3 ml)'],
  subtotal: 310,
  discount: 0,
  shippingCost: 0,
  tax: 24.8,
  total: 334.8,
  paymentMethod: 'Card',
  shippingAddress: {
    fullName: 'Camille Desrosiers',
    email: 'camille@atelier-client.com',
    phone: '+1 (212) 555-0184',
    line1: '42 Mercer Street, Suite 4B',
    city: 'New York, NY',
    postalCode: '10013',
    country: 'United States',
  },
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string>(PRODUCTS[0].slug);
  const [collectionCategoryFilter, setCollectionCategoryFilter] = useState<ProductCategory | 'all'>('all');
  const [collectionBrandFilter, setCollectionBrandFilter] = useState<BrandId | 'all'>('all');
  const [highlightedIngredientId, setHighlightedIngredientId] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.cart)) return parsed.cart;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.wishlist)) return parsed.wishlist;
      }
    } catch {
      // ignore
    }
    return ['lum-serum-eclat'];
  });

  const [account, setAccount] = useState<UserAccount>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.account) return parsed.account;
      }
    } catch {
      // ignore
    }
    return DEFAULT_ACCOUNT;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.orders)) return parsed.orders;
      }
    } catch {
      // ignore
    }
    return [SEEDED_ORDER];
  });

  const [reviews, setReviews] = useState<CustomerReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.reviews)) return parsed.reviews;
      }
    } catch {
      // ignore
    }
    return INITIAL_REVIEWS;
  });

  const [selectedSamples, setSelectedSamples] = useState<string[]>([
    COMPLIMENTARY_SAMPLES[0],
    COMPLIMENTARY_SAMPLES[1],
  ]);

  const [newsletterEmail, setNewsletterEmail] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.newsletterEmail ?? null;
      }
    } catch {
      // ignore
    }
    return null;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart,
          wishlist,
          account,
          orders,
          reviews,
          newsletterEmail,
        })
      );
    } catch {
      // ignore
    }
  }, [cart, wishlist, account, orders, reviews, newsletterEmail]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo: StoreContextValue['navigateTo'] = (page, options) => {
    if (options?.productSlug) setSelectedProductSlug(options.productSlug);
    if (options?.category !== undefined) setCollectionCategoryFilter(options.category);
    if (options?.brand !== undefined) setCollectionBrandFilter(options.brand);
    if (options?.ingredientId !== undefined) setHighlightedIngredientId(options.ingredientId);
    setRoute(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (
    productId: string,
    variantId?: string,
    quantity = 1,
    openDrawer = true
  ) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const resolvedVariant =
      product.variants.find((v) => v.id === variantId) ?? product.variants[0];

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.variantId === resolvedVariant.id
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.variantId === resolvedVariant.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, variantId: resolvedVariant.id, quantity }];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      showToast(`Added ${product.name} to your bag`);
    }
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const prod = PRODUCTS.find((p) => p.id === item.productId);
      const variant = prod?.variants.find((v) => v.id === item.variantId) ?? prod?.variants[0];
      return sum + (variant?.price ?? 0) * item.quantity;
    }, 0);
  }, [cart]);

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      setPromoError('Enter a privilege code.');
      return false;
    }
    if (normalized === 'LUMIERE15' || normalized === 'ATELIER10') {
      setPromoCode(normalized);
      setPromoError('');
      showToast(`Privilege code ${normalized} applied`);
      return true;
    }
    setPromoError('Invalid code. Try LUMIERE15 for 15% off.');
    return false;
  };

  const clearPromoCode = () => {
    setPromoCode('');
    setPromoError('');
  };

  const discount = useMemo(() => {
    if (promoCode === 'LUMIERE15') return Math.round(subtotal * 0.15 * 100) / 100;
    if (promoCode === 'ATELIER10') return Math.round(subtotal * 0.1 * 100) / 100;
    return 0;
  }, [subtotal, promoCode]);

  const shippingCost = useMemo(() => {
    if (cart.length === 0) return 0;
    if (shippingMethod === 'express') return 22;
    return subtotal - discount >= 180 ? 0 : 14;
  }, [cart.length, shippingMethod, subtotal, discount]);

  const tax = useMemo(() => {
    const taxable = Math.max(0, subtotal - discount);
    return Math.round(taxable * 0.08 * 100) / 100;
  }, [subtotal, discount]);

  const total = useMemo(() => {
    return Math.round((Math.max(0, subtotal - discount) + shippingCost + tax) * 100) / 100;
  }, [subtotal, discount, shippingCost, tax]);

  const toggleSample = (sample: string) => {
    setSelectedSamples((prev) => {
      if (prev.includes(sample)) return prev.filter((s) => s !== sample);
      if (prev.length >= 2) return [prev[1], sample];
      return [...prev, sample];
    });
  };

  const toggleWishlist = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (prod) showToast(`Removed ${prod.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (prod) showToast(`Saved ${prod.name} to wishlist`);
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const signIn = (name: string, email: string) => {
    setAccount((prev) => ({
      ...prev,
      signedIn: true,
      name: name.trim() || 'Atelier Guest',
      email: email.trim(),
      memberTier: 'Privé Circle',
    }));
    showToast(`Welcome back, ${name.trim() || 'Client'}`);
  };

  const signOut = () => {
    setAccount((prev) => ({
      ...prev,
      signedIn: false,
    }));
    showToast('Signed out of your account');
  };

  const updateAddress = (address: NonNullable<UserAccount['defaultAddress']>) => {
    setAccount((prev) => ({
      ...prev,
      defaultAddress: address,
    }));
    showToast('Shipping address saved');
  };

  const saveSkinProfile = (profile: SavedSkinProfile) => {
    setAccount((prev) => ({
      ...prev,
      skinProfile: profile,
    }));
    showToast('Personal skin ritual saved to your profile');
  };

  const placeOrder: StoreContextValue['placeOrder'] = ({ shippingAddress, paymentMethod }) => {
    const items: OrderItemSnapshot[] = cart.map((item) => {
      const prod = PRODUCTS.find((p) => p.id === item.productId)!;
      const variant = prod.variants.find((v) => v.id === item.variantId) ?? prod.variants[0];
      return {
        productId: prod.id,
        productName: prod.name,
        brandName: prod.brandName,
        variantSize: variant.size,
        price: variant.price,
        quantity: item.quantity,
        image: prod.image,
      };
    });

    const randomCode = Math.floor(1050 + Math.random() * 8900);
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `LUM-2026-${randomCode}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Confirmed',
      items,
      samples: selectedSamples,
      subtotal,
      discount,
      promoCode: promoCode || undefined,
      shippingCost,
      tax,
      total,
      paymentMethod,
      shippingAddress,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    clearCart();
    clearPromoCode();
    setRoute('order-confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return newOrder;
  };

  const addReview: StoreContextValue['addReview'] = (reviewInput) => {
    const newRev: CustomerReview = {
      ...reviewInput,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      verifiedPurchase: true,
      helpfulCount: 0,
    };
    setReviews((prev) => [newRev, ...prev]);
    showToast('Thank you. Your review has been published.');
  };

  const markReviewHelpful = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  };

  const subscribeNewsletter = (email: string) => {
    setNewsletterEmail(email.trim());
    showToast('Subscribed to LUMIÈRE House dispatches.');
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        selectedProductSlug,
        collectionCategoryFilter,
        collectionBrandFilter,
        highlightedIngredientId,
        navigateTo,
        setCollectionCategoryFilter,
        setCollectionBrandFilter,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        subtotal,
        promoCode,
        promoError,
        applyPromoCode,
        clearPromoCode,
        discount,
        shippingMethod,
        setShippingMethod,
        shippingCost,
        tax,
        total,
        selectedSamples,
        toggleSample,
        wishlist,
        toggleWishlist,
        isWishlisted,
        account,
        signIn,
        signOut,
        updateAddress,
        saveSkinProfile,
        orders,
        lastOrder,
        placeOrder,
        reviews,
        addReview,
        markReviewHelpful,
        newsletterEmail,
        subscribeNewsletter,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
