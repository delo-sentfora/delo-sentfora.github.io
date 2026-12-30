(function(){
if(!window.SB||!SB.on) return;
var P="sentfor_", SY=P+"sync", MAX=1900000;
function skip(k){return k===P+"sb_session"||k===SY||/test$/.test(k)||/^sentfor_(lost|bak|demo|w_demo|tease|tab|navlast_|me_open|adm2|admin_seen|reegg_|wk$|sbroute$)/.test(k)}
function keys(){var o=[]; try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i); if(k&&k.indexOf(P)===0&&!skip(k)) o.push(k)}}catch(e){} return o.sort()}
function snap(){var d={}; keys().forEach(function(k){try{var v=localStorage.getItem(k); if(v!=null) d[k]=v}catch(e){}}); return d}
function hash(d){var s=JSON.stringify(Object.keys(d).sort().map(function(k){return [k,d[k]]})), h=2166136261; for(var i=0;i<s.length;i++){h^=s.charCodeAt(i); h=Math.imul(h,16777619)>>>0} return h.toString(36)+"."+s.length}
function st(){try{return JSON.parse(localStorage.getItem(SY)||"null")||{}}catch(e){return {}}}
function setSt(o){try{localStorage.setItem(SY,JSON.stringify(o))}catch(e){}}
function me(){var u=SB.user(); return u&&u.tg?u:null}
/* слишком большой прогресс (свои скрины на доске) — отправляем без самых тяжёлых ключей */
function fit(d){var big=[]; while(JSON.stringify(d).length>MAX){var k=Object.keys(d).sort(function(a,b){return d[b].length-d[a].length})[0]; if(!k) break; big.push(k); delete d[k]} return big}
function obj(v){try{var o=JSON.parse(v); return o&&typeof o==="object"&&!Array.isArray(o)?o:null}catch(e){return null}}
function flags(o){for(var k in o) if(o[k]!==null&&typeof o[k]==="object") return false; return true}
function merge(loc,srv){var a=obj(loc), b=obj(srv); if(!a||!b||!flags(a)||!flags(b)) return srv; var o={}, k; for(k in a) o[k]=a[k]; for(k in b) if(b[k]||!(k in o)) o[k]=b[k]; return JSON.stringify(o)}
function apply(d){
  if(window.SFrunPick) d=SFrunPick(d);
  try{Object.keys(d).forEach(function(k){if(k.indexOf(P)===0&&!skip(k)&&typeof d[k]==="string"){var cur=localStorage.getItem(k); localStorage.setItem(k,cur!=null&&cur!==d[k]?merge(cur,d[k]):d[k])}})}catch(e){return false}
  return true}

var busy=false, heavy=[];
function push(){
  if(!me()||busy) return Promise.resolve();
  var d=snap(), h=hash(d), s=st(); if(h===s.h) return Promise.resolve();
  heavy=fit(d); busy=true;
  return SB.progressPut(d,s.at).then(function(t){setSt({at:t,h:h,u:me().id})})
    .catch(function(e){if(/stale/.test(e&&e.message)) return pull(true)})
    .finally(function(){busy=false})}
/* force — сервер новее: берём его даже если тут что-то поменяли (иначе спорные правки затёрли бы другое устройство) */
function pull(force){
  if(!me()) return Promise.resolve();
  return SB.progressGet().then(function(r){
    var s=st(), u=me().id;
    if(!r){setSt({u:u}); return push()}
    if(s.u===u&&s.at===r.updated_at&&!force) return push();
    var cur=snap(), d=r.data||{};
    setSt({at:r.updated_at,h:hash(d),u:u});
    if(hash(cur)===hash(d)) return;
    backup(cur,d);
    if(apply(d)) location.reload()
  }).catch(function(){})}

/* перед тем как взять прогресс с сервера, кладём в sentfor_bak то, что он заменит: если сервер окажется старее, можно вернуть */
function backup(cur,d){var b={}, n=0; for(var k in d){if(k in cur&&cur[k]!==d[k]&&cur[k].length<300000){b[k]=cur[k]; n++}} if(!n) return;
  try{localStorage.setItem(P+"bak",JSON.stringify({t:Date.now(),d:b}))}catch(e){}}
