/* ==========================================================================
   obaya.co.kr — 비밀의 문(OBAYA의 두 A 글자 · KST 날짜 연동) → 동굴 문 열림 → My Library 홈페이지
   - 첫 번째 A : 한국시간(Asia/Seoul) 이번 달(1~12) 횟수만큼
   - 두 번째 A : 한국시간(Asia/Seoul) 오늘 날짜(1~31) 횟수만큼  (월 → 일 순서 고정)
   - 문을 통과한 탭에만 sessionStorage 'obaya_gate_open' = '1' 을 남겨,
     같은 탭의 새로고침 · 페이지 이동만 허용하고 해시 주소 직접 접근은 막는다.
   - 상단 로고(OBAYA · My Library)를 누르면 공사중 화면으로 돌아가 다시 잠근다.
   ========================================================================== */
(function () {
  'use strict';

  /* 'updates'(업데이트 소식) — 버전별 릴리즈 노트. 예전 주소 #/devnote 도 같은 페이지로 안내한다. */
  var ROUTES = ['about', 'tutorial', 'manual', 'qna', 'bug', 'updates'];
  var TITLES = {
    about: '어플소개',
    tutorial: '튜토리얼',
    manual: '매뉴얼',
    qna: 'QnA',
    bug: '버그리포트',
    updates: '업데이트 소식'
  };
  var COVER_TITLE = 'OBAYA · obaya.co.kr';
  var GATE_KEY = 'obaya_gate_open';
  var DOOR_GIF = 'assets/cave-door.gif';
  var DOOR_SOUND = 'assets/cave-door-sesame.mp3';
  /* cave-door.gif = 32 frames x 80ms = 2560ms */
  var GIF_MS = 2560;

  var cover = document.getElementById('cover');
  var app = document.getElementById('app');
  var overlay = document.getElementById('caveOverlay');
  var caveGif = document.getElementById('caveGif');
  var coverH1 = cover.querySelector('h1');
  var brand = document.querySelector('.brand');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  var toast = document.getElementById('toast');

  var opening = false;
  var preloaded = false;
  var currentRoute = null;

  /* 비밀의 문 진행 상태 — 화면에 어떤 표시도 하지 않는다 */
  var doorPhase = 'month';
  var monthTaps = 0;
  var dayTaps = 0;

  function isAppOn() { return document.body.classList.contains('app-on'); }

  /* ------------------------------------------------------------------
     통과 기록 (같은 탭에서만 · sessionStorage)
     ------------------------------------------------------------------ */
  function gateIsOpen() {
    try { return window.sessionStorage.getItem(GATE_KEY) === '1'; } catch (e) { return false; }
  }
  function rememberGateOpen() {
    try { window.sessionStorage.setItem(GATE_KEY, '1'); } catch (e) {}
  }
  function forgetGate() {
    try { window.sessionStorage.removeItem(GATE_KEY); } catch (e) {}
  }
  function stripHash() {
    if (location.href.indexOf('#') === -1) return;
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {
      try { location.hash = ''; } catch (e2) {}
    }
  }

  function parseRoute() {
    var h = (location.hash || '').replace(/^#\/?/, '').split('?')[0];
    if (h === 'devnote') h = 'updates'; /* 옛 주소 호환 */
    return ROUTES.indexOf(h) !== -1 ? h : null;
  }

  function showPage(route, opts) {
    opts = opts || {};
    currentRoute = route;
    pages.forEach(function (p) {
      var on = p.getAttribute('data-route') === route;
      p.classList.toggle('active', on);
      p.hidden = !on;
    });
    tabs.forEach(function (t) {
      if (t.getAttribute('data-route') === route) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });
    /* 폰처럼 탭 줄이 가로 스크롤되는 화면에서도 지금 페이지 탭이 보이게 (탭 줄만 움직임) */
    var tabsEl = document.querySelector('.tabs');
    var curTab = tabsEl && tabsEl.querySelector('.tab[data-route="' + route + '"]');
    if (tabsEl && curTab) {
      var tr = tabsEl.getBoundingClientRect();
      var cr = curTab.getBoundingClientRect();
      if (cr.left < tr.left + 4) tabsEl.scrollLeft += cr.left - tr.left - 4;
      else if (cr.right > tr.right - 4) tabsEl.scrollLeft += cr.right - tr.right + 4;
    }
    document.title = ((window.obayaI18n && window.obayaI18n.pageTitle) ? window.obayaI18n.pageTitle(route) : TITLES[route]) + ' · OBAYA My Library';
    if (!opts.noScroll) window.scrollTo(0, 0);
    if (opts.focus) {
      var sec = document.getElementById('page-' + route);
      if (sec && typeof sec.focus === 'function') {
        try { sec.focus({ preventScroll: true }); } catch (e) { sec.focus(); }
      }
    }
  }

  function openApp(route) {
    document.body.classList.add('app-on');
    document.body.classList.remove('locked');
    cover.setAttribute('aria-hidden', 'true');
    app.removeAttribute('aria-hidden');
    caveGif.removeAttribute('src');
    showPage(route || 'about', { noScroll: false });
  }

  /* ------------------------------------------------------------------
     비밀의 문 — OBAYA의 두 A 글자 (한국시간 KST 기준 · 월 → 일 순서 고정)
     ------------------------------------------------------------------ */
  function kstDate() {
    /* UTC+9 = Asia/Seoul (서머타임 없음) */
    var d = new Date(Date.now() + 9 * 3600 * 1000);
    return { month: d.getUTCMonth() + 1, day: d.getUTCDate() };
  }

  function resetDoor() {
    doorPhase = 'month';
    monthTaps = 0;
    dayTaps = 0;
  }

  /* OBAYA의 글자별 상자 — 텍스트를 쪼개지 않아야 커닝(kerning)과 그라디언트가 그대로다.
     Range로 글자마다 위치를 재어 "첫 A(2번째 글자)"와 "두 번째 A(4번째 글자)"를 찾는다. */
  function charBoxes() {
    if (!coverH1 || !coverH1.firstChild || coverH1.firstChild.nodeType !== 3) return null;
    var node = coverH1.firstChild;
    var text = node.nodeValue || '';
    if (text !== 'OBAYA') return null;
    var range = document.createRange();
    var out = [];
    for (var i = 0; i < text.length; i++) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      var b = range.getBoundingClientRect();
      out.push({ c: (b.left + b.right) / 2, l: b.left, r: b.right, t: b.top, b: b.bottom });
    }
    return out;
  }

  /* 누른 좌표가 두 A 중 어느 글자인지 — 글자 상자 + 좌우로는 이웃 글자 중심의 절반까지,
     위아래로는 0.08em 만 넓힌다(배지 · 구분선은 침범하지 않는다). 아니면 null → 초기화 */
  function doorAt(x, y) {
    var box = charBoxes();
    if (!box || box.length !== 5) return null;
    var fs = parseFloat(window.getComputedStyle(coverH1).fontSize) || 16;
    var pad = fs * 0.08;
    var m = box[2];
    var d = box[4];
    if (y < m.t - pad || y > m.b + pad) return null;
    var afterB = (box[1].c + m.c) / 2;
    var afterM = (m.c + box[3].c) / 2;
    if (x >= afterB && x < afterM) return 'month';
    var afterY = (box[3].c + d.c) / 2;
    if (x >= afterY && x <= d.r + pad) return 'day';
    return null;
  }

  function tapMonthA() {
    if (opening) return;
    if (doorPhase !== 'month') { resetDoor(); return; }
    monthTaps += 1;
    if (monthTaps > kstDate().month) { resetDoor(); return; }
    if (monthTaps === kstDate().month) {
      /* 이번 달 횟수를 채웠다 → 이제 두 번째 A(오늘 날짜) 차례 */
      doorPhase = 'day';
      dayTaps = 0;
      preloadCaveGif();
    }
  }

  function tapDayA() {
    if (opening) return;
    if (doorPhase !== 'day') { resetDoor(); return; }
    dayTaps += 1;
    if (dayTaps > kstDate().day) { resetDoor(); return; }
    if (dayTaps === kstDate().day) startOpening();
  }

  /* 첫 화면 어디를 누르든 좌표로 판별: 두 A 글자 영역이면 그 A, 그 밖(O · B · Y · 구분선 ·
     배지 · 글자 사이 빈칸 · 배경)이면 조용히 처음부터 */
  cover.addEventListener('click', function (e) {
    if (opening) return;
    var which = doorAt(e.clientX, e.clientY);
    if (which === 'month') tapMonthA();
    else if (which === 'day') tapDayA();
    else resetDoor();
  });

  /* ------------------------------------------------------------------
     동굴 문 열림 → 본 홈페이지
     ------------------------------------------------------------------ */
  function preloadCaveGif() {
    if (preloaded) return;
    preloaded = true;
    var img = new Image();
    img.src = DOOR_GIF;
    /* 문소리도 미리 받아 둔다 (재생은 마지막 A 탭의 제스처 안에서) */
    try { var a = new Audio(DOOR_SOUND); a.preload = 'auto'; } catch (e) {}
  }

  /* 마지막 A2 탭의 클릭 핸들러(사용자 제스처) 안에서 바로 호출 → 자동재생 차단을 피한다 */
  function playDoorSound() {
    try {
      var sfx = new Audio(DOOR_SOUND);
      sfx.volume = 0.15;
      var pr = sfx.play();
      if (pr && typeof pr.catch === 'function') pr.catch(function () {});
    } catch (e) {}
  }

  function startOpening() {
    if (opening) return;
    opening = true;
    playDoorSound();
    document.body.classList.add('locked');
    overlay.hidden = false;
    /* 새로 src를 지정해 첫 프레임부터 재생되게 한다 (미리 받아 둔 캐시 사용) */
    caveGif.src = DOOR_GIF;
    window.requestAnimationFrame(function () {
      overlay.classList.add('show');
    });

    window.setTimeout(function () {
      /* 문 통과 완료 — 이 탭에서만 열린 상태로 기억 */
      rememberGateOpen();
      /* GIF가 끝나면 오버레이를 페이드아웃하며 본 페이지를 그 아래에 띄운다 */
      overlay.classList.add('fade-out');
      document.body.classList.add('app-on');
      document.body.classList.remove('locked');
      cover.setAttribute('aria-hidden', 'true');
      app.removeAttribute('aria-hidden');
      try { history.replaceState(null, '', '#/about'); } catch (e) { location.hash = '#/about'; }
      showPage('about', { noScroll: true });

      window.setTimeout(function () {
        overlay.hidden = true;
        overlay.classList.remove('show', 'fade-out');
        caveGif.removeAttribute('src');
        window.scrollTo(0, 0);
        opening = false;
        resetDoor();
      }, 560);
    }, GIF_MS);
  }

  /* ------------------------------------------------------------------
     로고 클릭 → 공사중 화면으로 돌아가 다시 잠금
     ------------------------------------------------------------------ */
  function lockGate() {
    forgetGate();
    resetDoor();
    opening = false;
    overlay.hidden = true;
    overlay.classList.remove('show', 'fade-out');
    if (caveGif.getAttribute('src')) caveGif.removeAttribute('src');
    document.body.classList.remove('app-on');
    document.body.classList.add('locked');
    cover.removeAttribute('aria-hidden');
    app.setAttribute('aria-hidden', 'true');
    currentRoute = null;
    stripHash();
    document.title = COVER_TITLE;
    if (toast) toast.classList.remove('show');
    window.clearTimeout(toastTimer);
    window.scrollTo(0, 0);
  }

  if (brand) {
    brand.addEventListener('click', function (e) {
      if (!isAppOn()) return;
      e.preventDefault();
      lockGate();
    });
  }

  /* ------------------------------------------------------------------
     라우팅 (#/about #/tutorial #/manual #/qna #/bug #/updates)
     ------------------------------------------------------------------ */
  function handleHash() {
    if (!gateIsOpen()) {
      /* 비밀의 문을 통과하지 않은 탭에서는 어떤 해시 주소로도 들어올 수 없다 */
      if (isAppOn()) { lockGate(); return; }
      stripHash();
      return;
    }
    var route = parseRoute();
    if (!route) return;
    if (!isAppOn()) openApp(route);
    else showPage(route, { focus: true });
  }

  window.addEventListener('hashchange', handleHash);

  tabs.forEach(function (t) {
    t.addEventListener('click', function (e) {
      var route = t.getAttribute('data-route');
      if (isAppOn() && route === currentRoute) {
        e.preventDefault();
        showPage(route, { focus: true });
      }
      /* 다른 페이지면 기본 동작(#/route)이 hashchange를 일으킨다 */
    });
  });

  /* 맨 위로 */
  Array.prototype.slice.call(document.querySelectorAll('[data-top]')).forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var smooth = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    });
  });

  /* 매뉴얼 목차 — 해시 라우팅과 충돌하지 않게 버튼으로 스크롤
     (언어 전환 때 본문이 다시 그려지므로 문서 단위 위임으로 처리) */
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-scroll]') : null;
    if (!btn) return;
    var el = document.getElementById(btn.getAttribute('data-scroll'));
    if (!el) return;
    var smooth = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  });

  /* 사이트 언어가 바뀌면 지금 페이지 제목도 함께 바뀐다 */
  window.addEventListener('obaya:langchange', function () {
    if (currentRoute) {
      document.title = ((window.obayaI18n && window.obayaI18n.pageTitle) ? window.obayaI18n.pageTitle(currentRoute) : TITLES[currentRoute]) + ' · OBAYA My Library';
    }
  });

  /* ------------------------------------------------------------------
     토스트
     ------------------------------------------------------------------ */
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 2800);
  }

  /* ------------------------------------------------------------------
     버그리포트 (정적 페이지 — 실제 전송 없음)
     ------------------------------------------------------------------ */
  var brType = document.getElementById('brType');
  var brWhere = document.getElementById('brWhere');
  var brDevice = document.getElementById('brDevice');
  var brTitle = document.getElementById('brTitle');
  var brBody = document.getElementById('brBody');
  var brEmail = document.getElementById('brEmail');
  var brPreview = document.getElementById('brPreview');
  var brMsg = document.getElementById('brMsg');
  var brSend = document.getElementById('brSend');
  var brCopy = document.getElementById('brCopy');
  var brIssue = document.getElementById('brIssue');

  var TYPE_LABEL = { bug: '버그 신고', idea: '아이디어·제안', q: '질문' };
  var MAIL_TO = 'support@obaya.co.kr';
  var ISSUE_BASE = 'https://github.com/obayam/obayam.github.io/issues/new';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function buildReport() {
    var type = brType.value;
    var typeLabel = TYPE_LABEL[type] || '문의';
    var title = brTitle.value.trim();
    var body = brBody.value.trim();
    var where = brWhere.value.trim();
    var device = brDevice.value.trim();
    var email = brEmail.value.trim();
    var subject = '[My Library ' + typeLabel + '] ' + (title || '(제목 없음)');
    var lines = [
      '유형: ' + typeLabel,
      '제목: ' + (title || '(제목 없음)')
    ];
    if (where) lines.push('어디서: ' + where);
    if (device) lines.push('기기·화면: ' + device);
    if (email) lines.push('답장 받을 이메일: ' + email);
    lines.push('');
    lines.push('내용:');
    lines.push(body || '(내용 없음)');
    lines.push('');
    lines.push('받는 곳: ' + MAIL_TO);
    lines.push('— obaya.co.kr 버그리포트 페이지에서 보냄');
    return {
      subject: subject,
      text: lines.join('\n'),
      title: title,
      body: body,
      email: email
    };
  }

  function refreshPreview() {
    var r = buildReport();
    brPreview.textContent = r.text;
    brSend.setAttribute('href', 'mailto:' + MAIL_TO + '?subject=' + encodeURIComponent(r.subject) + '&body=' + encodeURIComponent(r.text));
    if (r.title || r.body) {
      brIssue.setAttribute('href', ISSUE_BASE + '?title=' + encodeURIComponent(r.subject) + '&body=' + encodeURIComponent(r.text + '\n\n이 이슈는 obaya.co.kr 버그리포트 페이지에서 열렸습니다.'));
    } else {
      brIssue.setAttribute('href', ISSUE_BASE);
    }
    return r;
  }

  function setFormMsg(text, ok) {
    brMsg.textContent = text || '';
    brMsg.classList.toggle('ok', !!ok);
  }

  function validateReport(r, focusIt) {
    var firstBad = null;
    var emailBad = !!r.email && !EMAIL_RE.test(r.email);
    brTitle.classList.toggle('bad', !r.title);
    brBody.classList.toggle('bad', !r.body);
    brEmail.classList.toggle('bad', emailBad);
    if (!r.title) firstBad = brTitle;
    if (!r.body) { if (!firstBad) firstBad = brBody; }
    if (firstBad) {
      setFormMsg('제목과 자세한 내용을 적어 주세요.', false);
      if (focusIt) firstBad.focus();
      return false;
    }
    if (emailBad) {
      setFormMsg('답장 받을 이메일 주소 형식을 확인해 주세요.', false);
      if (focusIt) brEmail.focus();
      return false;
    }
    return true;
  }

  [brType, brWhere, brDevice, brTitle, brBody, brEmail].forEach(function (el) {
    var ev = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(ev, function () {
      el.classList.remove('bad');
      if (brMsg.textContent) setFormMsg('', true);
      refreshPreview();
    });
  });

  brSend.addEventListener('click', function (e) {
    var r = refreshPreview();
    if (!validateReport(r, true)) {
      e.preventDefault();
      return;
    }
    setFormMsg('메일 앱이 열립니다. 메일 앱이 없다면 [내용 복사]를 눌러 support@obaya.co.kr로 보내 주세요.', true);
  });

  brIssue.addEventListener('click', function (e) {
    var r = refreshPreview();
    if (!validateReport(r, true)) {
      e.preventDefault();
      return;
    }
    setFormMsg('새 탭에서 GitHub 이슈 작성 창이 열립니다. GitHub 로그인이 필요해요.', true);
  });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  brCopy.addEventListener('click', function () {
    var r = refreshPreview();
    copyText(r.text).then(function (ok) {
      if (ok) {
        setFormMsg('내용을 복사했어요. 메일에 붙여넣거나 GitHub 이슈에 붙여넣어 주세요.', true);
        showToast('📋 내용을 복사했어요');
      } else {
        setFormMsg('복사에 실패했어요. 미리보기 내용을 길게 눌러 직접 복사해 주세요.', false);
      }
    });
  });

  /* ------------------------------------------------------------------
     공사중 화면 — 은은한 방문 수 (GoatCounter 공개 카운터)
     - 사이트 설정에서 '방문자 수 표시 허용(Allow adding visitor counts)'을
       켠 경우에만 200 + { count } 응답 → '방문 1,234' 로 조용히 표시
     - 아직 꺼져 있으면 403(또는 네트워크·CORS 오류) → JS 오류 없이 hidden 유지,
       화면에는 아무것도 보이지 않음 (브라우저 개발자 도구에만 차단된 요청 기록)
     ------------------------------------------------------------------ */
  function loadCoverVisits() {
    var el = document.getElementById('coverVisits');
    if (!el || typeof window.fetch !== 'function') return;
    var ctrl = typeof window.AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);
    function finish() { clearTimeout(timer); }
    fetch('https://obaya.goatcounter.com/counter/TOTAL.json', ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (res) {
        if (!res.ok) return null; /* 403: 공개 카운터 아직 꺼짐 → 표시하지 않음 */
        return res.json();
      })
      .then(function (data) {
        finish();
        if (!data || data.count == null) return;
        /* GoatCounter는 "1,234" 처럼 천 단위 구분이 들어간 문자열로 준다 → 그대로 사용 */
        var n = String(data.count).replace(/\s+/g, ' ').trim();
        if (!n || !/^[0-9][0-9,.\u00a0 ]*$/.test(n)) return;
        el.textContent = 'VISITORS · ' + n;
        el.hidden = false;
      })
      .catch(function () { finish(); /* 조용히 hidden 유지 */ });
  }

  /* ------------------------------------------------------------------
     법적 고지 링크(개인정보처리방침 · 이용약관)
     - 지금 언어에 맞춰 주소 해시(#ko/#en/#ja/#zh)와 글자를 함께 바꾼다
     - 사이트 언어는 <html lang="..."> 를 따른다 (jp → ja 로 맞춤)
     ------------------------------------------------------------------ */
  var LEGAL_LABELS = {
    ko: { privacy: '개인정보처리방침', terms: '이용약관' },
    en: { privacy: 'Privacy Policy', terms: 'Terms of Service' },
    ja: { privacy: 'プライバシーポリシー', terms: '利用規約' },
    zh: { privacy: '隐私政策', terms: '使用条款' }
  };
  function legalLang(raw) {
    var s = String(raw || '').toLowerCase();
    if (s.indexOf('zh') === 0) return 'zh';
    if (s === 'jp' || s.indexOf('ja') === 0) return 'ja';
    if (s.indexOf('en') === 0) return 'en';
    if (s.indexOf('ko') === 0) return 'ko';
    return 'ko';
  }
  function applyLegalLinks() {
    var lang = legalLang(document.documentElement.getAttribute('lang') || 'ko');
    var links = document.querySelectorAll('a[data-legal]');
    for (var i = 0; i < links.length; i++) {
      var kind = links[i].getAttribute('data-legal');
      var label = LEGAL_LABELS[lang] && LEGAL_LABELS[lang][kind];
      if (!label) continue;
      links[i].setAttribute('href', '/legal/' + kind + '.html#' + lang);
      links[i].textContent = label;
    }
  }

  /* 초기 상태 */
  refreshPreview();
  loadCoverVisits();
  applyLegalLinks();
  /* <html lang> 이 바뀌면(사이트 언어 전환) 법적 고지 링크도 바로 따라 바뀐다 */
  if (window.MutationObserver) {
    new MutationObserver(applyLegalLinks).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (gateIsOpen()) {
    /* 이 탭에서 이미 문을 통과했다 → 새로고침 · 주소 이동에도 그대로 열린다 */
    var startRoute = parseRoute();
    if (!startRoute) {
      startRoute = 'about';
      try { history.replaceState(null, '', location.pathname + location.search + '#/about'); } catch (e) {}
    }
    openApp(startRoute);
  } else {
    /* 해시 주소(#/about · #/updates 등)로 직접 들어와도 공사중 화면을 지키고 해시를 조용히 지운다 */
    stripHash();
    document.body.classList.add('locked');
  }
})();

