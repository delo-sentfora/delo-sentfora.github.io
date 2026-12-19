/* Зимний бал. Главный экран — башня с гирляндой и четыре места:
   Гирлянда (лампочка дня), Письма (стол с конвертами), Проявочная (снимки), Гардероб.
   Каждый день: лампочка → письмо на столе → снимок в проявочной. Всё хранится в Supabase (supabase/winter.sql), считает сервер.
   Вход без регистрации (анонимный); код сохранения переносит прогресс на другой телефон. */
/* Промо до старта: всем, кроме теста, в углу лежит запечатанное письмо с обратным отсчётом до 5 декабря (полночь по Москве).
   Что внутри, не говорим. После старта письмо пропадает само. */
(function(){
  if(window.SFTEST) return;
  /* пока не решено, показывать ли всем: видно только с ?tease (запоминается, выключить ?tease=0) */
  try{if(/[?&]tease=0\b/.test(location.search)) localStorage.removeItem("sentfor_tease"); else if(/[?&]tease\b/.test(location.search)) localStorage.setItem("sentfor_tease","1"); if(localStorage.getItem("sentfor_tease")!=="1") return}catch(e){return}
  var T=Date.UTC(2026,11,5)-3*3600e3; if(Date.now()>=T) return;
  function left(){var x=Math.max(0,T-Date.now()), d=Math.floor(x/864e5), h=Math.floor(x/36e5)%24, m=Math.floor(x/6e4)%60, c=Math.floor(x/1e3)%60;
    function z(v){return (v<10?"0":"")+v} return (d?d+" d ":"")+z(h)+":"+z(m)+":"+z(c)}
  var b=document.createElement("button"); b.type="button"; b.className="wn-tease"; b.setAttribute("aria-label","Letter");
  b.innerHTML='<img src="img/env/env_closed.webp" alt=""><i aria-hidden="true"></i>';
  var tm;
  b.onclick=function(){
    if(document.querySelector(".wn-tbox")) return;
    var o=document.createElement("div"); o.className="wn-tbox"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true");
    o.innerHTML='<div class="wn-tcard"><button type="button" class="wd-x" aria-label="Close">✕</button><img src="img/env/env_closed.webp" alt="">'+
      '<p class="wn-th">A letter came for you</p><p class="wn-tt">No sender. Don’t break the seal before the appointed day.</p>'+
      '<p class="wn-tl">you can open it in</p><p class="wn-tc">'+left()+'</p></div>';
    document.body.appendChild(o); requestAnimationFrame(function(){o.classList.add("on")});
    var c=o.querySelector(".wn-tc"); tm=setInterval(function(){c.textContent=left(); if(Date.now()>=T){clearInterval(tm); location.reload()}},1000);
    function x(){clearInterval(tm); o.remove(); document.removeEventListener("keydown",k)}
    function k(e){if(e.key==="Escape") x()}
    o.querySelector(".wd-x").onclick=x; o.onclick=function(e){if(e.target===o) x()}; document.addEventListener("keydown",k);
  };
  /* пока открыт выбор серии при первом заходе, письмо не показываем */
  function mount(){document.body.appendChild(b); var g=document.getElementById("ep-gate");
    function sync(){b.style.display=g&&!g.hidden?"none":""} sync(); if(g&&window.MutationObserver) new MutationObserver(sync).observe(g,{attributes:true,attributeFilter:["hidden"]})}
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
})();

