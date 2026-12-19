/* Открытка ко дню рождения @psfnv в Зимнем бале. Из карусели убрана 10.12.2026, осталась только личная ссылка.
   По личной ссылке ?gift=<код> бал и открытка открываются сами; в коде лежит SHA-256 кода, а не он сам. */
(function(){
  window.SFgift=function(){show()};
  var H="05bb0cf4a6b4d3f55507fe9ed7537204faaff42792bb9fabb91af5e26740fb2c";
  var c=""; try{c=new URLSearchParams(location.search).get("gift")||""}catch(e){}
  if(!c||!window.crypto||!crypto.subtle) return;
  crypto.subtle.digest("SHA-256",new TextEncoder().encode(c)).then(function(b){
    var hex=Array.prototype.map.call(new Uint8Array(b),function(x){return ("0"+x.toString(16)).slice(-2)}).join("");
    if(hex!==H) return;
    function go(){
      try{window.SFwinter&&SFwinter.open()}catch(e){}
      setTimeout(show,1100);
    }
    if(document.readyState==="complete") go(); else window.addEventListener("load",go);
  });
  function show(){
    if(document.querySelector(".gift")) return;
    var d=document.createElement("div"); d.className="gift"; d.setAttribute("role","dialog"); d.setAttribute("aria-modal","true"); d.setAttribute("aria-label","Card");
    var sp=""; for(var i=0;i<18;i++) sp+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;animation-delay:'+(Math.random()*6).toFixed(2)+'s;animation-duration:'+(5+Math.random()*5).toFixed(2)+'s"></i>';
    d.innerHTML='<div class="gift-sp" aria-hidden="true">'+sp+'</div>'+
      '<div class="gift-card">'+
        '<button type="button" class="gift-x" aria-label="Close">×</button>'+
        '<img class="gift-ph" src="img/gift_ball2.webp" alt="All the characters at the Winter Ball">'+
        '<div class="gift-tx">'+
          '<div class="gift-k">A letter just for @psfnv</div>'+
          '<h2>Happy birthday!</h2>'+
          '<p>All of Sentfor gathered at the ball to wish you a happy birthday 🤍</p>'+
          '<p>Thank you for the Advent, the cards, the characters and the photos for Poppy. Without you this ball simply wouldn\'t exist.</p>'+
          '<p>May life bring more happy easter eggs and fewer jump scares.</p>'+
          '<div class="gift-sg">Yulia and everyone in Sentfor</div>'+
        '</div>'+
      '</div>';
    document.body.appendChild(d); document.body.classList.add("noscroll");
    requestAnimationFrame(function(){d.classList.add("on")});
    function close(){d.classList.remove("on"); if(!document.querySelector(".wn.on")) document.body.classList.remove("noscroll"); setTimeout(function(){d.remove()},400)}
    d.querySelector(".gift-x").onclick=close;
    d.addEventListener("click",function(e){if(e.target===d) close()});
  }
})();
