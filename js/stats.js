/* Тихая статистика для «Итогов года» (js/itogi.js, itogi.html). Хранится только в sentfor_stats
   (и в аккаунте, если читатель вошёл через Telegram). Ничего не показывает.
   h — сколько раз заходил в каждый час (местное время), d — дни, когда был на сайте,
   p — сколько раз открывал досье каждого героя, s — первый день. Собираем с 12.12.2026. */
(function(){
var K="sentfor_stats", GAP=30*60e3, last=0;
function get(){var o=null; try{o=JSON.parse(localStorage.getItem(K)||"null")}catch(e){} if(!o||typeof o!=="object") o={};
  if(!Array.isArray(o.h)||o.h.length!==24) o.h=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
  if(!Array.isArray(o.d)) o.d=[]; if(!o.p||typeof o.p!=="object") o.p={}; return o}
function put(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
function day(n){return n.getFullYear()+"-"+("0"+(n.getMonth()+1)).slice(-2)+"-"+("0"+n.getDate()).slice(-2)}
function visit(){var t=Date.now(); if(t-last<GAP) return; last=t; var o=get(), n=new Date();
  if(o.at&&t-o.at<GAP){o.at=t; put(o); return} /* обновление страницы — не новый заход */
  o.at=t; o.h[n.getHours()]++; var d=day(n); if(o.d.indexOf(d)<0) o.d.push(d); if(o.d.length>400) o.d=o.d.slice(-400); if(!o.s) o.s=d; put(o)}
visit();
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible") visit()});
var prev=window.SFdossierHook;
window.SFdossierHook=function(id,c){if(prev) try{prev(id,c)}catch(e){} try{var o=get(); o.p[id]=(o.p[id]||0)+1; put(o)}catch(e){}};
})();
