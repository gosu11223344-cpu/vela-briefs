/* IMT-VINA DF1 Ultra-Luxury Showroom Interactive Controller v2 (EN / KR / VN) */
(function () {
  const LANG_KEY = 'imtvina_df1_lux_lang';
  const XL_KEY = 'imtvina_df1_lux_xl';
  const FREE_DOMAINS = ['gmail.com', 'naver.com', 'yahoo.com', 'daum.net', 'hanmail.net', 'hotmail.com'];
  let activeSpecKey = null;

  function syncSpecTabs(lang) {
    document.querySelectorAll('[data-lux-spec]').forEach(btn => {
      const k = btn.getAttribute('data-lux-spec');
      const s = window.LUX_SPECS && window.LUX_SPECS[k];
      if (s) btn.textContent = s.tab[lang] || s.tab.kr;
      btn.classList.toggle('active', k === activeSpecKey);
    });
  }

  function showToast(msg) {
    const t = document.getElementById('lux-toast');
    if (t) {
      t.textContent = msg;
      t.style.display = 'block';
      setTimeout(() => { t.style.display = 'none'; }, 2600);
    }
  }

  window.setLuxLang = function (lang) {
    if (!['en', 'kr', 'vn'].includes(lang)) lang = 'kr';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang === 'kr' ? 'ko' : (lang === 'vn' ? 'vi' : 'en');

    document.querySelectorAll('[data-kr]').forEach(el => {
      const v = el.getAttribute('data-' + lang);
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-ph-kr]').forEach(el => {
      const p = el.getAttribute('data-ph-' + lang);
      if (p !== null) el.setAttribute('placeholder', p);
    });
    document.querySelectorAll('.lbtn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    syncSpecTabs(lang);
  };

  window.toggleLuxXL = function () {
    const on = !document.body.classList.contains('font-xl');
    document.body.classList.toggle('font-xl', on);
    const btn = document.getElementById('lux-xl-btn');
    if (btn) btn.classList.toggle('active', on);
    try { localStorage.setItem(XL_KEY, on ? '1' : '0'); } catch (e) {}
  };

  window.toggleLuxMenu = function () {
    const nav = document.getElementById('lux-nav');
    if (nav) nav.classList.toggle('open');
  };

  window.closeLuxMenu = function () {
    const nav = document.getElementById('lux-nav');
    if (nav) nav.classList.remove('open');
  };

  window.swapHeroStage = function (btn, src, capEn, capKr, capVn) {
    const img = document.getElementById('hero-stage-img');
    const sub = document.getElementById('hero-stage-sub');
    if (img) img.src = src;
    if (sub) {
      sub.setAttribute('data-en', capEn);
      sub.setAttribute('data-kr', capKr);
      sub.setAttribute('data-vn', capVn);
      const cur = localStorage.getItem(LANG_KEY) || 'kr';
      sub.innerHTML = cur === 'en' ? capEn : (cur === 'vn' ? capVn : capKr);
    }
    document.querySelectorAll('.sthumb').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  };

  window.switchLuxTrack = function (idx, btn) {
    document.querySelectorAll('.track-panel').forEach((p, i) => {
      p.classList.toggle('active', i === idx);
    });
    document.querySelectorAll('.tbtn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  };

  window.filterEquip = function (cat, btn) {
    document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    document.querySelectorAll('.ecard[data-cat]').forEach(card => {
      const match = cat === 'all' || card.getAttribute('data-cat') === cat;
      card.style.display = match ? 'flex' : 'none';
    });
  };

  window.openLuxZoom = function (el) {
    const img = el.tagName === 'IMG' ? el : el.querySelector('img');
    if (!img) return;
    const capEl = el.querySelector('figcaption span, .cert-cap span, .ecard-body h3');
    const cap = capEl ? capEl.textContent : (img.getAttribute('alt') || '');
    document.getElementById('zoom-img').src = img.src;
    document.getElementById('zoom-cap').textContent = cap;
    document.getElementById('zoom-modal').classList.add('open');
  };

  window.closeLuxZoom = function () {
    document.getElementById('zoom-modal').classList.remove('open');
  };

  window.openLuxSpec = function (key) {
    if (!window.LUX_SPECS || !window.LUX_SPECS[key]) return;
    activeSpecKey = key;
    const lang = localStorage.getItem(LANG_KEY) || 'kr';
    const s = window.LUX_SPECS[key];
    const tabBar = document.getElementById('lux-spec-tabs');
    if (tabBar) tabBar.style.display = 'flex';
    syncSpecTabs(lang);
    document.getElementById('dos-title').textContent = s.title[lang] || s.title.kr;
    document.getElementById('dos-body').innerHTML = s.body[lang] || s.body.kr;
    document.getElementById('dos-modal').classList.add('open');
  };

  window.openLuxDossier = function (key) {
    if (!window.LUX_DOSSIERS || !window.LUX_DOSSIERS[key]) return;
    activeSpecKey = null;
    const tabBar = document.getElementById('lux-spec-tabs');
    if (tabBar) tabBar.style.display = 'none';
    const lang = localStorage.getItem(LANG_KEY) || 'kr';
    const d = window.LUX_DOSSIERS[key];
    document.getElementById('dos-title').textContent = d.title[lang] || d.title.kr;
    document.getElementById('dos-body').innerHTML = d.body[lang] || d.body.kr;
    document.getElementById('dos-modal').classList.add('open');
  };

  window.closeLuxDossier = function () {
    document.getElementById('dos-modal').classList.remove('open');
  };

  window.copySpecPassUrl = function () {
    const url = window.location.href.split('#')[0];
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url);
    const lang = localStorage.getItem(LANG_KEY) || 'kr';
    showToast(lang === 'en'
      ? 'Digital Spec Pass URL copied to clipboard.'
      : (lang === 'vn' ? 'Đã sao chép đường dẫn Hồ sơ năng lực IMT-VINA.' : 'IMT-VINA 디지털 스펙 패스 링크가 복사되었습니다.'));
  };

  window.copyLuxAddress = function () {
    const addr = 'IMT-VINA Lot CN-16, Van Trung Industrial Zone, Nenh Ward, Bac Ninh City, Viet Nam (Postal Code: 26169)';
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(addr);
    const lang = localStorage.getItem(LANG_KEY) || 'kr';
    showToast(lang === 'en'
      ? 'Official Google-verified address (Code 26169) copied.'
      : (lang === 'vn' ? 'Đã sao chép địa chỉ nhà máy Bắc Ninh (Code 26169).' : '구글 공식 주소 + 우편번호(26169)가 복사되었습니다.'));
  };

  window.submitLuxRFQ = function (ev) {
    ev.preventDefault();
    const lang = localStorage.getItem(LANG_KEY) || 'kr';
    const comp = (document.getElementById('rfq-comp').value || '').trim();
    const mail = (document.getElementById('rfq-mail').value || '').trim().toLowerCase();
    const trkSel = document.getElementById('rfq-trk');
    const trkTxt = trkSel.options[trkSel.selectedIndex].text;
    const moq = document.getElementById('rfq-moq').value;
    const spec = (document.getElementById('rfq-spec').value || '').trim();
    const note = (document.getElementById('rfq-note').value || '').trim();
    const nda = document.getElementById('rfq-nda').checked;
    const box = document.getElementById('rfq-out');
    const isFree = FREE_DOMAINS.some(d => mail.endsWith('@' + d));

    if (!comp || !mail) {
      box.className = 'rfq-result warn';
      box.style.display = 'block';
      box.textContent = lang === 'en'
        ? 'Please enter both Company Name and Corporate Email.'
        : (lang === 'vn' ? 'Vui lòng nhập Tên công ty và Email doanh nghiệp.' : '법인명과 회사 공식 이메일을 모두 입력해 주세요.');
      return;
    }

    if (moq === 'under' || isFree) {
      box.className = 'rfq-result warn';
      box.style.display = 'block';
      box.innerHTML = lang === 'en'
        ? '<strong>[Auto-Filter Notice]</strong> Orders under 500 pcs or personal webmail accounts are held from direct engineering escalation. Please submit with a corporate domain and production MOQ (100+ sets for park gifts).'
        : (lang === 'vn'
          ? '<strong>[Thông báo Sàng lọc Tự động]</strong> Đơn dưới 500 sp hoặc email cá nhân không chuyển thẳng kỹ sư khuôn mẫu. Vui lòng dùng email công ty và đạt MOQ.'
          : '<strong>[사전 자동 필터 안내]</strong> 500개 미만 일반 소량 또는 개인 웹메일(Gmail/Naver 등) 문의는 엔지니어 48시간 DFM 회신 보장을 위해 자동 분류됩니다. 법인 공식 이메일과 양산 물량(공단 특판 100세트+)으로 접수해 주세요.');
      return;
    }

    const brief = [
      '=== IMT-VINA PRE-QUALIFIED B2B RFQ BRIEF (imt-vina.com) ===',
      'Company    : ' + comp,
      'Email      : ' + mail,
      'Track      : ' + trkTxt,
      'Volume Tier: ' + moq.toUpperCase(),
      'Resin / CAD: ' + (spec || 'To be shared after Mutual NDA'),
      '24h NDA    : ' + (nda ? 'REQUESTED PRIOR TO 3D STEP UPLOAD' : 'Standard'),
      'Notes      : ' + (note || '60-min live/on-site audit & 48h DFM requested'),
      'Plant Addr : IMT-VINA Lot CN-16, Van Trung IZ, Nenh Ward, Bac Ninh City, Viet Nam (26169)',
      'Desk       : rfq@imt-vina.com'
    ].join('\n');

    box.className = 'rfq-result ok';
    box.style.display = 'block';
    const head = lang === 'en'
      ? '<strong>[Qualification Passed · 24h NDA &amp; 48h DFM Queued]</strong> Official desk (<code>rfq@imt-vina.com</code>) receives this brief:'
      : (lang === 'vn'
        ? '<strong>[Đạt Điều Kiện B2B · Kích Hoạt NDA 24h &amp; DFM 48h]</strong> Hồ sơ kỹ thuật gửi tới <code>rfq@imt-vina.com</code>:'
        : '<strong>[B2B 적격 판정 완료 · 24h 상호 NDA &amp; 48h DFM 브리프 생성]</strong> 공식 메일(<code>rfq@imt-vina.com</code>) 연동 즉시 아래 브리프가 기술팀으로 직결됩니다:');
    box.innerHTML = head + '<div class="rfq-pre">' + brief.replace(/</g, '&lt;') + '</div>';
  };

  document.addEventListener('DOMContentLoaded', () => {
    let savedLang = 'kr';
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      savedLang = q || localStorage.getItem(LANG_KEY) || 'kr';
      if (localStorage.getItem(XL_KEY) === '1') {
        document.body.classList.add('font-xl');
        const btn = document.getElementById('lux-xl-btn');
        if (btn) btn.classList.add('active');
      }
    } catch (e) {}
    window.setLuxLang(savedLang);
  });
})();
