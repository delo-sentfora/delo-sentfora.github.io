/* Звуки пасхалок — всё синтезируется на лету (Web Audio), без файлов.
   window.SFsfx: frost (иней нарастает), squeak (палец по стеклу), step (шаг по снегу),
   click / light (выключатель и свет в проявочной), sting (снимок №25), eyes (Джимми), twin (сёстры).
   Страшные (sting, eyes) молчат, если читатель выключил пугалки.
   iPhone: звук можно включить только после касания, поэтому контекст «будим» на первом нажатии. */
(function(){
var AC=window.AudioContext||window.webkitAudioContext, c=null, out=null;
function ctx(){if(!AC) return null; try{if(!c){c=new AC(); out=c.createGain(); out.gain.value=.9; out.connect(c.destination)} if(c.state==="suspended") c.resume()}catch(e){return null} return c.state==="running"?c:null}
/* iPhone: resume() срабатывает не сразу — ждём его и тогда сразу запускаем музыку и догружаем записи */
var woke=false;
function wake(){ctx(); if(!c||woke) return;
  try{var sb=c.createBufferSource(); sb.buffer=c.createBuffer(1,1,22050); sb.connect(c.destination); sb.start(0)}catch(e){} var go=function(){if(woke||c.state!=="running") return; woke=true; ["touchend","click","keydown","pointerdown","pointerup"].forEach(function(ev){document.removeEventListener(ev,wake,true)});
  musSync(); setTimeout(function(){["ny_frost","ny_write","ny_steps","dr_switch","ny_scream"].forEach(load)},1500)};
  if(c.state==="running") go(); else try{c.resume().then(go)}catch(e){}}
/* записи Юли (audio/): грузим один раз и играем через Web Audio; пока не загрузились — синтез */
var BUF={};
/* RAW — уже скачанные файлы (музыку качаем сразу при загрузке страницы, ещё до первого касания) */
var RAW={};
function pre(n){if(!RAW[n]) try{RAW[n]=fetch("audio/"+n+".mp3").then(function(r){if(!r.ok) throw 0; return r.arrayBuffer()}); RAW[n].catch(function(){delete RAW[n]})}catch(e){} return RAW[n]}
function load(n){if(BUF[n]||!c) return; var pr=pre(n); if(!pr) return; BUF[n]=1; pr.then(function(ab){return new Promise(function(res,rej){c.decodeAudioData(ab.slice(0),res,rej)})}).then(function(b){BUF[n]=b; if(n==="ny_music") musSync()}).catch(function(){delete BUF[n]; delete RAW[n]})}
function preMus(){pre("ny_music");
  /* контекст можно создать заранее (он «спит» до касания) — тогда музыка уже раскодирована и после касания играет сразу */
  try{if(AC&&!c){c=new AC(); out=c.createGain(); out.gain.value=.9; out.connect(c.destination)} load("ny_music")}catch(e){}}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",preMus); else preMus();
function rec(n,vol,off,dur){var a=ctx(); if(!a) return null; var b=BUF[n]; if(!b||b===1){load(n); return null}
  var t=a.currentTime, s=c.createBufferSource(), g=c.createGain(); s.buffer=b; off=off||0; dur=Math.min(dur||b.duration-off,b.duration-off);
  g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol||1,t+.03); g.gain.setValueAtTime(vol||1,t+Math.max(.04,dur-.08)); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(g); g.connect(out); s.start(t,off,dur+.02); return {stop:function(){try{g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(.0001,c.currentTime,.15); s.stop(c.currentTime+.6)}catch(e){}}}}
["touchend","click","keydown","pointerdown","pointerup"].forEach(function(ev){document.addEventListener(ev,wake,true)});
function scary(){return window.SFnoScare&&SFnoScare()}
/* зимние звуки — только пока включено новогоднее оформление */
function ny(){return document.documentElement.classList.contains("sf-ny")}
function noiseBuf(len,shape){var b=c.createBuffer(1,Math.max(1,Math.floor(c.sampleRate*len)),c.sampleRate), d=b.getChannelData(0); for(var i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*(shape?shape(i/d.length):1); return b}
function env(g,t,a,peak,hold,rel){g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(peak,t+a); g.gain.setValueAtTime(peak,t+a+hold); g.gain.exponentialRampToValueAtTime(.0001,t+a+hold+rel)}
function burst(t,len,type,f,q,vol,shape){var s=c.createBufferSource(); s.buffer=noiseBuf(len,shape); var fl=c.createBiquadFilter(); fl.type=type; fl.frequency.value=f; fl.Q.value=q; var g=c.createGain(); g.gain.value=vol; s.connect(fl); fl.connect(g); g.connect(out); s.start(t); return s}
function tone(t,type,f,vol,a,hold,rel,dest){var o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); env(g,t,a,vol,hold,rel); o.connect(g); g.connect(dest||out); o.start(t); o.stop(t+a+hold+rel+.05); return o}

/* иней нарастает: россыпь ледяных потрескиваний, всё гуще, и тонкий звон */
function frost(dur){if(!ny()) return; duck(6.2); if(rec("ny_frost",.9)) return; var a=ctx(); if(!a) return; var t=a.currentTime, D=(dur||2400)/1000;
  for(var i=0;i<46;i++){var k=Math.pow(Math.random(),.6)*D; burst(t+k,.012+Math.random()*.02,"highpass",3500+Math.random()*4000,.7,.09+Math.random()*.14,function(x){return Math.pow(1-x,4)})}
  var s=c.createBufferSource(); s.buffer=noiseBuf(D+.8); var bp=c.createBiquadFilter(); bp.type="bandpass"; bp.frequency.setValueAtTime(5000,t); bp.frequency.linearRampToValueAtTime(8000,t+D); bp.Q.value=4;
  var g=c.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.05,t+D*.8); g.gain.exponentialRampToValueAtTime(.0001,t+D+.7); s.connect(bp); bp.connect(g); g.connect(out); s.start(t)}

