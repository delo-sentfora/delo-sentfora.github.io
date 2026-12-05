/* Гардероб к зимнему балу.
   Как в Клубе Романтики: фон зала стоит на месте, меняется только вырезанный персонаж.
   Картинки: img/ward/ — фон bg_ball.webp и персонажи на прозрачном фоне. Алмазы пока тестовые, хранятся в sentfor_ward. */
(function(){
  var KEY="sentfor_ward";
  /* рост: масштаб у всех одинаковый, кто ниже — у того голова ниже верха экрана (парни выше, девушки ниже) */
  var TALL={"Howard":1,"Darren":1,"Dex":.99,"Rudy":.98,"Poppy":.92,"Nadine":.91,"Alice":.9};
  /* одинаковый рост у всех образов одного героя: лицо в картинках нарисовано чуть разного размера —
     [во сколько раз увеличить, сдвиг по высоте]. Считает tools/facefit.py */
  var FIT={"poppy_smoke":[1.0,0.0],"poppy_bow":[1.0,-0.0006],"poppy_wine":[0.99,0.0006],"alice_rags":[1.0,0.0],"alice_marble":[0.99,-0.0013],"alice_butterfly":[1.07,-0.0043],"dex_pit":[1.0,0.0],"dex_classic":[0.98,-0.0006],"dex_star":[1.05,-0.0031],"dex_pit_1":[1.0,0.0],"dex_classic_1":[0.965,0.0012],"dex_star_1":[1.02,0.0],"rudy_grey2":[1.0,0.0],"rudy_leo2":[1.0,0.0],"rudy_damask2":[1.0,0.0],"darren_leather4":[1.0,0.0],"darren_vest4":[0.98,-0.0],"darren_suit4":[0.94,0.0069],"howard_rose5":[1.0,0.0],"howard_trench6":[1.0,0.0],"howard_velvet5":[1.0,0.0],"nadin_bird_ea_red":[1.0,0.0],"nadin_ice_ea_red":[1.03,-0.0082],"nadin_bfly2_ea_red":[1.035,-0.0513],"nadin_bird_ea_brown":[1.0,0.0],"nadin_ice_ea_brown":[1.04,-0.0088],"nadin_bfly2_ea_brown":[1.03,-0.05],"nadin_bird_af_brown":[1.0,0.0],"nadin_ice_af_brown":[1.065,-0.0094],"nadin_bfly2_af_brown":[1.055,-0.05],"nadin_bird_ea_black":[1.0,0.0],"nadin_ice_ea_black":[1.055,-0.0112],"nadin_bfly2_ea_black":[1.035,-0.0519],"nadin_bird_af_black":[1.0,0.0],"nadin_ice_af_black":[1.07,-0.0094],"nadin_bfly2_af_black":[1.045,-0.0482],"nadin_bird_eu_brown":[1.0,0.0],"nadin_ice_eu_brown":[1.015,-0.0056],"nadin_bfly2_eu_brown":[1.075,-0.0438],"nadin_bird_la_blond":[1.0,0.0],"nadin_ice_la_blond":[1.09,-0.0093],"nadin_bfly2_la_blond":[1.065,-0.0512],"nadin_bird_la_red":[1.0,0.0],"nadin_ice_la_red":[1.085,-0.0094],"nadin_bfly2_la_red":[1.06,-0.05],"nadin_bird_la_brown":[1.0,0.0],"nadin_ice_la_brown":[1.09,-0.01],"nadin_bfly2_la_brown":[1.075,-0.0526],"nadin_bird_eu_red":[1.0,0.0],"nadin_ice_eu_red":[1.02,-0.0063],"nadin_bfly2_eu_red":[1.075,-0.0438],"nadin_bird_ea_blond":[1.0,0.0],"nadin_ice_ea_blond":[1.03,-0.0082],"nadin_bfly2_ea_blond":[1.035,-0.0513],"nadin_bird_eu_blond":[1.0,0.0],"nadin_ice_eu_blond":[1.02,-0.0056],"nadin_bfly2_eu_blond":[1.065,-0.0413],"nadin_bird_af_blond":[1.0,0.0],"nadin_ice_af_blond":[1.065,-0.0088],"nadin_bfly2_af_blond":[1.045,-0.0482],"nadin_bird_af_red":[1.0,0.0],"nadin_ice_af_red":[1.05,-0.0075],"nadin_bfly2_af_red":[1.055,-0.05],"nadin_bird_eu_black":[1.0,0.0],"nadin_ice_eu_black":[1.03,-0.0076],"nadin_bfly2_eu_black":[1.075,-0.0431],"nadin_bird_la_black":[1.0,0.0],"nadin_ice_la_black":[1.105,-0.0113],"nadin_bfly2_la_black":[1.07,-0.0513]};
  var LOOKS=[ /* по цене, от меньшей к большей */
    {who:"Poppy",n:"Gossip Girl",id:"Поппи:Дымка",p:90,img:"img/ward/poppy_smoke.webp?6n"},
    {who:"Poppy",n:"Witch? Yes",id:"Поппи:Чёрный бант",p:120,img:"img/ward/poppy_bow.webp?7n"}, /* лицо взято с Дымки, чтобы совпадало */
    {who:"Poppy",n:"Off with her head!",id:"Поппи:Вишнёвый шлейф",p:150,img:"img/ward/poppy_wine.webp?6n"},
    {who:"Alice",n:"Tim Burton's Bride",id:"Элис:Рваный туман",p:80,img:"img/ward/alice_rags.webp?3n"},
    {who:"Alice",n:"Nevermore",id:"Элис:Чёрный мрамор",p:110,img:"img/ward/alice_marble.webp?3n"},
    {who:"Alice",n:"Farfalla",id:"Элис:Ночная бабочка",p:140,img:"img/ward/alice_butterfly.webp?3n"},
    {who:"Dex",n:"Box… Box… Box",id:"Декс:Пит-стоп",p:70,img:{"2":"img/ward/dex_pit.webp?3n","1":"img/ward/dex_pit_1.webp?1n"}},
    {who:"Dex",n:"Bond. James Bond",id:"Декс:Чёрная классика",p:100,img:{"2":"img/ward/dex_classic.webp?3n","1":"img/ward/dex_classic_1.webp?1n"}},
    {who:"Dex",n:"Show must go on",id:"Декс:Серебряная звезда",p:130,img:{"2":"img/ward/dex_star.webp?3n","1":"img/ward/dex_star_1.webp?1n"}},
    {who:"Rudy",n:"The first rule of Fight Club…",id:"Руди:Серый оверсайз",p:80,img:"img/ward/rudy_grey2.webp?1"},
    {who:"Rudy",n:"Hakuna Matata",id:"Руди:Дикая кошка",p:110,img:"img/ward/rudy_leo2.webp?1"},
    {who:"Rudy",n:"Romeo + …",id:"Руди:Золотой дамаск",p:140,img:"img/ward/rudy_damask2.webp?1"},
    {who:"Howard",n:"Snow lands on top",id:"Говард:Белая роза",p:80,img:"img/ward/howard_rose5.webp?1"},
    {who:"Howard",n:"Hello, Clarice",id:"Говард:Винный тренч",p:110,img:"img/ward/howard_trench6.webp?1"},
    {who:"Howard",n:"The Picture of Dorian Gray",id:"Говард:Бархат и пионы",p:150,img:"img/ward/howard_velvet5.webp?1"},
    {who:"Darren",n:"I'm the bad guy",id:"Даррен:Бунтарь",p:80,img:"img/ward/darren_leather4.webp?1"},
    {who:"Darren",n:"Mr. Darcy",id:"Даррен:Шоколадный жилет",p:100,img:"img/ward/darren_vest4.webp?1"},
    {who:"Darren",n:"For all Time. Always",id:"Даррен:Изумруд",p:140,img:"img/ward/darren_suit4.webp?1"}
  ];
  /* образы Надин: картинка под внешность и цвет волос, которые читатель выбрал на сайте (ключ «внешность_волосы»).
     Чего ещё нет для этой внешности — того в списке не видно. Цены — в supabase/nadin-looks.sql */
  var NAD=[
    {who:"Nadine",n:"The Butterfly Effect",id:"Надин:Розовые бабочки",p:120,img:{ea_black:"img/ward/nadin_bfly2_ea_black.webp?1n",ea_blond:"img/ward/nadin_bfly2_ea_blond.webp?1n",ea_brown:"img/ward/nadin_bfly2_ea_brown.webp?1n",ea_red:"img/ward/nadin_bfly2_ea_red.webp?1n",la_black:"img/ward/nadin_bfly2_la_black.webp?1n",la_blond:"img/ward/nadin_bfly2_la_blond.webp?1n",la_brown:"img/ward/nadin_bfly2_la_brown.webp?1n",la_red:"img/ward/nadin_bfly2_la_red.webp?1n",eu_black:"img/ward/nadin_bfly2_eu_black.webp?1n",eu_blond:"img/ward/nadin_bfly2_eu_blond.webp?1n",eu_brown:"img/ward/nadin_bfly2_eu_brown.webp?1n",eu_red:"img/ward/nadin_bfly2_eu_red.webp?1n",af_black:"img/ward/nadin_bfly2_af_black.webp?1n",af_blond:"img/ward/nadin_bfly2_af_blond.webp?1n",af_brown:"img/ward/nadin_bfly2_af_brown.webp?1n",af_red:"img/ward/nadin_bfly2_af_red.webp?1n"}},
    {who:"Nadine",n:"Let it gooo, let it gooo",id:"Надин:Ледяной атлас",p:150,img:{ea_black:"img/ward/nadin_ice_ea_black.webp?1n",ea_blond:"img/ward/nadin_ice_ea_blond.webp?1n",ea_brown:"img/ward/nadin_ice_ea_brown.webp?1n",ea_red:"img/ward/nadin_ice_ea_red.webp?1n",eu_black:"img/ward/nadin_ice_eu_black.webp?1n",eu_blond:"img/ward/nadin_ice_eu_blond.webp?1n",eu_brown:"img/ward/nadin_ice_eu_brown.webp?1n",eu_red:"img/ward/nadin_ice_eu_red.webp?1n",af_black:"img/ward/nadin_ice_af_black.webp?1n",af_blond:"img/ward/nadin_ice_af_blond.webp?1n",af_brown:"img/ward/nadin_ice_af_brown.webp?1n",af_red:"img/ward/nadin_ice_af_red.webp?1n",la_black:"img/ward/nadin_ice_la_black.webp?1n",la_blond:"img/ward/nadin_ice_la_blond.webp?1n",la_brown:"img/ward/nadin_ice_la_brown.webp?1n",la_red:"img/ward/nadin_ice_la_red.webp?1n"}},
    {who:"Nadine",n:"Lucy Gray",id:"Надин:Певчая птичка",p:180,img:{ea_black:"img/ward/nadin_bird_ea_black.webp?1n",ea_blond:"img/ward/nadin_bird_ea_blond.webp?1n",ea_brown:"img/ward/nadin_bird_ea_brown.webp?1n",ea_red:"img/ward/nadin_bird_ea_red.webp?1n",eu_black:"img/ward/nadin_bird_eu_black.webp?1n",eu_blond:"img/ward/nadin_bird_eu_blond.webp?1n",eu_brown:"img/ward/nadin_bird_eu_brown.webp?1n",eu_red:"img/ward/nadin_bird_eu_red.webp?1n",la_black:"img/ward/nadin_bird_la_black.webp?1n",la_blond:"img/ward/nadin_bird_la_blond.webp?1n",la_brown:"img/ward/nadin_bird_la_brown.webp?1n",la_red:"img/ward/nadin_bird_la_red.webp?1n",af_black:"img/ward/nadin_bird_af_black.webp?1n",af_blond:"img/ward/nadin_bird_af_blond.webp?1n",af_brown:"img/ward/nadin_bird_af_brown.webp?1n",af_red:"img/ward/nadin_bird_af_red.webp?1n"}}
  ];
  var HAIRDEF={ea:"black",eu:"blond",af:"brown",la:"black"};
  var PREV=null; /* примерка в гардеробе: другая внешность и волосы, только посмотреть (выбор на сайте не меняется) */
  function myNad(){var lv={}; try{lv=JSON.parse(localStorage.getItem("sentfor_looks")||"{}")||{}}catch(e){} var e=lv.nadin||"ea"; return {e:e,h:lv.nadinHair||HAIRDEF[e]||"black"}}
  function nadKey(){var m=PREV||myNad(); return m.e+"_"+m.h}
  var ARR='<svg viewBox="0 0 54 72" aria-hidden="true"><path d="M40 6 C22 22 14 30 10 36 C14 42 22 50 40 66" fill="none" stroke="#d9d4cb" stroke-width="3" stroke-linecap="round"/><path d="M28 16 l-8 -2 M22 26 l-9 0 M22 46 l-9 0 M28 56 l-8 2" stroke="#d9d4cb" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="36" r="4.5" fill="#b48cf2"/><path d="M40 6 l6 -3 M40 66 l6 3" stroke="#d9d4cb" stroke-width="2" stroke-linecap="round"/></svg>';
  /* внешность героя берём из выбора читателя на сайте (sentfor_looks): у Декса 1 — зачёсанные волосы, 2 — растрёпанная чёлка */
  var LOOKDEF={"Dex":"2"}, LOOKKEY={"Dex":"dex"};
  function myLook(who){try{var lv=JSON.parse(localStorage.getItem("sentfor_looks")||"{}"); return (lv&&lv[LOOKKEY[who]])||LOOKDEF[who]}catch(e){return LOOKDEF[who]}}
  function imgOf(l){if(typeof l.img==="string") return l.img; if(l.who==="Nadine") return l.img[nadKey()]||null; return l.img[myLook(l.who)]||l.img[LOOKDEF[l.who]]}
  function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||"null"); if(s&&typeof s==="object") return s}catch(e){} return {gems:600,own:[],worn:{}}}
  function save(st){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
  /* надетый образ виден и в «Людях»: портрет 480×600 на фоне зала (img/ward/p_<картинка образа>) */
  var PID={nadin:"Nadine",poppy:"Poppy",alice:"Alice",dex:"Dex",rudi:"Rudy",howard:"Howard",darren:"Darren"};
  /* id образа («Говард:Белая роза») одинаковый в русской и английской версии — по нему покупка, надетое и сервер; имя на экране (who) переводится */
  function wk(l){return l.id.slice(0,l.id.indexOf(":"))}
  function worn(){if(window.SFwinter&&window.SB&&SB.on) return SFwinter.worn(); return load().worn||{}}
  window.SFwardPortrait=function(pid){var who=PID[pid]; if(!who) return null; var any=LOOKS.concat(NAD).filter(function(x){return x.who===who})[0]; if(!any) return null; var id=worn()[wk(any)]; if(!id) return null;
    var l=LOOKS.concat(NAD).filter(function(x){return x.id===id})[0]; if(!l) return null; var pv=PREV; PREV=null; var src=imgOf(l); PREV=pv; if(!src) return null; return src.replace(/img\/ward\/([^.?]+)\.webp.*/,"img/ward/p_$1.webp?n")};
  /* пасхалка «Не поймаешь» (бывш. «Роза и песня»): Надин в «Певчей птичке» и Говард в «Белой розе» одновременно —
     падают белые лепестки роз и звучит короткая мелодия. Срабатывает в момент, когда надели второй из пары */
  function rosePair(){var x=worn(), v=Object.keys(x).map(function(k){return x[k]}); return v.indexOf("Надин:Певчая птичка")>-1&&v.indexOf("Говард:Белая роза")>-1}
  /* лепестки белой розы: заранее рисуем несколько «спрайтов» (выпуклый лепесток с прожилками, кремовым основанием и тенью по краю),
     потом крутим их в падении: вращение + переворот (лепесток то ребром, то плашмя), три слоя глубины — дальние мельче и размыты */
  /* лепестки — настоящие фото белых и красных роз, вырезанные в один атлас img/petals.webp (сетка 5×5 по 160 px, 22 штуки:
     0–8 красные, 9–21 белые) */
  var ATL=new Image(), ATN=22, ATC=160; function atlas(){if(!ATL.src) ATL.src="img/petals.webp?1"; return ATL}
  function petals(host,ms,layers){
    var at=atlas(), cvs=[], RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
    (layers||["front"]).forEach(function(L){var cv=document.createElement("canvas"); cv.className="rose-fall rose-"+L; cv.setAttribute("aria-hidden","true"); (L.host||host||document.body).appendChild(cv); cvs.push({cv:cv,L:L.name||L})});
    var dpr=Math.min(2,window.devicePixelRatio||1), t0=performance.now(), last=t0, mob=innerWidth<700;
    var CFG={back:{n:mob?22:40,s:[8,13],v:[26,40]},mid:{n:mob?20:34,s:[12,20],v:[38,58]},front:{n:mob?24:42,s:[12,22],v:[34,60]},near:{n:mob?2:4,s:[20,30],v:[70,100]}};
    cvs.forEach(function(o){var c=CFG[o.L]; o.g=o.cv.getContext("2d"); o.P=[]; o.rs=function(){o.W=o.cv.clientWidth; o.H=o.cv.clientHeight; o.cv.width=o.W*dpr; o.cv.height=o.H*dpr; o.g.setTransform(dpr,0,0,dpr,0,0)}; o.rs();
      o.mk=function(first){return {x:Math.random()*o.W, y:first?-Math.random()*o.H*1.1:-40-Math.random()*80, s:c.s[0]+Math.random()*(c.s[1]-c.s[0]), vy:c.v[0]+Math.random()*(c.v[1]-c.v[0]),
        sw:Math.random()*6.28, ss:.5+Math.random()*1, amp:14+Math.random()*26, a:Math.random()*6.28, va:(Math.random()-.5)*1.6, f:Math.random()*6.28, vf:1.2+Math.random()*2.2, f2:Math.random()*6.28, i:Math.random()<.5?Math.floor(Math.random()*9):9+Math.floor(Math.random()*13)}};
      for(var i=0;i<(RM?Math.ceil(c.n/3):c.n);i++) o.P.push(o.mk(true)); window.addEventListener("resize",o.rs)});
    function done(){cvs.forEach(function(o){o.cv.remove(); window.removeEventListener("resize",o.rs)})}
    (function fr(now){var dt=Math.min(.05,(now-last)/1000), el=now-t0; last=now; if(!cvs[0].cv.isConnected){done(); return}
      var fade=el<500?el/500:el>ms-1800?Math.max(0,(ms-el)/1800):1;
      cvs.forEach(function(o){var g=o.g; g.clearRect(0,0,o.W,o.H);
        o.P.forEach(function(p){p.y+=p.vy*dt*(.75+.5*Math.abs(Math.cos(p.f))); p.sw+=p.ss*dt; p.x+=Math.cos(p.sw)*p.amp*dt; p.a+=p.va*dt; p.f+=p.vf*dt; p.f2+=p.vf*.6*dt;
          if(p.y>o.H+60&&el<ms-3000){var n=o.mk(false); for(var k in n) p[k]=n[k]}
          var fx=Math.cos(p.f), fy=.55+.45*Math.cos(p.f2);
          g.save(); g.translate(p.x,p.y); g.rotate(p.a); g.scale(Math.max(.08,Math.abs(fx)),fy); g.globalAlpha=fade;
          if(at.complete&&at.naturalWidth) g.drawImage(at,(p.i%5)*ATC,Math.floor(p.i/5)*ATC,ATC,ATC,-p.s,-p.s,p.s*2,p.s*2); g.restore()})});
      if(el<ms) requestAnimationFrame(fr); else done()})(t0)}
  /* пройти ещё раз: ?test&reegg=rose (см. js/board.js) */
  function roseFound(){if(window.SFeggGot) return SFeggGot("rose"); try{return !!JSON.parse(localStorage.getItem("sentfor_eggs_v2")||"{}").rose}catch(e){return false}}
  /* сцена: Говард и Надин вместе в зале, вокруг падают лепестки. Тап — закрыть */
  /* музыка «Розы и песни»: официальное видео с YouTube (встроенный плеер, файл песни на сайте не лежит), 0:48–1:15.
     Safari пускает звук только по касанию — поэтому плеер готовим заранее (когда на экране образ из пары, а вторая половина уже надета),
     а запускаем прямо в нажатии «Применить». Плавное появление/затухание работает на ноутбуке; на айфоне громкость YouTube менять нельзя */
  var YT_ID="GlM6lcFbLSg", YS=48, YE=75, yt=null, ytReady=false, ytBox=null, ytOn=false, ytT=null;
  function ytPrep(){if(yt||ytBox) return; ytBox=document.createElement("div"); ytBox.className="rs-yt"; ytBox.innerHTML='<div id="rs-yt-p"></div><span>♪ Can’t Catch Me Now</span>'; document.body.appendChild(ytBox);
    function mk(){try{yt=new YT.Player("rs-yt-p",{width:118,height:66,videoId:YT_ID,playerVars:{start:YS,end:YE,playsinline:1,controls:0,disablekb:1,rel:0,fs:0,iv_load_policy:3,modestbranding:1},
      events:{onReady:function(){ytReady=true}}})}catch(e){}}
    if(window.YT&&YT.Player) mk(); else {var prev=window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady=function(){if(prev) try{prev()}catch(e){} mk()};
      if(!document.querySelector('script[src*="youtube.com/iframe_api"]')){var sc=document.createElement("script"); sc.src="https://www.youtube.com/iframe_api"; document.head.appendChild(sc)}}}
  function ytVol(from,to,ms,then){var t0=performance.now(); clearInterval(ytT); ytT=setInterval(function(){var k=Math.min(1,(performance.now()-t0)/ms); try{yt.setVolume(Math.round(from+(to-from)*k))}catch(e){} if(k>=1){clearInterval(ytT); ytT=null; if(then) then()}},60)}
  function ytPlay(){if(!ytReady||ytOn) return false; ytOn=true; ytBox.classList.add("on"); if(window.SFsfx&&SFsfx.duck) SFsfx.duck(YE-YS+2);
    try{yt.unMute(); yt.setVolume(0); yt.seekTo(YS,true); yt.playVideo()}catch(e){ytOn=false; ytBox.classList.remove("on"); return false}
    ytVol(0,100,2500);
    var mon=setInterval(function(){if(!ytOn){clearInterval(mon); return} var t=0; try{t=yt.getCurrentTime()}catch(e){} if(t>=YE-3.2){clearInterval(mon); ytStop(3000)}},250);
    return true}
  function ytStop(ms){if(!ytOn) return; ytOn=false; var v=100; try{v=yt.getVolume()}catch(e){} ytVol(v,0,ms||800,function(){try{yt.pauseVideo(); yt.setVolume(100)}catch(e){} if(ytBox) ytBox.classList.remove("on")})}
  function pairOther(id){return id==="Говард:Белая роза"?"Надин:Певчая птичка":id==="Надин:Певчая птичка"?"Говард:Белая роза":null}
  function wornHas(id){var x=worn(); return Object.keys(x).some(function(k){return x[k]===id})}
  function roseScene(){
    var o=document.createElement("div"); o.className="rs"; o.setAttribute("role","dialog"); o.setAttribute("aria-label","The Rose and the Song");
    o.innerHTML='<div class="rs-bg"><img class="rs-blur" alt="" src="img/rose_h.webp?1"><picture><source media="(max-aspect-ratio:1/1)" srcset="img/rose_v.webp?1"><img class="rs-ph" alt="" src="img/rose_h.webp?1"></picture></div><div class="rs-vig"></div><button type="button" class="wd-x rs-close" aria-label="Close">✕</button>';
    document.body.appendChild(o);
    var D=ytOn?(YE-YS)*1000:14000;
    /* падающие лепестки поверх фото убраны (решение Юли): лепестки уже есть на самом фото */
    var t0=Date.now(), tm=setTimeout(close,D+500);
    function close(){if(!o.isConnected) return; clearTimeout(tm); ytStop(1200); o.classList.remove("on"); setTimeout(function(){o.remove()},600)}
    o.querySelector(".rs-close").onclick=close; o.addEventListener("click",function(e){if(Date.now()-t0>2500&&!e.target.closest(".rs-close")) close()});
    requestAnimationFrame(function(){requestAnimationFrame(function(){o.classList.add("on")})});
    return true}
  /* надели пару в гардеробе (или открыли гардероб, а пара уже надета) — сцена с музыкой, пасхалка засчитывается */
  /* нашли один раз — больше не срабатывает (иначе розы падали бы при каждом заходе в гардероб) */
  var roseGo=false;
  function roseCheck(host){if(roseGo||!rosePair()||roseFound()) return; roseGo=true;
    if(!roseScene()) petals(host,11000,["front"]);
    if(window.SFegg) setTimeout(function(){SFegg("rose")},3200)}
  function repaint(){if(window.SF&&SF.portraits) SF.portraits()}
  if(window.SFwinter) SFwinter.on(repaint);

  window.SFwardrobe=function(start){
    if(document.querySelector(".wd")) return; PREV=null;
    var W=window.SFwinter&&window.SB&&SB.on; /* есть база — алмазы и покупки общие с адвентом */
    var rc=false;
    var st=W?(SFwinter.st()||{gems:"…",own:[],worn:{}}):load(), tab="H", idx=0, busy=false, fig=null, tt;
    if(W){SFwinter.on(function(s){st=s; if(document.body.contains(w)) ui()}); SFwinter.load().catch(function(e){toast(SFwinter.msg(e))})}
    var w=document.createElement("div"); w.className="wd"; w.setAttribute("role","dialog"); w.setAttribute("aria-modal","true"); w.setAttribute("aria-label","Wardrobe");
    w.innerHTML='<div class="wd-bg"></div><div class="wd-floor"></div>'+
      '<div class="wd-top"><div class="wd-tabs"><button type="button" data-t="N" aria-pressed="false">Nadine</button><button type="button" data-t="H" aria-pressed="true">Characters</button></div>'+
      '<div class="wd-gem">💎 <span></span></div><button type="button" class="wd-x" aria-label="Close">✕</button></div>'+
      '<button type="button" class="wd-side wd-l" aria-label="Previous outfit">'+ARR+'</button><button type="button" class="wd-side wd-r" aria-label="Next outfit">'+ARR+'</button>'+
      '<div class="wd-toast" role="status"></div>'+
      '<div class="wd-panel"><div class="wd-sn" aria-hidden="true"></div>'+
      '<div class="wd-name"><i>✦</i><b></b> <span></span></div><div class="wd-dots"></div><button type="button" class="wd-act"></button></div>';
    document.body.appendChild(w); document.body.classList.add("noscroll");
    var $=function(s){return w.querySelector(s)};
    function toast(t){var e=$(".wd-toast"); e.textContent=t; e.classList.add("on"); clearTimeout(tt); tt=setTimeout(function(){e.classList.remove("on")},1800)}
    function list(){return tab==="H"?LOOKS:NAD.filter(imgOf)}

    // персонаж по высоте экрана, ноги внизу, по центру
    // фигура = обёртка: тень под ногами + картинка, двигаются вместе
    // как в КР: герой всегда крупно — голова у верха экрана, кадр чуть ниже колена (низ уходит за край экрана)
    /* какая часть фигуры видна (от макушки): чуть ниже колена — у всех одинаково */
    var VIS=.76;
    function place(f){var im=f.firstChild.nextSibling, iw=im.naturalWidth, ih=im.naturalHeight; if(!iw) return; var W=w.clientWidth, Hh=w.clientHeight, who=f.dataset.who;
      // верх = низ панели вкладок (в приложении на iPhone она ниже из-за выреза/часов — иначе головы уходят под неё)
      var tb=$(".wd-top"), tr=tb&&tb.getBoundingClientRect(), T=tr&&tr.height?Math.max(56,tr.bottom-w.getBoundingClientRect().top+6):56;
      var bx=$(".wd-nk"), ceil=T+(bx&&!bx.hidden?bx.offsetHeight+4:0);
      var zh=(Hh-T)/VIS, zt=Math.max(ceil,T+zh*(1-(TALL[who]||1)))-zh*.016, fx=FIT[(im.getAttribute("src")||"").replace(/^.*\/|\.webp.*$/g,"")];
      if(fx){zt+=fx[1]*zh; zh*=fx[0]}
      var ww=iw*zh/ih;
      f.style.width=ww+"px"; f.style.height=zh+"px"; f.style.left=(W-ww)/2+"px"; f.style.top=zt+"px"}
    // в памяти держим только текущий образ и соседние: на iPhone все картинки сразу (а их ~20 крупных) роняли вкладку
    var figs={};
    function mk(src,who){if(figs[src]) return figs[src]; var f=document.createElement("div"); f.className="wd-fig"; f.dataset.who=who; f.style.display="none";
      var sh=document.createElement("i"); sh.className="wd-shadow"; var im=document.createElement("img"); im.alt=""; im.draggable=false; im.decoding="async";
      f.appendChild(sh); f.appendChild(im); im.onload=function(){place(f)}; im.src=src; w.insertBefore(f,$(".wd-top")); if(im.complete) place(f); if(im.decode) im.decode().catch(function(){}); figs[src]=f; return f}
    function near(){var L=list(), n=L.length, keep={}; if(!n) return keep; [-1,0,1].forEach(function(d){var l=L[(idx+d+n)%n]; keep[imgOf(l)]=l.who}); return keep}
    function prune(){var keep=near(); Object.keys(figs).forEach(function(k){var f=figs[k]; if(!(k in keep)&&f!==fig){var im=f.lastChild; im.onload=null; im.removeAttribute("src"); f.remove(); delete figs[k]}});
      Object.keys(keep).forEach(function(k){mk(k,keep[k])})}
    // смена образа как в КР: из углов наползает тьма, накрывает экран, под ней меняется герой, тьма отступает
    var cv=document.createElement("canvas"); cv.className="wd-shade"; cv.setAttribute("aria-hidden","true"); w.insertBefore(cv,$(".wd-top"));
    var GW=64, GH=128, TM=null, cx=cv.getContext("2d"), idt=cx.createImageData(GW,GH);
    cv.width=GW; cv.height=GH;
    function tmap(){ // время, когда тьма доходит до точки: края раньше, «пальцы» тянутся к центру
      TM=new Float32Array(GW*GH); var ph=[], i, k; for(k=0;k<9;k++) ph.push([Math.random()*6.283,3+Math.floor(Math.random()*9),.4+Math.random()*.6]);
      var mn=9,mx=-9;
      for(var y=0;y<GH;y++) for(var x=0;x<GW;x++){var u=x/(GW-1)*2-1, v=(y/(GH-1)*2-1), r=Math.sqrt(u*u*.9+v*v*.55), a=Math.atan2(v,u), sp=0;
        for(k=0;k<9;k++) sp+=ph[k][2]*Math.pow(Math.max(0,Math.cos(ph[k][1]*(a-ph[k][0]))),6);
        var t=-r-.33*sp*Math.min(1,r*1.4)+.05*Math.sin(x*1.7+y*.9)*Math.cos(y*.7); TM[y*GW+x]=t; if(t<mn)mn=t; if(t>mx)mx=t}
      for(i=0;i<TM.length;i++) TM[i]=(TM[i]-mn)/(mx-mn)}
    function draw(t,soft){var d=idt.data, n=GW*GH; for(var i=0;i<n;i++){var a=soft?t:Math.min(1,Math.max(0,(t*1.35-TM[i])*5)); d[i*4]=4; d[i*4+1]=3; d[i*4+2]=9; d[i*4+3]=a*255}
      cx.putImageData(idt,0,0)}
    function shade(mid,done){var soft=!!(window.SFnoScare&&SFnoScare()); if(!soft) tmap(); cv.style.display="block"; var t0=null, IN=430, HOLD=90, OUT=520;
      function fr(ts){if(t0==null) t0=ts; var e=ts-t0;
        if(e<IN) draw(e/IN,soft); else if(e<IN+HOLD){if(mid){mid(); mid=null} draw(1,soft)} else if(e<IN+HOLD+OUT) draw(1-(e-IN-HOLD)/OUT,soft); else {draw(0,soft); cv.style.display="none"; done(); return}
        requestAnimationFrame(fr)}
      requestAnimationFrame(fr)}
    function swap(src){
      var nw=mk(src,(list()[idx]||{}).who);
      if(!fig){fig=nw; nw.style.display="block"; prune(); return}
      if(nw===fig) return;
      busy=true; var old=fig; w.classList.add("moving");
      shade(function(){old.style.display="none"; nw.style.display="block"; place(nw); fig=nw},function(){busy=false; w.classList.remove("moving"); prune()});
    }
    function ui(){
      var L=list(), l=L[idx];
      w.querySelectorAll(".wd-tabs button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-t")===tab)});
      $(".wd-gem span").textContent=st.gems; nk(); rs();
      if(l&&pairOther(l.id)&&wornHas(pairOther(l.id))&&!roseFound()) ytPrep();
      $(".wd-name b").textContent=l?l.who+" ·":""; $(".wd-name span").textContent=l?l.n:"";
      $(".wd-dots").innerHTML=L.map(function(x,j){return '<i class="'+(j===idx?"on":"")+'"></i>'}).join("");
      var a=$(".wd-act"), id=l?l.id:"";
      if(!l){a.className="wd-act worn"; a.textContent="Soon"; if(tab==="N") $(".wd-name span").textContent="Looks for your Nadine’s appearance are coming soon"}
      else if(st.worn[wk(l)]===id){a.className="wd-act worn"; a.textContent="Wearing"}
      else if(st.own.indexOf(id)>=0){a.className="wd-act"; a.innerHTML="<span>Apply</span>"}
      else {a.className="wd-act"; a.innerHTML='<span>Apply</span><span class="wd-pr">'+l.p+' 💎</span>'}
    }
    /* плашку примерки убрали (решение Юли): у каждого показывается его Надин — внешность и волосы, выбранные на сайте */
    function nk(){PREV=null}
    function step(d){if(busy) return; var n=list().length; if(n<2){toast("No other looks yet"); return} idx=(idx+d+n)%n; ui(); swap(imgOf(list()[idx]))}
    $(".wd-l").onclick=function(){step(-1)}; $(".wd-r").onclick=function(){step(1)};
    w.querySelectorAll(".wd-tabs button").forEach(function(b){b.onclick=function(){var t=b.getAttribute("data-t"); if(t===tab||busy) return; tab=t; idx=0; ui();
      var l=list()[0]; if(l) swap(imgOf(l)); else {if(fig) fig.style.display="none"; fig=null; toast("Nadine’s looks for your appearance are coming soon")}}});
    $(".wd-act").onclick=function(){var l=list()[idx]; if(!l) return; rc=true; var id=l.id; if(st.worn[wk(l)]===id) return;
      if(pairOther(id)&&wornHas(pairOther(id))&&!roseFound()&&(st.own.indexOf(id)>=0||st.gems>=l.p)) ytPlay();
      if(W){if(st.own.indexOf(id)<0&&st.gems<l.p){toast("Not enough diamonds 💎"); return}
        SFwinter.wear(id).then(function(){toast(l.who+": "+l.n); repaint(); if(/^(Надин:Певчая птичка|Говард:Белая роза)$/.test(id)) roseCheck(w,true)}).catch(function(e){ytStop(300); toast(SFwinter.msg(e))}); return}
      if(st.own.indexOf(id)<0){if(st.gems<l.p){toast("Not enough diamonds 💎"); return} st.gems-=l.p; st.own.push(id)}
      st.worn[wk(l)]=id; save(st); toast(l.who+": "+l.n); ui(); repaint(); if(/^(Надин:Певчая птичка|Говард:Белая роза)$/.test(id)) roseCheck(w,true)};
    var sx=null, moved=0;
    w.addEventListener("pointerdown",function(e){if(!e.target.closest("button")){sx=e.clientX; moved=0}});
    w.addEventListener("pointerup",function(e){if(sx==null) return; var dx=e.clientX-sx; sx=null; if(Math.abs(dx)>50) step(dx<0?1:-1);});
    function close(){w.classList.remove("on"); document.body.classList.remove("noscroll"); window.removeEventListener("resize",rs); document.removeEventListener("keydown",kd); setTimeout(function(){w.remove()},300)}
    function rs(){w.querySelectorAll(".wd-fig").forEach(place)}
    function kd(e){if(e.key==="Escape") close(); if(e.key==="ArrowRight") step(1); if(e.key==="ArrowLeft") step(-1)}
    $(".wd-x").onclick=close; window.addEventListener("resize",rs); document.addEventListener("keydown",kd);
    if(start){var si=LOOKS.map(function(l){return l.id}).indexOf(start); if(si>-1) idx=si}
    ui(); swap(imgOf(LOOKS[idx]));
    requestAnimationFrame(function(){w.classList.add("on")});
    function rcOnce(){if(rc||!w.isConnected) return; if(W&&!SFwinter.st()) return; rc=true; roseCheck(w,false)}
    setTimeout(rcOnce,700); if(W) SFwinter.on(function(){setTimeout(rcOnce,300)});
  };
})();