/* вход слетел (сервер не принял токен): сразу просим войти снова, пока прогресс на этом устройстве не разошёлся с аккаунтом */
function lostBar(){var l=null; try{l=JSON.parse(localStorage.getItem(P+"lost")||"null")}catch(e){} if(!l||me()||document.querySelector(".sf-lost")) return;
  var bar=document.createElement("div"); bar.className="sf-lost"; bar.setAttribute("role","alert");
  bar.style.cssText="position:fixed;left:50%;bottom:calc(78px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:9000;width:min(92vw,440px);display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:14px;background:#1c1916;color:#f1e8d6;border:1px solid #6b5a40;box-shadow:0 10px 30px rgba(0,0,0,.5);font:15px/1.35 var(--body,sans-serif)";
  var t=document.createElement("span"); t.style.flex="1"; t.textContent="Your Telegram login dropped. Log in again so your progress keeps saving to your account"; bar.appendChild(t);
  var go=btn("inv-ok","Log in",function(){bar.remove(); login()}); go.style.cssText="flex:none;padding:8px 14px"; bar.appendChild(go);
  /* закрыла плашку — значит, решила остаться без аккаунта: дальше сайт работает как гость */
  var x=btn("inv-x","✕",function(){bar.remove(); try{localStorage.removeItem(P+"lost")}catch(e){}}); x.setAttribute("aria-label","Close"); x.style.cssText="position:static;flex:none"; bar.appendChild(x);
  document.body.appendChild(bar)}
window.SFlostBar=lostBar;
/* синхронизация: при заходе, раз в 20 секунд, когда уходишь со страницы и когда возвращаешься */
var hidAt=0;
function boot(){if(!me()){setTimeout(lostBar,1500); return} try{localStorage.removeItem(P+"lost")}catch(e){} setTimeout(function(){pull()},1200); setInterval(push,20000)}
document.addEventListener("visibilitychange",function(){if(!me()) return; if(document.hidden){hidAt=Date.now(); push()} else if(Date.now()-hidAt>30000) pull()});
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot); else boot();

/* ===== окно входа ===== */
function el(t,c,h){var e=document.createElement(t); if(c) e.className=c; if(h!=null) e.textContent=h; return e}
function btn(c,h,fn){var b=el("button",c,h); b.type="button"; if(fn) b.onclick=fn; return b}
function dlg(title){var sh=el("div","inv-shade"), d=el("div","inv-dlg tr-dlg ac-dlg"); d.setAttribute("role","dialog"); d.setAttribute("aria-label",title);
  var w={d:d,closed:false,close:function(){w.closed=true; sh.remove(); d.remove()}}; sh.onclick=w.close; var x=btn("inv-x","✕",w.close); x.setAttribute("aria-label","Close"); d.appendChild(x);
  d.appendChild(el("h4","",title)); document.body.appendChild(sh); document.body.appendChild(d); return w}
