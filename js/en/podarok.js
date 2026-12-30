(function(){
var OPEN=true, ID="ny2027", KEY="sentfor_gift27", TK="sentfor_podaroktest", W=window.SFwinter; if(!W||!W.gift) return;
try{if(/[?&]podarok\b/.test(location.search)) localStorage.setItem(TK,"1"); OPEN=OPEN||localStorage.getItem(TK)==="1"}catch(e){}
if(!OPEN||Date.now()>=Date.UTC(2027,0,13,21)) return;
var D=document, ov=null, busy=false;
function got(){try{return localStorage.getItem(KEY)==="1"}catch(e){return false}}
function mark(){try{localStorage.setItem(KEY,"1")}catch(e){} upd()}
function claimed(){var s=W.st(); return got()||!!(s&&s.gifts&&s.gifts.indexOf(ID)>=0)}
function upd(){D.documentElement.classList.toggle("has-podarok",!claimed())}
function H(t,c,h){var e=D.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; return e}
function blocked(){if(D.hidden||D.body.classList.contains("noscroll")||location.hash==="#itogi") return true;
  return [].some.call(D.querySelectorAll('[role="dialog"],.gate,.itogi-ov,.gz-reader,.kn-ov,.kn-if'),function(e){if(e.hidden) return false; var r=e.getBoundingClientRect(), c=getComputedStyle(e); return r.width>200&&r.height>200&&c.visibility!=="hidden"&&c.display!=="none"&&+c.opacity>0})}
function close(){if(!ov) return; var o=ov; ov=null; o.classList.remove("on"); if(!D.querySelector(".wn.on")) D.body.classList.remove("noscroll"); setTimeout(function(){o.remove()},350)}
function open(){if(ov) return; ov=H("div","pdk"); ov.setAttribute("role","dialog"); ov.setAttribute("aria-modal","true"); ov.setAttribute("aria-label","Gift");
  ov.innerHTML='<button type="button" class="pdk-x" aria-label="Close">✕</button><div class="pdk-in"><p class="pdk-t">A gift for you from the Winter Ball</p><button type="button" class="pdk-env" aria-label="Open the gift"><img src="img/cards/gift.webp" alt="An envelope tied with red thread, with a hellebore"></button><div class="pdk-b"><button type="button" class="pdk-go">Open</button></div></div>';
  D.body.appendChild(ov); D.body.classList.add("noscroll"); ov.querySelector(".pdk-x").onclick=close; ov.addEventListener("click",function(e){if(e.target===ov&&!busy) close()});
  ov.querySelector(".pdk-env").onclick=ov.querySelector(".pdk-go").onclick=take; var o=ov; requestAnimationFrame(function(){requestAnimationFrame(function(){o.classList.add("on")})}); setTimeout(function(){try{o.querySelector(".pdk-go").focus({preventScroll:true})}catch(e){}},500)}
D.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov&&!busy) close()});
function take(){if(busy||!ov) return; busy=true; var o=ov, go=o.querySelector(".pdk-go"), t=o.querySelector(".pdk-t"); go.disabled=true; o.classList.add("wait");
  W.gift(ID).then(function(r){busy=false; mark(); if(!ov) return; var g=r&&r.gift;
    if(!g){o.classList.remove("wait"); t.textContent="You already have this gift"; go.disabled=false; go.textContent="To the darkroom"; o.querySelector(".pdk-env").onclick=null; go.onclick=function(){close(); W.album()}; return}
    var c=g.card&&W.card(g.card), im=new Image(), done=false; function show(){if(done||ov!==o) return; done=true; o.classList.remove("wait"); o.classList.add("open");
      setTimeout(function(){var n=o.querySelector(".pdk-in"); n.innerHTML=(c?'<figure class="pdk-c"><img src="'+c.img+'" alt=""><figcaption></figcaption></figure>':'')+'<p class="pdk-g">+<b>0</b> 💎</p><p class="pdk-s"></p><div class="pdk-b"><button type="button" class="pdk-go">To the darkroom</button><button type="button" class="pdk-no">Close</button></div>';
        if(c) n.querySelector("figcaption").textContent=c.n; n.querySelector(".pdk-s").textContent=c?"and a photo you did not have yet":"You already have every photo, so here are more gems";
        o.classList.remove("open"); o.classList.add("res"); n.querySelector(".pdk-go").onclick=function(){close(); W.album()}; n.querySelector(".pdk-no").onclick=close;
        var b=n.querySelector(".pdk-g b"), t0=performance.now()+(c?900:200); (function f(q){var k=Math.max(0,Math.min(1,(q-t0)/900)); b.textContent=Math.round(g.g*(1-Math.pow(1-k,3))); if(k<1&&b.isConnected) requestAnimationFrame(f)})(t0)},620)}
    if(c&&c.img){im.onload=im.onerror=show; im.src=c.img; setTimeout(show,2500)} else show();
  }).catch(function(){busy=false; if(ov!==o) return; o.classList.remove("wait"); t.textContent="Could not open it. Check your connection and try again"; go.disabled=false})}
window.SFpodarok={on:function(){return !claimed()}, open:open};
upd(); if(W.on) W.on(function(){if(W.st()&&W.st().gifts&&W.st().gifts.indexOf(ID)>=0&&!got()) mark()});
var shown=false, free=0; function tick(){if(shown||claimed()) return; free=blocked()||ov?0:free+1; if(free>=2){shown=true; var u=null; try{u=window.SB&&SB.user&&SB.user()}catch(e){} if(!u||W.st()) open(); else W.load().then(function(){if(!claimed()) again()}).catch(function(){}); return} setTimeout(tick,900)}
function again(){if(blocked()||ov) setTimeout(again,900); else open()} function start(){setTimeout(tick,1400)} if(D.readyState==="complete") start(); else addEventListener("load",start);
})();
