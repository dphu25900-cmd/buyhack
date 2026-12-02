import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Sparkles, MousePointerClick, Send } from 'lucide-react';
import { NumberTicker } from './ui/NumberTicker';
import { STATS } from '../data';

const TICKER = [
  'FF Aimbot Pro · 1 Tháng',
  'PUBG Titan ESP · 1 Tuần',
  'LQ Map Thần Thánh · Vĩnh viễn',
  'CODM Spectre · 1 Tháng',
  'Genshin Auto Farm · 3 Tháng',
  'Voxel Craft X-Ray · Vĩnh viễn',
  'Hex Tactic AI · 1 Tháng',
];

export function Hero({ onShop }: { onShop: () => void }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % TICKER.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden" style={{ paddingTop: 'clamp(5.5rem, 12vw, 8rem)' }}>
      <div className="absolute inset-0 -z-10" style={{ background: 'var(--gradient-hero)' }} />
      <div className="absolute inset-0 -z-10 grid-lines opacity-70" />
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-16 top-48 -z-10 h-80 w-80 rounded-full bg-accent/20 blur-[110px]" />

      <div className="container-fluid" style={{ paddingInline: 'clamp(1rem, 5vw, 3rem)' }}>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex flex-wrap items-center gap-2"
            >
              <span className="sticker inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[0.72rem] font-bold uppercase tracking-wide text-[#08110a]">
                <Sparkles size={13} /> Shop #1 VN
              </span>
              <span className="chip">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-glow-pulse" />
                Online · giao key tự động
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="fs-hero font-title text-text-white"
            >
              Hack game
              <br />
              <span className="lime-text">ngầu</span> mà vẫn{' '}
              <span className="relative inline-block">
                <span className="accent-text">dễ thương</span>
                <svg
                  viewBox="0 0 200 12"
                  className="absolute -bottom-1 left-0 w-full text-accent/70"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path d="M2 8 Q 50 2, 100 7 T 198 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-5 max-w-xl fs-body text-text-dark"
            >
              Key bản quyền cho <span className="text-text-white">Free Fire, PUBG, Liên Quân, CODM, Genshin</span> và
              hơn 20 tựa game khác. Cài 5 phút, chạy mượt, cập nhật mỗi tuần — mèo lo hết, bạn chỉ việc lên rank 🐾
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button onClick={onShop} className="btn-lime">
                Xem bảng giá <ArrowRight size={16} />
              </button>
              <a
                href="https://t.me/nguyenphu"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Send size={15} /> Chat shop
              </a>
            </motion.div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 fs-small text-text-dark">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-primary" /> Bảo hành trọn đời
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap size={15} className="text-primary" /> Key về sau 30 giây
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MousePointerClick size={15} className="text-primary" /> Không cần root
              </span>
            </div>
          </div>

          <div className="relative min-w-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative mx-auto w-full max-w-[520px]"
            >
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/25 via-transparent to-accent/25 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-surface-dark">
                <img
                  src="/generated/hero-mascot.jpg"
                  alt="Mascot mèo hacker NguyenPhu Store"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-primary/20 to-transparent animate-scan" />
                <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[0.65rem] font-mono uppercase tracking-wider text-primary backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-glow-pulse" /> live build v4.2
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-1 bottom-6 max-w-[75%] rounded-2xl border border-white/12 bg-surface-deep/90 px-3 py-2 backdrop-blur sm:-left-6 sm:bottom-10"
              >
                <p className="text-[0.62rem] uppercase tracking-wider text-text-dark">Đơn gần nhất</p>
                <p className="font-title text-sm font-bold text-text-white">FF Aimbot · 1 tháng</p>
                <p className="text-[0.65rem] text-primary">✓ Đã giao key · 12s</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-1 top-4 rotate-3 rounded-2xl border-2 border-[#06050c] bg-accent px-3 py-2 sticker sm:-right-5 sm:top-8"
              >
                <p className="font-title text-xs font-extrabold text-white">-35%</p>
                <p className="text-[0.6rem] font-semibold text-white/90">tuần này</p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* stats */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass-card px-4 py-4"
            >
              <p className="fs-stat font-title font-extrabold text-text-white">
                {s.value >= 100 ? <NumberTicker value={s.value} /> : s.value}{s.suffix}
              </p>
              <p className="fs-small mt-1 text-text-dark">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* live ticker */}
      <div className="mt-10 border-y border-white/10 bg-white/[0.03] py-2.5">
        <div className="flex flex-wrap items-center gap-3 px-4 sm:px-6" style={{ paddingInline: 'clamp(1rem, 4vw, 2rem)' }}>
          <span className="chip !border-accent/40 !text-accent shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-glow-pulse" /> VỪA GIAO
          </span>
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="fs-small min-w-0 truncate text-text-main"
          >
            {TICKER[idx]} — <span className="text-text-dark">vừa thanh toán xong</span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export function GameMarquee() {
  const games = ['Free Fire', 'PUBG Mobile', 'Liên Quân', 'CODM', 'Genshin Impact', 'Minecraft', 'Asphalt 9', 'ĐTCL', 'Valorant', 'Liên Minh'];
  return (
    <div className="border-b border-white/10 bg-surface-deep/60" style={{ paddingInline: 'clamp(1rem, 4vw, 2rem)', paddingBlock: '0.9rem' }}>
      <div className="container-fluid flex flex-wrap items-center justify-center gap-2" style={{ paddingInline: 0 }}>
        {games.map((g) => (
          <span
            key={g}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-title text-[0.78rem] font-semibold text-text-dark"
          >
            <span className="h-1.5 w-1.5 rotate-45 bg-primary" /> {g}
          </span>
        ))}
      </div>
    </div>
  );
}
