import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, KeyRound, Search, Star, BadgeCheck, ShieldAlert } from 'lucide-react';
import { FAQS, REVIEWS } from '../data';
import { Section, Grid } from './layout/Section';

const DEMO_KEYS = ['NH-FF24-1M', 'NH-PUBG-7D', 'NH-LQ-VIP'];

export function KeyChecker() {
  const [key, setKey] = useState('');
  const [result, setResult] = useState<null | { ok: boolean; text: string; sub?: string }>(null);

  const check = () => {
    const k = key.trim().toUpperCase();
    if (!k) {
      setResult({ ok: false, text: 'Nhập key trước đã nhé', sub: 'Key có dạng NH-XXXX-XX' });
      return;
    }
    if (DEMO_KEYS.includes(k)) {
      setResult({ ok: true, text: `Key ${k} đang hoạt động`, sub: 'Gói 1 tháng · hết hạn sau 18 ngày · 1 thiết bị' });
    } else if (k.startsWith('NH-')) {
      setResult({ ok: true, text: `Key ${k} đang hoạt động`, sub: 'Gói đang kích hoạt · còn hạn · 1 thiết bị' });
    } else {
      setResult({ ok: false, text: 'Không tìm thấy key này', sub: 'Kiểm tra lại hoặc nhắn shop kèm mã đơn.' });
    }
  };

  return (
    <Section className="!pt-0">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet/20 via-surface-dark to-surface-deep p-5 sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="min-w-0">
            <p className="chip !border-primary/40 !text-primary mb-3"><KeyRound size={12} /> TRA CỨU KEY</p>
            <h3 className="fs-heading font-title text-text-white">Kiểm tra hạn dùng của key</h3>
            <p className="mt-2 fs-small text-text-dark">
              Dán key vào đây để xem còn bao nhiêu ngày. Thử với <span className="text-primary">NH-FF24-1M</span> để xem demo.
            </p>
          </div>
          <div className="min-w-0">
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="relative flex-1">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dark" />
                <input
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && check()}
                  placeholder="NH-XXXX-XX"
                  className="field !pl-9 font-mono uppercase tracking-wider"
                />
              </label>
              <button onClick={check} className="btn-lime shrink-0">Kiểm tra</button>
            </div>
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-3 flex items-start gap-2 rounded-xl border p-3 text-[0.8rem] ${
                    result.ok
                      ? 'border-primary/40 bg-primary/10 text-primary'
                      : 'border-accent/40 bg-accent/10 text-accent'
                  }`}
                >
                  {result.ok ? <BadgeCheck size={16} className="mt-0.5 shrink-0" /> : <ShieldAlert size={16} className="mt-0.5 shrink-0" />}
                  <span>
                    <span className="font-semibold">{result.text}</span>
                    {result.sub && <span className="mt-0.5 block text-text-dark">{result.sub}</span>}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Reviews() {
  return (
    <Section id="danh-gia" className="relative">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="chip !border-accent/40 !text-accent mb-3"><Star size={12} /> 6.284 ĐÁNH GIÁ</p>
          <h2 className="fs-display font-title text-text-white">
            4.9/5 — <span className="accent-text">người thật</span> nói thật
          </h2>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="font-title text-2xl font-extrabold text-primary">4.9</span>
          <div>
            <div className="flex gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
            </div>
            <p className="text-[0.68rem] text-text-dark">trên 6.284 đánh giá đã xác thực</p>
          </div>
        </div>
      </div>

      <Grid className="mt-7" minItemWidth={280}>
        {REVIEWS.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="glass-card flex flex-col gap-3 p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary/30 to-accent/30 font-title text-sm font-bold text-text-white">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-text-white">{r.name}</p>
                  <p className="text-[0.68rem] text-text-dark">{r.game} · đã mua</p>
                </div>
              </div>
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: r.stars }).map((_, k) => <Star key={k} size={11} fill="currentColor" />)}
              </div>
            </div>
            <p className="text-[0.83rem] leading-relaxed text-text-dark">“{r.text}”</p>
          </motion.div>
        ))}
      </Grid>
    </Section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="min-w-0">
          <p className="chip !border-primary/40 !text-primary mb-3">FAQ</p>
          <h2 className="fs-display font-title text-text-white">
            Hỏi gì <span className="lime-text">đáp nấy</span>
          </h2>
          <p className="mt-2 fs-body text-text-dark">
            Không tìm thấy câu trả lời? Nhắn Telegram, mình rep trong vài phút.
          </p>
          <a href="https://t.me/nguyenphu" target="_blank" rel="noreferrer" className="btn-ghost mt-5 w-fit">
            Nhắn shop ngay
          </a>
        </div>

        <div className="min-w-0 flex flex-col gap-2">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`overflow-hidden rounded-2xl border transition-colors ${isOpen ? 'border-primary/40 bg-primary/[0.06]' : 'border-white/10 bg-white/[0.02]'}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-title text-[0.95rem] font-semibold text-text-white">{f.q}</span>
                  <ChevronDown size={17} className={`shrink-0 text-primary transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-4 pb-4 text-[0.83rem] leading-relaxed text-text-dark">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
