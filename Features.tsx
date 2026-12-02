import { motion } from 'framer-motion';
import { Clock, Cpu, Headphones, LifeBuoy, Lock, RefreshCw } from 'lucide-react';
import { Section, Grid } from './layout/Section';
import { BlurIn } from './ui/BlurIn';

const STEPS = [
  { n: '01', t: 'Chọn tool + thời hạn', d: 'Lọc theo game, xem tính năng, chọn gói 1 ngày / 1 tháng / vĩnh viễn.' },
  { n: '02', t: 'Tạo đơn, chuyển khoản', d: 'Điền tên + Telegram, hệ thống sinh mã đơn, chuyển Momo hoặc bank.' },
  { n: '03', t: 'Nhận key & cài 5 phút', d: 'Shop gửi key kèm video hướng dẫn riêng cho máy của bạn. Chạy ngay.' },
];

export function Features() {
  return (
    <Section id="tinh-nang" className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 h-64 bg-violet/10 blur-[120px]" />

      <div className="max-w-2xl">
        <p className="chip !border-accent/40 !text-accent mb-3">
          <Cpu size={12} /> VÌ SAO CHỌN NGUYENPHU
        </p>
        <h2 className="fs-display font-title text-text-white">
          Tool xịn, <span className="accent-text">nuôi</span> kỹ, support tận răng
        </h2>
        <p className="mt-2 fs-body text-text-dark">
          Mình không bán key rồi biến mất. Mỗi gói đều được test trên máy thật trước khi giao, và có người trực Telegram 24/7.
        </p>
      </div>

      <Grid className="mt-8" minItemWidth={260}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card relative overflow-hidden md:col-span-2"
        >
          <img src="/generated/bento-hud.jpg" alt="Bảng điều khiển tool" className="h-full w-full object-cover opacity-60" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-tr from-surface-deep via-surface-deep/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end gap-2 p-5" style={{ paddingInline: 'clamp(1rem, 4vw, 1.6rem)' }}>
            <span className="chip !border-primary/40 !text-primary w-fit"><RefreshCw size={12} /> cập nhật mỗi 48h</span>
            <h3 className="fs-heading font-title text-text-white">Patch ra là có bản mới</h3>
            <p className="max-w-md fs-small text-text-dark">
              Game update hôm nay, tool update trong 48h. Key còn hạn thì update miễn phí, không tính thêm đồng nào.
            </p>
          </div>
        </motion.div>

        {[
          { icon: Lock, t: 'Anti-ban 3 lớp', d: 'Mã hoá memory, ẩn process, giả lập hành vi người thật.', c: 'text-primary' },
          { icon: Headphones, t: 'Support 24/7', d: 'Telegram trực cả đêm, cài hộ qua UltraView nếu cần.', c: 'text-accent' },
          { icon: LifeBuoy, t: 'Bảo hành trọn đời', d: 'Key lỗi là đổi mới, không hỏi nhiều.', c: 'text-violet-soft' },
          { icon: Clock, t: 'Giao key 30 giây', d: 'Thanh toán xong là key về, kể cả 3h sáng.', c: 'text-primary' },
        ].map((f, i) => (
          <motion.div
            key={f.t}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass-card flex flex-col gap-2 p-5"
          >
            <f.icon size={22} className={f.c} />
            <h3 className="font-title text-base font-bold text-text-white">{f.t}</h3>
            <p className="text-[0.82rem] leading-relaxed text-text-dark">{f.d}</p>
          </motion.div>
        ))}
      </Grid>

      <div className="mt-14">
        <BlurIn>
          <h3 className="fs-heading font-title text-text-white">
            Mua trong <span className="lime-text">3 bước</span>
          </h3>
        </BlurIn>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-5"
            >
              <span className="font-title text-4xl font-extrabold text-white/10">{s.n}</span>
              <p className="mt-1 font-title text-base font-bold text-text-white">{s.t}</p>
              <p className="mt-1.5 text-[0.82rem] leading-relaxed text-text-dark">{s.d}</p>
              {i < 2 && (
                <span className="absolute -right-2 top-1/2 hidden h-1.5 w-1.5 rotate-45 bg-primary md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
