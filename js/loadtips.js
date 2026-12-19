/* Вкладка «Подсказки» (в «Сентфоре»): подсказки с экрана загрузки «Теней Сентфора 2».
   Сверху живой экран загрузки, как в игре (подсказка, полоска, следующая), ниже весь список сезона.
   Тексты — window.SF_TIPS в index.html. 2 сезон виден с 20 серии, где он начинается. Собрал(а) @achdkr (источники во «Теориях»). */
(function(){
var box=document.getElementById("ldtips"), list=document.getElementById("ldtips-list"); if(!box) return;
var S=window.SF_TIPS||{1:[],2:[]}, S2=20;
function rd(){return (window.SF&&SF.read)||1}
/* сезон по умолчанию — 2 (если он уже открыт по серии); выбрал 1 — запоминаем (sentfor_tipse) */
function pref(){var v=null; try{v=localStorage.getItem("sentfor_tipse")}catch(e){} return v==="1"?1:2}
function want(){return rd()>=S2?pref():1}
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches, se=want(), T=S[se], i=0, tm=null, DUR=8000;
box.innerHTML='<div class="ldt-scr" role="button" tabindex="0" aria-label="Следующая подсказка">'+
  '<div class="ldt-hd"><p class="ldt-k">Экран загрузки</p><div class="ldt-se" role="group" aria-label="Сезон"><button type="button" data-s="1">1 сезон</button><button type="button" data-s="2">2 сезон</button></div></div>'+
  '<p class="ldt-t" aria-live="polite"></p><div class="ldt-bar"><i></i></div><p class="ldt-n"><span></span><b>следующая ›</b></p></div>';
var scr=box.querySelector(".ldt-scr"), tx=box.querySelector(".ldt-t"), bar=box.querySelector(".ldt-bar i"), num=box.querySelector(".ldt-n span");
function season(n){se=n; T=S[n]; i=Math.floor(Math.random()*T.length);
  [].forEach.call(box.querySelectorAll(".ldt-se button"),function(b){var k=+b.getAttribute("data-s"); b.setAttribute("aria-pressed",String(k===se)); b.hidden=k===2&&rd()<S2});
  if(list){list.innerHTML=""; T.forEach(function(t,k){var li=document.createElement("li"); li.textContent=t; li.onclick=function(){show(k); scr.scrollIntoView({block:"nearest",behavior:"smooth"})}; list.appendChild(li)})}
  show(i)}
function show(k){i=(k+T.length)%T.length; tx.classList.remove("in"); void tx.offsetWidth; tx.textContent=T[i]; tx.classList.add("in"); num.textContent=(i+1)+" / "+T.length;
  if(list) [].forEach.call(list.children,function(li,n){li.classList.toggle("on",n===i)});
  bar.style.transition="none"; bar.style.width="0%"; void bar.offsetWidth; if(!RM){bar.style.transition="width "+DUR+"ms linear"; bar.style.width="100%"} else bar.style.width="100%";
  clearTimeout(tm); if(!RM) tm=setTimeout(tick,DUR)}
function tick(){if(vis()) show(i+1); else tm=setTimeout(tick,DUR)}
function vis(){var r=box.getBoundingClientRect(); return !document.hidden&&r.width>0&&r.bottom>0&&r.top<innerHeight}
scr.onclick=function(e){var b=e.target.closest(".ldt-se button"); if(b){var n=+b.getAttribute("data-s"); try{if(n===1) localStorage.setItem("sentfor_tipse","1"); else localStorage.removeItem("sentfor_tipse")}catch(x){} season(n); daily(); return} show(i+1)};
scr.onkeydown=function(e){if(e.target!==scr) return; if(e.key==="Enter"||e.key===" "){e.preventDefault(); show(i+1)}};
season(se);
/* сменили серию в шапке — второй сезон появляется или прячется */
document.addEventListener("sf:read",function(){season(want())});
/* вкладка первая в «Сентфоре»: перед картой и блогом Поппи (они вставляют свои вкладки сами) */
function order(){var tabs=document.getElementById("tabs"); if(!tabs) return; var me=tabs.querySelector('.tab[data-tab="tips"]'), f=tabs.querySelector('.tab[data-tab="map"]')||tabs.querySelector('.tab[data-tab="poppy"]')||tabs.querySelector('.tab[data-tab="game"]'); if(me&&f&&me.nextSibling!==f&&me!==f) tabs.insertBefore(me,f)}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",order); else order(); setTimeout(order,500); setTimeout(order,1500);

/* «Подсказка дня» на главной (вкладка «Люди»): одна подсказка на день, нажатие ведёт во вкладку «Подсказки» */
var day=document.getElementById("tip-day");
function daily(){if(!day) return; var all=S[want()]||[]; if(!all.length) return;
  var d=new Date(), n=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5), t=all[n%all.length];
  day.innerHTML='<span class="td-ic" aria-hidden="true">💡</span><span class="td-tx"><small>Подсказка дня из игры</small><span></span></span><span class="td-go">все ›</span>';
  day.querySelector(".td-tx span").textContent=t; day.hidden=false}
if(day){day.onclick=function(){var b=document.querySelector('.tab[data-tab="tips"]'); if(b){b.click(); var sec=document.getElementById("tab-tips"); if(sec) setTimeout(function(){sec.scrollIntoView({block:"start",behavior:"smooth"})},60)}};
  daily(); document.addEventListener("sf:read",daily)}
})();
