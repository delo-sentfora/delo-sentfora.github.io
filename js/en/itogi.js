/* Итоги года в Сентфоре (как Spotify Wrapped): itogi.html в окне поверх сайта.
   Пока только в тесте (?test). Открыть: «Моё дело» → Итоги года, или ссылкой #itogi. */
(function(){
if(!window.SFTEST) return;
var ov=null, back=null;
function open(){
  if(ov) return; back=document.activeElement;
  ov=document.createElement("div"); ov.className="itogi-ov"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-modal","true"); ov.setAttribute("aria-label","Year in review");
  var f=document.createElement("iframe"); f.src="itogi.html"; f.title="Year in review"; f.setAttribute("allow","autoplay");
  ov.appendChild(f); document.body.appendChild(ov); document.body.classList.add("noscroll");
  requestAnimationFrame(function(){ov.classList.add("on"); try{f.focus()}catch(e){}});
}
function close(){
  if(!ov) return; var o=ov; ov=null; o.classList.remove("on"); document.body.classList.remove("noscroll");
  setTimeout(function(){o.remove()},300); if(location.hash==="#itogi") history.replaceState(null,"",location.pathname+location.search);
  try{if(back) back.focus()}catch(e){}
}
window.SFitogi=open; window.SFitogi.close=close;
if(location.hash==="#itogi") setTimeout(open,500);
addEventListener("hashchange",function(){if(location.hash==="#itogi") open()});
})();
