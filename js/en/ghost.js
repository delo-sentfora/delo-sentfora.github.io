/* Пасхалка «Кто-то ещё здесь».
   Читатель затих — и сайт начинает листать кто-то другой. Никакого пальца или курсора: кнопки нажимаются сами,
   страница едет рывками, кто-то «читает»: останавливается, выделяет фразу, печатает с опечаткой.
   Ходит по сайту: сначала медленно, потом всё быстрее и хаотичнее открывает вкладки и досье, посреди хаоса мелькает лицо.
   Потом резкая тишина и досье Миранды. Если читатель трогает экран — оно замирает и отвечает («не трогай», «я же вижу»…) и продолжает.
   В конце — время на телефоне читателя, темнота, тишина и скример (img/ghost_scr.webp).
   Когда: раз за заход, если на сайте больше 45 секунд и 30 секунд ничего не трогать (и не открыто ни одно окно: блог Поппи, досье, бал…). ?test&ghost — через 3 секунды.
   С выключенными пугалками не бывает совсем. */
(function(){
var FORCE=!!window.SFTEST&&/[?&]ghost\b/.test(location.search), T0=Date.now(), last=Date.now(), done=false, run=false;
/* скример в конце — всегда первая картинка (решение Юли); посреди хаоса на миг мелькает она же */
var SCR="img/ghost_scr.webp?2";
function scary(){return window.SFnoScare&&SFnoScare()}
function busy(){return document.hidden||!!document.querySelector(".wn.on,.wd,.inv-wrap.full,.ny-cover,.x25-scr,.toast,.sx-ov,.inv-dlg,.ac-dlg,#pmodal:not([hidden]),#ep-gate:not([hidden]),.pp:not([hidden]),.me-sheet,.f13-desk,.f13-arch,.f13-vhs,.smap-lb:not([hidden]),.wn-ov,.rs,.gift")||document.body.classList.contains("noscroll")}
["pointerdown","pointermove","keydown","wheel","touchstart","scroll","focus","visibilitychange"].forEach(function(ev){window.addEventListener(ev,function(){if(!run) last=Date.now()},{passive:true,capture:true})});
/* нашёл один раз — больше не приходит (кроме ?ghost для проверки) */
function found(){if(window.SFeggGot) return SFeggGot("ghost"); try{return !!JSON.parse(localStorage.getItem("sentfor_eggs_v2")||"{}").ghost}catch(e){return false}}
setInterval(function(){if(done||run||scary()||(!FORCE&&found())) return; var on=Date.now()-T0, idle=Date.now()-last;
  if(FORCE?(on>3000&&idle>2500):(idle>30000)) if(!busy()) go()},1000);

function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function rnd(a,b){return a+Math.random()*(b-a)}
function go(){
  run=true; done=true; document.body.classList.add("gh-on"); /* на время пасхалки прячем подсказки поверх сайта (шар бала, язык, «тестовый режим») */
  var nth=0; try{nth=+(localStorage.getItem("sentfor_gh_n")||0); localStorage.setItem("sentfor_gh_n",String(nth+1))}catch(e){}
  var finalImg=SCR, flashImg=SCR;
  (new Image()).src=SCR;
  var lock=document.createElement("div"); lock.className="gh-lock"; document.body.appendChild(lock);
  /* SP — скорость: сначала всё медленно, с каждым действием быстрее (множитель времени падает до 0.12) */
  var SP=1, held=null, touches=0, say=null, SAY=["don’t touch","i can see you","stop it","you’re in my way","don’t leave","quiet"];
  function faster(k){SP=Math.max(.12,SP*(k||.82))}
  function T(ms){return ms*SP}
  /* читатель трогает экран — оно замирает и отвечает; дальше продолжает */
  lock.addEventListener("pointerdown",function(e){e.preventDefault(); var t=SAY[Math.min(touches,SAY.length-1)]; touches++; held=wait(2000+t.length*90); speak(t)});
  function speak(t){if(!say){say=document.createElement("p"); say.className="gh-say"; document.body.appendChild(say)}
    say.textContent=""; say.classList.add("on"); var i=0; (function ty(){if(!say) return; say.textContent=t.slice(0,++i); if(i<t.length) setTimeout(ty,rnd(70,150)); else setTimeout(function(){if(say) say.classList.remove("on")},1500)})()}
  function hold(){var h=held; held=null; return h||Promise.resolve()}
  function press(el){if(!el) return Promise.resolve(); return hold().then(function(){el.classList.add("gh-press"); return wait(T(rnd(140,220))+40)}).then(function(){el.classList.remove("gh-press"); el.click(); return wait(T(rnd(500,800)))})}
  /* прокрутка рывками, как пальцем: несколько толчков с паузами */
  function flick(to,el){var get=el?function(){return el.scrollTop}:function(){return scrollY}, set=el?function(y){el.scrollTop=y}:function(y){scrollTo(0,y)};
    var y0=get(), n=Math.min(3,Math.max(2,Math.round(Math.abs(to-y0)/(innerHeight*.45)))), p=hold();
    for(var k=1;k<=n;k++)(function(k){p=p.then(function(){var a=get(), b=y0+(to-y0)*k/n+(k<n?rnd(-40,40):0), t0=performance.now(), d=Math.max(60,T(rnd(220,340)));
      return new Promise(function(r){(function st(t){var u=Math.min(1,(t-t0)/d), e=1-Math.pow(1-u,3); set(a+(b-a)*e); if(u<1) requestAnimationFrame(st); else r()})(t0)}).then(function(){return wait(T(rnd(120,380)))})})})(k);
    return p}
  function typeIn(p,txt,typo){var i=0, s=""; return new Promise(function(r){
    (function ty(){if(held){held.then(function(){held=null; ty()}); return}
      if(typo&&i===typo[0]&&!typo.done){typo.done=1; s+=typo[1]; p.textContent=s; setTimeout(function(){s=s.slice(0,-typo[1].length); p.textContent=s; setTimeout(ty,rnd(180,300))},rnd(500,800)); return}
      s+=txt[i++]; p.textContent=s; if(i<txt.length) setTimeout(ty,txt[i-1]===" "?rnd(150,320):rnd(70,160)); else r()})()})}
  function select(el){try{var tn=el.firstChild; while(tn&&tn.nodeType!==3) tn=tn.nextSibling; if(!tn) return; var L=tn.textContent.length, a=Math.floor(L*.2), b=Math.min(L,a+Math.max(12,Math.floor(L*.45)));
    var r=document.createRange(), s=getSelection(); r.setStart(tn,a); r.setEnd(tn,a); s.removeAllRanges(); s.addRange(r);
    var k=a; return new Promise(function(res){(function grow(){k=Math.min(b,k+3); r.setEnd(tn,k); s.removeAllRanges(); s.addRange(r); if(k<b) setTimeout(grow,40); else res()})()})}catch(e){}}
  function tab(k){return document.querySelector('.tab[data-tab="'+k+'"]')}
  function tabs(){return ["weird","evidence","questions","theories","people","ts1","threads"].map(tab).filter(function(b){return b&&!b.hidden})}
  /* только обычные досье (#pmodal): карточка «Дело №13» и другие пасхалочные открывают своё окно, которое нечто не умеет закрывать */
  function cards(){return [].filter.call(document.querySelectorAll("#people .pin:not([disabled]),#people button:not([disabled])"),function(b){return b.querySelector("img")&&!b.closest(".f13-person")&&!/f13|egg/.test(b.className)})}
  function pmOpen(){var m=document.getElementById("pmodal"); return m&&!m.hidden}
  function pmClose(){var x=document.getElementById("pm-close"); if(pmOpen()&&x) x.click()}
  function anyTab(){var t=tabs(); return press(t[Math.floor(Math.random()*t.length)]).then(function(){faster(); return flick(scrollY+innerHeight*rnd(.4,1.6))})}
  function anyCard(){return press(tab("people")).then(function(){var c=cards(); if(!c.length) return; var b=c[Math.floor(Math.random()*c.length)];
    return flick(b.getBoundingClientRect().top+scrollY-innerHeight*.3).then(function(){return press(b)}).then(function(){faster(); var card=document.querySelector("#pmodal .pm-card"); if(card) return flick(card.scrollHeight*rnd(.3,.8),card)}).then(function(){return wait(T(600))}).then(pmClose)})}
  function flash(){var fl=document.createElement("div"); fl.className="gh-flash"; fl.innerHTML='<img src="'+flashImg+'" alt="">'; document.body.appendChild(fl); return wait(110).then(function(){fl.remove()})}
  var now=new Date(), hh=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0"), night=now.getHours()>=22||now.getHours()<6;
  if(window.SFsfx){SFsfx.prep("ghost_scr"); SFsfx.duck(90)}

  /* план: сначала медленно и по одному, потом всё чаще и хаотичнее, лицо мелькает посреди хаоса, затем резкая тишина и Миранда */
  var plan=[function(){return wait(800)}, function(){return flick(scrollY+innerHeight*.7)}, function(){return wait(T(900))}, function(){return flick(Math.max(0,scrollY-innerHeight*.3))},
    function(){return press(tab("weird")).then(function(){return flick(scrollY+innerHeight*1.2)})}, function(){faster(.75); return anyCard()}];
  for(var i=0;i<4;i++) plan.push(anyTab);
  plan.push(anyCard, anyTab, flash, anyTab, anyCard);
  for(var j=0;j<6;j++) plan.push(Math.random()<.5?anyTab:anyCard);
  plan.push(anyTab, flash, anyCard, anyTab, anyTab);
  plan.push(function(){pmClose(); SP=1; return flick(0)}, function(){return wait(1600)});
  var chain=Promise.resolve(); plan.forEach(function(f){chain=chain.then(function(){return f()})});

  chain
  /* финал: досье Миранды медленно; читает, выделяет фразу, дописывает строчки */
  .then(function(){return press(tab("people"))})
  .then(function(){var card=cards().filter(function(b){return /Миранд|Mirand/.test(b.querySelector("img").alt)})[0];
    if(!card){if(window.SFdossier) SFdossier("miranda"); return wait(900)}
    return flick(card.getBoundingClientRect().top+scrollY-innerHeight*.3).then(function(){return wait(rnd(600,900))}).then(function(){return press(card)}).then(function(){if(!pmOpen()&&window.SFdossier) SFdossier("miranda"); return wait(1000)})})
  .then(function(){var card=document.querySelector("#pmodal .pm-card"), facts=document.querySelectorAll("#pm-body .pm-facts li"); if(!card) return;
    var mid=facts[Math.min(facts.length-1,Math.floor(facts.length/2))];
    return flick(mid?mid.offsetTop-card.clientHeight*.3:card.scrollHeight/2,card).then(function(){return wait(500)}).then(function(){return mid&&select(mid.querySelector("p")||mid)}).then(function(){return wait(1100)})
      .then(function(){try{getSelection().removeAllRanges()}catch(e){} return flick(card.scrollHeight,card)})})
  .then(function(){var body=document.getElementById("pm-body"); if(!body) return; var p=document.createElement("p"); p.className="gh-note"; body.appendChild(p);
    var card=document.querySelector("#pmodal .pm-card"); if(card) card.scrollTop=card.scrollHeight;
    return wait(900).then(function(){return typeIn(p,"she sees you reading this",[25,"е"])})})
  .then(function(){var body=document.getElementById("pm-body"); if(!body) return; var p=document.createElement("p"); p.className="gh-note n2"; body.appendChild(p);
    var card=document.querySelector("#pmodal .pm-card"); if(card) card.scrollTop=card.scrollHeight;
    return wait(1300).then(function(){return typeIn(p,night?"it’s already "+hh+". why aren’t you asleep?":hh+". i’m always here at this time")}).then(function(){return wait(1800)})})
  .catch(function(){})
  /* темнота, тишина — и скример */
  .then(function(){var dk=document.createElement("div"); dk.className="gh-dark"; document.body.appendChild(dk); requestAnimationFrame(function(){dk.classList.add("on")});
    if(say){say.remove(); say=null} lock.style.pointerEvents="none";
    return wait(1400+2200).then(function(){
      var sc=document.createElement("div"); sc.className="gh-scr"; sc.innerHTML='<img src="'+finalImg+'" alt="">'; document.body.appendChild(sc);
      if(window.SFsfx) SFsfx.ghostScream(); if(navigator.vibrate) try{navigator.vibrate([200,60,300])}catch(e){}
      return wait(1100).then(function(){sc.remove(); dk.remove()})})})
  .then(function(){
    try{getSelection().removeAllRanges()}catch(e){}
    pmClose(); [].forEach.call(document.querySelectorAll(".f13-desk .f13-x"),function(x){x.click()});
    [].forEach.call(document.querySelectorAll(".gh-lock,.gh-dark,.gh-scr,.gh-say,.gh-flash"),function(e){e.remove()});
    var t=tab("people"); if(t) t.click(); scrollTo(0,0);
    document.body.classList.remove("gh-on"); run=false; if(window.SFegg) SFegg("ghost")});
}
})();
