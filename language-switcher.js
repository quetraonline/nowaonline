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
  let current = localStorage.getItem(STORAGE_KEY) || 'tr';
  if (!LANGUAGES.some(item => item.code === current)) current = 'tr';
  const DICT = {
    'Ana Sayfa':['Home','Startseite','Inicio','Accueil','ホーム','홈','Главная','首页'],
    'Blog':['Blog','Blog','Blog','Blog','블로그','Блог','博客','博客'],
    'Yayıncı Rehberi':['Streamer Directory','Streamer-Verzeichnis','Directorio de streamers','Annuaire des streamers','配信者一覧','스트리머 디렉터리','Каталог стримеров','主播目录'],
    'Etkinlikler':['Events','Events','Eventos','Événements','イベント','이벤트','События','活动'],
    'Etkinlik Takvimi':['Event Calendar','Eventkalender','Calendario de eventos','Calendrier des événements','イベントカレンダー','이벤트 일정','Календарь событий','活动日历'],
    'Oyunu İndir':['Download Game','Spiel herunterladen','Descargar juego','Télécharger le jeu','ゲームをダウンロード','게임 다운로드','Скачать игру','下载游戏'],
    'İletişim':['Contact','Kontakt','Contacto','Contact','お問い合わせ','문의하기','Контакты','联系'],
    'Gizlilik Politikası':['Privacy Policy','Datenschutzerklärung','Política de privacidad','Politique de confidentialité','プライバシーポリシー','개인정보 처리방침','Политика конфиденциальности','隐私政策'],
    'Kullanım Şartları':['Terms of Use','Nutzungsbedingungen','Términos de uso','Conditions d’utilisation','利用規約','이용약관','Условия использования','使用条款'],
    'Çerez Politikası':['Cookie Policy','Cookie-Richtlinie','Política de cookies','Politique relative aux cookies','Cookieポリシー','쿠키 정책','Политика файлов cookie','Cookie政策'],
    'Çerez tercihleri':['Cookie preferences','Cookie-Einstellungen','Preferencias de cookies','Préférences des cookies','Cookie設定','쿠키 설정','Настройки файлов cookie','Cookie偏好设置'],
    'Şu anda':['Currently','Derzeit','Ahora','En ce moment','現在','현재','Сейчас','当前'],
    'canlı':['live','live','en directo','en direct','ライブ','라이브','в эфире','直播'],
    'Etkinlik':['Event','Event','Evento','Événement','イベント','이벤트','Событие','活动'],
    'Özel Etkinlik':['Special Event','Sonderevent','Evento especial','Événement spécial','特別イベント','특별 이벤트','Особое событие','特别活动'],
    'Duyuru':['Announcement','Ankündigung','Anuncio','Annonce','お知らせ','공지','Объявление','公告'],
    'ŞU ANDA CANLI YAYINCILAR':['STREAMERS LIVE NOW','JETZT LIVE','STREAMERS EN DIRECT','STREAMERS EN DIRECT','現在配信中','현재 라이브 스트리머','СЕЙЧАС В ЭФИРЕ','正在直播的主播'],
    'AYIN EN ÇOK YAYIN YAPANLARI':['TOP STREAMERS OF THE MONTH','STREAMER DES MONATS','STREAMERS DEL MES','STREAMERS DU MOIS','今月の配信ランキング','이달의 최다 방송 스트리머','Самые активные стримеры месяца','本月直播时长最多的主播'],
    'YAKLAŞAN ETKİNLİKLER':['UPCOMING EVENTS','BEVORSTEHENDE EVENTS','PRÓXIMOS EVENTOS','ÉVÉNEMENTS À VENIR','今後のイベント','예정된 이벤트','Предстоящие события','即将举行的活动'],
    'ÖZEL ETKİNLİKLER':['SPECIAL EVENTS','SONDEREVENTS','EVENTOS ESPECIALES','ÉVÉNEMENTS SPÉCIAUX','特別イベント','특별 이벤트','ОСОБЫЕ СОБЫТИЯ','特别活动'],
    'Etkinlikler yükleniyor...':['Loading events...','Events werden geladen...','Cargando eventos...','Chargement des événements...','イベントを読み込み中...','이벤트 불러오는 중...','Загрузка событий...','正在加载活动...'],
    'Yayıncılar yükleniyor...':['Loading streamers...','Streamer werden geladen...','Cargando streamers...','Chargement des streamers...','配信者を読み込み中...','스트리머 불러오는 중...','Загрузка стримеров...','正在加载主播...'],
    'Yükleniyor...':['Loading...','Wird geladen...','Cargando...','Chargement...','読み込み中...','불러오는 중...','Загрузка...','正在加载...'],
    'Tüm platformlar':['All platforms','Alle Plattformen','Todas las plataformas','Toutes les plateformes','すべてのプラットフォーム','모든 플랫폼','Все платформы','所有平台'],
    'Gün seçin':['Select day','Tag auswählen','Seleccionar día','Choisir le jour','曜日を選択','요일 선택','Выберите день','选择日期'],
    'Etkinlik ara...':['Search events...','Events suchen...','Buscar eventos...','Rechercher des événements...','イベントを検索...','이벤트 검색...','Поиск событий...','搜索活动...'],
    'Yenile':['Refresh','Aktualisieren','Actualizar','Actualiser','更新','새로고침','Обновить','刷新'],
    'YAYINCI OL':['BECOME A STREAMER','STREAMER WERDEN','CONVIÉRTETE EN STREAMER','DEVENIR STREAMER','配信者になる','스트리머 되기','СТАТЬ СТРИМЕРОМ','成为主播'],
    'Canlı Yayınları Göster':['Show Live Streams','Live-Streams anzeigen','Mostrar directos','Afficher les lives','ライブ配信を表示','라이브 방송 보기','Показать трансляции','显示直播'],
    'Canlı Yayınlar':['Live Streams','Live-Streams','Directos','Lives','ライブ配信','라이브 방송','Прямые эфиры','直播'],
    'Toplam':['Total','Gesamt','Total','Total','合計','합계','Всего','总计'],
    'Bugün':['Today','Heute','Hoy','Aujourd’hui','今日','오늘','Сегодня','今天'],
    'EN YENİ YOUTUBE VİDEOLARI':['LATEST YOUTUBE VIDEOS','NEUESTE YOUTUBE-VIDEOS','ÚLTIMOS VÍDEOS DE YOUTUBE','DERNIÈRES VIDÉOS YOUTUBE','最新のYouTube動画','최신 YouTube 동영상','ПОСЛЕДНИЕ ВИДЕО YOUTUBE','最新 YouTube 视频'],
    'Son 15 video':['Latest 15 videos','Letzte 15 Videos','Últimos 15 vídeos','15 dernières vidéos','最新15本の動画','최근 동영상 15개','Последние 15 видео','最新15个视频'],
    'Ana siteye dön':['Back to main site','Zur Hauptseite','Volver al sitio principal','Retour au site principal','メインサイトに戻る','메인 사이트로 돌아가기','На главную страницу','返回主站'],
    'Yönetici Paneli':['Admin Panel','Administrationsbereich','Panel de administración','Panneau d’administration','管理パネル','관리자 패널','Панель администратора','管理面板'],
    'Resmi Web Site':['Official Website','Offizielle Website','Sitio web oficial','Site officiel','公式サイト','공식 웹사이트','Официальный сайт','官方网站'],
    'Adınız':['Your name','Ihr Name','Tu nombre','Votre nom','お名前','이름','Ваше имя','您的姓名'],
    'E-posta adresiniz':['Your email address','Ihre E-Mail-Adresse','Tu correo electrónico','Votre adresse e-mail','メールアドレス','이메일 주소','Ваш адрес электронной почты','您的电子邮箱'],
    'Mesajınız':['Your message','Ihre Nachricht','Tu mensaje','Votre message','メッセージ','메시지','Ваше сообщение','您的留言'],
    'Mesajı gönder':['Send message','Nachricht senden','Enviar mensaje','Envoyer le message','メッセージを送信','메시지 보내기','Отправить сообщение','发送消息'],
    'Tümü':['All','Alle','Todos','Tout','すべて','전체','Все','全部'],
    'Henüz yayın yok':['No streams yet','Noch keine Streams','Aún no hay directos','Aucun live pour le moment','まだ配信はありません','아직 방송이 없습니다','Пока нет трансляций','暂无直播'],
    'Not:':['Note:','Hinweis:','Nota:','Remarque :','注意：','참고:','Примечание:','注意：'],
    'Önemli ipucu:':['Important tip:','Wichtiger Tipp:','Consejo importante:','Conseil important :','重要なヒント：','중요 팁:','Важный совет:','重要提示：']
  };
  function normalize(value){return String(value||'').replace(/\\u00a0/g,' ').replace(/\\s+/g,' ').trim();}
  function translate(value){const row=DICT[normalize(value)];return current==='tr'||!row?value:(row[['en','de','es','fr','ja','ko','ru','zh-CN'].indexOf(current)]||value);}
  const originals=new WeakMap();
  function applyTranslations(root){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
    while((node=walker.nextNode())){
      const p=node.parentElement;if(!p||p.closest('script,style,noscript,textarea,code,pre,svg,[contenteditable=true],[data-no-translate],.nowa-language-switcher'))continue;
      if(!originals.has(node))originals.set(node,node.nodeValue);
      const src=originals.get(node),lead=(src.match(/^\\s*/)||[''])[0],tail=(src.match(/\\s*$/)||[''])[0];
      node.nodeValue=lead+translate(src)+tail;
    }
    if(root.querySelectorAll)root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{
      if(el.closest('.nowa-language-switcher,[data-no-translate]'))return;
      ['placeholder','title','aria-label'].forEach(attr=>{if(!el.hasAttribute(attr))return;const marker='data-nowa-original-'+attr;if(!el.hasAttribute(marker))el.setAttribute(marker,el.getAttribute(attr));el.setAttribute(attr,translate(el.getAttribute(marker)));});
    });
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
      render();
      applyTranslations(document.body);
    });
    document.addEventListener('click', event => { if (!root.contains(event.target)) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); trigger.focus(); } });
    render();
  }
  function initNativeTranslations() {
    ['googtrans','googtransopt'].forEach(name=>{document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax';document.cookie=name+'=; Max-Age=0; path=/; domain=.nowaonlineworld.tv; SameSite=Lax';});
    document.querySelectorAll('iframe.goog-te-banner-frame,.goog-te-banner-frame,#google_translate_element').forEach(el=>el.remove());
    document.body.style.top='0px';
    applyTranslations(document.body);
    const observer=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
      if(node.nodeType===Node.TEXT_NODE){const p=node.parentElement;if(p&&!p.closest('.nowa-language-switcher,[data-no-translate]')){if(!originals.has(node))originals.set(node,node.nodeValue);const src=originals.get(node),lead=(src.match(/^\\s*/)||[''])[0],tail=(src.match(/\\s*$/)||[''])[0];node.nodeValue=lead+translate(src)+tail;}}
      else if(node.nodeType===Node.ELEMENT_NODE&&!node.closest('.nowa-language-switcher,[data-no-translate]'))applyTranslations(node);
    })));
    observer.observe(document.body,{childList:true,subtree:true});
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { mount(); initNativeTranslations(); }, { once: true });
  } else {
    mount();
    initGoogleTranslate();
  }
  writeLanguageCookie(current);
})();
