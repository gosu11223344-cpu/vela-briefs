/* IMT-VINA Global B2B Enterprise Showroom — Shared 3-Language i18n, Font Scale, Modal, Zoom & Pre-Filtered RFQ Engine */
(function () {
  const LANG_KEY = 'imtvina_b2b_lang_v1';
  const FONT_KEY = 'imtvina_b2b_font_xl_v1';
  const FREE_EMAILS = ['gmail.com', 'naver.com', 'daum.net', 'hanmail.net', 'yahoo.com', 'hotmail.com', 'outlook.com', 'qq.com', '163.com'];

  function getInitLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (['en', 'kr', 'vn'].includes(q)) return q;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (['en', 'kr', 'vn'].includes(saved)) return saved;
    } catch (_) {}
    return 'kr';
  }

  function applyFontScale(isXl) {
    document.body.classList.toggle('font-xl', !!isXl);
    try { localStorage.setItem(FONT_KEY, isXl ? '1' : '0'); } catch (_) {}
    const btn = document.getElementById('font-xl-btn');
    if (btn) btn.classList.toggle('active', !!isXl);
  }

  window.toggleFontXL = function () {
    const next = !document.body.classList.contains('font-xl');
    applyFontScale(next);
  };

  window.applyB2BLang = function (lang) {
    if (!['en', 'kr', 'vn'].includes(lang)) lang = 'en';
    document.documentElement.lang = lang === 'kr' ? 'ko' : (lang === 'vn' ? 'vi' : 'en');
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    document.querySelectorAll('[data-lang-btn]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lang-btn') === lang);
    });
    document.querySelectorAll('[data-en]').forEach(el => {
      const v = el.getAttribute('data-' + lang) || el.getAttribute('data-en');
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-ph-en]').forEach(el => {
      const v = el.getAttribute('data-ph-' + lang) || el.getAttribute('data-ph-en');
      if (v !== null) el.placeholder = v;
    });
  };

  window.toggleNav = function () {
    const nav = document.getElementById('main-nav');
    if (nav) nav.classList.toggle('open');
  };

  // Image Zoom Modal
  window.openImgZoom = function (card) {
    const img = card.querySelector('img');
    const cap = card.querySelector('.pic-cap span');
    const modal = document.getElementById('img-zoom-modal');
    if (!modal || !img) return;
    document.getElementById('zoom-target-img').src = img.src;
    document.getElementById('zoom-target-cap').textContent = cap ? cap.textContent : img.alt;
    modal.classList.add('open');
  };

  window.closeZoom = function () {
    const modal = document.getElementById('img-zoom-modal');
    if (modal) modal.classList.remove('open');
  };

  // Dossier Print Preview Modal
  window.openDossier = function (key) {
    const lang = (localStorage.getItem(LANG_KEY) || 'kr');
    if (!window.DOSSIERS || !window.DOSSIERS[key]) return;
    const d = window.DOSSIERS[key];
    const title = d.title[lang] || d.title.en;
    const html = d.body[lang] || d.body.en;
    document.getElementById('dossier-title').textContent = title;
    document.getElementById('dossier-body').innerHTML = html;
    document.getElementById('dossier-modal').classList.add('open');
  };

  window.closeDossier = function () {
    const m = document.getElementById('dossier-modal');
    if (m) m.classList.remove('open');
  };

  window.printDossier = function () {
    const title = document.getElementById('dossier-title').textContent;
    const body = document.getElementById('dossier-body').innerHTML;
    const w = window.open('', '_blank', 'width=1020,height=1080');
    if (!w) { window.print(); return; }
    w.document.write(`<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>${title}</title>
    <style>
      body{font-family:'Pretendard','Malgun Gothic',sans-serif;padding:48px 54px;color:#06142e;line-height:1.8;font-size:18px;}
      h1{font-size:28px;border-bottom:3px solid #06142e;padding-bottom:16px;margin-bottom:24px;line-height:1.35;}
      h3{font-size:21px;color:#047857;margin:28px 0 12px;}
      table{width:100%;border-collapse:collapse;margin:16px 0 24px;font-size:17px;}
      th,td{border:1px solid #cbd5e1;padding:14px 18px;text-align:left;vertical-align:top;}
      th{background:#f1f5f9;font-weight:800;}
      .foot{margin-top:38px;padding-top:16px;border-top:1px solid #cbd5e1;font-size:15px;color:#64748b;}
    </style></head><body><h1>${title}</h1>${body}
    <div class="foot">Công ty TNHH IMT-VINA (imt-vina.com) · Lot CN-16, Van Trung Industrial Zone, Nenh Ward, Bac Ninh City, Viet Nam (26169) · Official Audit Dossier</div>
    <script>window.onload=function(){window.print();};</script></body></html>`);
    w.document.close();
  };

  // Enterprise Pre-Filtered RFQ Handler
  window.handleRFQSubmit = function (e) {
    e.preventDefault();
    const lang = localStorage.getItem(LANG_KEY) || 'kr';
    const company = (document.getElementById('rfq-company')?.value || '').trim();
    const email = (document.getElementById('rfq-email')?.value || '').trim();
    const track = document.getElementById('rfq-track')?.value || '1A';
    const moq = document.getElementById('rfq-moq')?.value || '10k+';
    const resin = (document.getElementById('rfq-resin')?.value || '').trim();
    const note = (document.getElementById('rfq-note')?.value || '').trim();
    const nda = document.getElementById('rfq-nda')?.checked;
    const fb = document.getElementById('rfq-feedback');
    if (!fb) return;

    const domain = (email.split('@')[1] || '').toLowerCase();
    const isFree = FREE_EMAILS.includes(domain);

    if (!company || !email || !email.includes('@')) {
      fb.className = 'rfq-msg warn';
      fb.style.display = 'block';
      fb.innerHTML = lang === 'kr'
        ? '필수 항목 누락: 법인명과 유효한 이메일 주소를 입력해 주세요.'
        : (lang === 'vn' ? 'Thiếu thông tin: Vui lòng nhập Tên công ty và Email hợp lệ.'
           : 'Required fields missing: Please enter your Company Name and a valid email address.');
      return;
    }

    if (moq === 'under') {
      fb.className = 'rfq-msg warn';
      fb.style.display = 'block';
      fb.innerHTML = lang === 'kr'
        ? '<strong>[자동 1차 필터 안내] 500개 미만 소량 건</strong><br>IMT-VINA는 양산 전문(연 1,000개+ 또는 공단 특판 100세트+) 공장입니다. 소량 단품 구매는 공식 리테일 채널을 이용해 주세요. 신규 금형 개발 프로젝트인 경우 물량 항목을 변경해 재접수해 주세요.'
        : (lang === 'vn'
          ? '<strong>[Sàng lọc tự động] Đơn dưới 500 sản phẩm</strong><br>IMT-VINA chuyên sản xuất hàng loạt (từ 1.000+ sp hoặc quà tặng KCN từ 100+ bộ). Vui lòng điều chỉnh sản lượng nếu là dự án phát triển khuôn mới.'
          : '<strong>[Automated Pre-Filter] Under-MOQ Inquiry (&lt;500 pcs)</strong><br>IMT-VINA focuses on serial mass production (1,000+ pcs) or corporate batches (100+ sets). If this is a new tooling project, please select the expected annual volume.');
      return;
    }

    const trackNames = {
      '1A': 'Track 1-A (Global Tool Transfer / OEM)',
      '1B': 'Track 1-B (Northern Vietnam FDI Precision Parts)',
      '2': 'Track 2 (Industrial Park Corporate Gift 100–5,000 sets)'
    };
    const brief = [
      '=== IMT-VINA QUALIFIED RFQ 1-PAGE BRIEF (24h SLA) ===',
      `Company      : ${company}`,
      `Email        : ${email}${isFree ? '  [Note: Personal Email — Verify Corporate Identity]' : '  [Corporate Domain Verified]'}`,
      `Track        : ${trackNames[track] || track}`,
      `Volume / MOQ : ${moq}`,
      `Target Resin : ${resin || 'TBD (SK Ecozen / PP / ABS / PC)'}`,
      `24h NDA Req  : ${nda ? 'YES — Issue Mutual NDA within 24h' : 'Standard Inquiry'}`,
      `Project Note : ${note || '-'}`,
      'Next Action  : Route to IMT-VINA Engineering (48-72h DFM) / HR Sales Desk'
    ].join('\n');

    fb.className = 'rfq-msg ok';
    fb.style.display = 'block';
    const warnLine = isFree
      ? (lang === 'kr' ? '<div style="color:#fde68a;margin-bottom:10px;">※ 개인 메일 감지: 법인 도메인 메일로 회신 확인 후 STP/IGS 도면 NDA를 체결합니다.</div>'
         : '<div style="color:#fde68a;margin-bottom:10px;">Note: Free email detected. Corporate domain verification is required prior to 3D CAD NDA exchange.</div>')
      : '';
    const okHead = lang === 'kr'
      ? '<strong>[1차 자동 필터 통과!] 24시간 NDA · 48~72시간 DFM 접수 완료</strong>'
      : (lang === 'vn' ? '<strong>[Đạt sàng lọc RFQ!] Đã tạo hồ sơ chuyển kỹ sư DFM 48–72h</strong>'
         : '<strong>[Qualified RFQ Passed!] 24h NDA &amp; 48–72h DFM Brief Generated</strong>');

    fb.innerHTML = `${okHead}${warnLine}
      <div class="rfq-brief" id="generated-brief">${brief}</div>
      <div style="margin-top:16px;display:flex;gap:14px;flex-wrap:wrap;">
        <button type="button" class="btn-primary" style="padding:13px 24px;font-size:17.5px;" onclick="copyBrief()">${lang === 'kr' ? '1장 브리프 복사' : 'Copy RFQ Brief'}</button>
        <a class="btn-outline" style="padding:12px 22px;font-size:17.5px;" href="mailto:rfq@imt-vina.com?subject=${encodeURIComponent('[RFQ] ' + company + ' - ' + track)}&body=${encodeURIComponent(brief)}">${lang === 'kr' ? '이메일로 바로 보내기' : 'Send via Email'}</a>
      </div>`;
  };

  window.copyOfficialAddress = function () {
    const addr = 'IMT-VINA Lot CN-16, Van Trung Industrial Zone, Nenh Ward, Bac Ninh City, Viet Nam (Postal Code: 26169)';
    navigator.clipboard?.writeText(addr).then(() => alert('박닌 본공장 공식 영문주소 + 우편번호(26169)가 복사되었습니다!'));
  };

  window.copyBrief = function () {
    const el = document.getElementById('generated-brief');
    if (!el) return;
    navigator.clipboard?.writeText(el.textContent).then(() => alert('RFQ 브리프가 복사되었습니다!'));
  };

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeZoom(); closeDossier(); }
  });

  document.addEventListener('DOMContentLoaded', () => {
    applyB2BLang(getInitLang());
    try {
      if (localStorage.getItem(FONT_KEY) === '1') applyFontScale(true);
    } catch (_) {}
  });
})();
