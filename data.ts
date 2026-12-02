export type Plan = { label: string; days: string; price: number; note?: string };

export type Product = {
  id: string;
  name: string;
  game: string;
  category: string;
  image: string;
  price: number;
  oldPrice?: number;
  rating: number;
  sold: number;
  tag?: 'HOT' | 'MỚI' | 'BÁN CHẠY' | 'RẺ NHẤT';
  rarity: 'Huyền thoại' | 'Sử thi' | 'Cao cấp';
  desc: string;
  features: string[];
  plans: Plan[];
};

export const CATEGORIES = ['Tất cả', 'Battle Royale', 'MOBA', 'FPS', 'Anime', 'Đua xe', 'Sandbox', 'Chiến thuật'];

export const PRODUCTS: Product[] = [
  {
    id: 'ff-aimbot',
    name: 'FF Aimbot Pro',
    game: 'Free Fire',
    category: 'Battle Royale',
    image: '/generated/p-freefire.jpg',
    price: 129000,
    oldPrice: 199000,
    rating: 4.9,
    sold: 8420,
    tag: 'HOT',
    rarity: 'Huyền thoại',
    desc: 'Bộ công cụ Free Fire mạnh nhất hiện tại: aim khóa đầu tự động, ESP xuyên tường, chống ban 3 lớp. Chạy mượt trên cả máy yếu, không giật, không drop FPS.',
    features: [
      'Aimbot khóa đầu + dự đoán chuyển động',
      'ESP xuyên tường: tên, máu, khoảng cách, khung xương',
      'Anti-ban 3 lớp, cập nhật theo patch game',
      'Menu overlay kéo thả, chỉnh ngay trong trận',
    ],
    plans: [
      { label: '1 Ngày', days: '24 giờ', price: 39000 },
      { label: '1 Tháng', days: '30 ngày', price: 129000, note: 'Bán chạy' },
      { label: 'Vĩnh viễn', days: 'Không giới hạn', price: 349000, note: 'Tiết kiệm 62%' },
    ],
  },
  {
    id: 'pubg-titan',
    name: 'PUBG Titan ESP',
    game: 'PUBG Mobile',
    category: 'Battle Royale',
    image: '/generated/p-pubg.jpg',
    price: 189000,
    oldPrice: 259000,
    rating: 4.8,
    sold: 5130,
    tag: 'MỚI',
    rarity: 'Huyền thoại',
    desc: 'ESP toàn bản đồ, no recoil, magic bullet cho PUBG Mobile. Hỗ trợ giả lập và máy thật, cài trong 5 phút, không cần root.',
    features: [
      'ESP 360°: địch, loot, xe, drop',
      'No recoil + no spread, tâm đứng yên',
      'Magic bullet bật/tắt bằng phím tắt',
      'Không cần root, không cần PC',
    ],
    plans: [
      { label: '1 Tuần', days: '7 ngày', price: 79000 },
      { label: '1 Tháng', days: '30 ngày', price: 189000, note: 'Bán chạy' },
      { label: '3 Tháng', days: '90 ngày', price: 439000, note: 'Tiết kiệm 23%' },
    ],
  },
  {
    id: 'lq-map',
    name: 'LQ Map Thần Thánh',
    game: 'Liên Quân Mobile',
    category: 'MOBA',
    image: '/generated/p-moba.jpg',
    price: 149000,
    rating: 4.7,
    sold: 6210,
    tag: 'BÁN CHẠY',
    rarity: 'Sử thi',
    desc: 'Nhìn xuyên bản đồ, hiện vị trí rừng và bụi cỏ, gợi ý combo theo tướng. Dành cho ai muốn leo rank nhanh mà không bị phát hiện.',
    features: [
      'Map hack toàn bản đồ, hiện địch trong bụi',
      'Timer rừng + rồng + tà thần',
      'Gợi ý combo theo từng tướng',
      'Ẩn danh, không lộ lịch sử đấu',
    ],
    plans: [
      { label: '1 Tuần', days: '7 ngày', price: 59000 },
      { label: '1 Tháng', days: '30 ngày', price: 149000, note: 'Bán chạy' },
      { label: 'Vĩnh viễn', days: 'Không giới hạn', price: 399000 },
    ],
  },
  {
    id: 'codm-spectre',
    name: 'CODM Spectre',
    game: 'Call of Duty Mobile',
    category: 'FPS',
    image: '/generated/p-cod.jpg',
    price: 199000,
    rating: 4.8,
    sold: 3890,
    rarity: 'Sử thi',
    desc: 'Aimbot mượt cho CODM, ESP khung xương, wallbang thông minh. Tinh chỉnh riêng cho từng chế độ: BR, Multiplayer, Zombie.',
    features: [
      'Aimbot theo từng chế độ chơi',
      'ESP khung xương + cảnh báo địch sau lưng',
      'Wallbang thông minh, không bắn xuyên vật cản dày',
      'Hỗ trợ Gameloop + máy thật',
    ],
    plans: [
      { label: '1 Tuần', days: '7 ngày', price: 89000 },
      { label: '1 Tháng', days: '30 ngày', price: 199000, note: 'Bán chạy' },
      { label: 'Vĩnh viễn', days: 'Không giới hạn', price: 449000 },
    ],
  },
  {
    id: 'genshin-auto',
    name: 'Genshin Auto Farm',
    game: 'Genshin Impact',
    category: 'Anime',
    image: '/generated/p-anime.jpg',
    price: 249000,
    oldPrice: 329000,
    rating: 4.9,
    sold: 2740,
    tag: 'HOT',
    rarity: 'Huyền thoại',
    desc: 'Tự động farm nguyên liệu, đi la hoàn, nhận thưởng hằng ngày. Chạy nền 24/7, có teleport và auto-dodge, an toàn cho acc chính.',
    features: [
      'Auto farm 24/7 + tự đi la hoàn',
      'Teleport nhanh, tự mở rương',
      'Auto dodge + tự hồi máu',
      'Báo cáo farm qua Telegram mỗi ngày',
    ],
    plans: [
      { label: '1 Tháng', days: '30 ngày', price: 249000, note: 'Bán chạy' },
      { label: '3 Tháng', days: '90 ngày', price: 599000, note: 'Tiết kiệm 20%' },
      { label: 'Vĩnh viễn', days: 'Không giới hạn', price: 899000 },
    ],
  },
  {
    id: 'asphalt-nitro',
    name: 'Asphalt Nitro Boost',
    game: 'Asphalt 9',
    category: 'Đua xe',
    image: '/generated/p-racing.jpg',
    price: 119000,
    rating: 4.6,
    sold: 1980,
    tag: 'RẺ NHẤT',
    rarity: 'Cao cấp',
    desc: 'Mở khóa toàn bộ xe, nitro vô hạn, drift điểm cao. Vào top bảng xếp hạng mà không cần nạp thẻ.',
    features: [
      'Mở khóa toàn bộ xe + skin',
      'Nitro vô hạn, drift không mất tốc',
      'Bỏ giới hạn nhiên liệu',
      'Chạy offline khi mất mạng',
    ],
    plans: [
      { label: '1 Tháng', days: '30 ngày', price: 119000, note: 'Bán chạy' },
      { label: 'Vĩnh viễn', days: 'Không giới hạn', price: 259000 },
    ],
  },
  {
    id: 'voxel-xray',
    name: 'Voxel Craft X-Ray',
    game: 'Minecraft PE',
    category: 'Sandbox',
    image: '/generated/p-voxel.jpg',
    price: 99000,
    rating: 4.7,
    sold: 4410,
    tag: 'RẺ NHẤT',
    rarity: 'Cao cấp',
    desc: 'X-Ray tìm quặng, fly, auto-mine, mở khóa skin. Hoạt động trên server công khai và realm riêng.',
    features: [
      'X-Ray quặng: kim cương, netherite, ancient debris',
      'Fly + speed + auto-mine',
      'Mở khóa toàn bộ skin & cape',
      'Cài dạng modpack, không cần root',
    ],
    plans: [
      { label: '1 Tháng', days: '30 ngày', price: 99000, note: 'Bán chạy' },
      { label: 'Vĩnh viễn', days: 'Không giới hạn', price: 219000 },
    ],
  },
  {
    id: 'hex-tactic',
    name: 'Hex Tactic AI',
    game: 'Đấu Trường Chân Lý',
    category: 'Chiến thuật',
    image: '/generated/p-tactic.jpg',
    price: 159000,
    rating: 4.8,
    sold: 3120,
    tag: 'MỚI',
    rarity: 'Sử thi',
    desc: 'AI đọc meta, gợi ý đội hình và roll chuẩn từng vòng. Có overlay hiển thị tỉ lệ thắng của từng đội hình.',
    features: [
      'Gợi ý đội hình theo meta tuần',
      'Tính tỉ lệ thắng realtime',
      'Nhắc roll/up level đúng vòng',
      'Overlay nhẹ, không ảnh hưởng FPS',
    ],
    plans: [
      { label: '1 Tháng', days: '30 ngày', price: 159000, note: 'Bán chạy' },
      { label: '3 Tháng', days: '90 ngày', price: 379000 },
    ],
  },
];