/* палец по запотевшему стеклу: прерывистый писк (палец то цепляется, то скользит) и шорох */
/* скрежет по стеклу (запись ny_write): каждая буква мягко затихает, и за ней тянется негромкое эхо */
var echo=null;
function echoBus(){if(echo) return echo; var d=c.createDelay(1), fb=c.createGain(), lp=c.createBiquadFilter(), wet=c.createGain();
  d.delayTime.value=.19; fb.gain.value=.38; lp.type="lowpass"; lp.frequency.value=2600; wet.gain.value=.32;
  d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(wet); wet.connect(out); echo=d; return d}
function scrape(off,dur){var a=ctx(); if(!a) return false; var b=BUF.ny_write; if(!b||b===1){load("ny_write"); return false}
  var t=a.currentTime, REL=.35, len=Math.min(dur+REL,b.duration-off), s=c.createBufferSource(), g=c.createGain(), V=.85; s.buffer=b;
  g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(V,t+.05); g.gain.setValueAtTime(V,t+Math.max(.06,dur-.05)); g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.1,len));
  s.connect(g); g.connect(out); g.connect(echoBus()); s.start(t,off,len+.02); return true}
var WR=[[1.0,2.35],[2.75,4.0]];
function squeak(dur){if(!ny()) return; duck(2.2); var r=WR[Math.random()<.5?0:1], L=r[1]-r[0], d=Math.min(Math.max(.15,dur||.4),L);
  if(scrape(r[0]+Math.random()*(L-d),d)) return; var a=ctx(); if(!a) return; var t=a.currentTime, D=Math.max(.12,dur||.4);
  var o=c.createOscillator(); o.type="sawtooth"; var f0=900+Math.random()*500; o.frequency.setValueAtTime(f0,t);
  for(var k=.06;k<D;k+=.06) o.frequency.linearRampToValueAtTime(f0*(.85+Math.random()*.35),t+k);
  var bp=c.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=f0*1.6; bp.Q.value=6;
  var trem=c.createOscillator(), tg=c.createGain(); trem.frequency.value=28+Math.random()*14; tg.gain.value=.5; trem.connect(tg);
  var g=c.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.32,t+.04); g.gain.setValueAtTime(.32,t+D-.05); g.gain.exponentialRampToValueAtTime(.0001,t+D+.05);
  var am=c.createGain(); am.gain.value=.5; tg.connect(am.gain);
  o.connect(bp); bp.connect(am); am.connect(g); g.connect(out); o.start(t); trem.start(t); o.stop(t+D+.1); trem.stop(t+D+.1);
  burst(t,D,"bandpass",2600,1.2,.08,function(x){return Math.sin(Math.PI*x)})}

