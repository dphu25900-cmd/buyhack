import { useCallback, useRef, useState } from 'react';
import { CartProvider } from './store/cart';
import { Nav } from './components/Nav';
import { Hero, GameMarquee } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { Features } from './components/Features';
import { KeyChecker, Reviews, Faq } from './components/Extras';
import { CtaBand, Footer } from './components/Footer';
import { AudioPlayer } from './components/AudioPlayer';
import { CursorGlow, ScrollProgress } from './components/Effects';
import { sfx } from './lib/audio';
import type { Product } from './data';

function Site() {
  const [cartOpen, setCartOpen] = useState(false);
  const [active, setActive] = useState<Product | null>(null);
  const shopRef = useRef<HTMLDivElement>(null);

  const scrollToShop = useCallback(() => {
    document.getElementById('san-pham')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="relative min-h-screen bg-surface-deep text-text-main">
      <ScrollProgress />
      <CursorGlow />
      <Nav onCart={() => { sfx.play('open'); setCartOpen(true); }} />
      <main ref={shopRef}>
        <Hero onShop={scrollToShop} />
        <GameMarquee />
        <ProductGrid onOpen={(p) => { sfx.play('open'); setActive(p); }} />
        <Features />
        <KeyChecker />
        <Reviews />
        <Faq />
        <CtaBand onShop={scrollToShop} />
      </main>
      <Footer />

      <ProductModal
        product={active}
        onClose={() => setActive(null)}
        onCart={() => setCartOpen(true)}
      />
      <CartDrawer open={cartOpen} onClose={() => { sfx.play('close'); setCartOpen(false); }} />
      <AudioPlayer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Site />
    </CartProvider>
  );
}