export const REVIEWS = [
  { name: 'Minh Trần', game: 'Free Fire', text: 'Mua 1 tháng FF Aimbot, cài 5 phút xong. Aim mượt thật, 3 tuần chưa bị ban. Support trả lời nhanh nữa.', stars: 5 },
  { name: 'Ngọc Anh', game: 'Liên Quân', text: 'Map hack nhìn rõ địch trong bụi, leo từ Kim Cương lên Cao Thủ trong 6 ngày. Mà giá hơi chát xíu 😅', stars: 5 },
  { name: 'Duy Khánh', game: 'PUBG Mobile', text: 'ESP chuẩn, không giật. Được tặng thêm 3 ngày vì gói đầu bị lỗi cài, đổi key luôn trong 10 phút.', stars: 5 },
  { name: 'Hà Phương', game: 'Genshin', text: 'Auto farm khoẻ re, sáng dậy thấy full nguyên liệu. Có báo cáo Telegram nữa nên yên tâm.', stars: 5 },
  { name: 'Tuấn Vũ', game: 'CODM', text: 'Chơi 2 tuần rồi, chỉnh aim hơi lâu nhưng giờ quen tay. Giá ok so với mấy shop khác.', stars: 4 },
  { name: 'Linh Chi', game: 'Minecraft', text: 'X-Ray tìm được cả ancient debris. Cài hơi rắc rối với người mới nhưng có video hướng dẫn.', stars: 4 },
];