/* шаг по снегу: хруст (зернистый шум) и мягкий глухой удар */
/* вся прогулка — одной записью шагов (sec секунд); вернёт null, если записи нет, и тогда шаги по одному синтезом */
function walk(sec){if(!ny()) return null; duck((sec||9)+1); return rec("ny_steps",.8,0,sec)}
function step(vol){if(!ny()) return; var a=ctx(); if(!a) return; var t=a.currentTime, v=vol||1;
  var grains=function(x){return (Math.random()<.35?1:.25)*Math.pow(1-x,1.6)*Math.min(1,x*12)};
  burst(t,.16+Math.random()*.06,"bandpass",1300+Math.random()*900,.9,.45*v,grains);
  burst(t+.02,.12,"highpass",4200,.7,.08*v,grains);
  burst(t,.1,"lowpass",220,.7,.25*v,function(x){return Math.pow(1-x,3)})}

/* проявочная: щелчок выключателя; белый свет — гудение лампы и треск засвечиваемой плёнки */
function click(){duck(1.2); if(rec("dr_switch",1)) return; var a=ctx(); if(!a) return; var t=a.currentTime; burst(t,.018,"bandpass",2600,2,.5,function(x){return 1-x}); burst(t+.035,.012,"bandpass",1800,2,.3,function(x){return 1-x})}
function light(){ctx(); duck(6.5); load("dr_scream");
  /* щелчок и вспышка с подзарядом — запись (audio/dr_flash.mp3); если файл не играет, синтез */
  try{var au=new Audio("audio/dr_flash.mp3"); au.volume=.8; var pr=au.play(); if(pr&&pr.catch) pr.catch(function(){synthLight()}); return}catch(e){}
  synthLight()}
function synthLight(){var a=ctx(); if(!a) return; var t=a.currentTime; click();
  var o=c.createOscillator(); o.type="sawtooth"; o.frequency.value=100; var lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=900;
  var g=c.createGain(); g.gain.setValueAtTime(.0001,t); [[.05,.06],[.12,.005],[.2,.07],[.26,.004],[.34,.06],[1.6,.04],[3.2,.0001]].forEach(function(p){g.gain.exponentialRampToValueAtTime(p[1],t+p[0])});
  o.connect(lp); lp.connect(g); g.connect(out); o.start(t); o.stop(t+3.3);
  for(var i=0;i<60;i++) burst(t+.3+Math.random()*3.5,.01,"highpass",2500,.7,.04+Math.random()*.06,function(x){return 1-x})}

/* снимок №25: удар, низкий гул, режущий высокий скрип и диссонанс */
function sting(){if(scary()) return; duck(4.5); var a=ctx(); if(!a) return; var t=a.currentTime;
  var o=c.createOscillator(), g=c.createGain(); o.type="sine"; o.frequency.setValueAtTime(90,t); o.frequency.exponentialRampToValueAtTime(32,t+1.4); env(g,t,.01,.9,.15,1.6); o.connect(g); g.connect(out); o.start(t); o.stop(t+2);
  burst(t,.5,"lowpass",400,.7,.6,function(x){return Math.pow(1-x,2)});
  var bus=c.createGain(); bus.gain.setValueAtTime(.0001,t); bus.gain.exponentialRampToValueAtTime(.07,t+.25); bus.gain.setValueAtTime(.07,t+1.8); bus.gain.exponentialRampToValueAtTime(.0001,t+3.6); bus.connect(out);
  [311,329.6,466,493.9].forEach(function(f,i){var s=c.createOscillator(); s.type="sawtooth"; s.frequency.setValueAtTime(f,t); s.frequency.linearRampToValueAtTime(f*(i%2?1.03:.97),t+3.5); var lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=2200; s.connect(lp); lp.connect(bus); s.start(t); s.stop(t+3.7)});
  var n=c.createBufferSource(); n.buffer=noiseBuf(2.2); var bp=c.createBiquadFilter(); bp.type="bandpass"; bp.Q.value=12; bp.frequency.setValueAtTime(2200,t+.1); bp.frequency.exponentialRampToValueAtTime(7000,t+1.6);
  var ng=c.createGain(); env(ng,t+.1,.2,.22,1,.8); n.connect(bp); bp.connect(ng); ng.connect(out); n.start(t+.1)}

