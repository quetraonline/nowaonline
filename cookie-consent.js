(() => {
  "use strict";
  const KEY="nowa_cookie_consent_v1";
  const defaults={necessary:true,preferences:false,analytics:false,marketing:false};
  const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(!x||!x.categories)return null;return {categories:{...defaults,...x.categories,necessary:true},updatedAt:x.updatedAt||null};}catch(_){return null;}};
  const emit=categories=>{document.documentElement.dataset.nowaCookieConsent="saved";window.dispatchEvent(new CustomEvent("nowa:cookie-consent",{detail:{categories:{...categories,necessary:true}}}));};
  const save=categories=>{const value={categories:{...defaults,...categories,necessary:true},updatedAt:new Date().toISOString()};try{localStorage.setItem(KEY,JSON.stringify(value));}catch(_){}document.getElementById("nowa-cookie-banner")?.remove();emit(value.categories);};
  const css=()=>{
    if(document.getElementById("nowa-cookie-styles"))return;
    const s=document.createElement("style");s.id="nowa-cookie-styles";
    s.textContent=[
      "#nowa-cookie-banner{position:fixed;z-index:100000;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(1120px,calc(100% - 36px));padding:15px 18px;border:1px solid #34343e;border-radius:17px;background:rgba(13,13,19,.98);box-shadow:0 16px 48px #0009;color:#f4f4f6;font-family:Inter,system-ui,sans-serif;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);animation:nowaCookieIn .22s ease-out}",
      "#nowa-cookie-banner .ncb-main{display:flex;align-items:center;gap:16px}#nowa-cookie-banner .ncb-icon{width:38px;height:38px;flex:0 0 38px;color:#e8b95c}#nowa-cookie-banner .ncb-copy{flex:1;min-width:0}#nowa-cookie-banner .ncb-title{display:block;margin:0 0 4px;color:#f6f1e8;font-family:Georgia,serif;font-size:15px;font-weight:700}#nowa-cookie-banner .ncb-message{margin:0;color:#b4b6c0;font-size:13px;line-height:1.5}#nowa-cookie-banner a{color:#f0d18e;text-decoration:underline;text-underline-offset:2px}",
      "#nowa-cookie-banner .ncb-actions{display:flex;align-items:center;gap:8px;flex:0 0 auto}#nowa-cookie-banner button{min-height:42px;padding:0 14px;border:1px solid #41414b;border-radius:10px;background:#1d1d25;color:#f5f5f7;font:700 12px Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer}#nowa-cookie-banner button:hover{border-color:#888;background:#292933}#nowa-cookie-banner button:focus-visible{outline:2px solid #e8b95c;outline-offset:3px}#nowa-cookie-banner .ncb-accept{border-color:#e9433b;background:linear-gradient(135deg,#ff554b,#e73530)}#nowa-cookie-banner .ncb-save{border-color:#b8873b;background:linear-gradient(135deg,#f0c66f,#b17a2e);color:#17120a}",
      "#nowa-cookie-banner .ncb-preferences{display:none;margin-top:14px;padding-top:13px;border-top:1px solid #ffffff1c}#nowa-cookie-banner.ncb-expanded .ncb-preferences{display:block}#nowa-cookie-banner .ncb-pref-intro{margin:0 0 10px;color:#c5c7ce;font-size:12px;line-height:1.5}#nowa-cookie-banner .ncb-categories{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}#nowa-cookie-banner .ncb-category{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;padding:9px 10px;border:1px solid #343b48;border-radius:10px;background:#171c25}#nowa-cookie-banner .ncb-category strong{display:block;color:#f2f2f4;font-size:11px}#nowa-cookie-banner .ncb-category small{display:block;margin-top:2px;color:#9ea5b1;font-size:10px;line-height:1.35}#nowa-cookie-banner .ncb-category input{width:18px;height:18px;flex:0 0 18px;accent-color:#e8b95c}#nowa-cookie-banner .ncb-category input:disabled{opacity:.65}#nowa-cookie-banner .ncb-pref-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:11px}",
      ".nowa-cookie-preferences-link{display:inline-flex!important;align-items:center;gap:5px;color:#e8b95c!important;text-decoration:none!important;font-size:12px!important}",
      "@keyframes nowaCookieIn{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}",
      "@media(max-width:700px){#nowa-cookie-banner{bottom:max(12px,env(safe-area-inset-bottom));width:calc(100% - 20px);padding:12px;border-radius:15px;max-height:calc(100dvh - 24px);overflow:auto}#nowa-cookie-banner .ncb-main{display:grid;grid-template-columns:30px 1fr;gap:8px}#nowa-cookie-banner .ncb-icon{width:29px;height:29px;grid-row:1;grid-column:1}#nowa-cookie-banner .ncb-copy{grid-column:2}#nowa-cookie-banner .ncb-title{font-size:14px}#nowa-cookie-banner .ncb-message{font-size:12px}#nowa-cookie-banner .ncb-actions{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:7px}#nowa-cookie-banner .ncb-actions .ncb-manage{grid-column:1/-1}#nowa-cookie-banner button{min-height:40px;padding:0 8px;font-size:11px}#nowa-cookie-banner .ncb-categories{grid-template-columns:1fr 1fr}#nowa-cookie-banner .ncb-pref-actions{display:grid;grid-template-columns:1fr 1fr}#nowa-cookie-banner .ncb-pref-actions button{white-space:normal}}",
      "@media(prefers-reduced-motion:reduce){#nowa-cookie-banner{animation:none}}"
    ].join("");
    document.head.appendChild(s);
  };
  const ensureFooterStyles=()=>{
    if(document.getElementById("nowa-unified-footer-styles"))return;
    const s=document.createElement("style");s.id="nowa-unified-footer-styles";
    s.textContent=[
      "html body footer > .wrap.foot{display:grid!important;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)!important;align-items:center!important;justify-content:initial!important;column-gap:24px!important;row-gap:12px!important;min-width:0!important;flex-direction:initial!important;text-align:initial!important}","html body footer > .wrap.foot > .footer-brand{display:flex!important;grid-column:1!important;justify-self:start!important;align-self:center!important;width:auto!important;min-width:0!important;text-align:left!important}","html body footer > .wrap.foot > .visitor-counter{display:grid!important;grid-column:2!important;justify-self:center!important;align-self:center!important;width:auto!important;min-width:0!important;text-align:center!important}","html body footer > .wrap.foot > div:last-child{display:block!important;grid-column:3!important;justify-self:end!important;align-self:center!important;width:auto!important;min-width:0!important;text-align:right!important}","@media(max-width:900px){html body footer > .wrap.foot{grid-template-columns:minmax(0,1fr)!important;justify-items:center!important;text-align:center!important}html body footer > .wrap.foot > .footer-brand,html body footer > .wrap.foot > .visitor-counter,html body footer > .wrap.foot > div:last-child{grid-column:1!important;justify-self:center!important;width:auto!important;text-align:center!important}html body footer > .wrap.foot > .footer-brand{justify-content:center!important}html body footer > .wrap.foot > .visitor-counter{justify-content:center!important}html body footer > .wrap.foot > div:last-child{text-align:center!important}}",
      "footer .footer-brand{display:flex!important;justify-self:start!important;align-items:center!important;gap:11px!important;min-width:0!important;flex:initial!important}",
      "footer .visitor-counter{display:grid!important;grid-template-columns:auto auto!important;justify-self:center!important;align-items:center!important;justify-content:center!important;gap:2px 8px!important;flex:initial!important;min-width:0!important;max-width:100%!important;color:#aeb8c5!important;font-size:11px!important;text-align:center!important;white-space:normal!important}","footer .visitor-counter .nowa-cookie-preferences-link{grid-column:1/-1!important;justify-self:center!important;margin-top:2px!important}",
      "footer .visitor-counter-lines{display:block!important;line-height:1.7!important}",
      "footer .visitor-counter strong{color:var(--gold,#e8b95c)!important;font-size:15px!important;font-variant-numeric:tabular-nums!important}",
      "footer .visitor-counter .visitor-icon{font-size:15px!important;flex:0 0 auto!important}",
      "footer .foot>div:last-child{justify-self:end!important;flex:initial!important;min-width:0!important;text-align:right!important}",
      "footer .footer-legal-links{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:12px!important;flex-wrap:wrap!important}",
      "footer .footer-legal-links a{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;white-space:nowrap!important;line-height:14px!important;vertical-align:middle!important}","footer .footer-legal-links a svg{display:block!important;flex:0 0 14px!important;width:14px!important;height:14px!important;margin:0!important;vertical-align:middle!important}","footer .footer-legal-links a span{display:flex!important;align-items:center!important;height:14px!important;line-height:14px!important;margin:0!important;padding:0!important}","footer .visitor-counter .nowa-cookie-preferences-link{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;line-height:14px!important;min-height:14px!important}","footer .visitor-counter .nowa-cookie-preferences-link svg{position:relative!important;top:1px!important;width:14px!important;height:14px!important;flex:0 0 14px!important}",
      "@media(max-width:900px){footer .foot{grid-template-columns:minmax(0,1fr)!important;justify-items:center!important;text-align:center!important;row-gap:12px!important}footer .footer-brand,footer .visitor-counter,footer .foot>div:last-child{justify-self:center!important;text-align:center!important}footer .footer-brand{justify-content:center!important}footer .visitor-counter{justify-content:center!important}footer .foot>div:last-child{text-align:center!important}footer .footer-legal-links{justify-content:center!important}}",
      "@media(max-width:420px){footer .visitor-counter{max-width:100%!important;padding:0 8px!important}footer .visitor-counter-lines{overflow-wrap:anywhere!important}}"
    ].join("");
    document.head.appendChild(s);
  };
  const ensureFooter=()=>{
    const footer=document.querySelector("footer");if(!footer)return;
    let links=footer.querySelector(".footer-legal-links");
    if(!links){links=document.createElement("div");links.className="footer-legal-links";links.style.cssText="margin-top:5px;display:flex;align-items:center;gap:12px;flex-wrap:wrap";(footer.querySelector(".foot > div:last-child")||footer.querySelector(".foot")||footer).appendChild(links);}
    let a=links.querySelector('a[href="/cerez-politikasi"]');
    if(!a){a=document.createElement("a");a.href="/cerez-politikasi";links.appendChild(a);}
    a.textContent="";a.style.cssText="color:#e8b95c;text-decoration:none;font-size:12px;display:inline-flex;align-items:center;gap:5px";
    a.innerHTML='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 13.2A8.7 8.7 0 1 1 10.8 3.5a4.7 4.7 0 0 0 9.7 9.7Z"/><circle cx="8" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="7" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/></svg><span>Çerez Politikası</span>';
    let p=footer.querySelector("[data-nowa-cookie-preferences]");
    if(!p){p=document.createElement("a");p.href="#cookie-preferences";p.className="nowa-cookie-preferences-link";p.dataset.nowaCookiePreferences="1";}
    if(p.dataset.nowaClickBound!=="1"){p.addEventListener("click",e=>{e.preventDefault();show(true);});p.dataset.nowaClickBound="1";}
    p.innerHTML='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 13.2A8.7 8.7 0 1 1 10.8 3.5a4.7 4.7 0 0 0 9.7 9.7Z"/><circle cx="8" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="7" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/></svg><span>Çerez tercihleri</span>';
    const counter=footer.querySelector(".visitor-counter");
    if(counter&&p.parentElement!==counter)counter.appendChild(p);
  };
  function show(force){
    const existing=document.getElementById("nowa-cookie-banner");
    if(existing){
      if(force){
        existing.classList.add("ncb-expanded");
        existing.querySelector(".ncb-manage")?.setAttribute("aria-expanded","true");
        existing.scrollIntoView?.({behavior:"smooth",block:"nearest"});
      }
      return;
    }
    if(!force&&read())return;css();
    const saved=read(),cats=saved?.categories||defaults;
    const b=document.createElement("section");b.id="nowa-cookie-banner";b.setAttribute("role","dialog");b.setAttribute("aria-label","Çerez tercihleri");
    b.innerHTML='<div class="ncb-main"><svg class="ncb-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M24 5.5a18.5 18.5 0 1 0 18.5 18.5c0-1.2-.1-2.3-.3-3.4-1 .6-2.2.9-3.5.9a7.2 7.2 0 0 1-7.2-7.2c0-.9.2-1.8.5-2.6A18.4 18.4 0 0 0 24 5.5Z" stroke="currentColor" stroke-width="2.6"/><circle cx="17" cy="18" r="2.3" fill="currentColor"/><circle cx="27" cy="27" r="2.3" fill="currentColor"/></svg><div class="ncb-copy"><strong class="ncb-title">ÇEREZ TERCİHLERİNİZ</strong><p class="ncb-message">Sitenin çalışması için gerekli teknolojiler daima aktiftir. Diğer kategorilere izin verip vermeyeceğinizi siz seçebilirsiniz. <a href="/cerez-politikasi">Çerez Politikası</a></p></div><div class="ncb-actions"><button type="button" class="ncb-manage">Tercihleri yönet</button><button type="button" class="ncb-necessary">Yalnız gerekli</button><button type="button" class="ncb-accept">Tümünü kabul et</button></div></div><div class="ncb-preferences"><p class="ncb-pref-intro">İsteğe bağlı kategorileri ayrı ayrı seçebilirsiniz. Tercihinizi istediğiniz zaman sayfa altındaki Çerez tercihleri bağlantısından değiştirebilirsiniz.</p><div class="ncb-categories"><label class="ncb-category"><span><strong>Zorunlu</strong><small>Güvenlik ve temel site işlevleri</small></span><input type="checkbox" checked disabled aria-label="Zorunlu çerezler her zaman etkin"></label><label class="ncb-category"><span><strong>Tercihler</strong><small>Görünüm ve seçimleri hatırlama</small></span><input data-category="preferences" type="checkbox"></label><label class="ncb-category"><span><strong>Analitik</strong><small>Ziyaret ve kullanım ölçümü</small></span><input data-category="analytics" type="checkbox"></label><label class="ncb-category"><span><strong>Pazarlama</strong><small>Reklam ve kampanya ölçümü</small></span><input data-category="marketing" type="checkbox"></label></div><div class="ncb-pref-actions"><button type="button" class="ncb-cancel">Vazgeç</button><button type="button" class="ncb-save">Seçimlerimi kaydet</button></div></div>';
    for(const key of ["preferences","analytics","marketing"])b.querySelector('[data-category="'+key+'"]').checked=!!cats[key];
    b.querySelector(".ncb-manage").addEventListener("click",()=>{b.classList.toggle("ncb-expanded");b.querySelector(".ncb-manage").setAttribute("aria-expanded",String(b.classList.contains("ncb-expanded")));});
    b.querySelector(".ncb-necessary").addEventListener("click",()=>save(defaults));
    b.querySelector(".ncb-accept").addEventListener("click",()=>save({necessary:true,preferences:true,analytics:true,marketing:true}));
    b.querySelector(".ncb-cancel").addEventListener("click",()=>{if(read())b.remove();else b.classList.remove("ncb-expanded");});
    b.querySelector(".ncb-save").addEventListener("click",()=>{const selected={necessary:true};for(const key of ["preferences","analytics","marketing"])selected[key]=b.querySelector('[data-category="'+key+'"]').checked;save(selected);});
    document.body.appendChild(b);
    if(force)b.classList.add("ncb-expanded");
  }
  const init=()=>{ensureFooterStyles();ensureFooter();const saved=read();if(saved){document.documentElement.dataset.nowaCookieConsent="saved";emit(saved.categories);}else show(false);};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
  window.nowaGetCookieConsent=read;
  window.nowaOpenCookiePreferences=()=>{let banner=document.getElementById("nowa-cookie-banner");if(!banner){show(true);banner=document.getElementById("nowa-cookie-banner");}if(!banner)return false;banner.classList.add("ncb-expanded");const preferences=banner.querySelector(".ncb-preferences");if(preferences)preferences.style.setProperty("display","block","important");const manage=banner.querySelector(".ncb-manage");if(manage)manage.setAttribute("aria-expanded","true");banner.scrollIntoView?.({behavior:"smooth",block:"nearest"});return true;};
  const openFromFooter=event=>{
    const trigger=event.target?.closest?.('[data-nowa-cookie-preferences],a[href="#cookie-preferences"]');
    if(!trigger)return;
    event.preventDefault();
    event.stopImmediatePropagation?.();
    window.nowaOpenCookiePreferences();
  };
  window.addEventListener("pointerdown",openFromFooter,true);
  window.addEventListener("click",openFromFooter,true);
})();