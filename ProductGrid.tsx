import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Search, ShoppingBag, Star, ArrowUpDown, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatVnd, type Product } from '../data';
import { useCart } from '../store/cart';
import { sfx } from '../lib/audio';
import { Section, Grid } from './layout/Section';

type Sort = 'hot' | 'price-asc' | 'price-desc' | 'rating';

const SORTS: { id: Sort; label: string }[] = [
  { id: 'hot', label: 'Phổ biến' },
  { id: 'price-asc', label: 'Giá thấp → cao' },
  { id: 'price-desc', label: 'Giá cao → thấp' },
  { id: 'rating', label: 'Đánh giá cao' },
];

export function ProductGrid({ onOpen }: { onOpen: (p: Product) => void }) {
  const [cat, setCat] = useState('Tất cả');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<Sort>('hot');
  const { wishlist, toggleWish, add } = useCart();

  const list = useMemo(() => {
    let out = PRODUCTS.filter(
      (p) =>
        (cat === 'Tất cả' || p.category === cat) &&
        (p.name.toLowerCase().includes(q.toLowerCase()) ||
          p.game.toLowerCase().includes(q.toLowerCase()))
    );
    out = [...out].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return b.sold - a.sold;
    });
    return out;
  }, [cat, q, sort]);

  return (
    <Section id="san-pham" className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <p className="chip !border-primary/40 !text-primary mb-3">
            <SlidersHorizontal size={12} /> BẢNG GIÁ 2026
          </p>
          <h2 className="fs-display font-title text-text-white">
            Chọn tool <span className="lime-text">hợp vía</span> của bạn
          </h2>
          <p className="mt-2 max-w-xl fs-body text-text-dark">
            8 gói hot nhất, mỗi gói đều có anti-ban riêng và hướng dẫn cài bằng video. Lọc theo game cho nhanh 👇
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:flex-row md:w-auto">
          <label className="relative flex-1 md:w-64">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-dark" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tìm game hoặc tool..."
              className="field !pl-9"
              aria-label="Tìm kiếm"
            />
          </label>
          <label className="relative">
            <ArrowUpDown size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-dark" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="field !pl-9 !pr-8 appearance-none"
              aria-label="Sắp xếp"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id} className="bg-surface-dark">
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
              cat === c
                ? 'border-primary bg-primary text-[#08110a]'
                : 'border-white/12 text-text-dark hover:border-white/30 hover:text-text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <Grid className="mt-7" minItemWidth={270}>
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article
              layout
              key={p.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="glass-card group relative flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.name} — hack ${p.game}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06050c] via-transparent to-transparent opacity-80" />
                {p.tag && (
                  <span
                    className={`sticker absolute left-3 top-3 -rotate-3 rounded-full px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-wider ${
                      p.tag === 'HOT'
                        ? 'bg-accent text-white'
                        : p.tag === 'MỚI'
                        ? 'bg-primary text-[#08110a]'
                        : 'bg-white text-[#06050c]'
                    }`}
                  >
                    {p.tag}
                  </span>
                )}
                <button
                  onClick={() => toggleWish(p.id)}
                  aria-label="Yêu thích"
                  className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border backdrop-blur transition-colors ${
                    wishlist.includes(p.id)
                      ? 'border-accent bg-accent/25 text-accent'
                      : 'border-white/20 bg-black/40 text-white/70 hover:text-white'
                  }`}
                >
                  <Heart size={15} fill={wishlist.includes(p.id) ? 'currentColor' : 'none'} />
                </button>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <span className="chip !border-white/20 !bg-black/50 !text-white backdrop-blur">{p.game}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[0.65rem] font-semibold text-primary backdrop-blur">
                    <Star size={11} fill="currentColor" /> {p.rating}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="min-w-0 font-title text-lg font-bold leading-tight text-text-white">{p.name}</h3>
                  <span className="chip shrink-0 !text-[0.65rem]">{p.rarity}</span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-[0.82rem] leading-relaxed text-text-dark">{p.desc}</p>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-title text-xl font-extrabold text-primary">{formatVnd(p.price)}</span>
                  {p.oldPrice && (
                    <span className="text-[0.75rem] text-text-dark line-through">{formatVnd(p.oldPrice)}</span>
                  )}
                  <span className="text-[0.7rem] text-text-dark">/ tháng</span>
                </div>
                <p className="mt-0.5 text-[0.7rem] text-text-dark">🔥 {p.sold.toLocaleString('vi-VN')} người đã mua</p>

                <div className="mt-4 flex gap-2">
                  <button onClick={() => onOpen(p)} className="btn-ghost flex-1 !py-2.5 !px-3 !text-[0.8rem]">
                    Chi tiết
                  </button>
                  <button
                    onClick={() => { add(p, p.plans[Math.min(1, p.plans.length - 1)].label, p.plans[Math.min(1, p.plans.length - 1)].price); sfx.play('add'); }}
                    className="btn-lime flex-1 !py-2.5 !px-3 !text-[0.8rem]"
                  >
                    <ShoppingBag size={14} /> Thêm
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </Grid>

      {list.length === 0 && (
        <div className="mt-10 rounded-3xl border border-dashed border-white/15 p-10 text-center">
          <p className="text-3xl">🐾</p>
          <p className="mt-3 font-title text-lg text-text-white">Không tìm thấy tool nào</p>
          <p className="mt-1 fs-small text-text-dark">Thử từ khóa khác, hoặc nhắn shop để đặt riêng.</p>
        </div>
      )}
    </Section>
  );
}
