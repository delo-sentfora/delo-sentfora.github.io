(function(){
var tabBtn=document.querySelector('.tab[data-tab="gazeta"]'), sec=document.getElementById("tab-gazeta");
if(tabBtn) tabBtn.hidden=false;

/* ---------- выпуски ---------- */
var IMG="img/";
function ph(src,cap,cls){return '<figure class="gz-ph '+(cls||"")+'"><img src="'+IMG+src+'" alt="" loading="lazy">'+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure>'}
var ISSUES=[
{n:1,ep:1,date:"Wednesday, December 30",cover:"gossip/ny2_hall.webp",title:"The gym was empty",cls:"gz-n2",h:540,pages:[
/* 1 */
'<div class="gz-mast"><div class="gz-mast-top"><span>School newspaper</span><span>Saintfour High</span></div><h1>Shadows of Saintfour</h1><div class="gz-mast-bot"><span>Issue No. 1</span><span>Wednesday, December 30</span></div></div>'+
'<h2 class="gz-lead">The gym was empty</h2>'+ph("gossip/ny2_hall.webp","The gym, yesterday, 23:59. Doors locked","gz-top1")+
'<div class="gz-c3"><p>Tomorrow is the school Snow Ball. The gym took three days to decorate, the whole school cut out snowflakes, and the ball was borrowed from the ice rink.</p><p>Last night we photographed the finished gym for the front page. Nobody was inside, and the principal had the key.</p><p>We developed the photo in the morning. Someone is standing by the stage.</p><p>The principal thinks it is a glare. By our count, the glare is five foot seven and wears a dress.</p></div>'+
'<p class="gz-foot">Happy New Year, Saintfour. The ball is not cancelled. Dance with the people you know.</p>',
/* 2 */
'<div class="gz-sec">Holiday</div><h3 class="gz-xl">Snow Ball</h3><p class="gz-it">The gym, December 31. Free entry, free exit</p>'+
'<div class="gz-prog">'+ph("gossip/ny2_ball.webp","","")+'<dl><dt>19:00</dt><dd>Doors open</dd><dt>19:30</dt><dd>Dancing</dd><dt>21:00</dt><dd>Group photo. Count yourselves before and after</dd><dt>22:30</dt><dd>Slow dance. Ask first, before someone asks you</dd><dt>23:00</dt><dd>The lights go out for a minute. It is planned</dd><dt>23:59</dt><dd>Countdown</dd><dt></dt><dd class="gz-er">this line was erased</dd></dl></div>'+
'<hr class="gz-rule"><h3>Rules for New Year’s night</h3><ol class="gz-rl"><li>A knock after midnight? Ask who it is. Then ask again: the voice must be the same.</li><li>Do not lay an extra place. Someone will sit there.</li><li>Do not clink glasses with your reflection.</li><li>Hellebore is pretty, but it does not belong in a vase.</li><li>Be precise when you make a wish. Someone is listening here.</li></ol>',
/* 3 */
'<div class="gz-sec">Table</div><h3 class="gz-big">What others will have on the table tomorrow</h3>'+ph("gossip/ny2_grapes.webp","Spain, a minute to midnight","gz-gr")+
'<div class="gz-c3 gz-tb"><p><b>Spain.</b> Twelve grapes, one for each stroke of the clock. If you do not chew in time, your wish is postponed.</p><p><b>Denmark.</b> A pile of almond rings. They also smash old plates against a neighbour’s door. As friends.</p><p><b>Italy.</b> Lentils with sausage. Every lentil counts as a coin.</p><p><b>Japan.</b> Long buckwheat noodles, for a long life. Finish them before midnight.</p><p><b>Greece.</b> A pie with a coin hidden inside. Whoever gets it is lucky all year. The teeth, as it goes.</p><p><b>The Netherlands.</b> Doughnuts with raisins, hot, right in the street.</p><p><b>The American South.</b> Beans and rice on January 1. One bean is left on the plate for luck.</p><p><b>Belarus, Poland, Ukraine.</b> Olivier salad, herring, tangerines. All finished by the third of January.</p></div>'+
'<p class="gz-foot"><b>Saintfour.</b> We lay exactly as many places as there are guests. And we count them twice.</p>',
/* 4 */
'<div class="gz-sec">Notices</div><h3 class="gz-big">Saintfour notices</h3><div class="gz-g4">'+
'<div><h4>1. Looking for company</h4><p>We are looking for people for a small New Year’s evening. A cosy atmosphere, hot chocolate and a good mood are guaranteed. Ask at the paper for details.</p></div>'+
'<div><h4>2. Lost</h4><p>A silver bracelet. Probably left in one of the places in town. Please return it for a reward.</p></div>'+
'<div><h4>3. Need advice</h4><p>Have a question you do not dare to ask your friends? Write to the paper. Nadine promises to read every letter and give you advice.</p></div>'+
'<div><h4>4. New Year job</h4><p>Helpers wanted to decorate the town for the holidays. Pay to be discussed. A sense of humour and readiness to work in the cold are welcome.</p></div></div>'+
'<div class="gz-box q gz-lost"><b>Three photos are missing</b>From the board. If you have seen them, pretend you have not.</div>',
/* 5 */
'<div class="gz-sec">Presents</div><h3 class="gz-big">What to put under the tree this year?</h3>'+ph("gossip/ny2_gifts.webp","","gz-gift")+
'<p class="gz-in">New Year is close, so it is time to think about presents. If you still have not decided how to please your loved ones, we have put together some ideas for every taste and every degree of closeness.</p><div class="gz-g4 gz-li">'+
'<div><h4>For family</h4><ul><li>A family album with special photos.</li><li>A set of cosy mugs, one for each of you.</li><li>Tickets to go somewhere together.</li><li>A family portrait you made yourself.</li></ul></div>'+
'<div><h4>For friends</h4><ul><li>A funny mug with a photo of you together.</li><li>A photo of you all in a nice frame.</li><li>Matching bracelets.</li><li>A small box of favourite sweets.</li></ul></div>'+
'<div><h4>For your loved one</h4><ul><li>Jewellery or an accessory that will remind them of you.</li><li>A letter with your memories of this year.</li><li>A CD with your favourite songs.</li><li>A knitted sweater with their initials.</li></ul></div>'+
'<div><h4>For a pet</h4><ul><li>A new toy.</li><li>A cosy bed or a soft blanket.</li><li>A favourite treat.</li><li>A new scratching post or something for walks.</li></ul></div></div>',
/* 6 */
'<div class="gz-sec">Horoscope</div><h3 class="gz-big">The stars warn you</h3><div class="gz-z1">'+
'<h4>Aries</h4><p>Your determination will once again beat your common sense. At least during the holidays, try not to turn every disagreement into a personal war.</p>'+
'<h4>Taurus</h4><p>Someone has prepared a surprise for you. Do not try to find out early: some events are better off without your help.</p>'+
'<h4>Gemini</h4><p>Your talent for being in several places at once is admirable. But maybe try to spend at least one evening without other people’s secrets.</p>'+
'<h4>Cancer</h4><p>Old memories will come back. Do not wave them away: sometimes the past returns, and not to ruin the present.</p>'+
'<h4>Leo</h4><p>You will certainly get everyone’s attention. The only question is whether you will like the reason.</p>'+
'<h4>Virgo</h4><p>You plan too much. Leave some room for accidents: not all of them end in disaster.</p>'+'</div>',
/* 7 */
'<div class="gz-sec">Horoscope</div><div class="gz-z1 gz-z2">'+
'<h4>Libra</h4><p>Soon you will have to make a choice. And no, you cannot hand the responsibility over to someone else.</p>'+
'<h4>Scorpio</h4><p>Someone else’s secret will turn out to be closer than you think. Think twice before you ask questions.</p>'+
'<h4>Sagittarius</h4><p>An unexpected meeting awaits you. Try not to jump to conclusions, although we both know you will.</p>'+
'<h4>Capricorn</h4><p>Even the most responsible people need a rest sometimes. The world will survive one evening without your control.</p>'+
'<h4>Aquarius</h4><p>Unexpected news will make you change your plans. It may be exactly what you were missing.</p>'+
'<h4>Pisces</h4><p>A romantic mood may play a nasty trick on you. Or a nice one. Depends on your luck.</p>'+'</div>',
/* 8 */
'<div class="gz-sec">Film</div><h3 class="gz-big">Our pick: what to watch on New Year’s Eve</h3>'+ph("gossip/ny2_tree.webp","","gz-tree")+'<div class="gz-c3"><p>If you still have a free evening before New Year, we have an idea. The Holiday: two women swap houses and unexpectedly find something far more important than a change of scenery.</p><p>It has snowy streets, cosy houses, a little romance and a reminder that the nicest changes sometimes happen when nobody expects them.</p></div>'+
'<p class="gz-foot b">Get a hot drink and a blanket ready. This is not a suggestion, it is an editorial requirement. Enjoy the film!</p>'+
'<div class="gz-imprint"><h4>Shadows of Saintfour</h4><p>Editors: Nadine Ross, <a href="https://t.me/howard_sos" target="_blank" rel="noopener">@howard_sos</a> and the author of the site</p></div>'
]}
];

/* ---------- раздел со списком выпусков ---------- */
function R(){return window.SF?SF.read:19}
var list=document.getElementById("gz-list");
function paintList(){
  if(!list) return; list.innerHTML="";
  var vis=ISSUES.filter(function(x){return x.ep<=R()});
  if(!vis.length){list.innerHTML='<p class="gz-none">The first issue unlocks after episode 1.</p>'; return}
  vis.forEach(function(x){var b=document.createElement("button"); b.type="button"; b.className="gz-card";
    b.innerHTML='<div class="gz-mini"><div class="gz-mini-m">Shadows of Saintfour</div><img src="'+IMG+x.cover+'" alt=""><div class="gz-mini-h">'+x.title+'</div></div><b>Issue No.'+x.n+'</b><span>'+x.date+'</span>';
    b.onclick=function(){open(x)}; list.appendChild(b)})}
paintList();

/* ---------- читалка ---------- */
var BW=340, BH=500;               /* размер страницы в «газетных» пикселях, дальше масштабируем под экран */
var rd=null;
function el(t,c,h){var e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; return e}
function loadFonts(){if(document.getElementById("gz-fonts")) return; var l=document.createElement("link"); l.id="gz-fonts"; l.rel="stylesheet";
  l.href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap"; document.head.appendChild(l)}

function open(iss){
  loadFonts(); close(true); BH=iss.h||500;
  var o=el("div","gz-reader"); o.setAttribute("role","dialog"); o.setAttribute("aria-label","The “Shadows of Saintfour” newspaper, issue No."+iss.n);
  var top=el("div","gz-top"), stage=el("div","gz-stage"), book=el("div","gz-book"), bot=el("div","gz-bot");
  var x=el("button","gz-x","✕"); x.type="button"; x.setAttribute("aria-label","Close the newspaper"); x.onclick=function(){close()};
  top.appendChild(el("b","","Shadows of Saintfour · No."+iss.n)); top.appendChild(x);
  var prev=el("button","gz-nav p","‹"), next=el("button","gz-nav n","›"), cnt=el("span","gz-cnt","");
  prev.type=next.type="button"; prev.setAttribute("aria-label","Back"); next.setAttribute("aria-label","Next");
  bot.appendChild(prev); bot.appendChild(cnt); bot.appendChild(next);
  stage.appendChild(book); o.appendChild(top); o.appendChild(stage); o.appendChild(bot);
  var hint=el("div","gz-hint","Swipe or use the arrows"); stage.appendChild(hint);
  document.body.appendChild(o); document.documentElement.classList.add("gz-lock");
  rd={o:o,iss:iss,book:book,stage:stage,cnt:cnt,prev:prev,next:next,cur:0,leaves:[],mode:null,busy:false};
  try{history.pushState({gz:1},"")}catch(e){}
  build(0); setTimeout(function(){hint.classList.add("off")},2600);
  prev.onclick=function(){turn(-1)}; next.onclick=function(){turn(1)};
  gestures(stage);
}
function close(silent){
  if(!rd) return; var o=rd.o; rd=null; o.remove(); document.documentElement.classList.remove("gz-lock");
  if(!silent&&history.state&&history.state.gz) try{history.back()}catch(e){}
}
window.addEventListener("popstate",function(){if(rd) close(true)});
window.addEventListener("keydown",function(e){if(!rd) return; if(e.key==="ArrowRight") turn(1); else if(e.key==="ArrowLeft") turn(-1); else if(e.key==="Escape") close()});
var rsz; window.addEventListener("resize",function(){if(!rd) return; clearTimeout(rsz); rsz=setTimeout(function(){build(pageNow())},150)});

function pageEl(html,i,total){
  var p=el("div","gz-page"+(i===0?" cover":"")+(rd.iss.cls?" "+rd.iss.cls:""));
  if(i>0) p.appendChild(el("div","gz-run",'<span>Shadows of Saintfour</span><span>No.'+rd.iss.n+' · '+rd.iss.date+'</span>'));
  p.appendChild(el("div","gz-body",html));
  if(i>0) p.appendChild(el("div","gz-folio",String(i+1)));
  return p}

/* книга: на широком экране разворот, на телефоне по одной странице */
/* Газета всегда собрана как настоящая: листы с двумя сторонами.
   На широком экране виден разворот, на телефоне — одна страница, а «камера» переезжает между левой и правой. */
function build(keepPage){
  var pages=rd.iss.pages, N=pages.length, st=rd.stage, w=st.clientWidth-24, h=st.clientHeight-16;
  var book=w/h>1.05&&w>=700, mode=book?"book":"phone";
  var s=book?Math.min(w/(BW*2),h/BH):Math.min(w/BW,h/BH);
  rd.mode=mode; rd.s=s; var B=rd.book; B.innerHTML=""; B.className="gz-book "+mode;
  B.style.width=BW*2*s+"px"; B.style.height=BH*s+"px";
  rd.leaves=[]; var n=Math.ceil(N/2);
  for(var k=0;k<n;k++){
    var lf=el("div","gz-leaf"), f=el("div","gz-face front"), b=el("div","gz-face back"), fi=2*k, bi=2*k+1;
    var pf=pageEl(pages[fi],fi,N); f.appendChild(pf); scaleIn(pf,s);
    if(bi<N){var pb=pageEl(pages[bi],bi,N); b.appendChild(pb); scaleIn(pb,s)} else b.classList.add("blank");
    f.appendChild(el("i","gz-shade")); b.appendChild(el("i","gz-shade"));
    lf.appendChild(f); lf.appendChild(b); B.appendChild(lf); rd.leaves.push(lf)}
  var pg=Math.max(0,Math.min(N-1,keepPage||0));
  rd.p=pg; rd.cur=Math.floor((pg+1)/2);
  if(book&&pg===N-1&&N%2===0) rd.cur=n;
  B.classList.add("noanim"); place(); B.offsetWidth; B.classList.remove("noanim");
}
function scaleIn(p,s){p.style.width=BW+"px"; p.style.height=BH+"px"; p.style.transform="scale("+s+")"}
/* у каждого листа своя глубина: иначе страницы лежат в одной плоскости и в конце переворота мелькает чужая */
function set(lf,k,ang,up){var n=rd.leaves.length, z=up?n+2:ang<-90?k:n-k; lf.style.transform="translateZ("+(z*.6).toFixed(1)+"px) rotateY("+ang+"deg)"}
/* раскладка: перевёрнутые листы слева, остальные справа */
function place(){
  var L=rd.leaves, c=rd.cur, n=L.length, N=rd.iss.pages.length;
  L.forEach(function(lf,k){lf.style.visibility=k>=c-2&&k<=c+1?"visible":"hidden"; if(lf.classList.contains("moving")) return; var fl=k<c; lf.classList.toggle("fl",fl); set(lf,k,fl?-180:0); lf.style.zIndex=fl?k+1:n-k+1});
  var sh=0, label;
  if(rd.mode==="book"){if(c===0) sh=-25; else if(c===n) sh=25;
    var a=c===0?[1]:c===n?[N]:[2*c,Math.min(N,2*c+1)]; label=a.length>1?a[0]+"–"+a[1]:a[0];
    rd.prev.disabled=c===0; rd.next.disabled=c===n}
  else{sh=rd.p%2?25:-25; label=rd.p+1; rd.prev.disabled=rd.p===0; rd.next.disabled=rd.p===N-1}
  rd.book.style.setProperty("--shift",sh+"%");
  rd.cnt.textContent=label+" / "+N;
}
function pageNow(){return rd.mode==="book"?(rd.cur===0?0:Math.min(rd.iss.pages.length-1,2*rd.cur-1)):rd.p}
/* нужен ли переворот листа для шага d (на телефоне часть шагов — просто переезд к соседней странице) */
function flips(d){if(rd.mode==="book") return true; return d>0?rd.p%2===0:rd.p%2===1}
function canTurn(d){var N=rd.iss.pages.length;
  if(rd.mode==="book") return d>0?rd.cur<rd.leaves.length:rd.cur>0;
  return d>0?rd.p<N-1:rd.p>0}
function turn(d){if(!rd||rd.busy||!canTurn(d)) return;
  if(!flips(d)){rd.p+=d; place(); return}
  var k=d>0?rd.cur:rd.cur-1, lf=rd.leaves[k];
  rd.busy=true; lf.classList.add("moving","flip"); lf.style.zIndex=99; lf.offsetWidth;
  rd.cur+=d; if(rd.mode==="phone") rd.p+=d; place(); set(lf,k,d>0?-180:0,true); done(lf)}
function done(lf){var ok=false; function end(e){if(ok||(e&&(e.target!==lf||e.propertyName!=="transform"))) return; ok=true; lf.removeEventListener("transitionend",end); if(!rd) return; rd.busy=false; requestAnimationFrame(function(){if(!rd) return; lf.classList.add("still"); lf.classList.remove("moving","flip"); place(); lf.offsetWidth; requestAnimationFrame(function(){lf.classList.remove("still")})})}
  lf.addEventListener("transitionend",end); setTimeout(end,900)}
function shade(lf,t){[].slice.call(lf.querySelectorAll(".gz-shade")).forEach(function(s){s.style.opacity=t?Math.sin(Math.PI*t)*.5:""})}

/* пальцем: тянешь страницу — она загибается за пальцем */
function gestures(st){
  var g=null;
  st.addEventListener("pointerdown",function(e){if(!rd||rd.busy||e.target.closest("button,a")) return; if(e.pointerType==="mouse"&&e.button>0) return;
    var r=rd.book.getBoundingClientRect(); g={x:e.clientX,y:e.clientY,t:Date.now(),side:rd.mode==="phone"?(e.clientX>st.getBoundingClientRect().left+st.clientWidth/2?1:-1):(e.clientX>r.left+r.width/2?1:-1),w:r.width/2,lf:null,d:0}; try{st.setPointerCapture(e.pointerId)}catch(x){}});
  st.addEventListener("pointermove",function(e){if(!g||!rd) return; var dx=e.clientX-g.x;
    if(!g.lf){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-g.y)) return; var d=dx<0?1:-1; if(!canTurn(d)){g=null; return}
      if(!flips(d)){g.pan=d; g.lf=null; return}
      g.d=d; var k=d>0?rd.cur:rd.cur-1; g.k=k; g.lf=rd.leaves[k]; g.lf.classList.add("moving","drag"); g.lf.style.zIndex=99; g.lf.style.visibility="visible"}
    if(g.pan) return;
    var t=Math.max(0,Math.min(1,(g.d>0?-dx:dx)/g.w)), ang=g.d>0?-180*t:-180*(1-t);
    set(g.lf,g.k,ang,true); g.p=t; shade(g.lf,t)});
  function up(e){if(!g||!rd){g=null; return} var gg=g; g=null;
    if(gg.pan){if(Math.abs(e.clientX-gg.x)>40) turn(gg.pan); return}
    if(!gg.lf){/* касание: справа — дальше, слева — назад */ if(Date.now()-gg.t<350&&Math.abs(e.clientX-gg.x)<8) turn(gg.side); return}
    var lf=gg.lf; lf.classList.remove("drag"); var over=gg.p>.3;
    if(over){rd.cur+=gg.d; if(rd.mode==="phone") rd.p+=gg.d} rd.busy=true;
    var endFl=gg.d>0?over:!over; place(); set(lf,gg.k,endFl?-180:0,true); shade(lf,0); done(lf)}
  st.addEventListener("pointerup",up); st.addEventListener("pointercancel",function(){if(g&&g.lf){var lf=g.lf; g=null; lf.classList.remove("drag","moving"); place()} else g=null});
}

/* смена серии: выпуски открываются по сериям */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('.tab[data-tab="gazeta"],#ep-btns button'); if(b) setTimeout(paintList,30)});
})();
