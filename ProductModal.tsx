import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShoppingBag, Star, X, ShieldCheck, Zap, Monitor } from 'lucide-react';
import { formatVnd, type Product } from '../data';
import { useCart } from '../store/cart';
import { sfx } from '../lib/audio';

export function ProductModal({
  product,
  onClose,
  onCart,
}: {
  product: Product | null;
  onClose: () => void;
  onCart: () => void;
}) {
  const [planIdx, setPlanIdx] = useState(0);
  const { add } = useCart();

  useEffect(() => {
    setPlanIdx(0);
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (product) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  const plan = product?.plans[planIdx];

  return (
    <AnimatePresence>
      {product && plan && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/12 bg-surface-dark sm:rounded-3xl"
          >
            <button
              onClick={onClose}
              aria-label="Đóng"
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white/80 backdrop-blur hover:text-white"
            >
              <X size={17} />
            </button>

            <div className="relative h-48 sm:h-56">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/30 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center gap-2">
                <span className="chip !border-white/25 !bg-black/60 !text-white">{product.game}</span>
                <span className="chip !border-primary/40 !bg-black/60 !text-primary">{product.rarity}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[0.68rem] text-primary">
                  <Star size={11} fill="currentColor" /> {product.rating} · {product.sold.toLocaleString('vi-VN')} đã bán
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-6" style={{ paddingInline: 'clamp(1rem, 4vw, 1.6rem)' }}>
              <h3 className="fs-heading font-title text-text-white">{product.name}</h3>
              <p className="mt-2 fs-small leading-relaxed text-text-dark">{product.desc}</p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {product.features.map((f) => (
                  <p key={f} className="flex items-start gap-2 rounded-xl bg-white/[0.04] p-2.5 text-[0.82rem] text-text-main">
                    <Check size={14} className="mt-0.5 shrink-0 text-primary" /> {f}
                  </p>
                ))}
              </div>

              <p className="mt-5 mb-2 text-[0.7rem] font-semibold uppercase tracking-wider text-text-dark">
                Chọn thời hạn
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                {product.plans.map((pl, i) => (
                  <button
                    key={pl.label}
                    onClick={() => setPlanIdx(i)}
                    className={`rounded-2xl border p-3 text-left transition-all ${
                      i === planIdx
                        ? 'border-primary bg-primary/12 shadow-[0_0_24px_rgba(182,255,60,0.18)]'
                        : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    <p className="font-title text-sm font-bold text-text-white">{pl.label}</p>
                    <p className="text-[0.68rem] text-text-dark">{pl.days}</p>
                    <p className="mt-1.5 font-title text-base font-extrabold text-primary">{formatVnd(pl.price)}</p>
                    {pl.note && (
                      <p className="mt-0.5 text-[0.62rem] font-semibold uppercase tracking-wide text-accent">{pl.note}</p>
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[0.72rem] text-text-dark">
                  <span className="inline-flex items-center gap-1"><ShieldCheck size={12} className="text-primary" /> Bảo hành 7 ngày</span>
                  <span className="inline-flex items-center gap-1"><Zap size={12} className="text-primary" /> Key tự động</span>
                  <span className="inline-flex items-center gap-1"><Monitor size={12} className="text-primary" /> PC & mobile</span>
                </div>
                <p className="font-title text-lg font-extrabold text-text-white">{formatVnd(plan.price)}</p>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button
                  onClick={() => {
                    add(product, plan.label, plan.price);
                    sfx.play('add');
                    onClose();
                    onCart();
                  }}
                  className="btn-lime flex-1"
                >
                  <ShoppingBag size={16} /> Thêm vào giỏ · {formatVnd(plan.price)}
                </button>
                <a
                  href="https://t.me/nguyenphu"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost flex-1"
                >
                  Hỏi trước khi mua
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