/* снимок №25 во весь экран — крик (запись Юли audio/dr_scream.mp3), без записи — синтез */
function scream25(){if(scary()) return; duck(2); if(rec("dr_scream",.85,0,1.2)) return; sting()}
/* «Кто-то ещё здесь» (js/ghost.js): скример — запись audio/ghost_scr.mp3, без неё — синтез */
function ghostScream(){if(scary()) return; duck(3); if(rec("ghost_scr",.9)) return; sting()}
/* «Я уже внутри»: силуэт врезается в стекло — глухой удар, дребезг стекла и резкий визг */
function slam(){if(scary()) return; duck(4); if(rec("ny_scream",1)) return; var a=ctx(); if(!a) return; var t=a.currentTime;
  var o=c.createOscillator(), g=c.createGain(); o.type="sine"; o.frequency.setValueAtTime(120,t); o.frequency.exponentialRampToValueAtTime(40,t+.35); env(g,t,.004,1,.05,.6); o.connect(g); g.connect(out); o.start(t); o.stop(t+.8);
  burst(t,.25,"lowpass",900,.7,1,function(x){return Math.pow(1-x,3)});
  [1830,2710,3950,5200].forEach(function(f,i){tone(t+.005,"sine",f,.07/(i+1),.002,0,.9+Math.random()*.5)});
  burst(t+.02,.6,"highpass",5000,.7,.12,function(x){return Math.pow(1-x,2)});
  var n=c.createBufferSource(); n.buffer=noiseBuf(1.4); var bp=c.createBiquadFilter(); bp.type="bandpass"; bp.Q.value=9; bp.frequency.setValueAtTime(1800,t+.05); bp.frequency.exponentialRampToValueAtTime(5200,t+.5); bp.frequency.exponentialRampToValueAtTime(3000,t+1.3);
  var ng=c.createGain(); env(ng,t+.05,.05,.35,.4,.8); n.connect(bp); bp.connect(ng); ng.connect(out); n.start(t+.05);
  /* визг: связка расстроенных высоких голосов с дрожью */
  var sh=c.createGain(); env(sh,t+.03,.03,.22,.55,.7); var sb=c.createBiquadFilter(); sb.type="bandpass"; sb.frequency.value=1700; sb.Q.value=1.4; sb.connect(sh); sh.connect(out);
  [1180,1255,1390,1520].forEach(function(f){var o2=c.createOscillator(); o2.type="sawtooth"; o2.frequency.setValueAtTime(f,t); o2.frequency.linearRampToValueAtTime(f*1.12,t+.25); o2.frequency.linearRampToValueAtTime(f*.9,t+1.3);
    var v=c.createOscillator(), vg=c.createGain(); v.frequency.value=9+Math.random()*5; vg.gain.value=f*.03; v.connect(vg); vg.connect(o2.frequency); o2.connect(sb); o2.start(t); v.start(t); o2.stop(t+1.4); v.stop(t+1.4)})}
/* Джимми: свет ловит глаза — тяжёлый двойной удар сердца и тонкий звенящий гул */
function eyes(){if(scary()) return; duck(3.5); var a=ctx(); if(!a) return; var t=a.currentTime;
  [0,.32].forEach(function(d,i){var o=c.createOscillator(), g=c.createGain(); o.type="sine"; o.frequency.setValueAtTime(70,t+d); o.frequency.exponentialRampToValueAtTime(38,t+d+.25); env(g,t+d,.008,i?.45:.6,.04,.3); o.connect(g); g.connect(out); o.start(t+d); o.stop(t+d+.45)});
  tone(t+.15,"sine",880,.03,.6,1.2,1.4); tone(t+.15,"sine",929,.025,.6,1.2,1.4);
  burst(t+.1,2.2,"bandpass",500,3,.05,function(x){return Math.sin(Math.PI*x)})}

