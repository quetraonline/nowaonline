(() => {
  "use strict";
  const STORAGE_KEY = "nowa_cookie_consent_v1";
  const readConsent = () => { try { const v=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null"); return v&&["necessary","all"].includes(v.choice)?v:null; } catch(_){ return null; } };
  const saveConsent = choice => {
    try { localStorage.setItem(STORAGE_KEY,JSON.stringify({choice,necessary:true,analytics:choice==="all",marketing:choice==="all",updatedAt:new Date().toISOString()})); } catch(_){}
    document.getElementById("nowa-cookie-banner")?.remove();
    document.documentElement.dataset.nowaCookieConsent=choice;
    window.dispatchEvent(new CustomEvent("nowa:cookie-consent",{detail:{choice}}));
  };
  const addStyles = () => {
    if(document.getElementById("nowa-cookie-styles"))return;
    const s=document.createElement("style");s.id="nowa-cookie-styles";
    s.textContent=[
      "#nowa-cookie-banner{position:fixed;z-index:100000;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(1120px,calc(100% - 36px));display:flex;align-items:center;gap:18px;padding:14px 18px;border:1px solid #34343e;border-radius:17px;background:rgba(13,13,19,.97);box-shadow:0 16px 48px rgba(0,0,0,.58);color:#f4f4f6;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);animation:nowaCookieIn .24s ease-out}",
      "#nowa-cookie-banner .nowa-cookie-icon{width:38px;height:38px;flex:0 0 38px;color:#e8b95c}",
      "#nowa-cookie-banner .nowa-cookie-copy{flex:1;min-width:0}",
      "#nowa-cookie-banner .nowa-cookie-title{display:block;margin:0 0 3px;color:#f6f1e8;font-family:Georgia,serif;font-size:15px;font-weight:700;letter-spacing:.02em}",
      "#nowa-cookie-banner .nowa-cookie-message{margin:0;color:#aeb0ba;font-size:13px;line-height:1.5}",
      "#nowa-cookie-banner .nowa-cookie-message a{color:#f0d18e;text-decoration:underline;text-underline-offset:2px}",
      "#nowa-cookie-banner .nowa-cookie-actions{display:flex;flex:0 0 auto;align-items:center;gap:10px}",
      "#nowa-cookie-banner button{min-height:43px;padding:0 17px;border:1px solid #41414b;border-radius:12px;background:#1d1d25;color:#f5f5f7;font:700 13px Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .18s,border-color .18s,transform .18s}",
      "#nowa-cookie-banner button:hover{border-color:#777783;background:#292933}",
      "#nowa-cookie-banner button:focus-visible,#nowa-cookie-banner a:focus-visible{outline:2px solid #e8b95c;outline-offset:3px}",
      "#nowa-cookie-banner .nowa-cookie-accept{border-color:#f04b42;background:linear-gradient(135deg,#ff554b,#e73530);box-shadow:0 5px 18px rgba(231,53,48,.24)}",
      "#nowa-cookie-banner .nowa-cookie-accept:hover{background:linear-gradient(135deg,#ff665d,#f0443d)}",
      ".nowa-cookie-preferences-link{display:inline-flex!important;align-items:center;gap:5px;color:#e8b95c!important;text-decoration:none!important;font-size:12px!important}",
      "@keyframes nowaCookieIn{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}",
      "@media(max-width:700px){#nowa-cookie-banner{bottom:max(12px,env(safe-area-inset-bottom));width:calc(100% - 22px);padding:13px 14px;gap:10px;flex-wrap:wrap;border-radius:15px}#nowa-cookie-banner .nowa-cookie-icon{width:30px;height:30px;flex-basis:30px}#nowa-cookie-banner .nowa-cookie-copy{flex:1 1 calc(100% - 45px)}#nowa-cookie-banner .nowa-cookie-title{font-size:14px}#nowa-cookie-banner .nowa-cookie-message{font-size:12px}#nowa-cookie-banner .nowa-cookie-actions{width:100%;gap:8px}#nowa-cookie-banner button{flex:1;min-width:0;min-height:42px;padding:0 10px;font-size:12px}}",
      "@media(prefers-reduced-motion:reduce){#nowa-cookie-banner{animation:none;transition:none}}"
    ].join("");
    document.head.appendChild(s);
  };
  const ensureFooterLink=()=>{
    const footer=document.querySelector("footer");
    if(!footer||footer.querySelector("[data-nowa-cookie-preferences]"))return;
    let links=footer.querySelector(".footer-legal-links");
    if(!links){links=document.createElement("div");links.className="footer-legal-links";links.style.cssText="margin-top:5px;display:flex;align-items:center;gap:12px;flex-wrap:wrap";(footer.querySelector(".foot > div:last-child")||footer.querySelector(".foot")||footer).appendChild(links);}
    const policy=document.createElement("a");policy.href="/cerez-politikasi";policy.textContent="Çerez Politikası";policy.style.cssText="color:#e8b95c;text-decoration:none;font-size:12px";links.appendChild(policy);
    const prefs=document.createElement("a");prefs.href="#cookie-preferences";prefs.textContent="Çerez tercihleri";prefs.className="nowa-cookie-preferences-link";prefs.dataset.nowaCookiePreferences="1";prefs.addEventListener("click",e=>{e.preventDefault();showBanner(true);});links.appendChild(prefs);
  };
  function showBanner(force){
    if(!force&&readConsent())return;
    addStyles();if(document.getElementById("nowa-cookie-banner"))return;
    const b=document.createElement("section");b.id="nowa-cookie-banner";b.setAttribute("role","dialog");b.setAttribute("aria-label","Çerez bilgilendirmesi");
    b.innerHTML='<svg class="nowa-cookie-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M24 5.5a18.5 18.5 0 1 0 18.5 18.5c0-1.2-.1-2.3-.3-3.4-1 .6-2.2.9-3.5.9a7.2 7.2 0 0 1-7.2-7.2c0-.9.2-1.8.5-2.6A18.4 18.4 0 0 0 24 5.5Z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><circle cx="17" cy="18" r="2.3" fill="currentColor"/><circle cx="27" cy="27" r="2.3" fill="currentColor"/><circle cx="15" cy="30" r="1.8" fill="currentColor"/><circle cx="25" cy="14" r="1.7" fill="currentColor"/></svg><div class="nowa-cookie-copy"><strong class="nowa-cookie-title">ÇEREZLER</strong><p class="nowa-cookie-message">Oturum ve tercihlerin hatırlanması gibi sitenin çalışması için gerekli teknolojileri kullanıyoruz. İsteğe bağlı çerezler ve benzeri teknolojiler yalnızca onayınızla etkinleştirilir. <a href="/cerez-politikasi">Çerez Politikası</a></p></div><div class="nowa-cookie-actions"><button type="button" class="nowa-cookie-necessary">Yalnız gerekli</button><button type="button" class="nowa-cookie-accept">Kabul et</button></div>';
    b.querySelector(".nowa-cookie-necessary").addEventListener("click",()=>saveConsent("necessary"));
    b.querySelector(".nowa-cookie-accept").addEventListener("click",()=>saveConsent("all"));
    document.body.appendChild(b);
  }
  const init=()=>{ensureFooterLink();const saved=readConsent();if(saved)document.documentElement.dataset.nowaCookieConsent=saved.choice;else showBanner(false);};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
  window.nowaGetCookieConsent=readConsent;
})();