(() => {
  const $ = id => document.getElementById(id);
  const set = (id, value) => { const el=$(id); if(el) el.textContent=value; };
  const SUPABASE_URL="https://hfmosadynxpwkscvpard.supabase.co";
  const SUPABASE_KEY="sb_publishable_1UDqJWj6DAKrx7tfWMs2lA_nW-Ee29S";
  const rest = async (table, params) => {
    const url=new URL(SUPABASE_URL+"/rest/v1/"+table);
    Object.entries(params).forEach(([k,v])=>url.searchParams.set(k,v));
    const res=await fetch(url,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY,Accept:"application/json"},cache:"no-store"});
    if(!res.ok) throw new Error(table+" HTTP "+res.status+" "+(await res.text()).slice(0,180));
    return res.json();
  };
  // Change the placeholders immediately so a script failure is visible.
  set("topLiveCount","Bağlanıyor...");
  set("topNextEventName","Etkinlikler alınıyor...");
  set("topSpecialEventName","Etkinlikler alınıyor...");
  let events=[];
  const weekdayMap={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
  const clock=()=>{
    const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Etc/GMT-3",weekday:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
    const get=k=>p.find(x=>x.type===k)?.value||"00";
    return {weekday:weekdayMap[get("weekday")],seconds:Number(get("hour"))*3600+Number(get("minute"))*60+Number(get("second"))};
  };
  const seconds=value=>{const m=String(value||"").match(/^(\d{1,2}):(\d{2})/);return m?Number(m[1])*3600+Number(m[2])*60:null;};
  const updateEvents=()=>{
    const now=clock();
    const pick=section=>events.filter(e=>e.section===section&&e.is_active!==false&&e.start_time).map(e=>{
      const start=seconds(e.start_time),day=Number(e.weekday);
      if(start===null||!Number.isInteger(day)||day<0||day>6)return null;
      // 00:00–05:59 kayıtları, ait oldukları günün gündüzünden sonra
      // gelen gece etkinliğidir (örn. Pazar 01:00 = Pazar gecesi/Pazartesi).
      const effectiveDay=(day+(start<21600?1:0))%7;
      const effectiveStart=start+(start<21600?86400:0);
      let remaining=((effectiveDay-now.weekday+7)%7)*86400+effectiveStart-now.seconds;
      if(remaining<=0)remaining+=604800;
      return {event:e,remaining};
    }).filter(Boolean).sort((a,b)=>a.remaining-b.remaining)[0];
    // This rule is isolated to the special-event label in the top information strip.
    const pickTopBarSpecialEvent=()=>events.filter(e=>e.section==="special"&&e.is_active!==false&&e.start_time).map(e=>{
      const start=seconds(e.start_time),day=Number(e.weekday);
      if(start===null||!Number.isInteger(day)||day<0||day>6)return null;
      let remaining=((day-now.weekday+7)%7)*86400+start-now.seconds;
      if(remaining<=0)remaining+=604800;
      return {event:e,remaining};
    }).filter(Boolean).sort((a,b)=>a.remaining-b.remaining)[0];
    const draw=(item,nameId,timeId,countId,label)=>{
      if(!item){set(nameId,"Etkinlik bulunmuyor");set(timeId,"--:--");set(countId,"--:--:--");return;}
      const e=item.event, left=item.remaining;
      set(nameId,e.event_title||e.event_name||label);
      set(timeId,String(e.start_time||"").slice(0,5));
      set(countId,[Math.floor(left/3600),Math.floor(left%3600/60),left%60].map(v=>String(v).padStart(2,"0")).join(":"));
    };
    draw(pick("weekly"),"topNextEventName","topNextEventTime","topNextEventCountdown","Haftalık Etkinlik");
    draw(pickTopBarSpecialEvent(),"topSpecialEventName","topSpecialEventTime","topSpecialEventCountdown","Özel Etkinlik");
  };
  const loadEvents=async()=>{
    try{events=await rest("nowa_game_events",{is_active:"eq.true",select:"*",order:"sort_order.asc,start_time.asc"});updateEvents();}
    catch(e){console.error("[üst bilgi] etkinlikler yüklenemedi",e);set("topNextEventName","Etkinlik verisi alınamadı");set("topSpecialEventName","Etkinlik verisi alınamadı");}
  };
  const loadLive=async()=>{
    try{
      const [publishers,sessions]=await Promise.all([
        rest("nowa_publishers",{is_published:"eq.true",select:"id"}),
        rest("nowa_stream_sessions",{ended_at:"is.null",select:"publisher_id,platform"})
      ]);
      const published=new Set(publishers.map(x=>String(x.id)));
      const live=new Set();
      for(const row of sessions){
        const platform=String(row.platform||"").toLowerCase();
        if(published.has(String(row.publisher_id))&&["tiktok","twitch","youtube","kick"].includes(platform))live.add(String(row.publisher_id));
      }
      set("topLiveCount",live.size+" yayıncı");
    }catch(e){console.error("[üst bilgi] canlı yayıncı sayısı yüklenemedi",e);set("topLiveCount","Veri alınamadı");}
  };
  const loadAnnouncement=async()=>{
    const box=$("topAnnouncement"),text=$("topAnnouncementText");
    if(!box||!text)return;
    try{
      const rows=await rest("nowa_announcements",{id:"eq.1",is_visible:"eq.true",select:"body,is_visible",limit:"1"});
      const row=rows[0];
      const tmp=document.createElement("div");tmp.innerHTML=String(row?.body||"");
      const message=(tmp.textContent||tmp.innerText||"").replace(/\s+/g," ").trim();
      if(!row||!message){box.hidden=true;return;}
      text.textContent=message;box.hidden=false;
    }catch(e){console.error("[üst bilgi] duyuru yüklenemedi",e);}
  };
  loadEvents();loadLive();loadAnnouncement();
  setInterval(updateEvents,1000);
  setInterval(loadEvents,30000);
  setInterval(loadLive,15000);
  setInterval(loadAnnouncement,60000);
})();