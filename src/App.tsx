import { HashRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';

import { CartProvider } from '@/store/CartContext';
import { WishlistProvider } from '@/store/WishlistContext';
import { RecentlyViewedProvider } from '@/store/RecentlyViewedContext';
import { UIProvider } from '@/store/UIContext';
import { ToastProvider } from '@/store/ToastContext';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollToTop from '@/components/ScrollToTop';
import RecentlyViewed from '@/components/RecentlyViewed';

import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import ProductDetail from '@/pages/ProductDetail';
import Category from '@/pages/Category';
import Categories from '@/pages/Categories';
import Wishlist from '@/pages/Wishlist';
import Checkout from '@/pages/Checkout';
import BuildABox from '@/pages/BuildABox';
import GiftBoxes from '@/pages/GiftBoxes';
import OurStory from '@/pages/OurStory';
import MoodPage from '@/pages/MoodPage';
import Help from '@/pages/Help';
import NotFound from '@/pages/NotFound';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
        className="min-h-[60vh]"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/gift-boxes" element={<GiftBoxes />} />
          <Route path="/build-a-box" element={<BuildABox />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/mood/:mood" element={<MoodPage />} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <RecentlyViewed />
      </motion.main>
    </AnimatePresence>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return children;
}

export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <UIProvider>
          <CartProvider>
            <WishlistProvider>
              <RecentlyViewedProvider>
                <Shell>
                  <ScrollToTop />
                  <Navbar />
                  <AnimatedRoutes />
                  <Footer />
                  <CartDrawer />
                  <SearchOverlay />
                  <WhatsAppButton />
                </Shell>
              </RecentlyViewedProvider>
            </WishlistProvider>
          </CartProvider>
        </UIProvider>
      </ToastProvider>
    </HashRouter>
  );
}
