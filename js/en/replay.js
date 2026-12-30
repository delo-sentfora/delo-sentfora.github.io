(function(){
/* новое прохождение: находки и игры начинаются заново, прежние лежат в sentfor_arc и возвращаются одной кнопкой */
var P="sentfor_", ARC=P+"arc", RUN=P+"run", EG=P+"eggs_v2", HS="#zanovo";
var RK=["eggs_v2","unk","secret","secret_h","secret_t","tower","tower_win","game_best","ball_best","scare_done","gh_n","ultra","ultra_try","delo","kn"].map(function(k){return P+k});
var KEEP=["nyfrost","nysteps","nyphoto"]; /* новогодние находки остаются: оформление временное */
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function put(k,v){if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,v)}
function obj(v){try{var o=JSON.parse(v); return o&&typeof o==="object"&&!Array.isArray(o)?o:null}catch(e){return null}}
function flat(o){for(var k in o) if(o[k]!==null&&typeof o[k]==="object") return false; return true}
function cur(){var d={}; RK.forEach(function(k){var v=get(k); if(v!=null) d[k]=v}); return d}
/* прежнее и новое вместе: ничего найденного не теряем */
function both(a,b){if(a==null) return b; if(b==null||a===b) return a; var x=obj(a), y=obj(b);
  if(x&&y){if(flat(x)&&flat(y)){var o={}, k; for(k in y) o[k]=y[k]; for(k in x) if(x[k]||!(k in o)) o[k]=x[k]; return JSON.stringify(o)} if(!!x.ok!==!!y.ok) return x.ok?a:b; return b.length>a.length?b:a}
  if(/^\d+$/.test(a)&&/^\d+$/.test(b)) return String(Math.max(+a,+b)); return a}
function mix(a,b){var d={}; RK.forEach(function(k){var v=both(a[k],b[k]); if(v!=null) d[k]=v}); return d}
function arc(){var a=obj(get(ARC)); return a&&a.d?a:null}
function count(d){var e=obj(d[EG]||"{}")||{}; return Object.keys(e).filter(function(k){return e[k]}).length}
/* запись целиком или никак: если место кончилось, возвращаем как было */
function write(set){var old={}, ks=Object.keys(set); ks.forEach(function(k){old[k]=get(k)});
  try{ks.forEach(function(k){if(set[k]==null) put(k,null)}); ks.forEach(function(k){if(set[k]!=null) put(k,set[k])}); return true}
  catch(e){try{ks.forEach(function(k){put(k,null)}); ks.forEach(function(k){put(k,old[k])})}catch(x){} return false}}
function now(){return String(Math.max(Date.now(),(+get(RUN)||0)+1))}
function start(){var c=cur(), a=arc(), set={}, e=obj(c[EG])||{}, left={};
  RK.forEach(function(k){set[k]=null}); KEEP.forEach(function(k){if(e[k]) left[k]=e[k]}); if(Object.keys(left).length) set[EG]=JSON.stringify(left);
  set[ARC]=JSON.stringify({t:a?a.t:Date.now(),d:a?mix(a.d,c):c}); set[RUN]=now(); return write(set)}
function back(){var a=arc(); if(!a) return false; var m=mix(a.d,cur()), set={}; RK.forEach(function(k){set[k]=k in m?m[k]:null}); set[ARC]=null; set[RUN]=now(); return write(set)}

/* прогресс из аккаунта и с этого устройства относятся к разным прохождениям: главное то, что начато позже,
   а всё из другого не выбрасываем — кладём к сохранённым находкам */
function part(g){var d={}; RK.forEach(function(k){var v=g(k); if(v!=null) d[k]=v}); var a=obj(g(ARC)); return {d:d,a:a&&a.d?a:null}}
window.SFrunPick=function(d){var l=+get(RUN)||0, s=+d[RUN]||0; if(l===s) return d;
  var L=part(get), S=part(function(k){return k in d?d[k]:null}), T=l>s?L:S, O=l>s?S:L, old=O.a?mix(O.a.d,O.d):O.d, set={}, o={}, k;
  if(T.a) set[ARC]=JSON.stringify({t:T.a.t,d:mix(T.a.d,old)}); else set[ARC]=null;
  var m=T.a?T.d:mix(T.d,old); RK.forEach(function(k){set[k]=k in m?m[k]:null}); set[RUN]=String(Math.max(l,s));
  if(!write(set)) return d; for(k in d) if(!(k in set)) o[k]=d[k]; return o};
addEventListener("storage",function(e){if(e.key===RUN) location.reload()});

function el(t,c,h){var e=document.createElement(t); if(c) e.className=c; if(h!=null) e.textContent=h; return e}
function btn(c,h,fn){var b=el("button",c,h); b.type="button"; b.onclick=fn; return b}
function clean(){if(location.hash===HS) history.replaceState(null,"",location.pathname+location.search)}
var win=null;
function go(ok){if(!ok){alert("It didn’t work: the browser is out of space. Nothing has changed."); return} clean();
  var r=function(){r=function(){}; location.reload()}; if(window.SFacct&&SFacct.on()){Promise.resolve(SFacct.push()).then(function(){r()},function(){r()}); setTimeout(function(){r()},6000)} else r()}
function open(){
  if(win) win(); var sh=el("div","inv-shade"), d=el("div","inv-dlg tr-dlg ac-dlg"), a=arc(), n=count(a?a.d:cur()), any=Object.keys(cur()).length;
  function esc(e){if(e.key==="Escape") close()} function close(){win=null; sh.remove(); d.remove(); document.removeEventListener("keydown",esc); clean()} win=close; sh.onclick=close; document.addEventListener("keydown",esc);
  d.setAttribute("role","dialog"); d.setAttribute("aria-label","New playthrough"); var x=btn("inv-x","✕",close); x.setAttribute("aria-label","Close"); d.appendChild(x);
  d.appendChild(el("h4","",a?"New playthrough in progress":"Start everything over"));
  var bx=el("div","ac-box"), busy=false; d.appendChild(bx); function once(f){return function(){if(busy) return; busy=true; go(f()); busy=false}}
  if(a){
    bx.appendChild(el("p","","Your previous finds are saved. Easter eggs there: "+n));
    bx.appendChild(btn("inv-ok tr-go","Bring my finds back",once(back)));
    bx.appendChild(el("p","inv-small","Whatever you’ve found now will stay too."));
    bx.appendChild(btn("inv-b wide","From scratch again",once(start)));
  } else if(!any){
    bx.appendChild(el("p","","There are no finds in this browser yet, so there’s nothing to start over."));
    bx.appendChild(el("p","inv-small","If you usually open the site in another browser or app, open this link there."));
  } else {
    bx.appendChild(el("p","","All easter eggs, games and quests will be undiscovered again, just like the first time."));
    bx.appendChild(el("p","","Easter eggs found so far: "+n+". Everything is saved, and you can bring it back any time with this same link or in “My case”."));
    bx.appendChild(el("p","inv-small","These won’t change: the Winter Ball, past events, predictions, the evidence board, likes, comments and the episode you’ve read up to."));
    bx.appendChild(btn("inv-ok tr-go","Start over",once(start)));
  }
  document.body.appendChild(sh); document.body.appendChild(d)}
window.SFrun={open:open,on:function(){return !!arc()},row:function(){return arc()?'<p class="me-agent me-run">New playthrough in progress<button type="button" data-a="run">bring my finds back</button></p>':""}};
function chk(){if(location.hash===HS) open()}
addEventListener("hashchange",chk); if(document.readyState==="complete") setTimeout(chk,600); else addEventListener("load",function(){setTimeout(chk,600)});
})();