var ERR={no_token:"The bot isn't set up yet.",no_bot:"The bot isn't set up yet.",expired:"The link has expired. Please try again.",gone:"The link has expired. Please try again.",login_failed:"Couldn't sign in. Please try again.",busy:"Too many sign-ins right now. Try again in a couple of minutes."};
function login(){
  var w=dlg("Sign in with Telegram"), d=w.d;
  d.appendChild(el("p","","Your progress will be saved to your account: the browser can't erase it, and it'll be on all your devices. Likes, comments and the advent calendar from this device stay too."));
  var box=el("div","ac-box"); d.appendChild(box);
  var wait=el("p","inv-small ac-wait","Preparing the link…"); box.appendChild(wait);
  var nonce=null, timer=null, tries=0, started=0;
  function fail(m){clearTimeout(timer); box.innerHTML=""; box.appendChild(el("p","ac-err",m)); box.appendChild(btn("inv-ok tr-go","Try again",function(){w.close(); login()}))}
  function poll(){
    if(w.closed||!nonce) return; clearTimeout(timer);
    if(Date.now()-started>15*60000){fail(ERR.expired); return}
    SB.tgPoll(nonce).then(function(j){
      if(w.closed) return;
      if(j.ok){done(j); return}
      if(j.wait||!j.error){tries=0; timer=setTimeout(poll,document.hidden?4000:2000); return}
      fail(ERR[j.error]||"Couldn't sign in. Please try again.")
    }).catch(function(){if(w.closed) return; if(++tries>5){fail("Couldn't reach the server. Check your internet and try again.")} else timer=setTimeout(poll,3000)})}
  function done(j){
    box.innerHTML=""; box.appendChild(el("p","ac-ok","Signed in: "+(j.name||(j.user?"@"+j.user:"Telegram"))+" ✨"));
    box.appendChild(el("p","inv-small","Loading your progress…"));
    try{localStorage.removeItem(SY)}catch(e){}
    pull().then(function(){setTimeout(function(){location.reload()},700)})}
  document.addEventListener("visibilitychange",function v(){if(w.closed){document.removeEventListener("visibilitychange",v); return} if(!document.hidden&&nonce) poll()});
  SB.tgStart().then(function(j){
    if(w.closed) return;
    if(!j.nonce||!j.bot){fail(ERR[j.error]||"Sign-in isn't available right now. Try again later."); return}
    nonce=j.nonce; started=Date.now(); box.innerHTML="";
    var a=el("a","inv-ok tr-go ac-go","Open Telegram"); a.href="https://t.me/"+j.bot+"?start="+j.nonce; a.target="_blank"; a.rel="noopener";
    a.onclick=function(){setTimeout(poll,1500)};
    box.appendChild(a);
    box.appendChild(el("p","inv-small","In Telegram, tap Start, then “Yes, it's me”, and come back here: you'll be signed in automatically."));
    var sp=el("p","inv-small ac-wait","Waiting for confirmation…"); box.appendChild(sp);
    timer=setTimeout(poll,4000)
  }).catch(function(){fail("Couldn't reach the server. Check your internet and try again.")})}

function logout(){
  if(!confirm("Sign out? Your progress stays in your account but will be removed from this device.")) return;
  push().then(function(){
    try{var a=[]; for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i); if(k&&k.indexOf(P)===0&&k!==P+"lang"&&k!==P+"test") a.push(k)} a.forEach(function(k){localStorage.removeItem(k)})}catch(e){}
    SB.logout(); location.href=location.pathname+(window.SFTEST?"?test":"")})}

/* строка в «Моё дело» */
/* имя из Telegram — чужой текст: экранируем, строка «Моё дело» собирается как HTML */
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function row(r,b){
  var u=SB.user();
  if(u&&u.tg) return r("Account","Telegram · "+esc(u.tg.n||(u.tg.u?"@"+u.tg.u:"signed in")),(u.tg.u&&u.tg.n?"@"+esc(u.tg.u)+" · ":"")+"progress saves automatically"+(heavy.length?", except your own screenshots on the board: they're too big":""),b("acctout","Sign out"),"me-acct");
  if(u&&!u.anon) return r("Account","Signed in with email","Link Telegram: your progress will be saved and you can sign in from any device",b("acct","Link"),"me-acct");
  return r("Account","Not signed in","Your browser may erase your progress if you don't visit for a while. Sign in with Telegram to keep it",b("acct","Log in"),"me-acct");
}
/* строка «АГЕНТ» в шапке «Моего дела»: не вошёл — имя зачёркнуто, «опознать через Telegram»; вошёл — имя и «выйти» */
function agent(){
  var u=SB.user();
  if(u&&u.tg){var nm=u.tg.n||(u.tg.u?"@"+u.tg.u:"agent"); return '<p class="me-agent">AGENT: <b>'+esc(nm)+'</b>'+(u.tg.u&&u.tg.n?' <span>@'+esc(u.tg.u)+'</span>':'')+'<button type="button" data-a="acctout">sign out</button>'+(heavy.length?'<small>your own board screenshots stay only here: they are too big</small>':'')+'</p>'}
  if(u&&!u.anon) return '<p class="me-agent">AGENT: <b>admin</b><button type="button" data-a="acct">link Telegram</button></p>';
  return '<p class="me-agent">AGENT: <i class="me-redact" aria-label="unidentified">██████</i><button type="button" data-a="acct">identify via Telegram</button></p>';
}
window.SFacct={on:function(){return !!me()}, login:login, logout:logout, row:row, agent:agent, push:push};

/* на первом экране (выбор серии) — для тех, у кого браузер всё стёр */
if(!me()){var stp=document.getElementById("ep-step"); if(stp){var g=btn("tr-gate ac-gate","Already have an account? Sign in with Telegram",login); stp.appendChild(g)}}
})();
