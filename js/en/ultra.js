/* Ультра-квест — три уровня.
   Ответов в коде нет: уровни лежат в u/1..3.json зашифрованными (AES-GCM, ключ из PBKDF2 по ответам).
   Как собрать заново — tools/ultra/ (там же ответы, в публичную копию не попадают). */
(function(){
/* открыт всем с 14.12.2026 */
var KEY="sentfor_ultra", TRY="sentfor_ultra_try", DAY=864e5;
/* только для теста: ?ultrareset сбрасывает прогресс и попытки на этом устройстве (пустой объект, а не удаление — чтобы синхронизация с аккаунтом не вернула старое) */
if(window.SFTEST&&/[?&]ultrareset\b/.test(location.search)){try{localStorage.setItem(KEY,"{}");localStorage.setItem(TRY,"{}")}catch(e){} history.replaceState(null,"",location.pathname+location.search.replace(/[?&]ultrareset\b/,"").replace(/^&/,"?")+location.hash)}
var NUMS=["18 15 15 25  ·  11 1 16 19 15 28 1 22 18  ·  15 18  ·  20 15 10 15 21 3  ·  15 8  ·  22 19 13 20", "7 19 19 22 23 26 3 14  ·  14 19 4 14 3  ·  21 10 9  ·  17 9 25 15 6 16  ·  21 16 23 29 1 29 32", "28 24 14  ·  26 12 26 8 23  ·  7 16 33  ·  29 8 23  ·  14 23 18  ·  22 14 25 22 18 12 23  ·  23 29 1 23 12", "27 23 16  ·  30 5 10 7 13 28 33  ·  15 10 11 16 5 13  ·  19 19 19 22 8  ·  18 8 29 9 23 12 19"]; /* номера букв (А=1 … Я=33, с Ё) после сдвига на ключ-дату; ключ на каждой строке с начала, слова через «·» */
function J(k){try{return JSON.parse(localStorage.getItem(k)||"null")||{}}catch(e){return {}}}
function S(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var C=window.crypto&&crypto.subtle;
/* 1. кассета «Окно» дослушивается дольше: после зажёванной плёнки ещё шипит */
if(window.SFtapes&&SFtapes.window) SFtapes.window.audio="audio/tape-window-x3.mp3";
/* стили */
var st=document.createElement("style"); st.textContent=
"#ultra{position:fixed;inset:0;z-index:500;background:radial-gradient(ellipse at 50% 20%,#1a1c22,#030304 70%);color:#dfe4ec;overflow-y:auto;-webkit-overflow-scrolling:touch;opacity:0;transition:opacity .6s}"+
"#ultra.on{opacity:1}#ultra::before{content:'';position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px);mix-blend-mode:screen}"+
".u-in{max-width:460px;margin:0 auto;padding:calc(72px + env(safe-area-inset-top,0px)) 22px calc(60px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:22px;align-items:center;text-align:center;animation:uflip 1.4s cubic-bezier(.2,.8,.2,1) both}"+
"@keyframes uflip{from{transform:perspective(900px) rotateY(80deg);filter:blur(10px);opacity:0}to{transform:none;filter:none;opacity:1}}"+
".u-mir{font:400 20px/1.4 var(--body,'PT Sans',sans-serif);margin:0;color:#e9edf5;text-shadow:0 0 18px rgba(170,190,255,.25)}.u-s{font-size:15px!important;opacity:.7}"+
".u-dark{width:100%;max-width:360px;border-radius:4px;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 20px 60px #000;display:block}"+
".u-lock{display:flex;gap:10px;justify-content:center}.u-lock button{width:58px;height:78px;border-radius:10px;border:1px solid rgba(220,230,255,.25);background:linear-gradient(#15171c,#0a0b0e);color:#eef2f8;font:700 44px/1 var(--display,'Fira Sans Extra Condensed',sans-serif);cursor:pointer}"+
".u-go{min-height:48px;padding:0 28px;border-radius:999px;border:1px solid rgba(220,230,255,.4);background:transparent;color:#eef2f8;font:700 17px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.1em;text-transform:uppercase;cursor:pointer}.u-go[disabled]{opacity:.35}"+
".u-left{font:400 14px var(--body,'PT Sans',sans-serif);color:#8f98aa}.u-msg{min-height:1.4em;font:400 17px var(--body,'PT Sans',sans-serif);color:#b8c2d4}.u-shake{animation:ush .4s}@keyframes ush{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}"+
".u-faces{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%}.u-faces button{position:relative;padding:0;border:1px solid rgba(220,230,255,.18);border-radius:6px;overflow:hidden;background:#000;cursor:pointer;aspect-ratio:4/5}"+
".u-faces img{width:100%;height:100%;object-fit:cover;display:block;filter:contrast(1.05)}.u-faces b{position:absolute;right:6px;top:4px;font:700 24px var(--display,'Fira Sans Extra Condensed',sans-serif);color:#fff;text-shadow:0 0 6px #000}.u-faces button.sel{outline:2px solid #cfd8e6}"+
".u-big{font:700 clamp(58px,19vw,92px)/.9 var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.01em;text-transform:uppercase;margin:0;color:#fff;text-shadow:0 0 40px rgba(170,190,255,.35)}"+
".u-card{display:flex;flex-direction:column;gap:6px;padding:20px 22px;border:1px solid rgba(220,230,255,.3);border-radius:14px;background:rgba(255,255,255,.03);min-width:260px}.u-card b{font:italic 700 24px Lora,Georgia,serif}.u-card .u-k{font:600 11px Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;opacity:.6}.u-card small{opacity:.6}"+
".u-out{transition:opacity .8s ease,filter .8s ease;opacity:0;filter:blur(8px)}"+
".u-big span{display:block;animation:ubig .9s cubic-bezier(.2,.9,.2,1) both}.u-big span:nth-child(2){animation-delay:.35s}.u-big span:nth-child(3){animation-delay:.7s}@keyframes ubig{from{opacity:0;letter-spacing:.4em;filter:blur(12px)}to{opacity:1;letter-spacing:.01em;filter:none}}"+
".u-file{position:relative;width:min(100%,340px);padding:22px 20px 20px;border-radius:6px;background:linear-gradient(160deg,#e9e2d0,#cfc5ad);color:#1d1812;text-align:left;box-shadow:0 30px 70px #000;transform:rotate(-1.5deg);animation:ufile .9s cubic-bezier(.2,.9,.2,1) both .2s;font-family:'PT Mono',ui-monospace,monospace}"+
"@keyframes ufile{from{opacity:0;transform:translateY(60px) rotate(4deg)}to{opacity:1;transform:rotate(-1.5deg)}}"+
".u-file .u-k{display:block;padding-right:112px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.7}.u-file .u-no{font:700 72px/1 var(--display,'Fira Sans Extra Condensed',sans-serif);margin:6px 0 2px}.u-file b{display:block;font:700 24px/1.2 var(--body,'PT Sans',sans-serif);margin:4px 0}.u-file p{margin:4px 0;font-size:14px;line-height:1.4}"+
".u-stamp{position:absolute;right:14px;top:16px;border:3px solid #9b1c1c;color:#9b1c1c;font:700 17px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.08em;padding:4px 9px;border-radius:4px;transform:rotate(9deg);opacity:.85;animation:ustamp .45s cubic-bezier(.3,1.6,.4,1) both 1.1s}@keyframes ustamp{from{opacity:0;transform:rotate(-20deg) scale(2.6)}to{opacity:.85;transform:rotate(9deg)}}"+
".u-file.gold{background:linear-gradient(160deg,#f6e3a6,#c9a24a 60%,#a5802e);box-shadow:0 0 0 1px #fff3c4,0 30px 80px rgba(201,162,74,.35)}.u-file.gold .u-stamp{border-color:#2a1a00;color:#2a1a00}"+
".u-wall{width:min(100%,340px);text-align:left;font:16px/1.7 var(--body,'PT Sans',sans-serif);color:#cbd3e1}.u-wall b{color:#f6e3a6;font-weight:400}.u-wall i{opacity:.4;font-style:normal}"+
".u-nick{display:flex;flex-wrap:wrap;gap:8px;width:min(100%,340px);justify-content:center}.u-nick input{flex:1 1 180px;min-width:0;min-height:46px;border-radius:10px;border:1px solid rgba(220,230,255,.3);background:#0b0c10;color:#eef2f8;font:17px var(--body,'PT Sans',sans-serif);padding:0 12px}"+
".u-plate{margin:6px 0 10px;padding:14px 16px;border-radius:14px;background:radial-gradient(circle at 20% 0,#262a36,#0c0d12 70%);color:#dfe4ec;border:1px solid #2a2f3b;font-family:'PT Mono',ui-monospace,monospace}"+
".u-plate .u-pt{font-size:11px;letter-spacing:.16em;text-transform:uppercase;opacity:.65}.u-seals{display:flex;gap:10px;margin:10px 0 8px}.u-seals i{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font:700 16px var(--display,'Fira Sans Extra Condensed',sans-serif);font-style:normal;color:#5d6575;border:1px dashed #3a4050;background:#0a0b0f}"+
".u-seals i.on{color:#0c0d12;border:0;background:radial-gradient(circle at 35% 30%,#fff,#b9c6dd 55%,#6f7c95);box-shadow:0 0 14px rgba(185,198,221,.45)}.u-plate.gold{border-color:#c9a24a;background:radial-gradient(circle at 20% 0,#3a2e14,#0f0c06 70%)}.u-plate.gold .u-seals i.on{background:radial-gradient(circle at 35% 30%,#fff7d6,#e2c06a 55%,#9a7426);box-shadow:0 0 16px rgba(226,192,106,.55)}"+
".u-back{margin-top:10px;min-height:40px;padding:0 14px;border-radius:999px;border:1px solid #4a5163;background:transparent;color:#dfe4ec;font:13px 'PT Mono',ui-monospace,monospace;cursor:pointer}.u-plate.gold .u-back{border-color:#c9a24a;color:#f6e3a6}"+
".u-plate .u-ps{font-size:13px;line-height:1.45;color:#aab3c4}"+
".u-hint{margin-top:10px;border-top:1px solid #2a2f3b;padding-top:8px}.u-hint summary{cursor:pointer;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#8f98aa;list-style:none;min-height:32px;display:flex;align-items:center;gap:8px}.u-hint summary::-webkit-details-marker{display:none}.u-hint summary::before{content:'+';font-size:16px;width:12px}.u-hint[open] summary::before{content:'−'}"+
".u-nums{font:12px/1.65 'PT Mono',ui-monospace,monospace;color:#9aa3b5;word-break:normal;overflow-wrap:anywhere;padding:6px 0 2px;user-select:text;-webkit-user-select:text}.u-nums i{color:#dfe4ec}"+
".u-x{position:fixed;right:calc(12px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));width:46px;height:46px;border-radius:50%;border:1px solid rgba(220,230,255,.35);background:rgba(10,11,15,.8);color:#eef2f8;font-size:20px;cursor:pointer;z-index:6}"+
".u-leave{margin-top:18px;min-height:44px;padding:0 18px;border-radius:999px;border:0;background:transparent;color:#8f98aa;font:15px var(--body,'PT Sans',sans-serif);text-decoration:underline;text-underline-offset:4px;cursor:pointer}";
document.head.appendChild(st);
/* крипта */
function u8(b){var s=atob(b),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
var cache={};
function load(n){return cache[n]||(cache[n]=fetch("u/"+n+".json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;return r.json()}))}
function open$(n,secret){return load(n).then(function(d){return C.importKey("raw",new TextEncoder().encode(secret),"PBKDF2",false,["deriveKey"]).then(function(b){
  return C.deriveKey({name:"PBKDF2",salt:u8(d.s),iterations:d.n,hash:"SHA-256"},b,{name:"AES-GCM",length:256},false,["decrypt"])}).then(function(k){
  return C.decrypt({name:"AES-GCM",iv:u8(d.i)},k,u8(d.c))}).then(function(pt){return JSON.parse(new TextDecoder().decode(pt))})})}
/* окно квеста */
var box=null, back=null;
function shell(){
  if(box){box.innerHTML=""} else {back=document.activeElement; box=document.createElement("div"); box.id="ultra"; box.setAttribute("role","dialog"); box.setAttribute("aria-modal","true"); document.body.appendChild(box); document.body.classList.add("noscroll"); requestAnimationFrame(function(){box.classList.add("on")})}
  var x=document.createElement("button"); x.className="u-x"; x.type="button"; x.setAttribute("aria-label","Close"); x.textContent="✕"; x.onclick=close; box.appendChild(x);
  var w=document.createElement("div"); w.className="u-in"; box.appendChild(w);
  var lv=document.createElement("button"); lv.type="button"; lv.className="u-leave"; lv.textContent="← back to the site"; lv.onclick=close;
  setTimeout(function(){if(lv.parentNode!==w) w.appendChild(lv)},0); new MutationObserver(function(){if(w.lastChild!==lv&&lv.parentNode) w.appendChild(lv)}).observe(w,{childList:true});
  return w}
function close(){if(!box) return; var b=box; box=null; b.classList.remove("on"); document.body.classList.remove("noscroll"); setTimeout(function(){b.remove()},600);
  if(location.hash) history.replaceState(null,"",location.pathname+location.search); try{back&&back.focus()}catch(e){}}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&box) close()});
/* попытки считаются за календарный день (по времени телефона): новые — после полуночи */
function today(){var d=new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function tries(lvl){var t=J(TRY)[lvl]; if(!t||t.d!==today()) t={n:0,d:today()}; return t}
function fail(lvl,max){var all=J(TRY), t=tries(lvl); t.n++; all[lvl]=t; S(TRY,all); return t.n>=max}
function blocked(lvl,max){return tries(lvl).n>=max}
function el(h){var d=document.createElement("div"); d.innerHTML=h; return d}
/* уровень 2: замок */
function lvl1(word,data){
  var w=shell(); w.appendChild(el(data.html)); var P=J(KEY);
  var lock=document.createElement("div"); lock.className="u-lock"; var dg=[0,0,0,0];
  dg.forEach(function(_,i){var b=document.createElement("button"); b.type="button"; b.textContent="0"; b.setAttribute("aria-label","Digit "+(i+1)); b.onclick=function(){dg[i]=(dg[i]+1)%10; b.textContent=dg[i]}; lock.appendChild(b)});
  var go=document.createElement("button"); go.type="button"; go.className="u-go"; go.textContent="Open";
  var msg=document.createElement("div"); msg.className="u-msg"; var left=document.createElement("div"); left.className="u-left";
  function lefts(){var n=Math.max(0,3-tries("a").n); left.textContent="3 tries a day · left today: "+n}
  w.appendChild(lock); w.appendChild(go); w.appendChild(msg); w.appendChild(left); lefts();
  if(blocked("a",3)){go.disabled=true; msg.textContent="The glass has fogged up. New tries after midnight."}
  go.onclick=function(){if(go.disabled) return; var code=dg.join(""); go.disabled=true; msg.textContent="…";
    open$(2,word+"|"+code).then(function(d){P=J(KEY); P.c=code; P.t2=P.t2||Date.now(); S(KEY,P); lvl2(word,code,d)})
    .catch(function(){lock.classList.remove("u-shake"); void lock.offsetWidth; lock.classList.add("u-shake");
      if(fail("a",3)){msg.textContent="The glass has fogged up. New tries after midnight."} else {go.disabled=false; msg.textContent="Wrong year."} lefts()})};
}
/* уровень 3: дорога */
function lvl2(word,code,data){
  var w=shell(); w.appendChild(el(data.html));
  if(((window.SF&&SF.read)||1)<23){w.appendChild(el('<p class="u-mir u-s">this road is not read yet. read up to episode 23</p>')); return}
  var grid=document.createElement("div"); grid.className="u-faces"; var ord=[];
  var go=document.createElement("button"); go.type="button"; go.className="u-go"; go.textContent="Check"; go.disabled=true;
  var msg=document.createElement("div"); msg.className="u-msg"; var left=document.createElement("div"); left.className="u-left";
  function lefts(){var n=Math.max(0,5-tries("b").n); left.textContent="5 tries a day · left today: "+n}
  function paint(){[].forEach.call(grid.children,function(b){var i=ord.indexOf(b.dataset.k); b.classList.toggle("sel",i>=0); b.querySelector("b").textContent=i>=0?(i+1):""}); go.disabled=ord.length!==6||blocked("b",5)}
  data.faces.forEach(function(f){var b=document.createElement("button"); b.type="button"; b.dataset.k=f[0]; b.setAttribute("aria-label","Face"); b.innerHTML='<img alt="" src="'+f[1]+'"><b></b>';
    b.onclick=function(){var i=ord.indexOf(f[0]); if(i>=0) ord=ord.slice(0,i); else if(ord.length<6) ord.push(f[0]); paint()}; grid.appendChild(b)});
  w.appendChild(grid); w.appendChild(go); w.appendChild(msg); w.appendChild(left); lefts();
  if(blocked("b",5)) msg.textContent="The road is overgrown. New tries after midnight.";
  go.onclick=function(){if(go.disabled) return; go.disabled=true; msg.textContent="…"; var o=ord.join("");
    open$(3,word+"|"+code+"|"+o).then(function(d){var P=J(KEY); P.o=o; P.t3=P.t3||Date.now(); S(KEY,P); crack(function(){lvl3(d,true)})})
    .catch(function(){grid.classList.remove("u-shake"); void grid.offsetWidth; grid.classList.add("u-shake");
      if(fail("b",5)) msg.textContent="The road is overgrown. New tries after midnight."; else msg.textContent="Wrong road."; lefts(); ord=[]; paint()})};
}
var STATS=null;
function stats(){if(!window.SB||!SB.on||!SB.rpc) return Promise.resolve(null); return SB.rpc("ultra_stats",{}).then(function(r){if(r&&typeof r==="object"&&"total" in r) STATS=r; return STATS}).catch(function(){return null})}
function nickOf(){try{return (localStorage.getItem("sentfor_nick")||"").trim()}catch(e){return ""}}
/* переход к финалу: экран мягко гаснет, без трещин */
function crack(then){if(!box) return then(); var w=box.querySelector(".u-in"); if(w) w.classList.add("u-out"); setTimeout(then,900)}
function fmtD(t){var d=new Date(t); return ("0"+d.getDate()).slice(-2)+"."+("0"+(d.getMonth()+1)).slice(-2)+"."+d.getFullYear()+", "+("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}
function lvl3(data,fresh){var w=shell(); w.appendChild(el(data.html)); var slot=document.createElement("div"); slot.style.cssText="display:flex;flex-direction:column;align-items:center;gap:18px;width:100%"; w.appendChild(slot);
  var P=J(KEY);
  function ask(){slot.innerHTML=""; var t=el('<p class="u-mir u-s">the Saintfour archive keeps its witnesses. what name should it write down?</p>'); var f=document.createElement("form"); f.className="u-nick";
    var inp=document.createElement("input"); inp.maxLength=24; inp.value=""; inp.setAttribute("aria-label","Name for the archive"); inp.autocomplete="off"; var b=document.createElement("button"); b.className="u-go"; b.textContent="Record";
    f.appendChild(inp); f.appendChild(b); f.onsubmit=function(e){e.preventDefault(); var v=inp.value.trim(); if(!v){inp.focus(); return} P=J(KEY); P.nk=v; S(KEY,P); send()}; slot.appendChild(t); slot.appendChild(f)}
  function send(){slot.innerHTML='<p class="u-msg">the archive is looking for your case…</p>';
    if(!window.SB||!SB.on||!SB.rpc){card(null); return}
    SB.rpc("ultra_finish",{p_key:P.w+"|"+P.c+"|"+P.o,p_nick:P.nk||null}).then(function(r){if(!r||r.err||!r.n) throw 0; STATS=r; P=J(KEY); P.num=r.n; S(KEY,P); card(r)}).catch(function(){card(null)})}
  function card(r){slot.innerHTML=""; var n=r?r.n:P.num, tot=r?r.total:null, gold=n&&n<=5;
    var c=document.createElement("div"); c.className="u-file"+(gold?" gold":"");
    var h='<span class="u-k">Saintfour archive · case No. '+(n||"?")+'</span><span class="u-stamp">SOLVED</span><div class="u-no">№'+(n||"?")+'</div><b></b>'+
      '<p>'+(n?(gold?"one of the five keepers":"solved Saintfour, number "+n+"\${"+(tot?" of "+tot:"")):"the archive is not answering. your number will come when you open this page again")+'</p>'+
      '<p style="opacity:.7">'+fmtD(P.t3||Date.now())+'</p>';
    c.innerHTML=h; c.querySelector("b").textContent=P.nk||nickOf()||"witness"; slot.appendChild(c);
    if(gold) slot.appendChild(el('<p class="u-mir" style="color:#f6e3a6">Howard\'s door is open for you. forever</p>'));
    var first=(r&&r.first)||(STATS&&STATS.first)||[]; if(r||STATS){var wl=document.createElement("div"); wl.className="u-wall"; var lines=["keepers:"]; for(var i=1;i<=5;i++){var f=first.filter(function(x){return x.n===i})[0]; lines.push(i+". "+(f?"<b></b>":"<i>place is free</i>"))} wl.innerHTML=lines.join("<br>");
      var bs=wl.querySelectorAll("b"), k=0; for(var i2=1;i2<=5;i2++){var f2=first.filter(function(x){return x.n===i2})[0]; if(f2){bs[k++].textContent=f2.nick}} slot.appendChild(wl)}
    var sv=document.createElement("button"); sv.type="button"; sv.className="u-go"; sv.textContent="Save the card"; sv.onclick=function(){save(n,tot,gold)}; slot.appendChild(sv);
    if(!n){var rb=document.createElement("button"); rb.type="button"; rb.className="u-go"; rb.textContent="Ask the archive again"; rb.onclick=send; slot.appendChild(rb)}
    slot.appendChild(el('<p class="u-mir u-s">don\'t tell anyone how you got here. let them look for it</p>'))}
  function save(n,tot,gold){var W=1080,H=1350,cv=document.createElement("canvas"); cv.width=W; cv.height=H; var x=cv.getContext("2d");
    var g=x.createLinearGradient(0,0,W,H); g.addColorStop(0,"#15171d"); g.addColorStop(1,"#050506"); x.fillStyle=g; x.fillRect(0,0,W,H);
    x.fillStyle=gold?"#e2c06a":"#e9e2d0"; x.fillRect(110,250,860,820); x.fillStyle="#1d1812"; x.textBaseline="top";
    x.font="600 30px 'PT Mono', monospace"; x.fillText("SAINTFOUR ARCHIVE · CASE No. "+(n||"?"),160,300);
    x.font="900 220px Inter, system-ui, sans-serif"; x.fillText("№"+(n||"?"),150,370);
    x.font="700 60px 'PT Mono', monospace"; x.fillText((P.nk||nickOf()||"witness").slice(0,24),160,640);
    x.font="400 38px 'PT Mono', monospace"; x.fillText(n?(gold?"one of the five keepers":"solved Saintfour, number "+n+"\${"):"",160,740); x.fillText(fmtD(P.t3||Date.now()),160,800);
    x.save(); x.translate(760,950); x.rotate(.16); x.strokeStyle="#9b1c1c"; x.lineWidth=8; x.strokeRect(-150,-50,300,100); x.fillStyle="#9b1c1c"; x.font="900 48px Inter, sans-serif"; x.textAlign="center"; x.fillText("SOLVED",0,-26); x.restore();
    x.fillStyle="#dfe4ec"; x.font="900 96px Inter, system-ui, sans-serif"; x.textAlign="center"; x.fillText("THE SHADOW SEES YOU",W/2,110); x.font="400 32px 'PT Mono', monospace"; x.fillStyle="#8f98aa"; x.fillText("delo-sentfora",W/2,1200);
    cv.toBlob(function(b){if(!b) return; var f; try{f=new File([b],"delo-"+(n||"x")+".png",{type:"image/png"})}catch(e){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){})}
      else {var a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download="delo-"+(n||"x")+".png"; document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href); a.remove()},1500)}},"image/png")}
  /* имя берём то, что человек уже выбрал на сайте: ник в комментариях, ник на доске, имя в Telegram; спрашиваем, только если ничего нет */
  /* имя: сначала из Telegram (если вошёл), потом ник из комментариев у Поппи, иначе спрашиваем новое */
  function known(){var tg=""; try{var u=window.SB&&SB.user&&SB.user(); if(u&&u.tg) tg=u.tg.n||(u.tg.u?"@"+u.tg.u:"")}catch(e){}
    if(tg) return Promise.resolve(tg.trim().slice(0,24));
    var pr=(window.SB&&SB.on&&SB.profile)?SB.profile().catch(function(){return null}):Promise.resolve(null);
    return pr.then(function(r){return ((r&&r.nick)||"").trim().slice(0,24)})}
  if(P.nk) send(); else known().then(function(nm){if(nm){P=J(KEY); P.nk=nm; S(KEY,P); send()} else ask()})}
/* вход: #слово в адресе */
function check(){
  if(!C||!location.hash) return; var h; try{h=decodeURIComponent(location.hash.slice(1))}catch(e){return}
  h=h.replace(/^#+/,"").trim().toLowerCase().replace(/ё/g,"е"); if(!/^[а-я]{4,16}$/.test(h)) return;
  /* проверочного хеша нет нарочно: слово проверяется только расшифровкой (PBKDF2, медленно) — перебором по словарю не подобрать */
  (function(){
    open$(1,h).then(function(d){var P=J(KEY); P.w=h; P.t1=P.t1||Date.now(); S(KEY,P);
      if(P.c) return open$(2,h+"|"+P.c).then(function(d2){
        if(P.o) return open$(3,h+"|"+P.c+"|"+P.o).then(function(d3){lvl3(d3,false)});
        lvl2(h,P.c,d2)}).catch(function(){lvl1(h,d)});
      lvl1(h,d)}).catch(function(){})})();
}
check(); addEventListener("hashchange",check);
/* то же из поиска по сайту: в режиме «приложения» на телефоне нет адресной строки, поэтому «#слово» можно ввести в поиск */
window.SFultraTry=function(q){var h=String(q||"").replace(/^#+/,"").trim().toLowerCase().replace(/ё/g,"е"); if(!C||!/^[а-я]{4,16}$/.test(h)) return Promise.resolve(false);
  return open$(1,h).then(function(){location.hash===("#"+h)?check():(location.hash=h); return true}).catch(function(){return false})};
window.SFultraPlate=function(){var P=J(KEY), k=(P.t1?1:0)+(P.t2?1:0)+(P.t3?1:0), gold=P.num&&P.num<=5;
  var st=!k?"Three seals. Nobody will tell you where they are.":k<3?"Seals broken: "+k+" of 3. It only gets darker from here.":(P.num?(gold?"Keeper No. "+P.num:"Case No. "+P.num+". You solved Saintfour."):"All three are broken. The archive has not given you a number yet.");
  var tot=STATS&&STATS.total; var t2=tot?"<br>Broke all three: "+tot+" people":(STATS?"<br>Nobody has broken all three yet.":"");
  return '<div class="u-plate'+(gold?" gold":"")+'"><div class="u-pt">Rare easter eggs</div><div class="u-seals"><i class="'+(P.t1?"on":"")+'">I</i><i class="'+(P.t2?"on":"")+'">II</i><i class="'+(P.t3?"on":"")+'">III</i></div><div class="u-ps">'+st+t2+'</div>'+(P.t1&&P.w?'<button type="button" class="u-back">Go back to where you stopped</button>':'')+(ADMIN&&P.t1?'<button type="button" class="u-back u-reset">Reset my progress (admin only)</button>':'')+(P.t1?'':'<details class="u-hint"><summary>Hint</summary><div class="u-nums">'+NUMS.join("<br><br>")+'<br><br>в опасности… запомни… ……… не зли… кукла…</div></details>')+'</div>'};
setTimeout(stats,4000);
/* админу (Юле) — кнопка сброса своего прогресса прямо в плашке: на телефоне в режиме «приложения» нет адресной строки для ?ultrareset */
var ADMIN=false; setTimeout(function(){try{if(window.SB&&SB.on&&SB.user&&SB.user()&&SB.isAdmin) SB.isAdmin().then(function(a){ADMIN=!!a}).catch(function(){})}catch(e){}},2500);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".u-reset"); if(!b) return;
  if(Date.now()-(window.__uArm||0)>6000){window.__uArm=Date.now(); b.textContent="Sure? Tap again"; return} window.__uArm=0;
  try{localStorage.setItem(KEY,"{}");localStorage.setItem(TRY,"{}")}catch(er){} b.textContent="Reset. Remove yourself on the server: delete from public.ultra;"; b.disabled=true;
  var pl=b.closest(".u-plate"); if(pl) pl.classList.remove("gold"); [].forEach.call(pl?pl.querySelectorAll(".u-seals i"):[],function(i){i.classList.remove("on")}); var bk=pl&&pl.querySelector(".u-back"); if(bk) bk.remove()});
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".u-back:not(.u-reset)"); if(!b) return; var P=J(KEY); if(!P.w) return; if(window.SFclose) try{SFclose()}catch(er){} if(location.hash==="#"+P.w) check(); else location.hash=P.w});
window.SFultra=function(){var P=J(KEY); return (P.t1?1:0)+(P.t2?1:0)+(P.t3?1:0)};
})();
