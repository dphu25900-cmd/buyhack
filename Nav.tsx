import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X, Send, Zap } from 'lucide-react';
import { useCart } from '../store/cart';

const LINKS = [
  { href: '#san-pham', label: 'Sản phẩm' },
  { href: '#tinh-nang', label: 'Tính năng' },
  { href: '#danh-gia', label: 'Đánh giá' },
  { href: '#faq', label: 'Hỏi đáp' },
];

export function Nav({ onCart }: { onCart: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#06050c]/85 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      }`}
      style={{ paddingInline: 'clamp(1rem, 4vw, 2rem)' }}
    >
      <div className="container-fluid flex items-center justify-between gap-3 py-3">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <span className="grid h-10 w-10 place-items-center rounded-2xl border border-primary/40 bg-primary/10 text-lg">
            🐱
          </span>
          <span className="leading-none">
            <span className="block font-title text-[1.15rem] font-extrabold tracking-tight text-text-white">
              NguyenPhu<span className="text-primary"> Store</span>
            </span>
            <span className="block text-[0.62rem] uppercase tracking-[0.22em] text-text-dark">
              hack game · 2026
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm text-text-dark transition-colors hover:bg-white/5 hover:text-text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://t.me/nguyenphu"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex btn-ghost !py-2 !px-4"
          >
            <Send size={15} /> Telegram
          </a>
          <button
            onClick={onCart}
            className="relative inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-all hover:bg-primary/20"
            aria-label="Giỏ hàng"
          >
            <ShoppingBag size={16} />
            <span className="hidden xs:inline sm:inline">Giỏ</span>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[0.65rem] font-bold text-white"
              >
                {count}
              </motion.span>
            )}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-white/15 text-text-white"
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#06050c]/95"
          >
            <div className="container-fluid flex flex-col gap-1 py-4">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm text-text-main hover:bg-white/5"
                >
                  <Zap size={14} className="text-primary" /> {l.label}
                </a>
              ))}
              <a
                href="https://t.me/nguyenphu"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm text-accent"
              >
                <Send size={14} /> Nhắn shop qua Telegram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
