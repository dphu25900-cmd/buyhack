/**
 * Payment + auto-delivery config.
 * → Sửa đúng thông tin ngân hàng / ví của shop ở đây, cả web sẽ đổi theo.
 */

export const SHOP = {
  name: 'NguyenPhu Store',
  telegram: 'nguyenphu',
  /** Số phút giữ đơn trước khi hết hạn */
  holdMinutes: 15,
};

export const BANK = {
  /** Mã BIN ngân hàng (VietQR). MB=970422, VCB=970436, TCB=970407, VPB=970432, ACB=970416, TPBank=970423, BIDV=970418, Sacombank=970403, Agribank=970405, VIB=970441 */
  bin: '970432',
  bankName: 'VPBank',
  accountNo: '0358996865',
  accountName: 'NGUYEN PHU',
};

export const MOMO = {
  phone: '0000000000',
  name: 'NGUYEN PHU',
};

export const USDT = {
  network: 'TRC20',
  address: 'TXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
  /** Tỷ giá quy đổi VND → USDT, sửa theo thị trường */
  vndPerUsdt: 26000,
};

/** Bật/tắt chế độ tự xác nhận sau khi khách bấm "đã chuyển". */
export const AUTO_CONFIRM = {
  enabled: true,
  /** giây chờ giả lập cổng thanh toán */
  delaySec: 4,
  /** Nếu bạn có webhook (SePay / Casso / tự viết) trả JSON {paid:true} thì điền vào đây.
   *  Để trống = dùng chế độ tự xác nhận ở trên. */
  webhookUrl: '',
};

export type PayMethod = 'vietqr' | 'momo' | 'usdt';

export const PAY_METHODS: { id: PayMethod; label: string; hint: string; emoji: string }[] = [
  { id: 'vietqr', label: 'Chuyển khoản ngân hàng', hint: 'VietQR — quét là vào, tự điền số tiền', emoji: '🏦' },
  { id: 'momo', label: 'Ví MoMo', hint: 'Quét QR MoMo, xác nhận tự động', emoji: '💜' },
  { id: 'usdt', label: 'USDT TRC20', hint: 'Quét ví, dành cho khách nước ngoài', emoji: '🪙' },
];

export function vietQrUrl(amount: number, memo: string) {
  const p = new URLSearchParams({
    amount: String(amount),
    addInfo: memo,
    accountName: BANK.accountName,
  });
  return `https://img.vietqr.io/image/${BANK.bin}-${BANK.accountNo}-compact2.png?${p.toString()}`;
}

/** Tạo key ngẫu nhiên theo sản phẩm, dạng NH-FF24-8K3M */
export function makeKey(game: string, planLabel: string) {
  const g = game
    .replace(/[^A-Za-z]/g, '')
    .slice(0, 2)
    .toUpperCase();
  const tags: Record<string, string> = {
    '1 Ngày': '1D',
    '1 Tháng': '1M',
    'Vĩnh viễn': 'LT',
  };
  const tag = tags[planLabel] ?? 'KEY';
  const a = Math.random().toString(36).slice(2, 6).toUpperCase();
  const b = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `NH-${g}${tag}-${a}${b}`;
}

export type DeliveredKey = {
  product: string;
  plan: string;
  key: string;
};

export type Order = {
  code: string;
  createdAt: number;
  expiresAt: number;
  method: PayMethod;
  total: number;
  name: string;
  contact: string;
  items: { name: string; plan: string; qty: number; price: number }[];
  keys: DeliveredKey[];
  paid: boolean;
  paidAt?: number;
};

const LS_ORDERS = 'nekohack.orders.v1';

export function loadOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(LS_ORDERS) ?? '[]') as Order[];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order) {
  try {
    const list = loadOrders().filter((o) => o.code !== order.code);
    list.unshift(order);
    localStorage.setItem(LS_ORDERS, JSON.stringify(list.slice(0, 30)));
  } catch {
    /* ignore */
  }
}

export function getOrder(code: string): Order | null {
  return loadOrders().find((o) => o.code === code) ?? null;
}

export function markPaid(code: string): Order | null {
  const order = getOrder(code);
  if (!order) return null;
  if (order.paid) return order;
  const keys: DeliveredKey[] = [];
  order.items.forEach((it) => {
    for (let i = 0; i < it.qty; i++) {
      keys.push({ product: it.name, plan: it.plan, key: makeKey(it.name, it.plan) });
    }
  });
  const updated: Order = { ...order, paid: true, paidAt: Date.now(), keys };
  saveOrder(updated);
  return updated;
}

export function newOrderCode() {
  return 'NH' + Date.now().toString(36).slice(-5).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();
}