(function(){
  var LK="sentfor_w", N=40, START=Date.UTC(2026,11,5), FAVN=5; /* FAVN — сколько снимков на главной верёвке (столько же в supabase/winter.sql) */
  /* снимки: img появится, когда будут готовы кадры (img/cards/<id>.webp); note — заметка на обороте */
  /* пока без категорий: все снимки на одной стене; id (f1…b6) — просто номера, в базе те же */
  var READY=["f1","f2","f3","f4","f5","f6","s1","s2","s3","s4","s5","s6","t1","t2","t3","t4","t5","t6","b1","b2","b3","b4","b5","b6"]; /* готовые кадры в img/cards/ */
  /* надпись от руки на обороте снимка (почти всё снимала Элис) */
  var NOTES={
    f1:"Hold still. If I smudge it, we’ll say it was on purpose.",
    f2:"Five minutes of quiet, then back to where everyone pretends they’re having fun.",
    f3:"Pet me all you want. Just don’t expect me to get tame.",
    f4:"I only kneel for the ones who don’t ask me to.",
    f5:"Don’t look at me like that. Actually, no, keep looking.",
    f6:"I’ve been good all year. Almost.",
    s4:"My lipstick’s smudged. Worth it.",
    s2:"But “just friends” don’t look at each other like that.",
    s3:"If anyone asks, you’re the one who knocked me into the snow.",
    s5:"Blow out the candles. Keys later, if you behave.",
    s6:"The driver asked us to keep it down. We honestly tried. We didn't.",
    t1:"In ten years we're showing this to his kids.",
    t3:"Howard said “open your mouth”. I don't ask questions.",
    t4:"I was alone in there. I was definitely alone.",
    t2:"Look at me, not at what’s standing behind me.",
    t5:"You’re afraid of me only because you’re drawn to evil. I can feel that you want this.",
    b1:"The Ball doesn’t start until I walk in.",
    b2:"I usually capture other people’s secrets. Tonight someone captured mine.",
    b3:"Every Ball needs a star. I brought my own.",
    b4:"Say you’ll stay until the last dance.",
    b5:"I didn’t steal anything. You gave it to me.",
    b6:"The Ball is over. The best part always starts after."};
  /* редкость: 1 «Обычная», 2 «Особенная», 3 «Редкая», 4 «Тайная», 5 «Проклятая» (та же таблица в supabase/winter.sql, winter_tier) */
  var TIER={t4:5, s1:4,s2:4,t6:4,b5:4,s4:4,f1:4, f3:3,t5:3,t1:3,t3:3,s5:3,s6:3, f4:2,f6:2,b4:2,s3:2,f2:2};
  var TN=["","Common","Special","Rare","Secret","Cursed"];
  /* знак редкости — морозник в углу снимка: цвет и рамка по уровню */
  function flower(t){var P=["#d8d2c6","#d8d2c6","#bfe6c4","#a9d6ff","#c9a2ff","#16090c"][t], C=t===5?"#ff3048":"#f2cf6a", st=t===5?' stroke="#ff3048" stroke-width=".7"':'';
    var pet=""; for(var i=0;i<5;i++) pet+='<ellipse cx="10" cy="5.2" rx="3.4" ry="4.6" fill="'+P+'"'+st+' transform="rotate('+(i*72)+' 10 10)"/>';
    return '<svg viewBox="0 0 20 20" aria-hidden="true">'+pet+'<circle cx="10" cy="10" r="2.4" fill="'+C+'"/></svg>'}
  /* шанс, что снимок из письма окажется этой редкости (вес снимка: 10 / 6 / 3 / 1.5 / 0.6, как в supabase/winter.sql) */
  var WTT=[0,10,6,3,1.5,.6];
  function chance(t){var all=0, my=0; Object.keys(CB).forEach(function(k){var w=WTT[CB[k].t]; all+=w; if(CB[k].t===t) my+=w});
    var p=all?my/all*100:0; return (p<1?p.toFixed(1):Math.round(p)).toString().replace(".",",")+"%"}
  function rar(c){return '<i class="wn-rar r'+c.t+'" title="'+TN[c.t]+'">'+flower(c.t)+'</i>'}
  var CARDS=[
    ["f1","Alice does Nadine’s makeup"],["f2","the quietest spot at the Ball"],["f3","someone couldn’t resist"],["f4","Sir Brooks swore his oath"],["f5","star of the night, his words"],["f6","Santa is generous this year"],
    ["s1","Darren in a Santa hat"],["s2","whose hands are those, Rudy?"],["s3","the snow angels didn’t work out"],["s4","Poppy and Nadine by the mirror"],["s5","eighteen. make a wish"],["s6","the driver asked us to keep it down"],
    ["t1","Rudy, you alive?"],["t2","don’t stare into the mirror too long"],["t3","Howard's buying"],["t4","someone else in the mirror"],["t5","mask off. or is it"],["t6","Howard’s office"],
    ["b1","fashionably late"],["b2","the photographer’s in the shot too"],["b3","Rudy found a disco ball. that’s it"],["b4","what were they whispering about?"],["b5","the locker saw everything"],["b6","the Ball is over, the tinsel stayed"]
  ].map(function(c){return {id:c[0],n:c[1],set:c[0][0],img:READY.indexOf(c[0])>-1?"img/cards/"+c[0]+".webp":null,note:NOTES[c[0]]||"",t:TIER[c[0]]||1,scare:c[0]==="t4"}});
  var CB={}; CARDS.forEach(function(c){CB[c.id]=c});
  var ERR={no_gems:"Not enough diamonds 💎",not_open:"The bulbs start lighting up on December 5",no_spins:"No letters yet: light a bulb",
    bad_code:"No such code",too_many:"Too many tries, come back tomorrow",bad_day:"This day hasn't come yet",not_owned:"You don't have this photo yet",no_look:"This look can’t be bought yet: its price isn’t in the database"};
  var st=null, admin=false, w=null, scene="hub", busy=false, tt, subs=[];

  function lsGet(){try{return JSON.parse(localStorage.getItem(LK)||"{}")||{}}catch(e){return {}}}
  function lsSet(o){try{localStorage.setItem(LK,JSON.stringify(o))}catch(e){}}
  function noScare(){return !!(window.SFnoScare&&SFnoScare())}
  /* день адвента — по часам читателя: новая лампочка в его полночь, а не по Москве (сервер принимает день, если он возможен хоть в каком-то часовом поясе) */
  function today(){var m=new Date(); return Math.max(0,Math.min(N+1,Math.floor((Date.UTC(m.getFullYear(),m.getMonth(),m.getDate())-START)/864e5)+1))}
  function tday(){try{var v=sessionStorage.getItem("sentfor_w_day"); return (admin||DEMO)&&v?+v:null}catch(e){return null}}
  /* ДЕМО (?demo): всё считается в браузере, без базы и без входа — чтобы показать адвент кому угодно.
     Правила те же, что в supabase/winter.sql; прогресс демо хранится в sentfor_w_demo и с настоящим не смешивается */
  var DEMO=false; try{if(/[?&]demo=0\b/.test(location.search)) localStorage.removeItem("sentfor_demo"); else if(/[?&]demo\b/.test(location.search)) localStorage.setItem("sentfor_demo","1"); DEMO=localStorage.getItem("sentfor_demo")==="1"&&(Date.now()<START-3*3600e3||!!window.SFTEST)}catch(e){} /* демо до начала адвента; после — только в тестовом режиме (?test&demo, выход ?demo=0): своё локальное состояние, сервер не трогает */
  var PRICE={"Надин:Розовые бабочки":120,"Надин:Ледяной атлас":150,"Надин:Певчая птичка":180,"Поппи:Дымка":90,"Поппи:Чёрный бант":120,"Поппи:Вишнёвый шлейф":150,"Элис:Рваный туман":80,"Элис:Чёрный мрамор":110,"Элис:Ночная бабочка":140,
    "Декс:Пит-стоп":70,"Декс:Чёрная классика":100,"Декс:Серебряная звезда":130,"Руди:Серый оверсайз":80,"Руди:Дикая кошка":110,"Руди:Золотой дамаск":140,
    "Говард:Белая роза":80,"Говард:Винный тренч":110,"Говард:Бархат и пионы":150,"Даррен:Бунтарь":80,"Даррен:Шоколадный жилет":100,"Даррен:Изумруд":140,"Сентфор:Новогодний Сентфор":250};
  function demo(fn,a){
    var K="sentfor_w_demo", r; try{r=JSON.parse(localStorage.getItem(K)||"null")}catch(e){}
    if(!r||fn==="winter_admin_reset") r={gems:1000,lit:[],streak:0,last:0,spins:0,cards:{},own:[],worn:{},fav:[],first:Math.max(1,a.p_day!=null?a.p_day:today())};
    var d=a.p_day!=null?Math.max(0,Math.min(41,a.p_day)):today(), x, out={};
    function shuf(l){return l.map(function(v){return [Math.random(),v]}).sort(function(p,q){return p[0]-q[0]}).map(function(p){return p[1]})}
    function E(m){throw new Error(m)}
    if(fn==="winter_light"){if(d<1||d>N) E("not_open"); if(r.lit.indexOf(d)<0){r.streak=r.last===d-1?r.streak+1:1; out.bonus=r.streak%7===0; r.lit.push(d); r.gems+=30; r.spins+=1+(out.bonus?1:0); r.last=d; if(r.lit.length>=N&&r.own.indexOf("Бал:Финал")<0) r.own.push("Бал:Финал")}}
    else if(fn==="winter_relight"){if(d>N) E("not_open"); if(a.p_d<1||a.p_d>=d) E("bad_day"); if(r.lit.indexOf(a.p_d)<0){if(r.gems<30) E("no_gems"); r.gems-=30; r.lit.push(a.p_d)}}
    else if(fn==="winter_letter"){if(r.spins<1) E("no_spins");
      var WT=[0,10,6,3,1.5,.6], miss=CARDS.filter(function(c){return !r.cards[c.id]}).map(function(c){return [-Math.log(1-Math.random())/WT[c.t],c.id]}).sort(function(p,q){return p[0]-q[0]}).map(function(p){return p[1]}), lk=shuf(Object.keys(PRICE).filter(function(k){return k.indexOf("Сентфор:")<0&&r.own.indexOf(k)<0})), pz=[];
      for(var i=0;i<5;i++){x=Math.random();
        if(lk.length&&x<.08) pz.push({k:"look",look:lk.shift()}); else if(miss.length&&x<.6) pz.push({k:"card",card:miss.shift()});
        else {x=Math.random(); pz.push({k:"gems",g:x<.3?20:x<.6?30:x<.8?40:x<.95?60:120})}}
      /* страховка, как в winter.sql: писем до конца не больше, чем несобранных снимков — в выбранном письме снимок */
      var m0=CARDS.filter(function(c){return !r.cards[c.id]}).length;
      if(m0>0&&pz[a.p_pick].k!=="card"&&m0>=r.spins+Math.max(0,N-d)){var jj=-1; pz.forEach(function(p,q){if(jj<0&&p.k==="card") jj=q});
        if(jj>=0){var tp=pz[a.p_pick]; pz[a.p_pick]=pz[jj]; pz[jj]=tp} else if(miss.length) pz[a.p_pick]={k:"card",card:miss.shift()}}
      var won=pz[a.p_pick]; r.spins--; if(won.g) r.gems+=won.g; if(won.card) r.cards[won.card]=1; if(won.look&&r.own.indexOf(won.look)<0) r.own.push(won.look);
      out.prizes=pz; out.pick=a.p_pick; out.won=won}
    else if(fn==="winter_fav"){(a.p_ids||[]).forEach(function(k){if(!r.cards[k]) E("not_owned")}); r.fav=(a.p_ids||[]).filter(function(k,i,l){return l.indexOf(k)===i}).slice(0,FAVN)}
    else if(fn==="winter_wear"){if(r.own.indexOf(a.p_look)<0){var pr=PRICE[a.p_look]; if(!pr) E("no_look"); if(r.gems<pr) E("no_gems"); r.gems-=pr; r.own.push(a.p_look)} r.worn[a.p_look.split(":")[0]]=a.p_look}
    else if(fn==="winter_code"){r.code=true; try{localStorage.setItem(K,JSON.stringify(r))}catch(e){} return "DEMO"}
    else if(fn==="winter_restore") E("bad_code");
    else if(fn==="winter_admin_gems") r.gems+=a.p_n||500;
    else if(fn==="winter_admin_give"){if(a.p_what==="cards") CARDS.forEach(function(c){r.cards[c.id]=1}); else if(a.p_what==="looks") Object.keys(PRICE).forEach(function(k){if(r.own.indexOf(k)<0) r.own.push(k)}); else if(a.p_what==="spins") r.spins+=5; else if(a.p_what==="lit"){for(var q=1;q<=Math.max(1,Math.min(N,d));q++) if(r.lit.indexOf(q)<0) r.lit.push(q); r.last=Math.max(1,Math.min(N,d))}}
    try{localStorage.setItem(K,JSON.stringify(r))}catch(e){}
    var o={gems:r.gems,lit:r.lit.slice(),streak:r.streak,spins:r.spins,cards:JSON.parse(JSON.stringify(r.cards)),own:r.own.slice(),worn:JSON.parse(JSON.stringify(r.worn)),fav:r.fav.slice(),day:d,code:!!r.code,first:r.first||1};
    for(var k in out) o[k]=out[k]; return o;
  }
  function call(fn,args){
    if(DEMO){args=args||{}; var dd=tday(); if(dd!=null) args.p_day=dd;
      return new Promise(function(res,rej){setTimeout(function(){try{var r=demo(fn,args); if(r&&typeof r==="object"&&"gems" in r) set(r); res(r)}catch(e){rej(e)}},120)})}
    if(!window.SB||!SB.on) return Promise.reject(new Error("off"));
    args=args||{}; var d=tday(); if(d==null) d=today(); if(fn!=="winter_code"&&fn.indexOf("admin")<0) args.p_day=d;
    return SB.rpc(fn,args).then(function(r){if(r&&r.err) throw new Error(r.err); if(r&&typeof r==="object"&&"gems" in r) set(r); if(fn==="winter_get"&&r) heal(r); return r});
  }
  /* вход устройства может слететь (на iPhone — если вкладку закрыли, пока обновлялся токен): тогда сайт заводит новый,
     и бал начинается с нуля. Поэтому храним в этом браузере код восстановления (тот же, что «сохранить прогресс»)
     и, если вместо прогресса пришёл пустой бал другого входа, сами переносим прогресс обратно */
  var WK="sentfor_wk", healing=false;
  function wkGet(){try{return JSON.parse(localStorage.getItem(WK)||"null")}catch(e){return null}}
  function wkSet(o){try{if(o) localStorage.setItem(WK,JSON.stringify(o)); else localStorage.removeItem(WK)}catch(e){}}
  function blank(r){return !(r.lit&&r.lit.length)&&!r.spins&&!(r.own&&r.own.length)&&!Object.keys(r.cards||{}).length}
  function heal(r){
    var u=SB.user&&SB.user(); if(healing||!u) return; var k=wkGet();
    if(k&&k.c&&k.u!==u.id&&blank(r)){healing=true;
      SB.rpc("winter_restore",{p_code:k.c,p_day:r.day}).then(function(r2){
        if(r2&&!r2.err&&"gems" in r2){wkSet({u:u.id,c:k.c}); set(r2); return}
        /* код не подошёл: возможно, прогресс уже вернула другая вкладка */
        return SB.rpc("winter_get",{p_day:r.day}).then(function(r3){if(r3&&!r3.err&&!blank(r3)){wkSet({u:u.id,c:k.c}); set(r3)} else wkSet(null)})
      }).catch(function(){}).then(function(){healing=false}); return}
    if(!blank(r)&&(!k||k.u!==u.id)) SB.rpc("winter_code",{}).then(function(c){if(typeof c==="string"&&c) wkSet({u:u.id,c:c})}).catch(function(){});
  }
  function msg(e){var m=(e&&e.message)||""; for(var k in ERR) if(m.indexOf(k)>-1) return ERR[k]; return "Couldn't connect, try again"}
  function set(r){st=r; st.fav=st.fav||[]; var c=lsGet(); c.seen=1; c.lit=(r.lit||[]).indexOf(today())>-1?today():c.lit; c.letters=r.spins; c.worn=r.worn||{}; c.ny=(r.own||[]).indexOf(NY)>-1; lsSet(c); nyApply(); dot(); if(w){var gm=w.querySelector(".wd-gem span"); if(gm&&!gemHold) gm.textContent=r.gems; if(!busy) paint()} subs.forEach(function(f){try{f(st)}catch(e){}})}
  /* новогоднее оформление сайта: куплено и не выключено */
  var NY="Сентфор:Новогодний Сентфор", NYP=250;
  /* до ответа базы верим кэшу, только если вход уже есть (иначе оформление можно было бы включить, просто поправив localStorage) */
  function nyOwn(){return st?(st.own||[]).indexOf(NY)>-1:!!(lsGet().ny&&(DEMO||window.SB&&SB.on&&SB.user()))}
  function nyOff(){try{return localStorage.getItem("sentfor_ny_off")==="1"}catch(e){return false}}
  function nyApply(){var h=document.documentElement, was=h.classList.contains("sf-ny"); h.classList.toggle("sf-ny",nyOwn()&&!nyOff()); if(was!==h.classList.contains("sf-ny")&&window.SFeggsUI) SFeggsUI()}
  nyApply();
  function lit(){return !!st&&st.lit.indexOf(st.day)>-1}
  function got(){return st?Object.keys(st.cards||{}).length:0}
  function owns(id){return !!(st&&st.cards&&st.cards[id])}
  /* «показать все» — только для теста: снимки видны, но в базе не меняется ничего. Перед запуском для всех убрать */
  var showAll=false;
  function seen(id){return showAll||owns(id)}

  /* ===== кнопка-подарок ===== */
  var gift=document.createElement("button"); gift.type="button"; gift.className="wn-gift"; gift.setAttribute("aria-label","Winter Ball");
  gift.innerHTML='<span aria-hidden="true">🎁</span><i></i>'; gift.onclick=function(){open()};
  /* на телефоне вместо круглой кнопки — ёлочный шар «Бал» по центру нижнего меню (стиль решает CSS, на ноуте его нет) */
  var nb=document.createElement("button"); nb.type="button"; nb.className="bn-i wn-ball"; nb.setAttribute("aria-label","Winter Ball");
  nb.innerHTML='<span class="wn-bb" aria-hidden="true">🎁<i></i></span><span>Ball</span>'; nb.onclick=function(){open()};
  /* айфон: пока страница ещё едет после прокрутки, первый тап только останавливает её и click не приходит —
     поэтому открываем по самому касанию (если палец не сдвинулся) */
  function fastTap(el){var sx=0, sy=0;
    el.addEventListener("touchstart",function(e){var t=e.touches[0]; sx=t.clientX; sy=t.clientY},{passive:true});
    el.addEventListener("touchend",function(e){var t=e.changedTouches[0]; if(Math.abs(t.clientX-sx)>12||Math.abs(t.clientY-sy)>12) return; e.preventDefault(); open()})}
  fastTap(nb);
  function navBadge(){var m=document.querySelector(".bn"), it=m&&m.querySelectorAll(".bn-i:not(.wn-ball)"); if(m&&it.length>2&&!nb.parentNode&&today()<=N){m.insertBefore(nb,it[2]); setTimeout(ballTip,1200)}}
  /* первый заход: над шаром мигает подсказка со стрелкой, пока человек ни разу не открыл бал */
  var tip=null;
  function ballTip(){
    if(tip||lsGet().opened||!nb.parentNode||!nb.offsetWidth) return;
    var g=document.getElementById("ep-gate"); if(g&&!g.hidden){setTimeout(ballTip,1500); return}
    tip=document.createElement("button"); tip.type="button"; tip.className="wn-btip"; tip.innerHTML="🎁 The Winter Ball is here<small>a gift every day</small>";
    tip.onclick=function(){open()}; fastTap(tip); document.body.appendChild(tip);
    function pos(){if(!tip) return; var r=nb.getBoundingClientRect(); if(!r.width||document.body.classList.contains("noscroll")){tip.style.display="none"; return} tip.style.display=""; tip.style.left=(r.left+r.width/2)+"px"; tip.style.top=(r.top-tip.offsetHeight-12)+"px"}
    pos(); window.addEventListener("resize",pos); tip._pos=pos; tip._t=setInterval(pos,700)}
  function tipOff(){if(!tip) return; clearInterval(tip._t); window.removeEventListener("resize",tip._pos); tip.remove(); tip=null}
  /* нижнее меню строится позже этого файла */
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",navBadge); setTimeout(navBadge,0); setTimeout(navBadge,800);
  function dot(){var c=lsGet(), d=today(), on=!c.seen||(d>=1&&d<=N&&c.lit!==d)||c.letters>0; gift.classList.toggle("on",on); nb.classList.toggle("on",on); navBadge()}
  /* при заходе на сайт тихо подтягиваем состояние из базы (только если вход уже есть, нового гостя не создаём):
     купленное на другом устройстве оформление и надетые образы появятся сразу */
  function mount(){if(today()<=N) document.body.appendChild(gift); dot(); if(DEMO||window.SB&&SB.on&&SB.user()) call("winter_get").catch(function(){})
    /* на экране выбора серии и внешности подарка нет — только на самом сайте */
    var g=document.getElementById("ep-gate"); function gs(){gift.hidden=!!(g&&!g.hidden)} gs(); if(g&&window.MutationObserver) new MutationObserver(gs).observe(g,{attributes:true,attributeFilter:["hidden"]})}
  if(document.body) mount(); else document.addEventListener("DOMContentLoaded",mount);

  /* ===== гирлянда: 40 стеклянных лампочек, по одной на день ===== */
  var COL=["#ffb347","#ff7a8a","#5fd3c0","#b48cf2","#ffd86b","#7fb0ff"], SPEC={27:"New Year’s Eve",40:"The last bulb"};
  function dname(i){return i<=27?(i+4)+" Dec":(i-27)+" Jan"}
  function first(){return st&&st.first||1}
  /* miss — день до первого захода: не «перегорела», просто тёмная; зажечь можно за те же 30 💎 */
  function bst(i){if(!st) return "lock"; if(st.lit.indexOf(i)>-1) return "on"; if(i===st.day) return "today"; if(i<st.day) return i<first()?"miss":"burnt"; return "lock"}
  var gid=0;
  /* лампочка C9 как настоящая: зелёный пластиковый патрон, конус из цветного стекла, внутри нить накала на двух усиках,
     блики на стекле; горящая светится изнутри и даёт ореол вокруг (ореол — градиент, а не фильтр: на айфоне так легче) */
  function shade(h,f){var n=parseInt(h.slice(1),16), r=n>>16, g=n>>8&255, b=n&255;
    function m(v){return Math.round(f<0?v*(1+f):v+(255-v)*f)} return "#"+((1<<24)|(m(r)<<16)|(m(g)<<8)|m(b)).toString(16).slice(1)}
  function bulb(c,s){
    var id="wg"+(gid++), on=s==="on", tdy=s==="today", burnt=s==="burnt", G='M14.2 17 C8.6 23 8.4 38 20 64 C31.6 38 31.4 23 25.8 17 Z';
    var glass=burnt?'<radialGradient id="'+id+'" cx="38%" cy="42%" r="68%"><stop offset="0" stop-color="#8a8d92" stop-opacity=".55"/><stop offset=".55" stop-color="#4b4e54" stop-opacity=".75"/><stop offset="1" stop-color="#1c1e22"/></radialGradient>'+
        '<radialGradient id="'+id+'s" cx="50%" cy="10%" r="55%"><stop offset="0" stop-color="#0b0b0c" stop-opacity=".9"/><stop offset="1" stop-color="#0b0b0c" stop-opacity="0"/></radialGradient>'
      :on?'<radialGradient id="'+id+'" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#fffdf4"/><stop offset=".18" stop-color="'+shade(c,.55)+'"/><stop offset=".55" stop-color="'+c+'"/><stop offset="1" stop-color="'+shade(c,-.35)+'"/></radialGradient>'+
        '<radialGradient id="'+id+'h" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="'+c+'" stop-opacity=".75"/><stop offset=".4" stop-color="'+c+'" stop-opacity=".28"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>'
      :'<radialGradient id="'+id+'" cx="36%" cy="40%" r="70%"><stop offset="0" stop-color="'+shade(c,.25)+'" stop-opacity="'+(tdy?.85:.6)+'"/><stop offset=".5" stop-color="'+shade(c,-.25)+'" stop-opacity="'+(tdy?.75:.55)+'"/><stop offset="1" stop-color="'+shade(c,-.75)+'" stop-opacity=".95"/></radialGradient>'+
        (tdy?'<radialGradient id="'+id+'h" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="'+c+'" stop-opacity=".4"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>':'');
    var fil=on?'#fff8d0':burnt?'#2a2a2c':'#5b5650';
    return '<svg viewBox="0 0 40 68" aria-hidden="true"><defs>'+glass+
      '<linearGradient id="'+id+'p" x1="0" x2="1"><stop offset="0" stop-color="#16281a"/><stop offset=".35" stop-color="#4f7a55"/><stop offset=".6" stop-color="#2f4d35"/><stop offset="1" stop-color="#122015"/></linearGradient>'+
      '<linearGradient id="'+id+'m" x1="0" x2="1"><stop offset="0" stop-color="#5d6168"/><stop offset=".45" stop-color="#d4d7db"/><stop offset="1" stop-color="#4a4e55"/></linearGradient></defs>'+
      (on||tdy?'<circle class="halo" cx="20" cy="40" r="'+(on?38:28)+'" fill="url(#'+id+'h)"/>':'')+
      /* патрон: зелёный пластик с рёбрами и металлическое кольцо резьбы */
      '<rect x="12.6" y="0" width="14.8" height="13.5" rx="2.2" fill="url(#'+id+'p)"/><path d="M13.6 3.2h12.8M13.6 6.4h12.8M13.6 9.6h12.8" stroke="#0e1a10" stroke-width=".7" opacity=".7"/>'+
      '<rect x="13.6" y="13" width="12.8" height="4.6" rx="1" fill="url(#'+id+'m)"/><path d="M13.8 14.6h12.4M13.8 16.2h12.4" stroke="#55595f" stroke-width=".5"/>'+
      /* стекло */
      '<path d="'+G+'" fill="url(#'+id+')"/>'+
      (burnt?'<path d="'+G+'" fill="url(#'+id+'s)"/>':'')+
      '<path d="'+G+'" fill="none" stroke="'+(burnt?"#55585e":on?shade(c,.35):shade(c,-.2))+'" stroke-width=".7" stroke-opacity=".8"/>'+
      /* лёгкие грани стекла */
      '<path d="M17.2 18 C15 28 15.6 42 19.4 60 M22.8 18 C25 28 24.4 42 20.6 60" stroke="#fff" stroke-width=".45" fill="none" opacity="'+(on?.22:.12)+'"/>'+
      /* нить накала на двух усиках */
      '<path d="M18 19v11M22 19v11" stroke="'+(burnt?"#3a3b3e":"#8b8f95")+'" stroke-width=".6"/>'+
      (burnt?'<path d="M18 30l1.1-1.6 1.1 1.6 .5-.8M22 30l-.7-1" stroke="'+fil+'" stroke-width=".8" fill="none"/>'
        :'<path d="M18 30l1-1.6 1 1.6 1-1.6 1 1.6" stroke="'+fil+'" stroke-width="'+(on?1:.7)+'" fill="none" stroke-linejoin="round"/>')+
      (on?'<ellipse cx="20" cy="29.5" rx="4.2" ry="2.6" fill="#fffbe6" opacity=".55"/>':'')+
      /* блики */
      '<path d="M15.4 22.5 C13.4 30 13.8 39 17 48" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" opacity="'+(on?.75:burnt?.18:.42)+'"/>'+
      '<ellipse cx="25" cy="25.5" rx="1.1" ry="2.6" fill="#fff" opacity="'+(on?.6:.3)+'" transform="rotate(12 25 25.5)"/>'+
      (burnt?'<path d="M24.6 33 l-3 5.5 2.2 2.4 -3.6 6.6" stroke="#a7abb2" stroke-width=".6" fill="none" opacity=".8"/>':'')+
      '</svg>';
  }
  var STEP=96;
  function drawGar(){
    var g=w&&w.querySelector(".wn-gar"); if(!g) return;
    var W=g.clientWidth, cx=W/2, A=Math.min(W*.32,150), H=N*STEP+60, pts=[];
    for(var i=0;i<N;i++) pts.push([cx+Math.sin(i*.85)*A,20+i*STEP]);
    function curve(off){var p="M"+cx+" 0"; pts.forEach(function(q,i){var pr=i?pts[i-1]:[cx,0]; p+=" Q"+((pr[0]+q[0])/2+off)+" "+((pr[1]+q[1])/2+30)+" "+q[0]+" "+(q[1]+2)}); return p}
    g.style.height=H+"px";
    var h='<svg class="wn-wire" viewBox="0 0 '+W+' '+H+'" aria-hidden="true"><path class="w1" d="'+curve(3)+'"/><path class="w2" d="'+curve(-3)+'"/></svg>';
    pts.forEach(function(q,k){var i=k+1, s=bst(i), c=SPEC[i]?"#b48cf2":COL[k%COL.length];
      h+='<button type="button" class="wn-bulb '+s+'" id="wb'+i+'" data-b="'+i+'" style="--c:'+c+';left:'+q[0].toFixed(1)+'px;top:'+q[1]+'px" aria-label="'+dname(i)+(SPEC[i]?", "+SPEC[i]:"")+(s==="lock"?", too early":s==="burnt"?", burnt out":s==="miss"?", a day before you joined":s==="today"?", today, tap to light it":"")+'">'+
        (s==="today"?'<i class="wn-ring" aria-hidden="true"></i>':'')+bulb(c,s)+'<span class="d">'+dname(i)+'</span>'+
        /* подсказка новичку: куда жать и что за это будет (стрелка смотрит на лампочку) */
        (s==="today"?'<span class="wn-tap '+(q[0]>cx?"l":"r")+'" aria-hidden="true"><b>tap</b> to light it<em>+30 💎 and a letter</em></span>':'')+'</button>'});
    g.innerHTML=h;
    g.querySelectorAll(".wn-bulb").forEach(function(b){b.onclick=function(){tapBulb(+b.getAttribute("data-b"))}});
  }
  function tapBulb(i){
    var s=bst(i);
    if(s==="today") act("light");
    else if((s==="burnt"||s==="miss")&&st.day>N) toast(dname(i)+(s==="miss"?" · passed without you":" · burnt out"));
    else if(s==="miss") ask("This day passed without you","Light bulb "+dname(i)+" for 30 💎? There won’t be a letter for this day, but the garland will be fuller.",function(){call("winter_relight",{p_d:i}).then(function(){toast("Bulb "+dname(i)+" is lit"); pop(i)}).catch(function(e){toast(msg(e))})});
    else if(s==="burnt") ask("Bulb "+dname(i)+" burnt out","Replace it for 30 💎? There will be no letter for that day.",function(){call("winter_relight",{p_d:i}).then(function(){toast("Bulb "+dname(i)+" is lit again"); pop(i)}).catch(function(e){toast(msg(e))})});
    else if(s==="on") toast(dname(i)+" · lit");
    else toast(SPEC[i]?dname(i)+" · "+SPEC[i]:!st||st.day<1?"The bulbs start lighting up on December 5":dname(i)+" · in "+(i-st.day)+" days");
  }
  function pop(i){var b=w&&w.querySelector("#wb"+i); if(b){b.classList.add("pop"); b.scrollIntoView({block:"center",behavior:"smooth"})}}
  function legend(){var rows=[["on","lit: lit on its day"],["today","blinking: today’s, light it before midnight"],["burnt","burnt out: day missed, can be replaced for 30 💎"],["lock","dark: its day hasn’t come yet"]];
    if(st&&first()>1&&st.day>1) rows.push(["miss","dim: this day was before you joined, you can light it for 30 💎"]);
    return rows.map(function(r,k){return '<li'+(r[0]==="miss"?' class="miss"':'')+'>'+bulb(COL[k%COL.length],r[0])+'<span>'+r[1]+'</span></li>'}).join("")}
  /* ===== окно ===== */
  /* album — «Мои карты» после ивента: сразу проявочная, без главного экрана и без писем */
  var album=false;
  function open(to,opts){
    if(w||document.querySelector(".wn.on")) return;
    tipOff(); var oc=lsGet(); if(!oc.opened){oc.opened=1; lsSet(oc)}
    album=!!(opts&&opts.album); if(album) to="dark";
    w=document.createElement("div"); w.className="wn"; w.setAttribute("role","dialog"); w.setAttribute("aria-modal","true"); w.setAttribute("aria-label","Winter Ball");
    w.innerHTML='<div class="wn-top"><button type="button" class="wd-x wn-back" aria-label="Back">‹</button><b class="wn-title"></b>'+
      '<button type="button" class="wd-gem" aria-label="Diamonds: what to spend them on">💎 <span>…</span></button><button type="button" class="wd-x" aria-label="Close">✕</button></div><div class="wn-fix" aria-hidden="true"></div><div class="wn-body"></div><div class="wd-toast" role="status"></div><div class="wn-flash" aria-hidden="true"></div>';
    document.body.appendChild(w); document.body.classList.add("noscroll"); lock(true);
    /* айфон: иначе свайп по главному экрану и столу прокручивает сайт под окном, и окно уезжает */
    w.addEventListener("touchmove",function(e){var b=e.target.closest&&e.target.closest(".wn-body,.wn-box");
      if(!b||scene==="hub"||scene==="desk"&&!e.target.closest(".wn-box")) e.preventDefault()},{passive:false});
    w.querySelector(".wd-gem").onclick=function(){gemsInfo()};
    w.querySelector(".wd-x:not(.wn-back)").onclick=close; w.querySelector(".wn-back").onclick=function(){go("hub")}; if(album) w.querySelector(".wn-back").style.display="none"; document.addEventListener("keydown",kd);
    requestAnimationFrame(function(){w.classList.add("on")});
    scene=to||"hub"; toToday=scene==="tower"; paint();
    if(DEMO) admin=true; else if(window.SB&&SB.on&&SB.user()) SB.isAdmin().then(function(a){admin=a; paint()});
    call("winter_get").then(function(){if(!to&&!album&&st.day>=1&&st.day<=N&&!lit()) go("tower"); if(!album&&!lsGet().intro) intro()}).catch(function(e){toast(msg(e))});
  }
  var lockY=0;
  function lock(on){var b=document.body.style;
    if(on){lockY=window.scrollY||0; b.position="fixed"; b.top=-lockY+"px"; b.left="0"; b.right="0"}
    else {b.position=b.top=b.left=b.right=""; window.scrollTo(0,lockY)}}
  function close(){if(!w) return; negOff(); var x=w; w=null; x.classList.remove("on"); document.body.classList.remove("noscroll"); lock(false); document.removeEventListener("keydown",kd); setTimeout(function(){x.remove()},300)}
  function kd(e){if(scene==="hub"&&hubStep&&!document.querySelector(".wd,.wn-ov")&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){hubStep(e.key==="ArrowLeft"?-1:1); return} if(e.key!=="Escape"||document.querySelector(".wd")) return; var o=w&&w.querySelector(".wn-ov"); if(o){if(!busy) o.remove()} else if(scene!=="hub"&&!album) go("hub"); else close()}
  function toast(t){if(!w) return; var e=w.querySelector(".wd-toast"); e.textContent=t; e.classList.add("on"); clearTimeout(tt); tt=setTimeout(function(){e.classList.remove("on")},2400)}
  var toToday=false;
  function go(s){if(busy) return; scene=s; toToday=s==="tower"; var b=w&&w.querySelector(".wn-body"); if(b) b.scrollTop=0; paint()}

  var TITLES={hub:"Winter Ball",tower:"Lights",desk:"Letters",dark:"Alice's Darkroom"};
  function paint(){
    if(!w) return;
    w.className="wn on wn-"+scene+(neg25?" wn-neg":"");
    w.querySelector(".wn-title").textContent=album&&scene==="dark"?"My cards":TITLES[scene];
    if(!gemHold) w.querySelector(".wd-gem span").textContent=st?st.gems:"…";
    var body=w.querySelector(".wn-body"), y=body.scrollTop;
    body.innerHTML=scene==="hub"?hub():scene==="tower"?towerScene():scene==="desk"?desk():dark();
    if(scene==="desk") snow(w.querySelector(".wn-snow"));
    /* гирлянда: за ней размытая башня в снегу, снег идёт поверх фона (холст живёт, пока открыта эта сцена) */
    var fx=w.querySelector(".wn-fix"), old=fx.querySelector(".wn-snow2");
    if(scene!=="tower"&&old) old.remove();
    if(scene!=="tower"){var fo=fx.querySelector(".wn-firs"); if(fo) fo.remove()}
    if(scene==="tower"&&!old){var cv=document.createElement("canvas"); cv.className="wn-snow2"; fx.appendChild(cv); var fr=document.createElement("div"); fr.className="wn-firs"; fx.appendChild(fr); snow(cv,.55)}
    if(scene==="hub") carousel();
    if(scene==="tower"){drawGar(); if(toToday){toToday=false; var b=body.querySelector("#wb"+Math.max(1,Math.min(N,st?st.day:today()))); if(b&&st) b.scrollIntoView({block:"center"})} else body.scrollTop=y}
    bind(body);
  }

  /* ===== главный экран ===== */
  /* главный экран: карусель сцен, как выбор главы в КР. Свайп или стрелки, по центральной карточке — войти */
  var hubI=-1;
  var PREV={tower:["img/bg_tower_ny.webp","50% 12%"],desk:["img/env/bg_phone.webp","50% 68%"],dark:["img/dr/bg_phone.webp","50% 30%"],ward:["img/ward/bg_ball.webp","50% 18%"],ny:["img/ny_prev.webp","50% 20%"]};
  function hub(){
    var d=st?st.day:today(), L=st?st.spins:0;
    var doors=[
      ["tower","Lights", !st?"…":d<1?"the bulbs light up on December 5":d>N?"the advent is over":lit()?"today’s bulb is lit":"light today’s bulb", st&&d>=1&&d<=N&&!lit()],
      ["desk","Letters", L>0?"letters on the desk: "+L:"the desk is empty for now", L>0],
      ["dark","Darkroom", "developed "+got()+" of "+CARDS.length, false],
      ["ward","Wardrobe","outfits for the ball", false]];
    /* «Новогодний Сентфор» — пятая карточка карусели (раньше кнопка внизу перекрывала точки) */
    if(st) doors.push(["ny","New Year Saintfour",nyOwn()?(nyOff()?"off · tap to turn on":"on · tap to turn off"):NYP+" 💎 · snow and frost across the site",false]);
    if(hubI<0){hubI=0; for(var k=0;k<doors.length;k++) if(doors[k][3]){hubI=k; break}}
    return '<img class="wn-tw" src="img/bg_tower_ny.webp" alt=""><div class="wn-car" role="list">'+
      doors.map(function(x,i){return '<button type="button" class="wn-cc" role="listitem" data-cc="'+i+'" data-scene="'+x[0]+'" aria-label="'+x[1]+'"><img src="'+PREV[x[0]][0]+'" alt="" style="object-position:'+PREV[x[0]][1]+'" draggable="false">'+
        '<span class="wn-cct"><b>'+x[1]+'</b><span>'+x[2]+'</span></span>'+(x[3]?'<em aria-hidden="true"></em>':'')+'</button>'}).join("")+
      '<button type="button" class="wn-cv l" data-cv="-1" aria-label="Back">‹</button><button type="button" class="wn-cv r" data-cv="1" aria-label="Next">›</button></div>'+
      '<div class="wn-dots" aria-hidden="true">'+doors.map(function(){return '<i></i>'}).join("")+'</div>'+
      '<div class="wn-foot"><div class="wn-links">'+
      '<button type="button" class="wn-link" data-a="how">how it works</button>'+(window.SFacct&&SFacct.on()?'<span class="wn-link wn-saved">✓ progress in your account</span>'+'<button type="button" class="wn-link" data-a="code">have a save code?</button>':'<button type="button" class="wn-link" data-a="code">save progress</button>')+'</div>'+adm()+'</div>';
  }
  function carousel(){
    var t=w&&w.querySelector(".wn-car"); if(!t) return;
    var cs=[].slice.call(t.querySelectorAll(".wn-cc")), ds=[].slice.call(w.querySelectorAll(".wn-dots i")), n=cs.length, x0=null, sw=false;
    function lay(){cs.forEach(function(c,i){var o=i-hubI; c.style.setProperty("--o",o); c.classList.toggle("on",!o); c.classList.toggle("far",Math.abs(o)>1); c.tabIndex=o?-1:0});
      ds.forEach(function(d,i){d.classList.toggle("on",i===hubI)});
      var l=t.querySelector(".wn-cv.l"), r=t.querySelector(".wn-cv.r"); if(l) l.style.visibility=hubI>0?"":"hidden"; if(r) r.style.visibility=hubI<n-1?"":"hidden"}
    function step(k){hubI=Math.max(0,Math.min(n-1,hubI+k)); lay()}
    lay(); hubStep=step;
    t.addEventListener("pointerdown",function(e){x0=e.clientX; sw=false});
    t.addEventListener("pointerup",function(e){if(x0==null) return; var dx=e.clientX-x0; x0=null; if(Math.abs(dx)>40){sw=true; step(dx<0?1:-1)}});
    cs.forEach(function(c,i){c.onclick=function(){if(sw){sw=false; return} if(i!==hubI){hubI=i; lay(); return} var sc=c.getAttribute("data-scene"); if(sc==="ward"){if(window.SFwardrobe) SFwardrobe()} else if(sc==="ny") act("ny"); else go(sc)}});
    t.querySelectorAll("[data-cv]").forEach(function(b){b.onclick=function(){step(+b.getAttribute("data-cv"))}});
  }
  var hubStep=null;
  function adm(){return admin?'<div class="wn-adm">'+(DEMO?'demo · ':'')+'test day <button type="button" data-a="d-">‹</button> <b>'+(tday()==null?"today":tday())+'</b> <button type="button" data-a="d+">›</button> <button type="button" data-a="dr">reset</button> <button type="button" data-a="dg">+500💎</button> <button type="button" data-a="ag-spins">+5 letters</button> <button type="button" data-a="ag-cards">all photos</button> <button type="button" data-a="ag-looks">all outfits</button> <button type="button" data-a="ag-lit">garland up to today</button></div>':''}

  /* ===== башня ===== */
  function towerScene(){
    var d=st?st.day:today(), L=st?st.lit:[], burnt=0, i, h;
    for(i=first();i<Math.min(d,N+1);i++) if(L.indexOf(i)<0) burnt++; /* дни до первого захода не считаем пропущенными */
    if(!st) h='<p class="wn-t">Loading…</p>';
    else if(d<1){var left=Math.round((new Date(2026,11,5).getTime()-Date.now())/864e5)+1; h='<p class="wn-h">The bulbs start lighting up on December 5</p><p class="wn-t">Days left: '+Math.max(1,left)+' days</p>'}
    else h='<div class="wn-cnt"><b>'+L.length+'</b> lit · <b>'+burnt+'</b> burnt out · '+(d>N?'the advent is over':'left: <b>'+(N-d)+'</b> days')+(st.streak>1?' · 🔥 '+st.streak:'')+'</div>';
    var p='';
    if(st&&d>=1&&d<=N&&!lit()) p+='<button type="button" class="wd-act" data-a="light"><span>Light today’s bulb</span><span class="wd-pr">+30 💎</span></button>';
    if(st&&st.spins>0) p+='<button type="button" class="wd-act wn-next" data-go="desk"><span>A letter is waiting on the desk</span><span class="wd-pr">→</span></button>';
    if(L.length>=N) p+='<p class="wn-t wn-gold">✦ The whole string is lit</p>';
    return '<div class="wn-gl"><div class="wn-gh"><h2>Lights till the Ball</h2><p class="wn-t">From December 5 to January 13, one bulb lights up each day. You can only light it on its own day, and then a letter will be waiting on the desk.</p>'+h+
      '<ul class="wn-rules">'+legend()+'</ul></div><div class="wn-gar"></div></div>'+(p?'<div class="wn-gp">'+p+'</div>':'');
  }

  /* ===== стол с письмами ===== */
  var SPOT=[[18,24,-9],[50,14,4],[82,26,10],[32,68,6],[68,66,-6]]; /* x%, y%, поворот — внутри области стола */
  /* записки из писем: что написано на листке внутри */
  var NOTE={20:"for bubble gum",30:"for hot chocolate",40:"for a movie ticket",60:"from a Secret Santa",120:"someone is very generous"};
  function desk(){
    var L=st?st.spins:0;
    var env=SPOT.map(function(s,i){return '<button type="button" class="wn-env" data-i="'+i+'" style="left:'+s[0]+'%;top:'+s[1]+'%;--r:'+s[2]+'deg"'+(L>0?'':' disabled')+' aria-label="Letter '+(i+1)+'">'+
      '<img class="c" src="img/env/env_closed.webp" alt=""><img class="o" src="img/env/env_open.webp" alt=""><span class="wn-prize"></span></button>'}).join("");
    return '<div class="wn-table"><canvas class="wn-snow" aria-hidden="true"></canvas><div class="wn-stage">'+env+'</div></div><div class="wn-cap">'+
      (L>0?'<p class="wn-hand2">Which one will you open?</p><p class="wn-t">'+(L>1?'Letters on the desk: '+L+'. ':'')+'Each one holds something: gems or a photo.</p>'
        :'<p class="wn-hand2">The desk is empty for now</p><p class="wn-t">A new letter will appear when you light a bulb on the string.</p>')+'</div>';
  }
  /* снег за окном: рисуем по всему кадру, а маска glass_*.png оставляет его только на стёклах */
  function snow(c,k){
    if(!c) return; k=k||1; var x=c.getContext("2d"), dpr=Math.min(2,window.devicePixelRatio||1), F=[], W=0, H=0;
    function size(){W=c.clientWidth; H=c.clientHeight; c.width=W*dpr; c.height=H*dpr; x.setTransform(dpr,0,0,dpr,0,0)}
    size(); var n=Math.round(Math.min(160,W*H/4500)*k);
    for(var i=0;i<n;i++) F.push({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*2.2,v:.25+Math.random()*.9,p:Math.random()*6.28});
    var last=performance.now();
    (function fr(t){if(!c.isConnected) return; var dt=Math.min(50,t-last)/16; last=t; if(c.clientWidth!==W) size();
      x.clearRect(0,0,W,H);
      F.forEach(function(f){f.y+=f.v*dt*(.6+f.r*.35); f.p+=.02*dt; f.x+=Math.sin(f.p)*.35*dt; if(f.y>H+4){f.y=-4; f.x=Math.random()*W}
        x.globalAlpha=.35+f.r*.2; x.beginPath(); x.arc(f.x,f.y,f.r,0,6.283); x.fillStyle="#fff"; x.fill()});
      requestAnimationFrame(fr)})(last);
  }
  function pickLetter(i){
    if(busy||!st||st.spins<1) return; busy=true; gemHold=true;
    var envs=[].slice.call(w.querySelectorAll(".wn-env")), me=envs[i];
    envs.forEach(function(e){e.disabled=true}); me.classList.add("pick");
    call("winter_letter",{p_pick:i}).then(function(r){
      setTimeout(function(){me.classList.add("open"); label(me,r.won,true); if(r.won.g) setTimeout(function(){gemFly(me.querySelector(".wn-prize"),r.won.g)},350); else gemDone()},450);
      setTimeout(function(){
        if(r.won.k==="card") shot(r.won.card,function(){busy=false; restLetters(envs,r)}); else {restLetters(envs,r); busy=false}
      },1500);
    }).catch(function(e){busy=false; gemDone(); me.classList.remove("pick"); envs.forEach(function(x){x.disabled=false}); toast(msg(e))});
  }
  function label(env,p,mine){var s=env.querySelector(".wn-prize");
    s.innerHTML=p.k==="card"?'<b>'+(CB[p.card]?flower(CB[p.card].t):'')+'photo</b>'+(mine?'<i>'+(CB[p.card]&&CB[p.card].t>=3?TN[CB[p.card].t].toLowerCase():'smells of developer')+'</i>':''):p.k==="look"?'<b>an outfit</b>'+(mine?'<i>'+p.look.replace(":"," · ")+'</i>':''):'<b>'+p.g+' 💎</b>'+(mine&&NOTE[p.g]?'<i>'+NOTE[p.g]+'</i>':'');
    s.classList.toggle("mine",!!mine)}
  /* подсказка, на что уже хватает алмазов: чтобы после письма был понятный следующий шаг */
  function cheapest(){var m=null; Object.keys(PRICE).forEach(function(k){if(k===NY||st.own.indexOf(k)>-1) return; if(m==null||PRICE[k]<m) m=PRICE[k]}); return m}
  function next(){if(!st) return ""; var c=cheapest();
    if(!nyOwn()&&st.gems>=NYP) return '<p class="wn-t wn-tip">You can afford “New Year Saintfour” ✨</p><button type="button" class="wd-act wn-small" data-a="ny"><span>Decorate the site</span><span class="wd-pr">'+NYP+' 💎</span></button>';
    if(c!=null&&st.gems>=c) return '<p class="wn-t wn-tip">You have enough diamonds for a new outfit</p><button type="button" class="wd-act wn-small" data-a="ward"><span>To the wardrobe</span><span class="wd-pr">→</span></button>';
    return ""}
  function restLetters(envs,r){
    var k=0; envs.forEach(function(e,j){if(j===r.pick) return; setTimeout(function(){if(!w) return; e.classList.add("open","other"); label(e,r.prizes[j])},300+k++*260)});
    setTimeout(function(){if(!w) return; var cap=w.querySelector(".wn-cap");
      if(cap) cap.innerHTML='<p class="wn-hand2">'+(r.won.k==="card"?'The photo is in the darkroom':r.won.k==="look"?'A new outfit for the Ball':'Inside: '+r.won.g+' 💎')+'</p>'+(r.won.k==="look"?'<p class="wn-t">'+r.won.look.replace(":",": ")+', already in the wardrobe</p>':'')+
        (st.spins>0?'<button type="button" class="wd-act" data-a="again"><span>Open another letter</span><span class="wd-pr">×'+st.spins+'</span></button>':'<p class="wn-t">The next letter will appear when you light a new bulb.</p>')+
        (r.won.k==="look"?'<button type="button" class="wd-act wn-small" data-look="'+r.won.look+'"><span>Try it on</span><span class="wd-pr">→</span></button>':'')+
        (r.won.k==="card"?'<button type="button" class="wd-act wn-small" data-go="dark"><span>To the darkroom</span><span class="wd-pr">→</span></button>':'')+
        next();
      if(cap) bind(cap)},300+5*260);
  }

  /* ===== вспышка, щелчок, проявка ===== */
  function shutter(){
    try{var A=window.AudioContext||window.webkitAudioContext; if(!A) return; var a=new A(), t=a.currentTime;
      function burst(at,len,f,g){var n=a.createBuffer(1,Math.floor(a.sampleRate*len),a.sampleRate), d=n.getChannelData(0); for(var i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);
        var s=a.createBufferSource(); s.buffer=n; var bp=a.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=f; bp.Q.value=.8; var v=a.createGain(); v.gain.value=g; s.connect(bp); bp.connect(v); v.connect(a.destination); s.start(t+at)}
      burst(0,.05,3200,.9); burst(.07,.06,1800,.6);
      var o=a.createOscillator(), og=a.createGain(); o.type="sawtooth"; o.frequency.setValueAtTime(140,t+.18); o.frequency.linearRampToValueAtTime(110,t+.9); og.gain.setValueAtTime(0,t+.18); og.gain.linearRampToValueAtTime(.05,t+.25); og.gain.linearRampToValueAtTime(0,t+.95);
      var lp=a.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=600; o.connect(lp); lp.connect(og); og.connect(a.destination); o.start(t+.18); o.stop(t+1);
      setTimeout(function(){try{a.close()}catch(e){}},1500)}catch(e){}
  }
  function shot(id,done){
    var f=w.querySelector(".wn-flash"), soft=noScare();
    f.classList.remove("go","soft"); void f.offsetWidth; f.classList.add(soft?"soft":"go"); if(!soft) shutter();
    setTimeout(function(){develop(id,done)},soft?250:420);
  }
  function photoHTML(c,big){
    var hush=c&&c.scare&&noScare(); /* пугалки выключены — жуткий снимок под размытием, открыть можно нажатием в большом виде */
    var inner=c&&seen(c.id)?(c.img?'<img class="pic dev'+(hush?' hush':'')+'" src="'+c.img+'" alt="">':'<img class="pic undev" src="img/dr/undev.webp" alt="">'):'<img class="pic undev" src="img/dr/undev.webp" alt="">';
    return '<span class="wn-pol'+(big?' big':'')+(c?' t'+c.t:'')+'">'+inner+'<img class="fr" src="img/dr/frame.webp" alt="">'+(c?rar(c):'')+(hush&&big&&seen(c.id)?'<b class="wn-hush">🙈 scary · tap to look</b>':'')+'</span>';
  }
  function develop(id,done){
    var c=CB[id], o=ov('<div class="wn-dev">'+photoHTML(c,true)+'</div><p class="wn-h">'+(c.t>=5?'Cursed photo':c.t>=3?'New photo · '+TN[c.t].toLowerCase():'New photo')+'</p><p class="wn-t">'+
      (c.img?c.n:'“'+c.n+'». The shot is still in the works, it will develop later.')+'</p>'+
      '<button type="button" class="wd-act wn-hang"><span>Hang in the darkroom</span><span class="wd-pr">→</span></button>');
    o.querySelector(".wn-pol").classList.add("developing");
    o.querySelector(".wn-hang").onclick=function(){o.remove(); if(done) done(); hl=id; go("dark")};
    var x=o.querySelector(".wn-ox"); x.onclick=function(){o.remove(); if(done) done()};
  }

  /* ===== проявочная ===== */
  var hl=null;
  function cols(){return window.innerWidth>=900?6:3}
  function seed(id){var h=0; for(var i=0;i<id.length;i++) h=(h*31+id.charCodeAt(i))%9973; return h}
  /* деревянная прищепка: две светлые половинки и стальная пружинка */
  var PIN='<svg class="pin" viewBox="0 0 22 62" aria-hidden="true"><defs><linearGradient id="wnW" x1="0" x2="1"><stop offset="0" stop-color="#c9a476"/><stop offset=".45" stop-color="#e6cca3"/><stop offset="1" stop-color="#b38c5d"/></linearGradient></defs>'+
    '<path d="M3.2 1.5h6.3l.6 26-1.2 4 .9 4-.6 25H4.1L2.6 36l1.4-4.2-1.3-4z" fill="url(#wnW)" stroke="#8a6640" stroke-width=".6"/>'+
    '<path d="M12.5 1.5h6.3l.5 26.3-1.3 4 1.4 4.2L18 60.5h-5.1l-.6-25 .9-4-1.2-4z" fill="url(#wnW)" stroke="#8a6640" stroke-width=".6"/>'+
    '<path d="M5.5 8v14M7.4 40v15M14.6 6v16M16.6 41v13" stroke="#a9845a" stroke-width=".5" opacity=".6"/>'+
    '<ellipse cx="11" cy="31.5" rx="6.6" ry="3" fill="none" stroke="#8d939a" stroke-width="1.6"/><ellipse cx="11" cy="31.5" rx="6.6" ry="3" fill="none" stroke="#e3e7ea" stroke-width=".6" stroke-dasharray="3 9"/></svg>';
  function photo(c,fav){
    var s=seed(c.id), r=((s%9)-4)*1.1, dl=(s%17)/10, pin=((s%5)-2)*3;
    var cls="wn-ph"+(seen(c.id)?" own":"")+(hl===c.id?" hl":"")+(fav?" fav":"");
    var und=!seen(c.id)||!c.img?' style="--ux:'+(s%3)*33+'%;--uy:'+(s%4)*25+'%;--us:'+(s%2?-1:1)+'"':'';
    return '<button type="button" class="'+cls+'" data-c="'+c.id+'" style="--r:'+r.toFixed(1)+'deg;--dl:'+dl+'s">'+PIN.replace('class="pin"','class="pin" style="--pr:'+pin+'deg"')+'<span'+und+'>'+photoHTML(c)+'</span></button>';
  }
  function rope(list,fav){return '<div class="wn-rope">'+list.map(function(c){return c?photo(c,fav):'<span class="wn-ph empty">'+PIN+'</span>'}).join("")+'</div>'}
  function dark(){
    var fv=(st&&st.fav||[]).map(function(id){return CB[id]}).filter(Boolean); while(fv.length<FAVN) fv.push(null);
    var n=cols(), h='<div class="wn-room">'+'<button type="button" class="wn-lamp" aria-label="Red lamp"></button>'+'<div class="wn-room-t"><p class="wn-t">Developed '+got()+' of '+(neg25?CARDS.length+1:CARDS.length)+' '+(admin||DEMO?'<button type="button" class="wn-all" data-a="all">'+(showAll?'hide':'show all')+' (test)</button>':'')+'</p><div class="wn-bar"><i style="width:'+Math.round(got()/CARDS.length*100)+'%"></i></div>'+'<p class="wn-legend">'+[1,2,3,4,5].map(function(t){return '<span class="r'+t+'">'+flower(t)+TN[t]+' <b>'+chance(t)+'</b></span>'}).join("")+'</p>'+(got()||showAll?'':'<p class="wn-t wn-empty">Photos come from letters: light a bulb every day and the wall will fill up.</p>')+'</div>'+
      '<div class="wn-favs"><p class="wn-hand">favorites</p>'+rope(fv,true)+'</div></div><div class="wn-wall">'+
      (st&&!st.code&&got()>0&&(album||st.day>=N-6)?'<div class="wn-keep"><b>Write down your save code</b><span>Without it, your photos stay only in this browser. Clear the browser or switch phones, and they’re gone.</span><button type="button" class="wd-act wn-small" data-a="code"><span>Get the code</span></button></div>':'');
    h+='<div class="wn-set">'; for(var i=0;i<CARDS.length;i+=n) h+=rope(CARDS.slice(i,i+n)); h+='</div>';
    if(neg25||got25()) h+='<div class="wn-set wn-extra"><div class="wn-rope"><button type="button" class="wn-ph wn-ph25" style="--r:4deg;--dl:.7s" aria-label="Photo twenty-five">'+PIN+'<span><span class="wn-pol t5 x25"><img class="pic" src="img/cards/x25.webp" alt=""><img class="fr" src="img/dr/frame.webp" alt=""></span></span></button></div></div>';
    /* тайник «Дела о человеке без тени»: снимок 2013 года среди карточек Элис (только в тесте) */
    if(window.SFdeloFind) h+='<div class="wn-set wn-extra"><div class="wn-rope"><button type="button" class="wn-ph wn-phdelo" data-dlw="морозник-в-марте" style="--r:-5deg;--dl:.9s" aria-label="Old photo">'+PIN+'<span><span class="wn-pol t1"><img class="pic" src="img/delo/x13.webp" alt=""><img class="fr" src="img/dr/frame.webp" alt=""></span></span></button></div></div>';
    if(gotRose()) h+='<div class="wn-set wn-extra"><div class="wn-rope"><button type="button" class="wn-ph own wn-phrose" style="--r:-3deg;--dl:.4s" aria-label="Photo from the ball">'+PIN+'<span><span class="wn-pol t5"><img class="pic" src="img/cards/xrose.webp" alt=""><img class="fr" src="img/dr/frame.webp" alt=""></span></span></button></div></div>';
    if(got()>=CARDS.length) h+='<div class="wn-set wn-final"><span class="wn-tag">The main photo</span><div class="wn-rope"><button type="button" class="wn-ph own big" data-final="1">'+PIN+'<span><span class="wn-pol"><img class="pic dev" src="img/bg_tower_ny.webp" alt=""><img class="fr" src="img/dr/frame.webp" alt=""></span></span></button></div></div>';
    return h+'</div>';
  }
  function view(id){
    var c=CB[id], mine=owns(id)||showAll&&!!c.img, isFav=(st.fav||[]).indexOf(id)>-1;
    var o=ov('<div class="wn-flip"><div class="wn-face">'+photoHTML(c,true)+'</div><div class="wn-face back"><span class="wn-pol big wn-backp"><img class="pic" src="img/dr/back.webp" alt=""><i class="note">'+(c.note||c.n)+'</i></span></div></div>'+
      (mine?'<div class="wn-row"><button type="button" class="wd-act wn-small" data-v="flip"><span>Flip</span></button>'+(owns(id)?'<button type="button" class="wd-act wn-small" data-v="fav"><span>'+(isFav?'Take off the main line':'Hang on the main line')+'</span></button>':'')+'</div>':
        '<p class="wn-t">Not developed yet. Photos come in the letters on the desk.</p>'));
    var fl=o.querySelector(".wn-flip"), hs=o.querySelector(".wn-hush");
    o.querySelector(".wn-box").insertAdjacentHTML("afterbegin",'<p class="wn-tier r'+c.t+'">'+flower(c.t)+'<span>'+TN[c.t]+'</span></p>');
    if(hs) hs.parentNode.addEventListener("click",function(e){if(!hs.isConnected) return; e.stopPropagation(); hs.remove(); var pi=o.querySelector(".wn-face .pic"); if(pi) pi.classList.remove("hush")},true);
    if(mine) fl.onclick=function(){if(o.querySelector(".wn-hush")) return; fl.classList.toggle("turn")};
    o.querySelectorAll("[data-v]").forEach(function(b){b.onclick=function(){
      if(b.getAttribute("data-v")==="flip") o.querySelector(".wn-flip").classList.toggle("turn");
      else {var f=(st.fav||[]).slice(); if(isFav) f=f.filter(function(x){return x!==id}); else {f.push(id); if(f.length>FAVN) f.shift()}
        call("winter_fav",{p_ids:f}).then(function(){o.remove(); toast(isFav?"Taken off the main line":"Now on the main line")}).catch(function(e){toast(msg(e))})}
    }});
  }

  /* ===== пасхалка «Лишний снимок»: включить свет в проявочной (нажать на красную лампу дважды) —
     плёнка засвечивается, и на стене появляется двадцать пятый снимок, которого Элис не делала ===== */
  var neg25=false, lampT=0, negTm=0;
  function gotRose(){try{return !!(JSON.parse(localStorage.getItem("sentfor_eggs_v2")||"{}")||{}).rose}catch(e){return false}}
  function got25(){try{return !!(JSON.parse(localStorage.getItem("sentfor_eggs_v2")||"{}")||{}).nyphoto}catch(e){return false}}
  function lampTap(){
    if(neg25) return; var now=Date.now();
    if(now-lampT>8000){lampT=now; if(window.SFsfx) SFsfx.click(); toast("Alice: “Don’t turn on the light! You’ll ruin everything!”"); return}
    lampT=0; if(window.SFsfx) SFsfx.light(); var f=document.createElement("div"); f.className="sx-shutter"; w.appendChild(f); setTimeout(function(){f.remove()},700);
    var pre=new Image(); pre.src="img/cards/x25_full.webp";
    setTimeout(function(){neg25=true; paint();
      var bar=document.createElement("div"); bar.className="sx-negbar wn-negbar"; bar.innerHTML="<span>the film is getting exposed…</span><i></i>"; w.appendChild(bar);
      clearTimeout(negTm); negTm=setTimeout(negOff,20000)},300)}
  function negOff(){clearTimeout(negTm); if(!neg25) return; neg25=false; if(w){var b=w.querySelector(".wn-negbar"); if(b) b.remove(); paint()}}
  function open25(){
    negOff(); var hush=noScare();
    /* скример: снимок рывком во весь экран — дёргается, двоится по цветам, мигает; потом спокойно ложится в карточку */
    if(!hush){if(window.SFsfx) SFsfx.scream25();
      var sc=document.createElement("div"); sc.className="x25-scr"; sc.setAttribute("aria-hidden","true");
      sc.innerHTML='<img src="img/cards/x25_full.webp" alt=""><img class="r" src="img/cards/x25_full.webp" alt=""><img class="b" src="img/cards/x25_full.webp" alt=""><i></i>';
      w.appendChild(sc); if(navigator.vibrate) try{navigator.vibrate([120,40,200])}catch(e){}
      setTimeout(function(){sc.classList.add("out")},950); setTimeout(function(){sc.remove(); if(w&&document.body.contains(w)) show25(false)},1200); return}
    show25(true)}
  function show25(hush){
    var o=ov('<div class="wn-dev"><span class="wn-pol big t5 x25b"><img class="pic'+(hush?' hush':'')+'" src="img/cards/x25.webp" alt=""><img class="fr" src="img/dr/frame.webp" alt="">'+(hush?'<b class="wn-hush">🙈 scary · tap to look</b>':'')+'</span></div><p class="wn-h">Photo #25</p><p class="wn-t">Alice swears she never took this shot.</p>');
    var hs=o.querySelector(".wn-hush"); if(hs) hs.onclick=function(){hs.remove(); o.querySelector(".pic").classList.remove("hush")};
    if(!got25()) setTimeout(function(){if(window.SFegg) SFegg("nyphoto"); paint()},2600)}

  /* ===== обработчики ===== */
  function bind(root){
    root.querySelectorAll("[data-a]").forEach(function(b){b.onclick=function(){act(b.getAttribute("data-a"))}});
    root.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){var g=b.getAttribute("data-go"); if(g==="ward"){if(window.SFwardrobe) SFwardrobe()} else go(g)}});
    root.querySelectorAll("[data-look]").forEach(function(b){b.onclick=function(){if(window.SFwardrobe) SFwardrobe(b.getAttribute("data-look"))}});
    root.querySelectorAll(".wn-env").forEach(function(b){b.onclick=function(){pickLetter(+b.getAttribute("data-i"))}});
    root.querySelectorAll(".wn-ph[data-c]").forEach(function(b){b.onclick=function(){view(b.getAttribute("data-c"))}});
    var lamp=root.querySelector(".wn-lamp"); if(lamp) lamp.onclick=lampTap;
    var p25=root.querySelector(".wn-ph25"); if(p25) p25.onclick=open25;
    var prs=root.querySelector(".wn-phrose"); if(prs) prs.onclick=function(){ov('<div class="wn-dev"><span class="wn-pol big t5"><img class="pic" src="img/cards/xrose_full.webp" alt=""><img class="fr" src="img/dr/frame.webp" alt=""></span></div><p class="wn-h">Can\'t Catch Me</p><p class="wn-t">Someone managed to photograph them at the ball. Howard hasn\'t seen it. Yet.</p>')};
    var fin=root.querySelector("[data-final]"); if(fin) fin.onclick=function(){ov('<div class="wn-dev"><span class="wn-pol big"><img class="pic" src="img/bg_tower_ny.webp" alt=""><img class="fr" src="img/dr/frame.webp" alt=""></span></div><p class="wn-h">All photos developed</p>')};
    if(hl&&scene==="dark"){var e=root.querySelector('.wn-ph[data-c="'+hl+'"]'); if(e) setTimeout(function(){e.scrollIntoView({block:"center",behavior:"smooth"})},200); hl=null}
  }
  function act(a){
    if(busy) return;
    if(a==="light"){busy=true; gemHold=true; var dd=st&&st.day; call("winter_light").then(function(r){busy=false; paint(); pop(dd);
        if(r.bonus) toast("A week in a row! One more letter on the desk 🔥");
        setTimeout(function(){gemFly(w&&w.querySelector("#wb"+dd+" svg"),30)},520)}).catch(function(e){busy=false; gemHold=false; paint(); toast(msg(e))})}
    else if(a==="again") paint();
    else if(a==="all"){showAll=!showAll; paint()}
    else if(a==="ny"){
      if(nyOwn()){try{localStorage.setItem("sentfor_ny_off",nyOff()?"0":"1")}catch(e){} nyApply(); toast(nyOff()?"New Year theme is off":"New Year theme is on"); paint()}
      else if(st&&st.gems<NYP){var o2=ov('<p class="wn-h">New Year Saintfour</p><p class="wn-t">Snow and frost across the site, the tower in lights, tiny lights on the board. Costs '+NYP+' 💎.</p><p class="wn-t">You have '+st.gems+' 💎, you need <b>'+(NYP-st.gems)+'</b> more. You get diamonds for bulbs and in letters.</p><button type="button" class="wd-act wn-yes"><span>Got it</span></button>'); o2.querySelector(".wn-yes").onclick=function(){o2.remove()}}
      else ask("New Year Saintfour","Snow and frost across the site, the tower in lights, tiny lights on the board. You can turn it off any time. Buy for "+NYP+" 💎? You have "+st.gems+" 💎.",function(){
        call("winter_wear",{p_look:NY}).then(function(){try{localStorage.removeItem("sentfor_ny_off")}catch(e){} nyApply(); toast("New achievement: ❄️ Winter clearance"); paint()}).catch(function(e){toast(msg(e))})})}
    else if(a==="code") code();
    else if(a==="how") intro();
    else if(a==="ward"){if(window.SFwardrobe) SFwardrobe()}
    else if(a==="gems") gemsInfo();
    else if(a==="d-"||a==="d+"){var v=tday(); v=v==null?Math.max(1,today()):v+(a==="d+"?1:-1); try{sessionStorage.setItem("sentfor_w_day",Math.max(0,Math.min(N+1,v)))}catch(e){} call("winter_get")}
    else if(a==="dr") call("winter_admin_reset").then(function(){return call("winter_get")}).then(function(){toast("Reset done")});
    else if(a==="dg") call("winter_admin_gems",{p_n:500}).then(function(){return call("winter_get")}).then(function(){toast("+500 💎")});
    else if(a.indexOf("ag-")===0) call("winter_admin_give",{p_what:a.slice(3)}).then(function(){toast("Done")}).catch(function(e){toast(msg(e))});
  }
  /* ===== алмазы летят в счётчик: «+30 💎» вспыхивает у лампочки или письма и улетает наверх, счётчик досчитывает ===== */
  var gemHold=false;
  function gemDone(){gemHold=false; var g=w&&w.querySelector(".wd-gem span"); if(g&&st) g.textContent=st.gems}
  function gemFly(src,n){
    var gm=w&&w.querySelector(".wd-gem"), sp=gm&&gm.querySelector("span");
    if(!gm||!src||!st||window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches){gemDone(); if(n) toast("+"+n+" 💎"); return}
    var a=src.getBoundingClientRect(), b=gm.getBoundingClientRect(), x0=a.left+a.width/2, y0=a.top+a.height/2;
    var f=document.createElement("div"); f.className="wn-fly"; f.textContent="+"+n+" 💎"; f.style.left=x0+"px"; f.style.top=y0+"px"; document.body.appendChild(f);
    setTimeout(function(){f.classList.add("go"); f.style.transform="translate(-50%,-50%) translate("+(b.left+b.width/2-x0)+"px,"+(b.top+b.height/2-y0)+"px) scale(.45)"; f.style.opacity=".2"},650);
    setTimeout(function(){f.remove(); var from=parseInt(sp.textContent,10), to=st.gems; gemHold=false; gm.classList.add("bump");
      if(isNaN(from)||from>=to){sp.textContent=to} else {var t0=performance.now(); (function tick(t){var k=Math.min(1,(t-t0)/450); sp.textContent=Math.round(from+(to-from)*k); if(k<1) requestAnimationFrame(tick)})(t0)}
      setTimeout(function(){gm.classList.remove("bump")},600)},1300);
  }
  /* ===== по нажатию на счётчик: где взять алмазы и на что потратить ===== */
  function gemsInfo(){
    var c=cheapest(), g=st?st.gems:0;
    var o=ov('<p class="wn-h">💎 '+g+'</p><ul class="wn-how wn-gems">'+
      '<li><b>How to earn</b><span>Today’s bulb: +30 💎. Letters: 20 to 120 💎. A week in a row: an extra letter.</span></li>'+
      '<li><b>✦ New Year Saintfour · '+NYP+' 💎</b><span>'+(nyOwn()?'Already yours: turn it on and off on the ball’s main screen.':g>=NYP?'You can afford it! Snow and frost across the site.':'You need '+(NYP-g)+' 💎.')+'</span></li>'+
      '<li><b>👗 Character outfits · 70 to 150 💎</b><span>'+(c==null?'You own every outfit.':g>=c?'You can already afford one.':'You need this much more for the cheapest one: '+(c-g)+' 💎.')+'</span></li></ul>'+
      (!nyOwn()&&g>=NYP?'<button type="button" class="wd-act wn-yes" data-a="ny"><span>Decorate the site</span><span class="wd-pr">'+NYP+' 💎</span></button>':'')+
      (c!=null&&g>=c?'<button type="button" class="wd-act wn-yes" data-a="ward"><span>To the wardrobe</span><span class="wd-pr">→</span></button>':''));
    o.querySelectorAll("[data-a]").forEach(function(b){b.onclick=function(){o.remove(); act(b.getAttribute("data-a"))}});
  }
  /* ===== «Как это работает»: при первом заходе и по ссылке на главном экране ===== */
  function intro(){
    var o=ov('<p class="wn-h">How the Winter Ball works</p><ol class="wn-how">'+
      '<li><b>💡 Light a bulb every day</b><span>Today’s bulb blinks on the garland. Tap it: +30 💎 and a letter on the desk.</span></li>'+
      '<li><b>✉️ Pick one of five letters</b><span>Inside: diamonds, a photo for the darkroom or an outfit for the ball.</span></li>'+
      '<li><b>💎 Spend your diamonds</b><span>In the wardrobe on outfits for the characters, or on “New Year Saintfour” for the whole site.</span></li></ol>'+
      '<p class="wn-t">Missed a day? A burnt-out bulb can be replaced for 30 💎. A week in a row earns an extra letter 🔥</p>'+
      '<button type="button" class="wd-act wn-yes"><span>Got it, let’s start</span><span class="wd-pr">→</span></button>');
    o.classList.add("wn-intro");
    function done(){var c=lsGet(); c.intro=1; lsSet(c)}
    o.querySelector(".wn-yes").onclick=function(){o.remove(); done(); if(st&&st.day>=1&&st.day<=N&&!lit()) go("tower")};
    o.querySelector(".wn-ox").addEventListener("click",done);
  }
  function ask(q,sub,yes){var o=ov('<p class="wn-h">'+q+'</p><p class="wn-t">'+sub+'</p><button type="button" class="wd-act wn-yes"><span>Yes</span></button>'); o.querySelector(".wn-yes").onclick=function(){o.remove(); yes()}}
  function code(){
    var o=ov('<p class="wn-h">Save progress</p><p class="wn-t">With this code you can restore your bulbs, gems and photos on any phone. Write it down.</p>'+
      '<div class="wn-code">…</div><button type="button" class="wd-act wn-cp"><span>Copy</span></button>'+
      '<p class="wn-t wn-sep">Already have a code? The progress from the code will replace the one on this phone.</p><input class="wn-in" maxlength="14" placeholder="Code" autocomplete="off" autocapitalize="characters"><button type="button" class="wd-act wn-rs"><span>Restore</span></button>');
    var c=o.querySelector(".wn-code");
    call("winter_code").then(function(k){c.textContent=String(k).replace(/(.{5})/,"$1 "); if(st&&!st.code){st.code=true; if(scene==="dark") setTimeout(paint,0)}}).catch(function(e){c.textContent="—"; toast(msg(e))});
    o.querySelector(".wn-cp").onclick=function(){var t=c.textContent.replace(/\s/g,""); try{navigator.clipboard.writeText(t).then(function(){toast("Copied")})}catch(e){}};
    o.querySelector(".wn-rs").onclick=function(){var v=o.querySelector(".wn-in").value; if(!v.trim()) return; call("winter_restore",{p_code:v}).then(function(){o.remove(); toast("Progress restored")}).catch(function(e){toast(msg(e))})};
  }
  function ov(html){
    var o=document.createElement("div"); o.className="wn-ov"; o.innerHTML='<div class="wn-box"><button type="button" class="wd-x wn-ox" aria-label="Close">✕</button>'+html+'</div>';
    o.onclick=function(e){if(e.target===o&&!busy) o.remove()}; o.querySelector(".wn-ox").onclick=function(){o.remove()};
    (w||document.body).appendChild(o); return o;
  }
  var rz; window.addEventListener("resize",function(){clearTimeout(rz); rz=setTimeout(function(){if(w&&!busy&&!w.querySelector(".wn-ov")){if(scene==="dark") paint(); else if(scene==="tower") drawGar()}},250)});

  /* для гардероба: алмазы и купленное — из базы */
  window.SFwinter={
    st:function(){return st}, on:function(f){subs.push(f)}, worn:function(){return st?st.worn||{}:lsGet().worn||{}},
    load:function(){return st?Promise.resolve(st):call("winter_get")},
    wear:function(id){return call("winter_wear",{p_look:id})}, msg:msg, open:open,
    album:function(){open(null,{album:true})},
    ny:function(){return nyOwn()}, nyOn:function(){return nyOwn()&&!nyOff()},
    nyToggle:function(){if(!nyOwn()) return; try{localStorage.setItem("sentfor_ny_off",nyOff()?"0":"1")}catch(e){} nyApply()}, ended:function(){return today()>N}, got:function(){return st?got():null}
  };
})();
