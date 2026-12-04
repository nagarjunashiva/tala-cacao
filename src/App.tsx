import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { CartProvider } from './context/CartContext';
import { NavigationProvider } from './context/NavigationContext';
import { PaperGrainOverlay } from './components/ui/BrandVisuals';
import { ChocolatePreloader } from './components/layout/ChocolatePreloader';
import { TopBar } from './components/layout/TopBar';
import { MenuOverlay } from './components/layout/MenuOverlay';
import { CartDrawer } from './components/layout/CartDrawer';
import { LandingPage } from './pages/LandingPage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { TastingFlightPage } from './pages/TastingFlightPage';
import { ProcessPage } from './pages/ProcessPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <CartProvider>
          <NavigationProvider>
            <PaperGrainOverlay />
            <ChocolatePreloader />
            <TopBar />
            <MenuOverlay />
            <CartDrawer />

            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/tasting-flight" element={<TastingFlightPage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="*" element={<LandingPage />} />
            </Routes>
          </NavigationProvider>
        </CartProvider>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
};

export default App;
