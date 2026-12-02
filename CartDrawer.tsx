import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, KeyRound, Minus, Plus, ShoppingBag, Tag, Trash2, X, Send } from 'lucide-react';
import { formatVnd } from '../data';
import { useCart } from '../store/cart';
import { PaymentPanel } from './PaymentPanel';
import { SHOP, newOrderCode, saveOrder, type Order } from '../config/payment';
import { sfx } from '../lib/audio';

const PROMOS: Record<string, number> = { PHU10: 10, PHUVIP: 15, NEKO10: 10, MEOVIP: 15 };

type Step = 'cart' | 'form' | 'pay' | 'done';

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, remove, setQty, clear, subtotal, count } = useCart();
  const [step, setStep] = useState<Step>('cart');
  const [promo, setPromo] = useState('');
  const [promoOk, setPromoOk] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', contact: '', pay: 'Momo', note: '' });
  const [orderCode, setOrderCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setStep(items.length ? 'cart' : 'cart'), 250);
      return () => clearTimeout(t);
    }
  }, [open, items.length]);

  const discount = promoOk ? Math.round((subtotal * promoOk) / 100) : 0;
  const total = Math.max(0, subtotal - discount);

  const orderText = useMemo(() => {
    const lines = items.map((i) => `• ${i.name} — ${i.planLabel} x${i.qty}: ${formatVnd(i.price * i.qty)}`);
    return [
      `🐱 ĐƠN HÀNG NGUYENPHU STORE ${orderCode}`,
      '',
      ...lines,
      '',
      `Tạm tính: ${formatVnd(subtotal)}`,
      promoOk ? `Giảm giá (${promo.toUpperCase()}): -${formatVnd(discount)}` : '',
      `TỔNG: ${formatVnd(total)}`,
      '',
      `Tên: ${form.name}`,
      `Liên hệ: ${form.contact}`,
      `Thanh toán: ${form.pay}`,
      form.note ? `Ghi chú: ${form.note}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [items, orderCode, subtotal, discount, total, form, promo, promoOk]);

  const applyPromo = () => {
    const code = promo.trim().toUpperCase();
    if (PROMOS[code]) {
      setPromoOk(PROMOS[code]);
    } else {
      setPromoOk(null);
    }
  };

  const placeOrder = () => {
    if (!form.name.trim() || !form.contact.trim()) return;
    const code = newOrderCode();
    const now = Date.now();
    const draft: Order = {
      code,
      createdAt: now,
      expiresAt: now + SHOP.holdMinutes * 60 * 1000,
      method: 'vietqr',
      total,
      name: form.name.trim(),
      contact: form.contact.trim(),
      items: items.map((i) => ({ name: i.name, plan: i.planLabel, qty: i.qty, price: i.price })),
      keys: [],
      paid: false,
    };
    saveOrder(draft);
    setOrder(draft);
    setOrderCode(code);
    sfx.play('open');
    setStep('pay');
  };

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/12 bg-surface-dark"
            style={{ paddingInline: 0 }}
          >
            <div className="flex items-center justify-between border-b border-white/10 p-4" style={{ paddingInline: 'clamp(1rem, 4vw, 1.25rem)' }}>
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-primary" />
                <h3 className="font-title text-base font-bold text-text-white">
                  {step === 'cart' ? `Giỏ hàng (${count})` : step === 'form' ? 'Thông tin đặt hàng' : step === 'pay' ? `Thanh toán ${orderCode}` : 'Key của bạn'}
                </h3>
              </div>
              <button onClick={onClose} aria-label="Đóng giỏ" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-text-dark hover:text-white">
                <X size={17} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4" style={{ paddingInline: 'clamp(1rem, 4vw, 1.25rem)' }}>
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="grid h-full place-items-center text-center">
                      <div>
                        <p className="text-4xl">🛒</p>
                        <p className="mt-3 font-title text-lg text-text-white">Giỏ đang trống</p>
                        <p className="mt-1 fs-small text-text-dark">Chọn vài tool ưng ý rồi quay lại nhé.</p>
                        <button onClick={onClose} className="btn-lime mt-4 !py-2.5">Xem sản phẩm</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {items.map((it) => (
                        <div key={it.key} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5">
                          <img src={it.image} alt={it.name} className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="min-w-0 truncate font-title text-sm font-bold text-text-white">{it.name}</p>
                              <button onClick={() => remove(it.key)} aria-label="Xoá" className="text-text-dark hover:text-accent">
                                <Trash2 size={14} />
                              </button>
                            </div>
                            <p className="text-[0.7rem] text-text-dark">{it.game} · {it.planLabel}</p>
                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center gap-1.5 rounded-full border border-white/12 px-1">
                                <button onClick={() => setQty(it.key, it.qty - 1)} className="grid h-6 w-6 place-items-center text-text-dark hover:text-white" aria-label="Giảm">
                                  <Minus size={12} />
                                </button>
                                <span className="min-w-4 text-center text-xs font-semibold text-text-white">{it.qty}</span>
                                <button onClick={() => setQty(it.key, it.qty + 1)} className="grid h-6 w-6 place-items-center text-text-dark hover:text-white" aria-label="Tăng">
                                  <Plus size={12} />
                                </button>
                              </div>
                              <p className="font-title text-sm font-extrabold text-primary">{formatVnd(it.price * it.qty)}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {step === 'form' && (
                <div className="flex flex-col gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="text-[0.72rem] uppercase tracking-wider text-text-dark">Tên / Nick game</span>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="VD: NguyenPhu" className="field" />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[0.72rem] uppercase tracking-wider text-text-dark">Telegram / SĐT</span>
                    <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="@username hoặc 09xx..." className="field" />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[0.72rem] uppercase tracking-wider text-text-dark">Thanh toán</span>
                    <select value={form.pay} onChange={(e) => setForm({ ...form, pay: e.target.value })} className="field">
                      {['Momo', 'Chuyển khoản ngân hàng', 'ZaloPay', 'Thẻ cào'].map((m) => (
                        <option key={m} className="bg-surface-dark">{m}</option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[0.72rem] uppercase tracking-wider text-text-dark">Ghi chú (không bắt buộc)</span>
                    <textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} rows={2} placeholder="VD: máy Android, cần hướng dẫn cài" className="field resize-none" />
                  </label>
                  <p className="rounded-xl border border-primary/20 bg-primary/5 p-2.5 text-[0.72rem] leading-relaxed text-text-dark">
                    Bấm đặt hàng → chọn cách thanh toán → hệ thống tự đối soát và gửi key ngay trên trang. Không cần chờ shop.
                  </p>
                </div>
              )}

              {step === 'pay' && order && (
                <PaymentPanel
                  order={order}
                  onPaid={(paid) => {
                    setOrder(paid);
                    setStep('done');
                  }}
                />
              )}

              {step === 'done' && (
                <div className="flex flex-col items-center py-4 text-center">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    className="grid h-16 w-16 place-items-center rounded-full bg-primary/15 text-primary shadow-[0_0_40px_rgba(182,255,60,0.35)]"
                  >
                    <Check size={30} />
                  </motion.div>
                  <p className="mt-4 font-title text-xl font-extrabold text-text-white">
                    {order?.paid ? 'Thanh toán thành công!' : 'Đã tạo đơn ' + orderCode}
                  </p>
                  <p className="mt-1 fs-small text-text-dark">
                    {order?.paid
                      ? `Đơn ${orderCode} · key đã kích hoạt, lưu lại ngay bên dưới.`
                      : 'Gửi nội dung dưới đây cho shop để nhận key.'}
                  </p>

                  {order?.paid && order.keys.length > 0 && (
                    <div className="mt-4 w-full">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[0.72rem] uppercase tracking-wider text-primary">
                          <KeyRound size={13} /> Key của bạn ({order.keys.length})
                        </span>
                        <button
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(order.keys.map((k) => `${k.product} ${k.plan}: ${k.key}`).join('\n'));
                              setCopied(true);
                              sfx.play('click');
                              setTimeout(() => setCopied(false), 1800);
                            } catch { /* ignore */ }
                          }}
                          className="text-[0.7rem] text-text-dark hover:text-primary"
                        >
                          {copied ? '✓ Đã copy' : 'Copy tất cả'}
                        </button>
                      </div>
                      <div className="flex max-h-64 flex-col gap-2 overflow-y-auto">
                        {order.keys.map((k, i) => (
                          <motion.button
                            key={k.key}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08 }}
                            onClick={() => {
                              navigator.clipboard.writeText(k.key).catch(() => {});
                              sfx.play('click');
                            }}
                            className="group flex items-center justify-between gap-2 rounded-xl border border-primary/30 bg-primary/[0.07] p-2.5 text-left transition hover:border-primary/60"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-[0.72rem] text-text-dark">{k.product} · {k.plan}</p>
                              <p className="font-mono text-[0.82rem] font-bold tracking-wide text-primary">{k.key}</p>
                            </div>
                            <Copy size={13} className="shrink-0 text-text-dark group-hover:text-primary" />
                          </motion.button>
                        ))}
                      </div>
                      <p className="mt-2 rounded-xl border border-white/10 bg-white/[0.03] p-2 text-[0.68rem] leading-relaxed text-text-dark">
                        Kích hoạt tại trang tra key. Mỗi key dùng cho 1 máy, bảo hành trọn đời theo chính sách.
                      </p>
                    </div>
                  )}

                  {!order?.paid && (
                    <pre className="mt-4 w-full max-h-56 overflow-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/40 p-3 text-left text-[0.72rem] leading-relaxed text-text-main">
{orderText}
                    </pre>
                  )}

                  <div className="mt-4 flex w-full flex-col gap-2">
                    {!order?.paid && (
                      <button onClick={copyOrder} className="btn-ghost w-full">
                        {copied ? <><Check size={15} /> Đã copy</> : <><Copy size={15} /> Copy nội dung đơn</>}
                      </button>
                    )}
                    <a
                      href={`https://t.me/${SHOP.telegram}?text=${encodeURIComponent(orderText)}`}
                      target="_blank"
                      rel="noreferrer"
                      className={order?.paid ? 'btn-ghost w-full' : 'btn-lime w-full'}
                    >
                      <Send size={15} /> Nhắn shop xác nhận
                    </a>
                    <button
                      onClick={() => {
                        clear();
                        setStep('cart');
                        setPromo('');
                        setPromoOk(null);
                        setOrder(null);
                        onClose();
                      }}
                      className="text-[0.75rem] text-text-dark hover:text-white"
                    >
                      Xoá giỏ và đóng
                    </button>
                  </div>
                </div>
              )}
            </div>

            {step !== 'done' && step !== 'pay' && items.length > 0 && (
              <div className="border-t border-white/10 bg-surface-deep/60 p-4" style={{ paddingInline: 'clamp(1rem, 4vw, 1.25rem)' }}>
                {step === 'cart' && (
                  <div className="mb-3">
                    <div className="flex gap-2">
                      <label className="relative flex-1">
                        <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dark" />
                        <input
                          value={promo}
                          onChange={(e) => setPromo(e.target.value)}
                          placeholder="Mã giảm giá (PHU10)"
                          className="field !pl-8 uppercase"
                        />
                      </label>
                      <button onClick={applyPromo} className="btn-ghost !px-4 !py-2 !text-[0.75rem]">Áp dụng</button>
                    </div>
                    {promoOk ? (
                      <p className="mt-1.5 text-[0.72rem] text-primary">✓ Đã giảm {promoOk}%</p>
                    ) : promo ? (
                      <p className="mt-1.5 text-[0.72rem] text-accent">Mã không hợp lệ, thử PHU10 nhé.</p>
                    ) : null}
                  </div>
                )}

                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-text-dark">Tạm tính</span>
                  <span className="text-text-main">{formatVnd(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-text-dark">Giảm giá</span>
                    <span className="text-primary">-{formatVnd(discount)}</span>
                  </div>
                )}
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-title text-base font-bold text-text-white">Tổng</span>
                  <span className="font-title text-xl font-extrabold text-primary">{formatVnd(total)}</span>
                </div>

                {step === 'cart' ? (
                  <button onClick={() => setStep('form')} className="btn-lime w-full">
                    Tiến hành đặt hàng
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={() => setStep('cart')} className="btn-ghost flex-1">Quay lại</button>
                    <button
                      onClick={placeOrder}
                      disabled={!form.name.trim() || !form.contact.trim()}
                      className="btn-lime flex-1 disabled:opacity-40"
                    >
                      Đặt hàng
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
