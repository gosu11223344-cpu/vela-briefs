/* 1-TOP Vietnam Official B2C Flagship Store (1-top.vn Renewal)
   Shared 3-Language (KR / VN / EN) Engine, Font Scale A+, Color Swatches, Set Finder, Cart Drawer & Local Checkout */
(function () {
  const LANG_KEY = 'onetop_vn_b2c_lang_v1';
  const FONT_KEY = 'onetop_vn_b2c_font_xl_v1';
  const CART_KEY = 'onetop_vn_b2c_cart_v1';
  const FREE_SHIP_VND = 500000;

  const DEFAULT_CART = {
    'AL-10R-N1__Mute Pink': {
      id: 'AL-10R-N1',
      name_kr: '1-TOP 10P 주력 가족 세트 (AL-10R-N1)',
      name_vn: 'Bộ 1-TOP 10P Gia Đình Chủ Lực (AL-10R-N1)',
      name_en: '1-TOP 10P Family Essential Set (AL-10R-N1)',
      color: 'Mute Pink',
      price: 732000,
      qty: 1
    }
  };

  let curLang = 'kr';
  let cart = {};
  let quizState = { size: '3-4', use: 'fridge', budget: 'mid' };
  let payMethod = 'VietQR';

  const QUIZ_MAP = {
    'ot12': {
      id: 'HJ-4-1', price: 299000, img: 'assets/img/sku-ot12.jpg',
      kr_t: '추천: OT-12 3단 클릭 양념통 4P 세트 (HJ-4-1) — 299.000đ',
      kr_d: '식품용 BPA-Free PP 전용 소재 · 원터치 3단 토출 클릭 휠로 눅눅함 없이 깔끔한 조미료 정리.',
      vn_t: 'Gợi ý: Bộ 4 Hũ Gia Vị 3 Mức 1-TOP (HJ-4-1) — 299.000đ',
      vn_d: 'Chất liệu BPA-Free PP an toàn thực phẩm · Nút xoay 3 mức chống ẩm mốc cho kệ bếp.',
      en_t: 'Recommended: 4P 3-Step Click Spice Set (HJ-4-1) — 299.000đ',
      en_d: 'Dedicated food-grade BPA-Free PP with 3-level click pouring wheel.'
    },
    '5p': {
      id: '1TOP-5P', price: 299000, img: 'assets/img/sku-5p.jpg',
      kr_t: '추천: 1-TOP 5P 실속 스타터 세트 — 299.000đ',
      kr_d: 'SK Ecozen® 투명 바디 · 1~2인 가구 도시락·소분 보관에 가장 실속 있는 베스트 구성.',
      vn_t: 'Gợi ý: Bộ 1-TOP 5P Khởi Đầu Meal-Prep — 299.000đ',
      vn_d: 'Thân SK Ecozen® trong suốt như thủy tinh · Gọn nhẹ cho gia đình 1–2 người.',
      en_t: 'Recommended: 1-TOP 5P Starter Set — 299.000đ',
      en_d: 'Crystal-clear SK Ecozen® set tailored for 1–2 person meal prep.'
    },
    '10p': {
      id: 'AL-10R-N1', price: 732000, img: 'assets/img/sku-10p.jpg',
      kr_t: '추천: 1-TOP 10P 주력 가족 세트 (AL-10R-N1) — 732.000đ',
      kr_d: '350ml×4 + 770ml×4 + 1750ml×2 황금 구성 · 3~4인 가정 냉장고 수납 공간 2배 절약 + 무료배송!',
      vn_t: 'Gợi ý: Bộ 1-TOP 10P Gia Đình Chủ Lực (AL-10R-N1) — 732.000đ',
      vn_d: '350ml×4 + 770ml×4 + 1750ml×2 · Khóa 1 giây, xếp gọn tủ lạnh gấp 2 lần + Miễn phí giao hàng!',
      en_t: 'Recommended: 1-TOP 10P Family Flagship (AL-10R-N1) — 732.000đ',
      en_d: '350ml×4 + 770ml×4 + 1750ml×2 golden ratio for 3–4 person households + Free Shipping!'
    },
    '20p': {
      id: 'AL-20SET-1', price: 1390000, img: 'assets/img/sku-20p.jpg',
      kr_t: '추천: 1-TOP 20P 주방 풀세트 (AL-20SET-1) — 1.390.000đ',
      kr_d: '직사각·원형 Ecozen 18종 + 양념통(PP) 2종 풀 패키지 · 혼수·집들이·명절 선물 1위!',
      vn_t: 'Gợi ý: Bộ Đại 1-TOP 20P Toàn Bếp (AL-20SET-1) — 1.390.000đ',
      vn_d: '18 hộp SK Ecozen® + 2 hũ gia vị PP · Đồng bộ toàn bộ tủ lạnh & quà tân gia sang trọng!',
      en_t: 'Recommended: 1-TOP 20P Full Kitchen System (AL-20SET-1) — 1.390.000đ',
      en_d: '18 SK Ecozen® containers + 2 PP spice jars for complete kitchen organization.'
    }
  };

  function fmtVND(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') { cart = parsed; return; }
      }
    } catch (_) {}
    cart = JSON.parse(JSON.stringify(DEFAULT_CART));
  }

  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) {}
  }

  function getInitLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (['kr', 'vn', 'en'].includes(q)) return q;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (['kr', 'vn', 'en'].includes(saved)) return saved;
    } catch (_) {}
    return 'kr';
  }

  function applyFontXL(isXl) {
    document.body.classList.toggle('font-xl', !!isXl);
    try { localStorage.setItem(FONT_KEY, isXl ? '1' : '0'); } catch (_) {}
    const btn = document.getElementById('font-xl-btn');
    if (btn) btn.classList.toggle('active', !!isXl);
  }

  window.toggleFontXL = function () {
    applyFontXL(!document.body.classList.contains('font-xl'));
  };

  window.toggleNav = function () {
    const nav = document.getElementById('main-nav');
    if (nav) nav.classList.toggle('open');
  };

  window.applyB2CLang = function (lang) {
    if (!['kr', 'vn', 'en'].includes(lang)) lang = 'vn';
    curLang = lang;
    document.documentElement.lang = lang === 'kr' ? 'ko' : (lang === 'vn' ? 'vi' : 'en');
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    document.querySelectorAll('[data-lang-btn]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lang-btn') === lang);
    });
    document.querySelectorAll('[data-vn]').forEach(el => {
      const v = el.getAttribute('data-' + lang) || el.getAttribute('data-vn');
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-ph-vn]').forEach(el => {
      const v = el.getAttribute('data-ph-' + lang) || el.getAttribute('data-ph-vn');
      if (v !== null) el.placeholder = v;
    });
    updateQuizUI();
    renderCart();
  };

  // Lid Color Swatch Selection
  window.selectSwatch = function (btn, colorName) {
    const row = btn.closest('.color-row');
    if (!row) return;
    row.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const card = btn.closest('.prod-card');
    if (card) card.setAttribute('data-selected-color', colorName);
  };

  // Category Filter on Collections Page
  window.filterCategory = function (btn, cat) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.prod-card[data-cat]').forEach(card => {
      const c = card.getAttribute('data-cat');
      card.style.display = (cat === 'all' || c === cat) ? 'flex' : 'none';
    });
  };

  // Cart Operations
  window.addToCart = function (btn) {
    const card = btn.closest('.prod-card');
    const id = btn.getAttribute('data-id');
    const price = parseInt(btn.getAttribute('data-price') || '0', 10);
    const n_kr = btn.getAttribute('data-n-kr') || id;
    const n_vn = btn.getAttribute('data-n-vn') || n_kr;
    const n_en = btn.getAttribute('data-n-en') || n_kr;
    const color = (card && card.getAttribute('data-selected-color')) || btn.getAttribute('data-color') || 'Mute Pink';
    const key = id + '__' + color;
    if (!cart[key]) {
      cart[key] = { id, name_kr: n_kr, name_vn: n_vn, name_en: n_en, color, price, qty: 0 };
    }
    cart[key].qty += 1;
    saveCart();
    renderCart();
    openCart();
  };

  window.changeQty = function (key, delta) {
    if (!cart[key]) return;
    cart[key].qty += delta;
    if (cart[key].qty <= 0) delete cart[key];
    saveCart();
    renderCart();
  };

  function renderCart() {
    let cnt = 0, sum = 0, html = '';
    const colorLabels = {
      'Mute Pink': { kr: '뮤트핑크', vn: 'Hồng Mute Pink', en: 'Mute Pink' },
      'Cool Gray': { kr: '쿨그레이', vn: 'Xám Cool Gray', en: 'Cool Gray' },
      'Light Purple': { kr: '라이트퍼플', vn: 'Tím Light Purple', en: 'Light Purple' }
    };
    Object.keys(cart).forEach(k => {
      const it = cart[k];
      if (!it || it.qty <= 0) return;
      cnt += it.qty;
      sum += it.qty * it.price;
      const title = curLang === 'kr' ? it.name_kr : (curLang === 'en' ? it.name_en : it.name_vn);
      const cName = (colorLabels[it.color] && colorLabels[it.color][curLang]) || it.color;
      const safeKey = k.replace(/'/g, "\\'");
      html += `<div class="cart-item">
        <div>
          <div class="cart-item-title">${title}</div>
          <div class="cart-item-sub">${cName} · ${fmtVND(it.price)}</div>
        </div>
        <div class="qty-box">
          <button type="button" class="qty-btn" onclick="changeQty('${safeKey}', -1)">−</button>
          <strong style="min-width:24px;text-align:center;">${it.qty}</strong>
          <button type="button" class="qty-btn" onclick="changeQty('${safeKey}', 1)">+</button>
        </div>
      </div>`;
    });

    if (!html) {
      const emptyMsg = curLang === 'kr' ? '장바구니가 비어 있습니다.' : (curLang === 'en' ? 'Your cart is empty.' : 'Giỏ hàng đang trống.');
      html = `<p style="color:#6b7280;padding:32px 0;text-align:center;">${emptyMsg}</p>`;
    }

    document.querySelectorAll('.js-cart-cnt').forEach(el => { el.textContent = String(cnt); });
    document.querySelectorAll('.js-cart-sum').forEach(el => { el.textContent = fmtVND(sum); });
    const bodyEl = document.getElementById('cart-items');
    if (bodyEl) bodyEl.innerHTML = html;
    const subEl = document.getElementById('cart-subtotal');
    if (subEl) subEl.textContent = fmtVND(sum);

    // Free shipping bar (500,000 VND threshold)
    const shipMsg = document.getElementById('ship-msg');
    const shipFill = document.getElementById('ship-fill');
    if (shipMsg && shipFill) {
      const pct = Math.min(100, Math.round((sum / FREE_SHIP_VND) * 100));
      shipFill.style.width = pct + '%';
      if (sum >= FREE_SHIP_VND) {
        shipMsg.textContent = curLang === 'kr'
          ? '무료배송 혜택 적용 완료! (500.000đ 이상 무료배송)'
          : (curLang === 'en' ? 'Free Nationwide Shipping Unlocked! (Orders 500.000đ+)' : 'Đã được MIỄN PHÍ GIAO HÀNG toàn quốc! (Đơn từ 500.000đ)');
      } else {
        const rem = fmtVND(FREE_SHIP_VND - sum);
        shipMsg.textContent = curLang === 'kr'
          ? `${rem} 더 담으면 베트남 전역 무료배송!`
          : (curLang === 'en' ? `Add ${rem} more for Free Shipping!` : `Thêm ${rem} nữa để được Miễn Phí Giao Hàng!`);
      }
    }
  }

  window.openCart = function () {
    document.getElementById('cart-backdrop')?.classList.add('open');
    document.getElementById('cart-drawer')?.classList.add('open');
  };
  window.closeCart = function () {
    document.getElementById('cart-backdrop')?.classList.remove('open');
    document.getElementById('cart-drawer')?.classList.remove('open');
  };

  // 30-Second Kitchen Set Finder
  window.pickQuiz = function (btn, key, val) {
    quizState[key] = val;
    const group = btn.closest('.q-opts');
    if (group) group.querySelectorAll('.q-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    updateQuizUI();
  };

  function getQuizRecKey() {
    if (quizState.use === 'spice') return 'ot12';
    if (quizState.budget === 'full' || quizState.size === '5+') return '20p';
    if (quizState.budget === 'low' || quizState.size === '1-2') return '5p';
    return '10p';
  }

  function updateQuizUI() {
    const r = QUIZ_MAP[getQuizRecKey()];
    const tEl = document.getElementById('quiz-rec-title');
    const dEl = document.getElementById('quiz-rec-desc');
    const iEl = document.getElementById('quiz-rec-img');
    if (!r || !tEl || !dEl) return;
    tEl.textContent = r[curLang + '_t'] || r.vn_t;
    dEl.textContent = r[curLang + '_d'] || r.vn_d;
    if (iEl) iEl.src = r.img;
  }

  window.addQuizRecToCart = function () {
    const k = getQuizRecKey();
    const r = QUIZ_MAP[k];
    const names = {
      'ot12': ['OT-12 3단 클릭 양념통 4P (HJ-4-1)', 'Bộ 4 Hũ Gia Vị OT-12 (HJ-4-1)', '4P Click Spice Jar Set (HJ-4-1)'],
      '5p': ['1-TOP 5P 실속 스타터 세트', 'Bộ 1-TOP 5P Khởi Đầu', '1-TOP 5P Starter Set'],
      '10p': ['1-TOP 10P 주력 가족 세트 (AL-10R-N1)', 'Bộ 1-TOP 10P Chủ Lực (AL-10R-N1)', '1-TOP 10P Family Essential (AL-10R-N1)'],
      '20p': ['1-TOP 20P 주방 풀세트 (AL-20SET-1)', 'Bộ Đại 1-TOP 20P Toàn Bếp (AL-20SET-1)', '1-TOP 20P Full Kitchen Set (AL-20SET-1)']
    }[k];
    const cKey = r.id + '__Mute Pink';
    if (!cart[cKey]) {
      cart[cKey] = { id: r.id, name_kr: names[0], name_vn: names[1], name_en: names[2], color: 'Mute Pink', price: r.price, qty: 0 };
    }
    cart[cKey].qty += 1;
    saveCart();
    renderCart();
    openCart();
  };

  // Checkout Modal
  window.openCheckout = function () {
    closeCart();
    const sumEl = document.getElementById('cart-subtotal');
    const chkTotal = document.getElementById('chk-total-val');
    if (sumEl && chkTotal) chkTotal.textContent = sumEl.textContent;
    document.getElementById('chk-result').style.display = 'none';
    document.getElementById('checkout-modal')?.classList.add('open');
  };
  window.closeCheckout = function () {
    document.getElementById('checkout-modal')?.classList.remove('open');
  };
  window.selectPay = function (el, method) {
    payMethod = method;
    document.querySelectorAll('.pay-opt').forEach(p => p.classList.remove('active'));
    el.classList.add('active');
  };
  window.submitOrderDemo = function (e) {
    e.preventDefault();
    const name = (document.getElementById('chk-name')?.value || '').trim();
    const phone = (document.getElementById('chk-phone')?.value || '').trim();
    const addr = (document.getElementById('chk-addr')?.value || '').trim();
    const res = document.getElementById('chk-result');
    if (!res) return;
    if (!name || !phone || !addr) {
      res.style.display = 'block';
      res.className = 'notice';
      res.textContent = curLang === 'kr'
        ? '수령인 성함, 베트남 연락처, 배송 주소를 모두 입력해 주세요.'
        : (curLang === 'en' ? 'Please fill in recipient name, phone number, and delivery address.' : 'Vui lòng nhập đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng.');
      return;
    }
    const ordNo = '1TOP-VN-' + Math.floor(100000 + Math.random() * 900000);
    res.style.display = 'block';
    res.className = 'notice notice-emerald';
    res.innerHTML = curLang === 'kr'
      ? `<strong>[주문 시뮬레이션 완료] 주문번호 ${ordNo}</strong><br>결제수단: <strong>${payMethod}</strong> · 수령인: ${name} (${phone})<br>실제 PG(VietQR · VNPay · MoMo · COD) 계좌 연동 즉시 실결제로 전환됩니다.`
      : (curLang === 'en'
        ? `<strong>[Order Simulation Confirmed] #${ordNo}</strong><br>Payment: <strong>${payMethod}</strong> · Recipient: ${name} (${phone})<br>Ready for live VietQR / VNPay / MoMo / COD gateway connection.`
        : `<strong>[Đặt Hàng Thử Nghiệm Thành Công] Mã đơn ${ordNo}</strong><br>Thanh toán: <strong>${payMethod}</strong> · Người nhận: ${name} (${phone})<br>Sẵn sàng kết nối cổng VietQR / VNPay / MoMo / COD chính thức.`);
  };

  // Image Zoom Modal
  window.openZoomImg = function (src, caption) {
    const m = document.getElementById('zoom-modal');
    if (!m) return;
    document.getElementById('zoom-img').src = src;
    document.getElementById('zoom-cap').textContent = caption || '';
    m.classList.add('open');
  };
  window.closeZoomImg = function () {
    document.getElementById('zoom-modal')?.classList.remove('open');
  };

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeCheckout(); closeZoomImg(); }
  });

  document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    applyB2CLang(getInitLang());
    try {
      if (localStorage.getItem(FONT_KEY) === '1') applyFontXL(true);
    } catch (_) {}
  });
})();
