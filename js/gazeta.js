(function(){
var tabBtn=document.querySelector('.tab[data-tab="gazeta"]'), sec=document.getElementById("tab-gazeta");
if(tabBtn) tabBtn.hidden=false;

/* ---------- выпуски ---------- */
var IMG="img/";
function ph(src,cap,cls){return '<figure class="gz-ph '+(cls||"")+'"><img src="'+IMG+src+'" alt="" loading="lazy">'+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure>'}
var ISSUES=[
{n:1,ep:1,date:"Среда, 30 декабря",cover:"gossip/ny2_hall.webp",title:"Зал был пустой",cls:"gz-n2",h:540,pages:[
/* 1 */
'<div class="gz-mast"><div class="gz-mast-top"><span>Школьная газета</span><span>Старшая школа Сентфора</span></div><h1>Тени Сентфора</h1><div class="gz-mast-bot"><span>Выпуск №1</span><span>Среда, 30 декабря</span></div></div>'+
'<h2 class="gz-lead">Зал был пустой</h2>'+ph("gossip/ny2_hall.webp","Спортзал, вчера, 23:59. Двери заперты","gz-top1")+
'<div class="gz-c3"><p>Завтра в школе Снежный бал. Спортзал украшали три дня, снежинки вырезали всей школой, шар одолжили у катка.</p><p>Вчера ночью мы сняли готовый зал для первой полосы. Внутри никого не было, ключ лежал у директора.</p><p>Снимок проявили утром. У сцены кто-то стоит.</p><p>Директор считает, что это блик. Блик, по нашим подсчётам, метр семьдесят и в платье.</p></div>'+
'<p class="gz-foot">Редакция поздравляет Сентфор с наступающим. Бал не отменяется. Танцуйте с теми, кого знаете.</p>',
/* 2 */
'<div class="gz-sec">Праздник</div><h3 class="gz-xl">Снежный бал</h3><p class="gz-it">Спортзал, 31 декабря. Вход свободный, выход тоже</p>'+
'<div class="gz-prog">'+ph("gossip/ny2_ball.webp","","")+'<dl><dt>19:00</dt><dd>Двери открыты</dd><dt>19:30</dt><dd>Танцы</dd><dt>21:00</dt><dd>Общее фото. Пересчитайтесь до и после</dd><dt>22:30</dt><dd>Медленный танец. Пригласите первыми, пока не пригласили вас</dd><dt>23:00</dt><dd>Свет погаснет на минуту. Так задумано</dd><dt>23:59</dt><dd>Обратный отсчёт</dd><dt></dt><dd class="gz-er">эту строчку стёрли</dd></dl></div>'+
'<hr class="gz-rule"><h3>Правила на новогоднюю ночь</h3><ol class="gz-rl"><li>Стучат после полуночи? Спросите, кто. Потом спросите ещё раз: голос должен быть тем же.</li><li>Лишний прибор на стол не ставьте. За него сядут.</li><li>С отражением не чокаться.</li><li>Морозник красивый, но в вазе ему не место.</li><li>Желание загадывайте точно. Здесь слушают.</li></ol>',
/* 3 */
'<div class="gz-sec">Застолье</div><h3 class="gz-big">Что завтра на столе у&nbsp;других</h3>'+ph("gossip/ny2_grapes.webp","Испания, за минуту до полуночи","gz-gr")+
'<div class="gz-c3 gz-tb"><p><b>Испания.</b> Двенадцать виноградин, по одной на удар часов. Не успел прожевать, значит, желание откладывается.</p><p><b>Дания.</b> Горка из миндальных колец. А ещё бьют старые тарелки о дверь соседа. По-дружески.</p><p><b>Италия.</b> Чечевица с колбасой. Каждое зёрнышко считается за монету.</p><p><b>Япония.</b> Длинная гречневая лапша, чтобы и жизнь была длинной. Доесть надо до полуночи.</p><p><b>Греция.</b> Пирог, в котором спрятана монета. Кому попалась, тому весь год везёт. С зубами как получится.</p><p><b>Нидерланды.</b> Пончики с изюмом, горячие, прямо на улице.</p><p><b>Юг США.</b> Фасоль с рисом 1 января. Одну фасолину оставляют на тарелке, на удачу.</p><p><b>Беларусь, Польша, Украина.</b> Оливье, селёдка, мандарины. Доедают до третьего числа.</p></div>'+
'<p class="gz-foot"><b>Сентфор.</b> У нас накрывают ровно по числу гостей. И считают их дважды.</p>',
/* 4 */
'<div class="gz-sec">Объявления</div><h3 class="gz-big">Объявления Сентфора</h3><div class="gz-g4">'+
'<div><h4>1. Ищем соседей</h4><p>Ищем компанию для организации небольшого новогоднего вечера. Уютная атмосфера, горячий шоколад и хорошее настроение гарантированы. За подробностями обращаться в редакцию.</p></div>'+
'<div><h4>2. Потерялась вещь</h4><p>Утерян серебряный браслет. Предположительно, оставлен в одном из городских заведений. Нашедшему просьба вернуть за вознаграждение.</p></div>'+
'<div><h4>3. Нужен совет</h4><p>Ищете ответ на вопрос, который не решаетесь задать знакомым? Пишите в редакцию. Надин обещает прочитать каждое письмо и дать вам совет.</p></div>'+
'<div><h4>4. Новогодняя подработка</h4><p>Требуются помощники для подготовки праздничного оформления города. Оплата обсуждается. Чувство юмора и готовность работать в холод приветствуются.</p></div></div>'+
'<div class="gz-box q gz-lost"><b>Пропали три снимка</b>С доски. Если вы их видели, сделайте вид, что нет.</div>',
/* 5 */
'<div class="gz-sec">Подарки</div><h3 class="gz-big">Что положить под ёлку в&nbsp;этом году?</h3>'+ph("gossip/ny2_gifts.webp","","gz-gift")+
'<p class="gz-in">Новый год уже близко, а значит, самое время задуматься о подарках. Если вы до сих пор не определились, чем порадовать близких, редакция подготовила небольшую подборку идей на любой вкус и степень близости.</p><div class="gz-g4 gz-li">'+
'<div><h4>Для семьи</h4><ul><li>Семейный фотоальбом с памятными снимками.</li><li>Набор уютных кружек для каждого члена семьи.</li><li>Билеты на совместное мероприятие.</li><li>Семейный портрет, сделанный своими руками.</li></ul></div>'+
'<div><h4>Для друзей</h4><ul><li>Забавная кружка с вашей общей фоткой.</li><li>Совместная фотография в красивой рамке.</li><li>Парные браслеты.</li><li>Небольшая коробка с любимыми сладостями.</li></ul></div>'+
'<div><h4>Для любимого человека</h4><ul><li>Украшение или аксессуар, который будет напоминать о вас.</li><li>Письмо с личными воспоминаниями за этот год.</li><li>Плейлист на диске с вашими любимыми песнями.</li><li>Вязаный свитер с его/её инициалами.</li></ul></div>'+
'<div><h4>Для питомца</h4><ul><li>Новая игрушка.</li><li>Уютная лежанка или мягкий плед.</li><li>Любимое лакомство.</li><li>Новая когтеточка или аксессуар для прогулок.</li></ul></div></div>',
/* 6 */
'<div class="gz-sec">Гороскоп</div><h3 class="gz-big">Звёзды предупреждают</h3><div class="gz-z1">'+
'<h4>Овен</h4><p>Ваша решительность снова окажется сильнее здравого смысла. Постарайтесь хотя бы в праздничные дни не превращать каждое разногласие в личную войну.</p>'+
'<h4>Телец</h4><p>Кто-то приготовил для вас сюрприз. Не пытайтесь выяснить его раньше времени: некоторым событиям полезно происходить без вашего вмешательства.</p>'+
'<h4>Близнецы</h4><p>Ваша способность находиться сразу в нескольких местах одновременно вызывает восхищение. Но, возможно, стоит попробовать хотя бы один вечер провести без чужих секретов.</p>'+
'<h4>Рак</h4><p>Старые воспоминания напомнят о себе. Не отмахивайтесь от них: иногда прошлое возвращается не для того, чтобы испортить настоящее.</p>'+
'<h4>Лев</h4><p>Внимание окружающих вам обеспечено. Вопрос лишь в том, понравится ли вам причина.</p>'+
'<h4>Дева</h4><p>Вы слишком много планируете. Оставьте немного места для случайностей: не все из них заканчиваются катастрофой.</p>'+'</div>',
/* 7 */
'<div class="gz-sec">Гороскоп</div><div class="gz-z1 gz-z2">'+
'<h4>Весы</h4><p>Скоро придётся сделать выбор. И нет, переложить ответственность на кого-то другого не получится.</p>'+
'<h4>Скорпион</h4><p>Чужая тайна окажется ближе, чем вы думаете. Подумайте дважды, прежде чем задавать вопросы.</p>'+
'<h4>Стрелец</h4><p>Вас ждёт неожиданная встреча. Постарайтесь не делать поспешных выводов, хотя мы оба знаем, что вы всё равно их сделаете.</p>'+
'<h4>Козерог</h4><p>Даже самым ответственным людям иногда нужно отдыхать. Мир переживёт один вечер без вашего контроля.</p>'+
'<h4>Водолей</h4><p>Неожиданная новость заставит вас пересмотреть планы. Возможно, это именно то, чего вам не хватало.</p>'+
'<h4>Рыбы</h4><p>Романтическое настроение может сыграть с вами злую шутку. Или приятную. Тут уж как повезёт.</p>'+'</div>',
/* 8 */
'<div class="gz-sec">Кино</div><h3 class="gz-big">Совет от редакции: что посмотреть под Новый год</h3>'+ph("gossip/ny2_tree.webp","","gz-tree")+'<div class="gz-c3"><p>Если вы ещё не решили, чем занять один из предновогодних вечеров, у нас есть предложение. «Отпуск по обмену»: история о двух женщинах, которые решают поменяться домами и неожиданно находят нечто гораздо более важное, чем просто смену обстановки.</p><p>Здесь есть заснеженные улицы, уютные дома, немного романтики и напоминание о том, что иногда самые приятные перемены случаются совершенно неожиданно.</p></div>'+
'<p class="gz-foot b">Подготовьте горячий напиток и плед. Это не рекомендация, а редакционное требование. Хорошего просмотра!</p>'+
'<div class="gz-imprint"><h4>Тени Сентфора</h4><p>Редакторы: Надин Росс, <a href="https://t.me/howard_sos" target="_blank" rel="noopener">@howard_sos</a> и автор сайта</p></div>'
]}
];

/* ---------- раздел со списком выпусков ---------- */
function R(){return window.SF?SF.read:19}
var list=document.getElementById("gz-list");
function paintList(){
  if(!list) return; list.innerHTML="";
  var vis=ISSUES.filter(function(x){return x.ep<=R()});
  if(!vis.length){list.innerHTML='<p class="gz-none">Первый выпуск откроется после 1-й серии.</p>'; return}
  vis.forEach(function(x){var b=document.createElement("button"); b.type="button"; b.className="gz-card";
    b.innerHTML='<div class="gz-mini"><div class="gz-mini-m">Тени Сентфора</div><img src="'+IMG+x.cover+'" alt=""><div class="gz-mini-h">'+x.title+'</div></div><b>Выпуск №'+x.n+'</b><span>'+x.date+'</span>';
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
  var o=el("div","gz-reader"); o.setAttribute("role","dialog"); o.setAttribute("aria-label","Газета «Тени Сентфора», выпуск №"+iss.n);
  var top=el("div","gz-top"), stage=el("div","gz-stage"), book=el("div","gz-book"), bot=el("div","gz-bot");
  var x=el("button","gz-x","✕"); x.type="button"; x.setAttribute("aria-label","Закрыть газету"); x.onclick=function(){close()};
  top.appendChild(el("b","","Тени Сентфора · №"+iss.n)); top.appendChild(x);
  var prev=el("button","gz-nav p","‹"), next=el("button","gz-nav n","›"), cnt=el("span","gz-cnt","");
  prev.type=next.type="button"; prev.setAttribute("aria-label","Назад"); next.setAttribute("aria-label","Дальше");
  bot.appendChild(prev); bot.appendChild(cnt); bot.appendChild(next);
  stage.appendChild(book); o.appendChild(top); o.appendChild(stage); o.appendChild(bot);
  var hint=el("div","gz-hint","Листай пальцем или стрелками"); stage.appendChild(hint);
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
  if(i>0) p.appendChild(el("div","gz-run",'<span>Тени Сентфора</span><span>№'+rd.iss.n+' · '+rd.iss.date+'</span>'));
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
