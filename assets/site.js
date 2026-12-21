/* ==========================================================================
   obaya.co.kr — 비밀의 문(21탭) → 동굴 문 열림 → My Library 홈페이지
   ========================================================================== */
(function () {
  'use strict';

  /* 'devnote'(개발자 노트)는 내부 아카이브 — 추후 일반 공개할 때 이 라우트만 별도 잠금 예정.
     ([data-internal="true"] 가 붙은 탭·섹션만 잠그면 된다.) */
  var ROUTES = ['about', 'tutorial', 'manual', 'qna', 'bug', 'devnote'];
  var TITLES = {
    about: '어플소개',
    tutorial: '튜토리얼',
    manual: '매뉴얼',
    qna: 'QnA',
    bug: '버그리포트',
    devnote: '개발자 노트'
  };
  var COVER_TITLE = 'OBAYA · obaya.co.kr';
  var SECRET_CLICKS = 21;
  var PRELOAD_AT = 12;
  /* cave-door.gif = 32 frames x 80ms = 2560ms */
  var GIF_MS = 2560;

  var cover = document.getElementById('cover');
  var app = document.getElementById('app');
  var overlay = document.getElementById('caveOverlay');
  var caveGif = document.getElementById('caveGif');
  var trigger = document.getElementById('secretTrigger');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  var toast = document.getElementById('toast');

  var clicks = 0;
  var opening = false;
  var preloaded = false;
  var currentRoute = null;

  function isAppOn() { return document.body.classList.contains('app-on'); }

  function parseRoute() {
    var h = (location.hash || '').replace(/^#\/?/, '').split('?')[0];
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
    document.title = TITLES[route] + ' · OBAYA My Library';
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
     첫 화면: 21번 탭 → 동굴 벽문 GIF → 본 홈페이지
     ------------------------------------------------------------------ */
  function preloadCaveGif() {
    if (preloaded) return;
    preloaded = true;
    var img = new Image();
    img.src = 'assets/cave-door.gif';
  }

  function startOpening() {
    if (opening) return;
    opening = true;
    document.body.classList.add('locked');
    overlay.hidden = false;
    /* 새로 src를 지정해 첫 프레임부터 재생되게 한다 (미리 받아 둔 캐시 사용) */
    caveGif.src = 'assets/cave-door.gif';
    window.requestAnimationFrame(function () {
      overlay.classList.add('show');
    });

    window.setTimeout(function () {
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
      }, 560);
    }, GIF_MS);
  }

  trigger.addEventListener('click', function () {
    if (opening) return;
    clicks += 1;
    if (clicks === PRELOAD_AT) preloadCaveGif();
    if (clicks >= SECRET_CLICKS) startOpening();
  });

  /* ------------------------------------------------------------------
     라우팅 (#/about #/tutorial #/manual #/qna #/bug #/devnote)
     ------------------------------------------------------------------ */
  function handleHash() {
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

  /* 매뉴얼 목차 — 해시 라우팅과 충돌하지 않게 버튼으로 스크롤 */
  Array.prototype.slice.call(document.querySelectorAll('[data-scroll]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var el = document.getElementById(btn.getAttribute('data-scroll'));
      if (!el) return;
      var smooth = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    });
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

  /* 초기 상태 */
  refreshPreview();

  var initial = parseRoute();
  if (initial) {
    openApp(initial);
  } else {
    document.body.classList.add('locked');
  }
})();