/* сёстры: музыкальная шкатулка — одна нота дважды, вторая чуть фальшивит */
function twin(){duck(2.6); var a=ctx(); if(!a) return; var t=a.currentTime;
  function pluck(at,f,v){tone(at,"sine",f,v,.005,0,1.4); tone(at,"triangle",f*2,v*.25,.005,0,.6)}
  pluck(t,1046.5,.18); pluck(t+.42,1046.5*1.035,.16); pluck(t+1.05,784,.09); pluck(t+1.05,784*1.04,.08)}

/* ===== жуткий рождественский мотив (audio/ny_music.mp3, 24 с) — тихо по кругу, пока включено новогоднее оформление.
   Пока звучит пасхалка, мотив затихает и потом возвращается. Молчит, если выключены пугалки или сама музыка (sentfor_nymusic=0).
   Пока только в тестовом режиме. ===== */
var MV=.015, XF=.4, mus=null, duckN=0, duckT=0;
function musWant(){var off=false; try{off=localStorage.getItem("sentfor_nymusic")==="0"}catch(e){}
  if(off||!ny()||scary()||document.hidden) return false;
  /* на сайте играет видео или запись со звуком — мотив молчит */
  return ![].some.call(document.querySelectorAll("video,audio"),function(m){return !m.paused&&!m.muted&&!m.ended})}
function musStart(){var a=ctx(); if(!a||mus) return; var b=BUF.ny_music; if(!b||b===1){load("ny_music"); return}
  var bus=c.createGain(); bus.gain.setValueAtTime(0,a.currentTime); bus.gain.linearRampToValueAtTime(duckN?0:MV,a.currentTime+.5); bus.connect(out);
  mus={bus:bus,src:[],tm:0};
  (function next(t){if(!mus) return; var s=c.createBufferSource(), g=c.createGain(); s.buffer=b; var D=b.duration;
    g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(1,t+XF); g.gain.setValueAtTime(1,t+D-XF); g.gain.exponentialRampToValueAtTime(.0001,t+D);
    s.connect(g); g.connect(bus); s.start(t); s.stop(t+D+.05); mus.src.push(s); if(mus.src.length>3) mus.src.shift();
    mus.tm=setTimeout(function(){next(t+D-XF)},Math.max(0,(t+D-XF-c.currentTime-1.5)*1000))})(a.currentTime+.05)}
function musStop(){if(!mus) return; var m=mus; mus=null; clearTimeout(m.tm); try{m.bus.gain.cancelScheduledValues(c.currentTime); m.bus.gain.setTargetAtTime(.0001,c.currentTime,.4)}catch(e){} setTimeout(function(){m.src.forEach(function(s){try{s.stop()}catch(e){}}); try{m.bus.disconnect()}catch(e){}},2000)}
function musSync(){if(musWant()) musStart(); else musStop()}
/* пасхалка звучит sec секунд: мотив затихает и потом мягко возвращается */
var duckUntil=0;
function duck(sec){duckN++; if(mus) try{mus.bus.gain.cancelScheduledValues(c.currentTime); mus.bus.gain.setTargetAtTime(.0001,c.currentTime,.12)}catch(e){}
  /* несколько звуков подряд: музыка ждёт, пока закончится самый долгий */
  duckUntil=Math.max(duckUntil,Date.now()+(sec||2)*1000);
  clearTimeout(duckT); duckT=setTimeout(function(){duckN=0; duckUntil=0; if(mus) try{mus.bus.gain.cancelScheduledValues(c.currentTime); mus.bus.gain.setTargetAtTime(MV,c.currentTime,.8)}catch(e){}},duckUntil-Date.now())}
setInterval(musSync,1500); document.addEventListener("visibilitychange",musSync);
if(window.MutationObserver) new MutationObserver(musSync).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
function musicSet(on){try{if(on) localStorage.removeItem("sentfor_nymusic"); else localStorage.setItem("sentfor_nymusic","0")}catch(e){} musSync()}
function musicOn(){try{return localStorage.getItem("sentfor_nymusic")!=="0"}catch(e){return true}}

window.SFsfx={ghostScream:ghostScream,prep:function(){[].forEach.call(arguments,function(n){ctx(); load(n)})},music:{on:musicOn,set:musicSet},duck:duck,slam:slam,scream25:scream25,frost:frost,squeak:squeak,step:step,walk:walk,click:click,light:light,sting:sting,eyes:eyes,twin:twin, _out:function(){ctx(); return out}};
})();
