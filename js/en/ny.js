/* «Новогодний Сентфор» — оформление, которое покупают за алмазы в Зимнем бале (класс html.sf-ny ставит js/winter.js).
   Снег по всему сайту, иней по углам экрана (протирается пальцем). В Старом Сентфоре и в негативе из досье Элис всё это прячется. */
(function(){
  var html=document.documentElement, RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  function on(){return html.classList.contains("sf-ny")}
  function busy(){var b=document.body.classList; return b.contains("noscroll")||b.contains("old")||html.classList.contains("sx-neg")||document.hidden}
  var dpr=Math.min(1.5,window.devicePixelRatio||1), W=0, H=0, live=false;

  /* ===== снег =====
     снежинки — обычные элементы с CSS-анимацией (падение + покачивание). Её крутит видеокарта, сайт не тратит на снег ни кадра:
     раньше снег рисовался на холсте каждый кадр, и на телефоне всё начинало подлагивать */
  var sc;
  function snowMake(){
    sc=document.createElement("div"); sc.className="ny-snow"; sc.setAttribute("aria-hidden","true");
    var n=RM?18:Math.round(innerWidth<700?Math.min(40,innerWidth*innerHeight/18000):Math.min(80,innerWidth*innerHeight/9000)), h="";
    for(var i=0;i<n;i++){var r=.6+Math.random()*2, d=(1/(.25+Math.random()*.7))*(14/(.6+r*.3)), sw=4+Math.random()*5;
      h+='<i style="left:'+(Math.random()*100).toFixed(2)+'%;animation-duration:'+d.toFixed(1)+'s;animation-delay:-'+(Math.random()*d).toFixed(1)+'s"><b style="width:'+(r*2).toFixed(1)+'px;height:'+(r*2).toFixed(1)+'px;opacity:'+(.3+r*.18).toFixed(2)+';animation-duration:'+sw.toFixed(1)+'s;animation-delay:-'+(Math.random()*sw).toFixed(1)+'s"></b></i>'}
    sc.innerHTML=h; document.body.appendChild(sc);
  }

  /* ===== иней по углам: базовый слой + маска «протёртого», которая затягивается обратно ===== */
  var fc, fx, base, bx, mask, mx, frost=new Image(), fReady=false, dirty=0;
  frost.src="img/ny_frost.webp"; frost.onload=function(){fReady=true; if(live) frostBase()};
  /* на телефоне иней меньше и бледнее, чтобы не перегружать */
  function phone(){return W<700}
  function fsize(){return phone()?Math.min(W*.5,220):Math.min(Math.max(W,H)*.36,Math.min(W,H)*.6,380)}
  function frostMake(){
    fc=document.createElement("canvas"); fc.className="ny-frost"; fc.setAttribute("aria-hidden","true"); document.body.appendChild(fc); fx=fc.getContext("2d");
    base=document.createElement("canvas"); bx=base.getContext("2d"); mask=document.createElement("canvas"); mx=mask.getContext("2d");
  }
  function frostBase(){
    if(!fReady||!base) return; var s=fsize();
    [base,mask].forEach(function(c){c.width=W*dpr; c.height=H*dpr}); bx.setTransform(dpr,0,0,dpr,0,0); mx.setTransform(dpr,0,0,dpr,0,0);
    bx.clearRect(0,0,W,H);
    [[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]].forEach(function(c,i){bx.save(); bx.translate(c[0],c[1]); bx.scale(c[2],c[3]); bx.globalAlpha=phone()?(i<2?.75:.7):i<2?.72:.55; bx.drawImage(frost,0,0,s*(i%2?.92:1),s*(i%2?.92:1)); bx.restore()});
    frostPaint();
  }
  function frostPaint(){fx.clearRect(0,0,W,H); fx.drawImage(base,0,0,W,H); fx.save(); fx.globalCompositeOperation="destination-out"; fx.drawImage(mask,0,0,W,H); fx.restore()}
  function nearFrost(x,y){var s=fsize()*.78; var b=bottom(); return Math.hypot(x,y)<s||Math.hypot(W-x,y)<s||Math.hypot(x,b-y)<s*.95||Math.hypot(W-x,b-y)<s*.95}
  /* низ инея — по низу холста (холст высотой с экран без панели Safari, поэтому при прокрутке ничего не ездит) */
  function bottom(){return H}
  var lx=null, ly=null;
  function wipe(x,y){
    if(!live||!fReady||busy()) return;
    if(!nearFrost(x,y)){lx=null; return}
    mx.globalCompositeOperation="source-over"; mx.strokeStyle="#000"; mx.lineCap="round"; mx.lineWidth=34;
    mx.beginPath(); mx.moveTo(lx==null?x:lx,ly==null?y:ly); mx.lineTo(x,y); mx.stroke();
    if(lx!=null) rub(Math.hypot(x-lx,y-ly));
    lx=x; ly=y; dirty=Date.now(); kick();
  }
  function frostTick(){
    if(Date.now()-dirty<6000){mx.save(); mx.globalCompositeOperation="destination-out"; mx.globalAlpha=.035; mx.fillRect(0,0,W,H); mx.restore(); frostPaint()}
  }
  window.addEventListener("pointermove",function(e){if(e.pointerType==="mouse"||e.pointerType==="pen") wipe(e.clientX,e.clientY)},{passive:true}); /* мышью можно просто водить */
  window.addEventListener("pointerup",function(){lx=null},{passive:true});
  /* на телефоне: приложил палец к инею и чуть подержал (или сразу повёл вбок) — протираем, страница не листается;
     повёл вверх-вниз сразу — обычная прокрутка */
  var tx=null, ty=null, tmode=0, hold=0;
  function tEnd(){clearTimeout(hold); lx=null; tx=null; tmode=0; html.classList.remove("ny-rubbing")}
  window.addEventListener("touchstart",function(e){var t=e.touches[0]; tEnd(); if(!t||!live||busy()||e.touches.length>1||!nearFrost(t.clientX,t.clientY)) return;
    tx=t.clientX; ty=t.clientY; html.classList.add("ny-rubbing");
    hold=setTimeout(function(){if(tx==null||tmode) return; tmode=1; wipe(tx,ty)},280)},{passive:true});
  window.addEventListener("touchmove",function(e){var t=e.touches[0]; if(!t||tx==null) return;
    if(!tmode){var dx=Math.abs(t.clientX-tx), dy=Math.abs(t.clientY-ty); if(dx+dy<8) return; clearTimeout(hold); tmode=dx>dy?1:2; if(tmode===2) html.classList.remove("ny-rubbing")}
    if(tmode===1){if(e.cancelable) e.preventDefault(); wipe(t.clientX,t.clientY)}},{passive:false});
  window.addEventListener("touchend",tEnd,{passive:true}); window.addEventListener("touchcancel",tEnd,{passive:true});

  /* ===== пасхалка «Надпись на стекле»: долго протирать иней — он нарастает с краёв экрана,
     и кто-то медленно, штрих за штрихом, пишет пальцем по запотевшей середине ===== */
  var rubs=[], cov=null;
  function rub(d){
    if(cov||!d) return;
    var now=Date.now(); rubs.push([now,d]); rubs=rubs.filter(function(r){return now-r[0]<9000});
    var sum=rubs.reduce(function(a,r){return a+r[1]},0);
    if(sum>(phone()?520:1500)){rubs=[]; cover()}}
  /* буквы одной линией, как пишут пальцем: штрихи — ломаные в клетке высотой 1 (y вниз), w — ширина буквы */
  function bowl(x0,x1,y0,y1,left){var r=Math.min((y1-y0)/2,x1-x0), cy=(y0+y1)/2, p=[], i, a;
    if(!left){p.push([x0,y0]); for(i=0;i<=10;i++){a=-Math.PI/2+Math.PI*i/10; p.push([x1-r+Math.cos(a)*r,cy+Math.sin(a)*(y1-y0)/2])} p.push([x0,y1])}
    else{p.push([x1,y0]); for(i=0;i<=10;i++){a=-Math.PI/2-Math.PI*i/10; p.push([x0+r+Math.cos(a)*r,cy+Math.sin(a)*(y1-y0)/2])} p.push([x1,y1])}
    return p}
  /* ключи — коды букв кириллицы (чтобы сборка английской версии не трогала буквы) и латиница для /en */
  var E_={w:.54,s:[[[.52,.02],[.06,.02],[.06,1],[.53,1]],[[.06,.5],[.44,.5]]]}, R_=[[.06,1],[.06,.02]].concat(bowl(.06,.54,.02,.52).slice(1));
  var GL={
    1071:{w:.62,s:[bowl(.06,.6,.02,.52,1),[[.6,.02],[.6,1]],[[.36,.52],[.04,1]]]},
    1059:{w:.64,s:[[[.03,.02],[.33,.6]],[[.62,.02],[.4,.55],[.27,.82],[.16,.96],[.04,.98]]]},
    1046:{w:.92,s:[[[.06,.04],[.18,.36],[.3,.48],[.46,.5]],[[.46,.5],[.27,.58],[.14,.78],[.03,1]],[[.46,0],[.46,1]],[[.86,.04],[.74,.36],[.62,.48],[.46,.5]],[[.46,.5],[.65,.58],[.78,.78],[.89,1]]]},
    1045:E_, E:E_,
    1042:{w:.6,s:[[[.06,.02],[.06,1]],bowl(.06,.5,.02,.49).concat(bowl(.06,.57,.49,1).slice(1))]},
    1053:{w:.6,s:[[[.06,0],[.06,1]],[[.55,0],[.55,1]],[[.06,.5],[.55,.5]]]},
    1058:{w:.62,s:[[[.02,.02],[.6,.02]],[[.31,.02],[.31,1]]]},
    1056:{w:.56,s:[R_]},
    1048:{w:.62,s:[[[.06,0],[.06,1],[.56,0],[.56,1]]]},
    I:{w:.16,s:[[[.08,0],[.08,1]]]}, 8217:{w:.1,s:[[[.07,0],[.03,.22]]]}, "'":{w:.1,s:[[[.06,0],[.06,.22]]]},
    M:{w:.8,s:[[[.06,1],[.06,0],[.4,.62],[.74,0],[.74,1]]]}, A:{w:.66,s:[[[.03,1],[.33,0],[.63,1]],[[.15,.62],[.51,.62]]]},
    L:{w:.5,s:[[[.06,0],[.06,1],[.48,1]]]}, R:{w:.58,s:[R_,[[.3,.52],[.56,1]]]}, D:{w:.62,s:[[[.06,0],[.06,1]],bowl(.06,.6,.02,1)]},
    Y:{w:.62,s:[[[.03,.02],[.31,.5]],[[.6,.02],[.31,.5],[.31,1]]]}, N:{w:.62,s:[[[.06,1],[.06,0],[.56,1],[.56,0]]]},
    S:{w:.56,s:[[[.52,.12],[.4,.02],[.2,.02],[.07,.12],[.07,.3],[.2,.42],[.4,.52],[.52,.66],[.52,.86],[.4,.98],[.18,.98],[.05,.88]]]},
    " ":{w:.32,s:[]}};
  function gl(ch){return GL[ch]||GL[ch.charCodeAt(0)]||GL[" "]}
  function cover(){
    if(cov||busy()) return;
    var c=document.createElement("canvas"); c.className="ny-cover"; c.setAttribute("aria-hidden","true"); document.body.appendChild(c); cov=c;
    var x=c.getContext("2d"), w=innerWidth, h=innerHeight, D=Math.hypot(w,h);
    function cv(){var e=document.createElement("canvas"); e.width=w*dpr; e.height=h*dpr; var g=e.getContext("2d"); g.setTransform(dpr,0,0,dpr,0,0); return [e,g]}
    c.width=w*dpr; c.height=h*dpr; x.setTransform(dpr,0,0,dpr,0,0);
    /* середина: лёгкая испарина, сквозь неё видно сайт */
    var M=cv(), mg=M[1]; mg.fillStyle="rgba(226,236,246,.5)"; mg.fillRect(0,0,w,h);
    for(var i=0;i<Math.round(w*h/180);i++){mg.fillStyle="rgba(255,255,255,"+(.08+Math.random()*.3).toFixed(2)+")"; var r=Math.random()*1.4+.3; mg.fillRect(Math.random()*w,Math.random()*h,r,r)}
    /* края: густой иней с узорами, нарастает с боков к середине */
    var E=cv(), eg=E[1], s=Math.max(w,h)*(phone()?.62:.5);
    var vg=eg.createRadialGradient(w/2,h/2,D*.2,w/2,h/2,D*.52); vg.addColorStop(0,"rgba(230,240,250,0)"); vg.addColorStop(.55,"rgba(232,241,250,.55)"); vg.addColorStop(1,"rgba(236,244,252,.97)"); eg.fillStyle=vg; eg.fillRect(0,0,w,h);
    if(fReady){[[0,0,1,1],[w,0,-1,1],[0,h,1,-1],[w,h,-1,-1]].forEach(function(q){eg.save(); eg.translate(q[0],q[1]); eg.scale(q[2],q[3]); eg.globalAlpha=.95; eg.drawImage(frost,0,0,s,s); eg.restore()});
      [[0,h/2,1],[w,h/2,-1]].forEach(function(q){eg.save(); eg.translate(q[0],q[1]-s*.4); eg.scale(q[2],1); eg.globalAlpha=.7; eg.drawImage(frost,0,0,s*.6,s*.8); eg.restore()})}
    var T=cv(), tg=T[1];
    /* надпись: раскладываем штрихи по экрану */
    var lines=phone()?["I’M ALREADY","INSIDE"]:["I’M ALREADY INSIDE"], GAP=.13;
    function lw(L){var a=0; for(var k=0;k<L.length;k++) a+=gl(L[k]).w+(k?GAP:0); return a}
    var fs=Math.min(phone()?96:150, w*.84/Math.max.apply(null,lines.map(lw)), h*.26/lines.length*1.6), lh=fs*1.45, y0=h/2-((lines.length-1)*lh+fs)/2;
    var strokes=[], J=fs*.022;
    lines.forEach(function(L,li){var cx=w/2-lw(L)*fs/2, cy=y0+li*lh;
      for(var k=0;k<L.length;k++){var g=gl(L[k]);
        /* рука живая: буквы чуть разного размера, с наклоном, строчка гуляет, линия дрожит */
        var sc=.9+Math.random()*.18, rot=(Math.random()-.5)*.09, by=(Math.random()-.5)*fs*.09, ph=Math.random()*9;
        g.s.forEach(function(st){var dense=[];
          for(var n=0;n<st.length;n++){if(!n){dense.push(st[0]); continue} var a=st[n-1], b=st[n], m=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.06)); for(var q=1;q<=m;q++) dense.push([a[0]+(b[0]-a[0])*q/m,a[1]+(b[1]-a[1])*q/m])}
          var pts=dense.map(function(p,q){var u=(p[0]-g.w/2)*sc, v=(p[1]-.5)*sc, X=u*Math.cos(rot)-v*Math.sin(rot), Y=u*Math.sin(rot)+v*Math.cos(rot);
            X+=(.5-p[1])*.14; var wob=Math.sin(q*.7+ph)*J+Math.sin(q*1.9+ph*2)*J*.5;
            return [cx+(g.w/2+X)*fs+wob, cy+(.5+Y)*fs+by+Math.cos(q*.9+ph)*J]}), len=0;
          for(var n=1;n<pts.length;n++) len+=Math.hypot(pts[n][0]-pts[n-1][0],pts[n][1]-pts[n-1][1]); strokes.push({p:pts,len:len})});
        cx+=(g.w+GAP)*fs}});
    var FW=Math.max(9,fs*.13), SPD=phone()?520:760, LIFT=170, t=0;
    strokes.forEach(function(st){st.t0=t; st.t1=t+st.len/SPD*1000; t=st.t1+LIFT});
    /* скример (если пугалки включены): после надписи — тишина, и за инеем рывком появляется силуэт, прижатый к стеклу; экран вздрагивает */
    var SCARE=!RM&&!(window.SFnoScare&&SFnoScare()), GROW=RM?10:2400, WR0=GROW+300, WR1=WR0+(RM?0:t), SLAM=WR1+5000, HOLD=(SCARE?SLAM+3400:WR1+2800), END=HOLD+1800, T0=performance.now(), slammed=false;
    /* силуэт за стеклом (img/ny_ghost.webp): рывком прижимается к инею, руками вперёд */
    var ghost=new Image(); ghost.src="img/ny_ghost.webp";
    function drawGhost(e){if(!ghost.complete||!ghost.naturalWidth) return; var u=e-SLAM; if(u<0) return;
      var a=u<1700?.97:Math.max(.45,.97-(u-1700)/2400), sc=u<60?.55+.47*(u/60):(u<140?1.02-.02*((u-60)/80):1-Math.min(.04,(u-140)/40000));
      var gh=h*(phone()?.92:1.02)*sc, gw=gh*ghost.naturalWidth/ghost.naturalHeight, gx=w/2-gw/2+(phone()?0:w*.12), gy=h-gh*(phone()?.96:.97);
      x.save(); x.globalCompositeOperation="source-atop"; x.globalAlpha=a; x.drawImage(ghost,gx,gy,gw,gh); x.restore()}
    function part(st,d){var out=[st.p[0]], acc=0; for(var n=1;n<st.p.length;n++){var a=st.p[n-1], b=st.p[n], l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(acc+l>=d){var f=(d-acc)/l; out.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]); return out} out.push(b); acc+=l} return out}
    function line(p){x.beginPath(); x.moveTo(p[0][0],p[0][1]); for(var n=1;n<p.length;n++) x.lineTo(p[n][0],p[n][1]); if(p.length===1) x.lineTo(p[0][0]+.1,p[0][1]); x.stroke()}
    /* крик скримера и скрежет догружаем заранее: к моменту появления силуэта они уже готовы */
    if(window.SFsfx){SFsfx.prep("ny_scream","ny_write"); SFsfx.frost(GROW); SFsfx.duck(END/1000+1)}
    function frame(now){
      if(!cov) return; var e=now-T0, g=Math.min(1,e/GROW), gg=g*g*(3-2*g);
      x.globalCompositeOperation="source-over"; x.globalAlpha=1; x.clearRect(0,0,w,h);
      x.globalAlpha=gg; x.drawImage(M[0],0,0,w,h); x.globalAlpha=1;
      /* край инея ползёт внутрь: вырезаем из густого слоя «окно», которое сужается */
      tg.globalCompositeOperation="source-over"; tg.clearRect(0,0,w,h); tg.drawImage(E[0],0,0,w,h);
      var R=D*(.75-.5*gg); tg.globalCompositeOperation="destination-out"; var rg=tg.createRadialGradient(w/2,h/2,R*.45,w/2,h/2,R); rg.addColorStop(0,"#000"); rg.addColorStop(1,"rgba(0,0,0,0)"); tg.fillStyle=rg; tg.fillRect(0,0,w,h);
      x.drawImage(T[0],0,0,w,h);
      if(SCARE) drawGhost(e);
      /* палец: штрих тянется с постоянной скоростью, между штрихами палец отрывается */
      if(e>WR0){var d=RM?1e9:e-WR0; x.globalCompositeOperation="destination-out"; x.lineCap=x.lineJoin="round"; x.strokeStyle="#000";
        strokes.forEach(function(st){if(d<st.t0) return; if(!st.snd&&!RM){st.snd=1; if(window.SFsfx) SFsfx.squeak((st.t1-st.t0)/1000)} var p=d>=st.t1?st.p:part(st,(d-st.t0)/1000*SPD);
          x.globalAlpha=.22; x.lineWidth=FW*1.7; line(p); x.globalAlpha=.9; x.lineWidth=FW; line(p);
          /* где палец коснулся стекла, след чуть шире */
          x.globalAlpha=.5; x.beginPath(); x.arc(p[0][0],p[0][1],FW*.62,0,6.283); x.fill()})}
      if(SCARE&&e>SLAM&&!slammed){slammed=true; if(window.SFsfx) SFsfx.slam(); c.classList.add("ny-shake"); setTimeout(function(){c.classList.remove("ny-shake")},450); if(navigator.vibrate) try{navigator.vibrate([80,30,160])}catch(_){}}
      c.style.opacity=e>HOLD?String(Math.max(0,1-(e-HOLD)/(END-HOLD))):"1";
      if(e<END) requestAnimationFrame(frame);
      else {c.remove(); cov=null; if(window.SFegg) SFegg("nyfrost")}
    }
    requestAnimationFrame(frame);
  }

  /* ===== Старый Сентфор ===== */
  var wasOld=false;
  function oldSync(){
    var o=document.body.classList.contains("old"); if(o===wasOld) return; wasOld=o;
    /* в Старом Сентфоре снег и иней просто тают: CSS прячет их по body.old */
  }

  /* ===== цикл ===== */
  var last=0, ft=0;
  function lvh(){var d=document.createElement("div"); d.style.cssText="position:fixed;top:0;height:100lvh;width:0;visibility:hidden"; document.body.appendChild(d); var h=d.offsetHeight||0; d.remove(); return Math.max(h,innerHeight)}
  function size(){W=innerWidth; H=lvh(); [fc].forEach(function(c){if(!c) return; c.width=W*dpr; c.height=H*dpr; c.getContext("2d").setTransform(dpr,0,0,dpr,0,0)}); frostBase()}
  /* холст инея перерисовываем только пока протёртое место затягивается обратно (6 с после касания), в остальное время цикла нет */
  var looping=false;
  function loop(t){
    if(!live||Date.now()-dirty>6000){looping=false; return} requestAnimationFrame(loop);
    if(busy()) return;
    if(t-ft>110){ft=t; frostTick()}
  }
  function kick(){if(live&&!looping){looping=true; requestAnimationFrame(loop)}}
  function start(){
    if(live) return; live=true; if(!sc) snowMake(); if(!fc) frostMake(); sc.hidden=fc.hidden=false; size();
    wasOld=document.body.classList.contains("old");
  }
  function stop(){live=false; if(sc) sc.hidden=true; if(fc) fc.hidden=true}
  function sync(){on()?start():stop()}
  var rz; window.addEventListener("resize",function(){clearTimeout(rz); rz=setTimeout(function(){if(live&&(innerWidth!==W||innerHeight>H)) size()},200)});
  function init(){
    sync(); new MutationObserver(sync).observe(html,{attributes:true,attributeFilter:["class"]});
    new MutationObserver(oldSync).observe(document.body,{attributes:true,attributeFilter:["class"]});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
