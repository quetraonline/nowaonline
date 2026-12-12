(function () {
  'use strict';
  if (window.__nowaLanguageSwitcherLoaded) return;
  window.__nowaLanguageSwitcherLoaded = true;
  const LANGUAGES = [
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' }
  ];
  const STORAGE_KEY = 'nowa_site_language';
  const readCookie = () => {
    const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : '';
  };
  const cookieMatch = readCookie().match(/^\/tr\/(.+)$/);
  let current = localStorage.getItem(STORAGE_KEY) || (cookieMatch ? cookieMatch[1] : '') || 'tr';
  if (!LANGUAGES.some(item => item.code === current)) current = 'tr';
  function writeLanguageCookie(code) {
    const value = code === 'tr' ? '/tr/tr' : '/tr/' + code;
    const age = code === 'tr' ? 0 : 31536000;
    document.cookie = 'googtrans=' + encodeURIComponent(value) + ';path=/;max-age=' + age + ';SameSite=Lax';
    if (location.hostname.endsWith('nowaonlineworld.tv')) {
      document.cookie = 'googtrans=' + encodeURIComponent(value) + ';path=/;domain=.nowaonlineworld.tv;max-age=' + age + ';SameSite=Lax';
    }
  }
  const style = document.createElement('style');
  style.textContent = [
    '.nowa-language-strip{position:relative;z-index:1001;width:100%;min-height:38px;display:flex;align-items:center;border-top:1px solid #ffffff10;border-bottom:1px solid #ffffff12;background:rgba(11,14,20,.96)}',
    '.nowa-language-strip-content{width:min(1160px,calc(100% - 32px));margin:0 auto;display:flex;align-items:center;justify-content:flex-end;padding:5px 0}',
    '.nowa-language-switcher{position:relative;z-index:1002;flex:0 0 auto;margin:0;font:inherit}',
    '.nowa-language-trigger{height:30px;min-width:104px;display:inline-flex;align-items:center;justify-content:space-between;gap:7px;padding:0 9px;border:1px solid #3a414d;border-radius:8px;background:#11151d;color:#f3f4f6;font-size:11px;font-weight:800;line-height:1;cursor:pointer;white-space:nowrap}',
    '.nowa-language-trigger:hover,.nowa-language-trigger[aria-expanded="true"]{border-color:#d9ad57;background:#191b20}',
    '.nowa-language-trigger .nowa-language-flag{font-size:14px;line-height:1}',
    '.nowa-language-chevron{color:#e8b95c;font-size:10px;transition:transform .16s ease}',
    '.nowa-language-trigger[aria-expanded="true"] .nowa-language-chevron{transform:rotate(180deg)}',
    '.nowa-language-menu{position:absolute;top:calc(100% + 7px);left:0;width:216px;max-height:min(390px,70vh);overflow-y:auto;padding:6px;border:1px solid #353b47;border-radius:14px;background:rgba(15,17,23,.98);box-shadow:0 14px 38px #0009;backdrop-filter:blur(16px);display:none}',
    '.nowa-language-menu.is-open{display:block}',
    '.nowa-language-option{width:100%;min-height:39px;display:flex;align-items:center;gap:11px;padding:7px 9px;border:0;border-radius:9px;background:transparent;color:#d5d8df;text-align:left;font:600 13px/1.2 Inter,system-ui,sans-serif;cursor:pointer}',
    '.nowa-language-option:hover,.nowa-language-option[aria-current="true"]{background:#ffffff12;color:#fff}',
    '.nowa-language-option .nowa-language-flag{width:21px;font-size:17px;line-height:1}',
    '.nowa-language-option .nowa-language-check{margin-left:auto;color:#58d68d;font-size:16px;font-weight:900}',
    '#google_translate_element{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important}',
    '.goog-te-banner-frame.skiptranslate,.goog-te-banner-frame{display:none!important}',
    'body{top:0!important}',
    '.goog-te-gadget,.goog-te-gadget-simple{display:none!important}',
    'iframe.goog-te-menu-frame{max-width:95vw!important}',
    '@media(max-width:600px){.nowa-language-strip{min-height:34px}.nowa-language-strip-content{width:calc(100% - 24px);padding:4px 0}.nowa-language-trigger{height:28px;min-width:91px;padding:0 7px;font-size:10px}.nowa-language-menu{width:205px;max-height:65vh;left:auto;right:0}}'
  ].join('');
  document.head.appendChild(style);
  function mount() {
    const infoStrip = document.querySelector('.top-info-strip');
    if (!infoStrip || document.querySelector('.nowa-language-strip')) return;
    const bar = document.createElement('div');
    bar.className = 'nowa-language-strip';
    bar.setAttribute('aria-label', 'Dil seçimi');
    const host = document.createElement('div');
    host.className = 'nowa-language-strip-content';
    const root = document.createElement('div');
    root.className = 'nowa-language-switcher';
    root.innerHTML = '<button class="nowa-language-trigger" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Dil seçimi"><span class="nowa-language-current"></span><span class="nowa-language-chevron" aria-hidden="true">▾</span></button><div class="nowa-language-menu" role="listbox" aria-label="Dil seçimi"></div>';
    host.appendChild(root);
    bar.appendChild(host);
    infoStrip.insertAdjacentElement('afterend', bar);
    const trigger = root.querySelector('.nowa-language-trigger');
    const menu = root.querySelector('.nowa-language-menu');
    function render() {
      const selected = LANGUAGES.find(item => item.code === current) || LANGUAGES[0];
      root.querySelector('.nowa-language-current').innerHTML = '<span class="nowa-language-flag" aria-hidden="true">' + selected.flag + '</span> ' + selected.name;
      trigger.setAttribute('aria-label', 'Dil seçimi: ' + selected.name);
      menu.innerHTML = LANGUAGES.map(item => '<button type="button" class="nowa-language-option" role="option" data-language="' + item.code + '" aria-selected="' + (item.code === current) + '" aria-current="' + (item.code === current) + '"><span class="nowa-language-flag" aria-hidden="true">' + item.flag + '</span><span lang="' + item.code + '">' + item.name + '</span>' + (item.code === current ? '<span class="nowa-language-check" aria-hidden="true">✓</span>' : '') + '</button>').join('');
    }
    function close() {
      menu.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    }
    trigger.addEventListener('click', () => {
      const open = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', event => {
      const option = event.target.closest('[data-language]');
      if (!option) return;
      const next = option.getAttribute('data-language');
      if (!LANGUAGES.some(item => item.code === next)) return;
      close();
      if (next === current) return;
      current = next;
      localStorage.setItem(STORAGE_KEY, current);
      writeLanguageCookie(current);
      render();
      if (next === 'tr') {
        location.reload();
        return;
      }
      const combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = next;
        combo.dispatchEvent(new Event('change', { bubbles: true }));
      } else {
        location.reload();
      }
    });
    document.addEventListener('click', event => { if (!root.contains(event.target)) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); trigger.focus(); } });
    render();
  }
  function initGoogleTranslate() {
    if (document.getElementById('google_translate_element')) return;
    const target = document.createElement('div');
    target.id = 'google_translate_element';
    document.body.appendChild(target);
    window.googleTranslateElementInit = function () {
      if (!window.google || !google.translate || !google.translate.TranslateElement) return;
      new google.translate.TranslateElement({ pageLanguage: 'tr', includedLanguages: 'en,de,es,fr,ja,ko,ru,zh-CN', autoDisplay: false, layout: google.translate.TranslateElement.InlineLayout.SIMPLE }, 'google_translate_element');
      const applySaved = () => {
        if (current === 'tr') return;
        const combo = document.querySelector('.goog-te-combo');
        if (combo && combo.value !== current) {
          combo.value = current;
          combo.dispatchEvent(new Event('change', { bubbles: true }));
        }
      };
      applySaved();
      setTimeout(applySaved, 500);
      setTimeout(applySaved, 1500);
    };
    const script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.onerror = () => console.warn('Nowa dil çeviri servisi yüklenemedi.');
    document.head.appendChild(script);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { mount(); initGoogleTranslate(); }, { once: true });
  } else {
    mount();
    initGoogleTranslate();
  }
  writeLanguageCookie(current);
})();
