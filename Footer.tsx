import { ArrowUpRight, Send, ShieldCheck, Zap } from 'lucide-react';
import { Section } from './layout/Section';

export function CtaBand({ onShop }: { onShop: () => void }) {
  return (
    <Section className="!pt-0">
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#06050c] bg-primary p-6 text-center sm:p-10" style={{ paddingInline: 'clamp(1.25rem, 5vw, 3rem)' }}>
        <div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#06050c 1.2px, transparent 1.2px)', backgroundSize: '18px 18px' }} />
        <div className="relative">
          <span className="sticker inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[0.68rem] font-extrabold uppercase tracking-wider text-white">
            🐾 ưu đãi tuần này
          </span>
          <h2 className="mt-4 fs-display font-title text-[#06050c]">
            Lên rank hôm nay,<br className="hidden sm:block" /> đừng để đồng đội chờ
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-[0.92rem] font-medium text-[#1b2a10]/80">
            Nhập mã <span className="rounded-md bg-[#06050c] px-1.5 py-0.5 font-mono text-primary">PHU10</span> giảm thêm 10% cho đơn đầu tiên.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button onClick={onShop} className="inline-flex items-center gap-2 rounded-full bg-[#06050c] px-5 py-3 text-sm font-bold text-primary transition-transform hover:-translate-y-0.5">
              Chọn tool ngay <ArrowUpRight size={16} />
            </button>
            <a href="https://t.me/nguyenphu" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-[#06050c] px-5 py-3 text-sm font-bold text-[#06050c]">
              <Send size={15} /> Hỏi shop
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface-deep" style={{ paddingInline: 'clamp(1rem, 5vw, 3rem)' }}>
      <div className="container-fluid py-10" style={{ paddingInline: 0 }}>
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-2xl border border-primary/40 bg-primary/10 text-lg">🐱</span>
              <span className="font-title text-lg font-extrabold text-text-white">
                NguyenPhu<span className="text-primary"> Store</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm fs-small leading-relaxed text-text-dark">
              Shop tool game từ 2021. Key chính hãng, cập nhật liên tục, support bằng tiếng Việt. Không bán key trôi nổi.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="chip"><ShieldCheck size={12} className="text-primary" /> Bảo hành</span>
              <span className="chip"><Zap size={12} className="text-primary" /> Giao tự động</span>
            </div>
          </div>

          <div>
            <p className="font-title text-sm font-bold text-text-white">Danh mục</p>
            <ul className="mt-3 flex flex-col gap-2 fs-small text-text-dark">
              {['Battle Royale', 'MOBA', 'FPS', 'Anime', 'Đua xe', 'Sandbox'].map((x) => (
                <li key={x}><a href="#san-pham" className="hover:text-primary">{x}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-title text-sm font-bold text-text-white">Liên hệ</p>
            <ul className="mt-3 flex flex-col gap-2 fs-small text-text-dark">
              <li><a href="https://t.me/nguyenphu" target="_blank" rel="noreferrer" className="hover:text-primary">Telegram: @nguyenphu</a></li>
              <li><a href="https://t.me/nguyenphu" target="_blank" rel="noreferrer" className="hover:text-primary">Kênh cập nhật tool</a></li>
              <li>Thanh toán: Momo · Bank · ZaloPay</li>
              <li>Giờ trực: 24/7</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 text-[0.72rem] text-text-dark sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NguyenPhu Store. Tool dùng cho mục đích trải nghiệm cá nhân, tự chịu trách nhiệm với tài khoản của mình.</p>
          <p className="shrink-0">Made with 🐾 tại Việt Nam</p>
        </div>
      </div>
    </footer>
  );
}
