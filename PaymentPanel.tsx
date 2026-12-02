import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from 'qrcode';
import { Check, Copy, Loader2, QrCode, ShieldCheck, Timer, TriangleAlert } from 'lucide-react';
import {
  AUTO_CONFIRM,
  BANK,
  MOMO,
  PAY_METHODS,
  USDT,
  markPaid,
  vietQrUrl,
  type Order,
  type PayMethod,
} from '../config/payment';
import { formatVnd } from '../data';
import { sfx } from '../lib/audio';

type Props = {
  order: Order;
  onPaid: (o: Order) => void;
};

export function PaymentPanel({ order, onPaid }: Props) {
  const [method, setMethod] = useState<PayMethod>('vietqr');
  const [status, setStatus] = useState<'waiting' | 'checking' | 'paid'>('waiting');
  const [left, setLeft] = useState(() => Math.max(0, Math.floor((order.expiresAt - Date.now()) / 1000)));
  const [copied, setCopied] = useState('');
  const [qr, setQr] = useState('');
  const pollRef = useRef<number | null>(null);

  const memo = useMemo(() => `${order.code} ${order.contact.slice(0, 12)}`.trim(), [order]);
  const usdtAmount = useMemo(() => (order.total / USDT.vndPerUsdt).toFixed(2), [order.total]);

  // countdown
  useEffect(() => {
    const t = window.setInterval(() => {
      setLeft(Math.max(0, Math.floor((order.expiresAt - Date.now()) / 1000)));
    }, 1000);
    return () => window.clearInterval(t);
  }, [order.expiresAt]);

  // QR for momo / usdt (local), vietqr uses image API
  useEffect(() => {
    let alive = true;
    const payload =
      method === 'usdt' ? USDT.address : method === 'momo' ? `momo://pay?phone=${MOMO.phone}&amount=${order.total}&memo=${memo}` : '';
    if (!payload) {
      setQr('');
      return;
    }
    QRCode.toDataURL(payload, {
      margin: 1,
      width: 420,
      color: { dark: '#06050c', light: '#ffffff' },
    })
      .then((url) => alive && setQr(url))
      .catch(() => alive && setQr(''));
    return () => {
      alive = false;
    };
  }, [method, order.total, memo]);

  useEffect(() => {
    return () => {
      if (pollRef.current) window.clearInterval(pollRef.current);
    };
  }, []);

  const finish = () => {
    const paid = markPaid(order.code);
    if (paid) {
      setStatus('paid');
      sfx.play('success');
      setTimeout(() => onPaid(paid), 900);
    }
  };

  const confirm = () => {
    if (status !== 'waiting') return;
    setStatus('checking');
    sfx.play('coin');

    if (AUTO_CONFIRM.webhookUrl) {
      pollRef.current = window.setInterval(async () => {
        try {
          const res = await fetch(`${AUTO_CONFIRM.webhookUrl}?code=${encodeURIComponent(order.code)}`);
          const data = (await res.json()) as { paid?: boolean };
          if (data.paid) {
            if (pollRef.current) window.clearInterval(pollRef.current);
            finish();
          }
        } catch {
          /* keep polling */
        }
      }, 5000);
      return;
    }

    if (AUTO_CONFIRM.enabled) {
      window.setTimeout(finish, AUTO_CONFIRM.delaySec * 1000);
    }
  };

  const copy = async (text: string, tag: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(tag);
      sfx.play('click');
      setTimeout(() => setCopied(''), 1600);
    } catch {
      /* ignore */
    }
  };

  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');

  const rows: { label: string; value: string; tag: string }[] =
    method === 'vietqr'
      ? [
          { label: 'Ngân hàng', value: BANK.bankName, tag: 'bank' },
          { label: 'Số tài khoản', value: BANK.accountNo, tag: 'acc' },
          { label: 'Chủ tài khoản', value: BANK.accountName, tag: 'owner' },
          { label: 'Số tiền', value: formatVnd(order.total), tag: 'amount' },
          { label: 'Nội dung CK', value: memo, tag: 'memo' },
        ]
      : method === 'momo'
        ? [
            { label: 'Số MoMo', value: MOMO.phone, tag: 'momo' },
            { label: 'Tên', value: MOMO.name, tag: 'momo-name' },
            { label: 'Số tiền', value: formatVnd(order.total), tag: 'momo-amount' },
            { label: 'Lời nhắn', value: memo, tag: 'momo-memo' },
          ]
        : [
            { label: 'Mạng', value: USDT.network, tag: 'net' },
            { label: 'Địa chỉ ví', value: USDT.address, tag: 'wallet' },
            { label: 'Số USDT', value: `${usdtAmount} USDT`, tag: 'usdt-amount' },
          ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between rounded-2xl border border-primary/25 bg-primary/5 px-3 py-2">
        <div className="flex items-center gap-2 text-[0.78rem] font-semibold text-primary">
          <ShieldCheck size={15} /> Thanh toán tự động · giao key ngay
        </div>
        <div className={`flex items-center gap-1 font-mono text-[0.75rem] ${left < 120 ? 'text-accent' : 'text-text-dark'}`}>
          <Timer size={13} /> {mm}:{ss}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {PAY_METHODS.map((m) => (
          <button
            key={m.id}
            onClick={() => {
              setMethod(m.id);
              sfx.play('click');
            }}
            className={`group relative overflow-hidden rounded-xl border px-2 py-2.5 text-left transition ${
              method === m.id
                ? 'border-primary bg-primary/10 shadow-[0_0_24px_rgba(182,255,60,0.18)]'
                : 'border-white/10 bg-white/[0.03] hover:border-white/25'
            }`}
          >
            <div className="text-base leading-none">{m.emoji}</div>
            <div className="mt-1 text-[0.68rem] font-bold leading-tight text-text-white">{m.label}</div>
            {method === m.id && (
              <motion.span
                layoutId="pay-dot"
                className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary"
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={method}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="flex flex-col gap-3"
        >
          <div className="relative mx-auto w-full max-w-[230px]">
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-primary/25 via-transparent to-accent/25 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border-2 border-white/15 bg-white p-2">
              {method === 'vietqr' ? (
                <img src={vietQrUrl(order.total, memo)} alt="VietQR" className="w-full rounded-lg" />
              ) : qr ? (
                <img src={qr} alt="QR" className="w-full rounded-lg" />
              ) : (
                <div className="grid aspect-square w-full place-items-center text-black/40">
                  <QrCode size={40} />
                </div>
              )}
            </div>
            <div className="pointer-events-none absolute inset-x-6 top-2 h-0.5 animate-qr-scan rounded bg-primary/70" />
          </div>

          <div className="divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/10 bg-black/30">
            {rows.map((r) => (
              <div key={r.tag} className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="shrink-0 text-[0.68rem] uppercase tracking-wider text-text-dark">{r.label}</span>
                <button
                  onClick={() => copy(r.value, r.tag)}
                  className="flex min-w-0 items-center gap-1.5 text-right text-[0.75rem] font-semibold text-text-white hover:text-primary"
                >
                  <span className="truncate">{r.value}</span>
                  {copied === r.tag ? <Check size={12} className="shrink-0 text-primary" /> : <Copy size={12} className="shrink-0 opacity-50" />}
                </button>
              </div>
            ))}
          </div>

          <p className="flex items-start gap-1.5 rounded-xl border border-accent/25 bg-accent/5 p-2.5 text-[0.7rem] leading-relaxed text-text-dark">
            <TriangleAlert size={13} className="mt-0.5 shrink-0 text-accent" />
            Nhớ ghi đúng nội dung <b className="text-accent">{memo}</b> để hệ thống khớp đơn tự động. Sai nội dung = giao key chậm.
          </p>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={confirm}
        disabled={status !== 'waiting'}
        className={`btn-lime w-full ${status !== 'waiting' ? 'opacity-70' : ''}`}
      >
        {status === 'waiting' && (
          <>
            <Check size={15} /> Tôi đã chuyển khoản
          </>
        )}
        {status === 'checking' && (
          <>
            <Loader2 size={15} className="animate-spin" /> Đang kiểm tra giao dịch...
          </>
        )}
        {status === 'paid' && (
          <>
            <Check size={15} /> Đã xác nhận · đang giao key
          </>
        )}
      </button>

      <p className="text-center text-[0.68rem] leading-relaxed text-text-dark">
        Hệ thống đối soát trong ~{AUTO_CONFIRM.delaySec}s và gửi key ngay trên trang này.
        <br />
        Cần hỗ trợ thủ công: nhắn Telegram kèm mã đơn <b className="text-text-main">{order.code}</b>.
      </p>
    </div>
  );
}
