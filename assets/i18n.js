/* ==========================================================================
   obaya.co.kr — 4개국어 (KO / EN / JA / ZH) 전환
   - detectLang()   : navigator.languages[0] || navigator.language 기준
                      ko* → ko, ja* → ja, zh* → zh, 그 밖 → en
   - localStorage 'obaya_lang' 이 있으면 그 언어로 바로 시작
   - 첫 방문(저장값 없음): 비밀의 문이 열려 #app 이 보이기 시작하면
     감지 언어를 미리 강조한 언어 선택 모달을 띄운다 (고르면 저장 + 즉시 적용)
   - 헤더의 KO | EN | JA | ZH 스위처로 언제든 변경 (저장 + 즉시 적용)
   - 고객 화면(헤더 · 어플소개 · 튜토리얼 · 매뉴얼 · QnA · 푸터)만 번역.
     #cover(한국어 + 영어), 버그리포트 · 개발자 노트(한국어 원문)는 그대로.
   - <html lang> 을 바꾸면 site.js 의 MutationObserver 가
     data-legal 링크(/legal/privacy.html#<lang> · /legal/terms.html#<lang>)도 따라 바꾼다.
   ========================================================================== */
(function () {
  'use strict';

  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var STORE_KEY = 'obaya_lang';
  var DATA = window.OBAYA_I18N || {};
  var SECTIONS = ['about', 'tutorial', 'manual', 'qna'];

  /* 한국어 원문은 index.html 의 마크업 그대로 (처음 실행 때 보관해 둔다) */
  var KO_HTML = {};

  var META = {
    ko: {
      brandSub: 'My Library for Book · 마이라이브러리',
      brandAria: 'OBAYA My Library — 어플소개',
      note: '🔒 출시 전 비공개 미리보기',
      tabsAria: '홈페이지 메뉴',
      legalAria: '법적 고지',
      footerCopy: '© 2026 <b>obaya.co.kr</b> · My Library for Book(마이라이브러리) — 출시 전 비공개 미리보기',
      top: '↑ 맨 위로',
      switchAria: '언어 선택',
      koNote: '',
      brAttach: '📎 캡처 사진은 바로 첨부해 주시고, 영상이나 큰 파일은 메일함 용량 제한 때문에 유튜브 일부 공개·클라우드 링크로 보내 주시면 더 빨라요.',
      tabs: { about: '📚 어플소개', tutorial: '🧭 튜토리얼', manual: '📖 매뉴얼', qna: '💬 QnA', bug: '🐞 버그리포트', devnote: '📝 개발자 노트' },
      titles: { about: '어플소개', tutorial: '튜토리얼', manual: '매뉴얼', qna: 'QnA', bug: '버그리포트', devnote: '개발자 노트' },
      picker: { title: '언어를 선택하세요', sub: '보고 싶은 언어로 홈페이지를 볼 수 있어요. 언제든 상단에서 바꿀 수 있어요.', rec: '추천', aria: '언어 선택' }
    },
    en: {
      brandSub: 'My Library for Book · Personal Library',
      brandAria: 'OBAYA My Library — About',
      note: '🔒 Pre-launch preview',
      tabsAria: 'Site menu',
      legalAria: 'Legal',
      footerCopy: '© 2026 <b>obaya.co.kr</b> · My Library for Book — pre-launch private preview',
      top: '↑ Back to top',
      switchAria: 'Language',
      koNote: '<span class="flag flag-kr" role="img" aria-label="한국어"></span> This page is currently in Korean only.',
      brAttach: '📎 Screenshot photos can be attached right away. For videos or large files, our mailbox has a size limit, so sending them as a YouTube unlisted link or a cloud link helps us look into them faster.',
      tabs: { about: '📚 About', tutorial: '🧭 Tutorial', manual: '📖 Manual', qna: '💬 Q&A', bug: '🐞 Bug Report', devnote: '📝 Dev Notes' },
      titles: { about: 'About', tutorial: 'Tutorial', manual: 'Manual', qna: 'Q&A', bug: 'Bug Report', devnote: 'Dev Notes' },
      picker: { title: 'Choose your language', sub: 'Pick the language you’d like to read this site in. You can switch anytime from the header.', rec: 'Suggested', aria: 'Choose language' }
    },
    ja: {
      brandSub: 'My Library for Book · マイライブラリ',
      brandAria: 'OBAYA My Library — アプリ紹介',
      note: '🔒 リリース前プレビュー',
      tabsAria: 'サイトメニュー',
      legalAria: '法的情報',
      footerCopy: '© 2026 <b>obaya.co.kr</b> · My Library for Book（マイライブラリ）— リリース前の非公開プレビュー',
      top: '↑ ページ上部へ',
      switchAria: '言語',
      koNote: '<span class="flag flag-kr" role="img" aria-label="한국어"></span> このページは現在、韓国語のみで提供しています。',
      brAttach: '📎 スクリーンショット写真はそのまま添付してください。動画や大きめのファイルは、メールボックスの容量制限があるため、YouTube の限定公開リンクやクラウドのリンクで送っていただけると、より早く確認できます。',
      tabs: { about: '📚 アプリ紹介', tutorial: '🧭 チュートリアル', manual: '📖 マニュアル', qna: '💬 Q&A', bug: '🐞 バグ報告', devnote: '📝 開発ノート' },
      titles: { about: 'アプリ紹介', tutorial: 'チュートリアル', manual: 'マニュアル', qna: 'Q&A', bug: 'バグ報告', devnote: '開発ノート' },
      picker: { title: '言語を選んでください', sub: 'ホームページを表示する言語をお選びください。ヘッダーからいつでも変更できます。', rec: 'おすすめ', aria: '言語を選択' }
    },
    zh: {
      brandSub: 'My Library for Book · 我的个人书斋',
      brandAria: 'OBAYA My Library — 应用介绍',
      note: '🔒 发布前预览',
      tabsAria: '网站菜单',
      legalAria: '法律信息',
      footerCopy: '© 2026 <b>obaya.co.kr</b> · My Library for Book（我的个人书斋）— 发布前的非公开预览',
      top: '↑ 回到顶部',
      switchAria: '语言',
      koNote: '<span class="flag flag-kr" role="img" aria-label="한국어"></span> 此页面目前仅提供韩语版本。',
      brAttach: '📎 截图照片可以直接作为附件发送。视频或较大的文件，由于邮箱有容量限制，请通过 YouTube 不公开链接或云盘链接发送，这样我们能更快收到并查看。',
      tabs: { about: '📚 应用介绍', tutorial: '🧭 教程', manual: '📖 手册', qna: '💬 问答', bug: '🐞 问题反馈', devnote: '📝 开发者笔记' },
      titles: { about: '应用介绍', tutorial: '教程', manual: '手册', qna: '问答', bug: '问题反馈', devnote: '开发者笔记' },
      picker: { title: '请选择语言', sub: '请选择主页的显示语言，之后可随时在顶部切换。', rec: '推荐', aria: '选择语言' }
    }
  };

  /* ------------------------------------------------------------------
     언어 감지 · 저장
     ------------------------------------------------------------------ */
  function detectLang() {
    var raw = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    var s = String(raw).toLowerCase();
    if (s.indexOf('ko') === 0) return 'ko';
    if (s.indexOf('ja') === 0) return 'ja';
    if (s.indexOf('zh') === 0) return 'zh';
    return 'en';
  }
  function storedLang() {
    try {
      var v = window.localStorage.getItem(STORE_KEY);
      return LANGS.indexOf(v) !== -1 ? v : null;
    } catch (e) { return null; }
  }
  function saveLang(lang) {
    try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }
  function normalize(lang) {
    var s = String(lang || '').toLowerCase();
    if (s === 'jp') return 'ja';
    if (s.indexOf('zh') === 0) return 'zh';
    if (s.indexOf('ja') === 0) return 'ja';
    if (s.indexOf('en') === 0) return 'en';
    if (s.indexOf('ko') === 0) return 'ko';
    return null;
  }

  var current = 'ko';

  /* ------------------------------------------------------------------
     한국어 원문 보관
     ------------------------------------------------------------------ */
  function captureKo() {
    SECTIONS.forEach(function (name) {
      var wrap = document.querySelector('#page-' + name + ' .wrap');
      KO_HTML[name] = wrap ? wrap.innerHTML : '';
    });
  }

  /* ------------------------------------------------------------------
     적용
     ------------------------------------------------------------------ */
  var TABS = ['about', 'tutorial', 'manual', 'qna', 'bug', 'devnote'];

  function applyLang(lang) {
    lang = LANGS.indexOf(lang) !== -1 ? lang : 'en';
    current = lang;
    var t = META[lang];

    document.documentElement.setAttribute('lang', lang);

    /* 헤더 */
    var brand = document.querySelector('.brand');
    if (brand) brand.setAttribute('aria-label', t.brandAria);
    var brandSub = document.querySelector('.brand-text small');
    if (brandSub) brandSub.textContent = t.brandSub;
    var note = document.querySelector('.header-note');
    if (note) note.textContent = t.note;
    var tabsNav = document.querySelector('.tabs');
    if (tabsNav) tabsNav.setAttribute('aria-label', t.tabsAria);
    TABS.forEach(function (route) {
      var tab = document.querySelector('.tab[data-route="' + route + '"]');
      if (tab) tab.textContent = t.tabs[route];
    });

    /* 언어 스위처 상태 */
    var sw = document.querySelector('.lang-switch');
    if (sw) {
      sw.setAttribute('aria-label', t.switchAria);
      var btns = sw.querySelectorAll('button[data-lang]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-lang') === lang ? 'true' : 'false');
      }
    }
    var toggle = document.querySelector('.lang-toggle');
    if (toggle) {
      var code = toggle.querySelector('b');
      if (code) code.textContent = lang.toUpperCase();
      toggle.setAttribute('aria-label', t.switchAria + ' (' + lang.toUpperCase() + ')');
    }

    /* 고객 화면 본문 (어플소개 · 튜토리얼 · 매뉴얼 · QnA) */
    SECTIONS.forEach(function (name) {
      var wrap = document.querySelector('#page-' + name + ' .wrap');
      if (!wrap) return;
      var html = lang === 'ko' ? KO_HTML[name] : (DATA[lang] && typeof DATA[lang][name] === 'string' ? DATA[lang][name] : KO_HTML[name]);
      wrap.innerHTML = html;
    });

    /* 한국어 전용 페이지(버그리포트 · 개발자 노트) 안내 배지 */
    ['bug', 'devnote'].forEach(function (name) {
      var head = document.querySelector('#page-' + name + ' .page-head');
      if (!head) return;
      var old = head.querySelector('.ko-note');
      if (old) old.parentNode.removeChild(old);
      if (lang !== 'ko' && t.koNote) {
        var badge = document.createElement('p');
        badge.className = 'ko-note';
        badge.innerHTML = t.koNote;
        head.insertBefore(badge, head.firstChild);
      }
    });

    /* 버그리포트 첨부 안내 — 이 한 줄만은 보고 있는 언어로 바꿔 준다 (나머지 버그리포트 본문은 한국어 원문) */
    var brAttach = document.getElementById('brAttachNote');
    if (brAttach && t.brAttach) brAttach.textContent = t.brAttach;

    /* 푸터 */
    var copy = document.querySelector('.site-footer .wrap > span');
    if (copy) copy.innerHTML = t.footerCopy;
    var top = document.querySelector('.site-footer .top-link');
    if (top) top.textContent = t.top;
    var legalNav = document.querySelector('.site-footer .legal-links');
    if (legalNav) legalNav.setAttribute('aria-label', t.legalAria);
    /* data-legal 링크(주소 해시 + 글자)는 site.js 의 MutationObserver 가 <html lang> 변화에 맞춰 갱신 */

    /* 페이지 제목 · 다른 스크립트에 알림 */
    try {
      window.dispatchEvent(new CustomEvent('obaya:langchange', { detail: { lang: lang } }));
    } catch (e) {
      var ev = document.createEvent('CustomEvent');
      ev.initCustomEvent('obaya:langchange', false, false, { lang: lang });
      window.dispatchEvent(ev);
    }
  }

  function pageTitle(route) {
    var t = META[current] || META.ko;
    return t.titles[route] || route;
  }

  /* ------------------------------------------------------------------
     첫 방문 언어 선택 모달
     ------------------------------------------------------------------ */
  var picker = document.getElementById('langPicker');
  var pickerOpen = false;
  var pickerShown = false;
  var lastFocus = null;

  function fillPicker(lang) {
    if (!picker) return;
    var m = META[lang].picker;
    var title = picker.querySelector('#lpTitle');
    var sub = picker.querySelector('#lpSub');
    var grid = picker.querySelector('.lp-grid');
    if (title) title.textContent = m.title;
    if (sub) sub.textContent = m.sub;
    if (grid) grid.setAttribute('aria-label', m.aria);
    var btns = picker.querySelectorAll('.lp-btn[data-lang]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-suggested', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      var rec = b.querySelector('.lp-rec');
      if (rec) {
        rec.hidden = !on;
        rec.textContent = on ? '✓ ' + m.rec : '';
      }
    }
  }

  function openPicker() {
    if (!picker || pickerOpen) return;
    var lang = detectLang();
    fillPicker(lang);
    lastFocus = document.activeElement;
    picker.hidden = false;
    pickerOpen = true;
    pickerShown = true;
    document.body.classList.add('lp-open');
    window.requestAnimationFrame(function () { picker.classList.add('show'); });
    var target = picker.querySelector('.lp-btn.is-suggested') || picker.querySelector('.lp-btn');
    if (target) {
      window.setTimeout(function () { try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); } }, 60);
    }
  }

  function closePicker() {
    if (!picker || !pickerOpen) return;
    picker.classList.remove('show');
    pickerOpen = false;
    document.body.classList.remove('lp-open');
    window.setTimeout(function () { if (!pickerOpen) picker.hidden = true; }, 260);
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  if (picker) {
    picker.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.lp-btn[data-lang]') : null;
      if (!btn) return;
      var lang = btn.getAttribute('data-lang');
      saveLang(lang);
      applyLang(lang);
      closePicker();
    });
    /* 첫 선택 전에는 바깥 클릭 · Esc 로 닫히지 않게 한다 (언어를 고르면 닫힌다) */
    picker.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); e.stopPropagation(); }
      if (e.key === 'Tab') {
        var btns = Array.prototype.slice.call(picker.querySelectorAll('.lp-btn[data-lang]'));
        if (!btns.length) return;
        var idx = btns.indexOf(document.activeElement);
        if (e.shiftKey && (idx <= 0)) { e.preventDefault(); btns[btns.length - 1].focus(); }
        else if (!e.shiftKey && (idx === btns.length - 1 || idx === -1)) { e.preventDefault(); btns[0].focus(); }
      }
    });
  }

  /* 본 사이트가 보이기 시작하면(app-on) 저장된 언어가 없을 때만 모달을 띄운다 */
  function onBodyClassChange() {
    if (pickerShown) return;
    if (!document.body.classList.contains('app-on')) return;
    if (storedLang()) return;
    window.setTimeout(function () {
      if (pickerShown) return;
      if (!document.body.classList.contains('app-on')) return;
      if (storedLang()) return;
      openPicker();
    }, 640);
  }

  /* 헤더 스위처 (넓은 화면: KO|EN|JA|ZH 인라인 · 좁은 폰: 🌐 KO ▾ 드롭다운) */
  var switchEl = document.querySelector('.lang-switch');
  var langToggle = document.querySelector('.lang-toggle');
  function setSwitchOpen(open) {
    if (!switchEl) return;
    switchEl.classList.toggle('open', !!open);
    if (langToggle) langToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (switchEl) {
    switchEl.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('button[data-lang]') : null;
      if (!btn) return;
      var lang = btn.getAttribute('data-lang');
      if (LANGS.indexOf(lang) === -1) return;
      saveLang(lang);
      applyLang(lang);
      setSwitchOpen(false);
    });
  }
  if (langToggle && switchEl) {
    langToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setSwitchOpen(!switchEl.classList.contains('open'));
    });
    document.addEventListener('click', function (e) {
      if (!switchEl.classList.contains('open')) return;
      if (switchEl.contains(e.target) || langToggle.contains(e.target)) return;
      setSwitchOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && switchEl.classList.contains('open')) setSwitchOpen(false);
    });
  }

  /* ------------------------------------------------------------------
     초기화
     ------------------------------------------------------------------ */
  captureKo();
  var initial = storedLang() || detectLang();
  applyLang(initial);

  if (document.body.classList.contains('app-on')) {
    onBodyClassChange();
  }
  if (window.MutationObserver) {
    new MutationObserver(onBodyClassChange).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  /* 전체 공개용 인터페이스 */
  window.obayaI18n = {
    detectLang: detectLang,
    normalize: normalize,
    storedLang: storedLang,
    saveLang: saveLang,
    applyLang: applyLang,
    pageTitle: pageTitle,
    openPicker: openPicker,
    closePicker: closePicker,
    lang: function () { return current; }
  };
})();