/* ==========================================================================
   v1.0.10 (2027-01-02) — 튜토리얼·매뉴얼 영상의 언어별 소스·자막 자동 전환
   - KO: 기존 한국어 영상(t*.mp4, 화면 자막 포함) — 자막 트랙 없음
   - EN / JA / ZH: 영어 UI 클린 영상(t*_en.mp4) + 해당 언어 .vtt 트랙을
     default · showing 으로 자동 활성화한다.
   - i18n.js 가 페이지 .wrap 의 innerHTML 을 갈아 끼운 뒤(obaya:langchange)와
     첫 로드 · 해시 라우팅(튜토리얼/매뉴얼) 때마다 새 <video> 에 다시 적용한다.
   ========================================================================== */
(function () {
  'use strict';

  var SLUG = {
    t1: 't1_backup_restore',
    t2: 't2_search_filter',
    t3: 't3_add_edit',
    t4: 't4_series',
    t5: 't5_lang_views'
  };
  var SUB_LABEL = { en: 'English', ja: '日本語', zh: '中文' };
  var SUB_SRCLANG = { en: 'en', ja: 'ja', zh: 'zh' };

  function siteLang() {
    var raw = String(document.documentElement.getAttribute('lang') || 'ko').toLowerCase();
    if (raw.indexOf('zh') === 0) return 'zh';
    if (raw === 'jp' || raw.indexOf('ja') === 0) return 'ja';
    if (raw.indexOf('en') === 0) return 'en';
    return 'ko';
  }

  function setShowing(video) {
    var tracks = video.textTracks;
    for (var i = 0; i < tracks.length; i++) {
      tracks[i].mode = (i === tracks.length - 1) ? 'showing' : 'disabled';
    }
  }

  /* 해당 언어 트랙 하나만 남기고 정리 — 새로 만들었거나 값을 바꿨으면 true */
  function ensureTrack(video, lang) {
    var vid = video.getAttribute('data-vid');
    var wantSrc = 'assets/videos/subtitles/' + vid + '_' + lang + '.vtt';
    var tracks = video.querySelectorAll('track');
    var keep = null, changed = false;
    for (var i = 0; i < tracks.length; i++) {
      var t = tracks[i];
      if (!keep && (t.getAttribute('src') === wantSrc || t.getAttribute('srclang') === SUB_SRCLANG[lang])) keep = t;
      else if (t.parentNode) { t.parentNode.removeChild(t); changed = true; }
    }
    if (!keep) {
      keep = document.createElement('track');
      keep.setAttribute('kind', 'subtitles');
      video.appendChild(keep);
      changed = true;
    }
    if (keep.getAttribute('src') !== wantSrc) { keep.setAttribute('src', wantSrc); changed = true; }
    if (keep.getAttribute('srclang') !== SUB_SRCLANG[lang]) { keep.setAttribute('srclang', SUB_SRCLANG[lang]); changed = true; }
    if (keep.getAttribute('label') !== SUB_LABEL[lang]) { keep.setAttribute('label', SUB_LABEL[lang]); changed = true; }
    if (keep.getAttribute('kind') !== 'subtitles') { keep.setAttribute('kind', 'subtitles'); changed = true; }
    keep.default = true;
    return changed;
  }

  function applyVideoLang() {
    var lang = siteLang();
    var vids = document.querySelectorAll('#page-tutorial .video-card video, #page-manual .manual-video video');
    for (var i = 0; i < vids.length; i++) {
      var video = vids[i];
      var vid = video.getAttribute('data-vid');
      if (!vid || !SLUG[vid]) continue;
      var slug = SLUG[vid];
      var srcEl = video.querySelector('source');
      var tracks = video.querySelectorAll('track');
      if (lang === 'ko') {
        /* 한국어 영상은 화면 자막이 박혀 있고 CC 트랙이 없다 — 남아 있으면 정리 */
        var removed = false;
        for (var k = tracks.length - 1; k >= 0; k--) {
          if (tracks[k].parentNode) { tracks[k].parentNode.removeChild(tracks[k]); removed = true; }
        }
        if (srcEl && srcEl.getAttribute('src') !== 'assets/videos/' + slug + '.mp4') {
          srcEl.setAttribute('src', 'assets/videos/' + slug + '.mp4');
          video.setAttribute('poster', 'assets/videos/' + slug + '_poster.jpg');
          removed = true;
        }
        if (removed) video.load();
        continue;
      }
      /* EN / JA / ZH — 영어 UI 클린 영상 + 해당 언어 자막 */
      var changed = false;
      var wantMp4 = 'assets/videos/' + slug + '_en.mp4';
      if (!srcEl) {
        srcEl = document.createElement('source');
        srcEl.setAttribute('type', 'video/mp4');
        video.insertBefore(srcEl, video.firstChild);
        changed = true;
      }
      if (srcEl.getAttribute('src') !== wantMp4) { srcEl.setAttribute('src', wantMp4); changed = true; }
      var wantPoster = 'assets/videos/' + slug + '_en_poster.jpg';
      if (video.getAttribute('poster') !== wantPoster) { video.setAttribute('poster', wantPoster); changed = true; }
      if (ensureTrack(video, lang)) changed = true;
      if (changed) video.load();
      setShowing(video);
      if (!video.__obayaSubs) {
        video.__obayaSubs = true;
        video.addEventListener('loadedmetadata', function () { if (siteLang() !== 'ko') setShowing(this); });
        video.addEventListener('canplay', function () { if (siteLang() !== 'ko') setShowing(this); });
      }
    }
  }

  window.__obayaApplyVideoLang = applyVideoLang;
  window.addEventListener('obaya:langchange', applyVideoLang);
  window.addEventListener('hashchange', function () { window.setTimeout(applyVideoLang, 30); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyVideoLang);
  else applyVideoLang();
})();