export const FAQS = [
  {
    q: 'Mua xong bao lâu thì nhận được key?',
    a: 'Hệ thống gửi key tự động qua Telegram trong vòng 30 giây sau khi thanh toán xong. Nếu quá 5 phút chưa thấy, nhắn @nguyenphu là mình gửi lại ngay.',
  },
  {
    q: 'Dùng có bị ban không?',
    a: 'Không có gì an toàn 100%, nhưng bộ tool của mình có anti-ban 3 lớp và cập nhật theo từng patch game. Tỉ lệ ban thực tế dưới 2%, và acc nào bị ban trong 7 ngày đầu thì mình đổi key mới miễn phí.',
  },
  {
    q: 'Cần root máy hay cài gì phức tạp không?',
    a: 'Không cần root. Đa số gói chỉ cần cài 1 file APK phụ rồi cấp quyền overlay là chạy. Có video hướng dẫn riêng cho từng game, làm theo 3-5 phút là xong.',
  },
  {
    q: 'Chơi trên giả lập được không?',
    a: 'Được. PUBG, CODM, Free Fire đều hỗ trợ Gameloop và LDPlayer. Gói PC có file cài riêng, ghi rõ trong hướng dẫn.',
  },
  {
    q: 'Thanh toán bằng gì?',
    a: 'Chuyển khoản ngân hàng, Momo, ZaloPay hoặc thẻ cào. Đơn hàng tạo trên web này, sau đó nhân viên xác nhận qua Telegram là key về tay bạn.',
  },
  {
    q: 'Key dùng được mấy máy?',
    a: 'Mặc định 1 key = 1 thiết bị. Muốn dùng nhiều máy thì chọn gói "Nhiều thiết bị" khi đặt hàng, giá cộng thêm 40% mỗi máy.',
  },
  {
    q: 'Hết hạn thì có mất dữ liệu trong game không?',
    a: 'Không. Hết hạn chỉ là tool ngừng chạy, tài khoản game của bạn vẫn nguyên, mọi vật phẩm đã mở vẫn còn.',
  },
  {
    q: 'Có được hoàn tiền không?',
    a: 'Có. Trong 24h đầu nếu tool không chạy được trên máy bạn và support không fix được, mình hoàn 100%. Sau 24h thì đổi sang key game khác cùng giá.',
  },
];

export const STATS = [
  { value: 128400, suffix: '+', label: 'Đơn đã giao' },
  { value: 99, suffix: '%', label: 'Giao key tự động' },
  { value: 4.9, suffix: '/5', label: 'Điểm đánh giá' },
  { value: 24, suffix: '/7', label: 'Support Telegram' },
];

export const formatVnd = (n: number) => n.toLocaleString('vi-VN') + '₫';
