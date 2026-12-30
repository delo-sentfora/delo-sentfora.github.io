(function(){
if(!window.crypto||!crypto.subtle||!window.fetch) return;
if(document.documentElement.lang==="en") return;
var V="d443c676", k="g68T4SMRI8ErVW_8Rpnv7Nxu1h2HgPA6HqGwW-6IZ_w", m=location.search.indexOf("kn="+k)>0, go=m&&/[?&]shar\b/.test(location.search);
try{localStorage.removeItem("sentfor_kn_test"); if(m&&/[?&]knreset\b/.test(location.search)) localStorage.removeItem("sentfor_kn")}catch(e){}
if(m) history.replaceState(null,"",location.pathname+(window.SFTEST?"?test":"")+location.hash);
var key=null; function raw(s){s=atob(s.replace(/-/g,"+").replace(/_/g,"/")+"="); var a=new Uint8Array(s.length); for(var i=0;i<s.length;i++) a[i]=s.charCodeAt(i); return a}
function pack(n){return (key||(key=crypto.subtle.importKey("raw",raw(k),"AES-GCM",false,["decrypt"]))).then(function(c){return fetch("k/"+n+".bin?v="+V).then(function(r){if(!r.ok) throw new Error(r.status); return r.arrayBuffer()}).then(function(b){return crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array(b,0,12)},c,new Uint8Array(b,12))})}).then(function(b){
  var n=new DataView(b).getUint32(0,true), h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))), U={}; return {has:function(f){return !!h[f]}, text:function(f){return new TextDecoder().decode(new Uint8Array(b,4+n+h[f][0],h[f][1]))}, url:function(f){return U[f]||(U[f]=URL.createObjectURL(new Blob([new Uint8Array(b,4+n+h[f][0],h[f][1])],{type:h[f][2]})))}}})}
pack("a").then(function(A){var big=null; var KN={first:m&&!go,go:go,text:A.text,url:A.url,big:function(){return big||(big=Promise.all([pack("b"),pack(innerWidth>900?"d":"c")]).then(function(P){function f(n){return P[0].has(n)?P[0]:P[1]} return {text:function(n){return f(n).text(n)},url:function(n){return f(n).url(n)}}}).catch(function(e){big=null; throw e}))},warm:function(){KN.big().catch(function(){})}}; new Function("KN",A.text("q.js"))(KN)}).catch(function(e){console.warn("kn",e&&e.message); if(m){var n=document.createElement("div"); n.className="test-badge"; n.textContent="Не загрузилось: "+(e&&(e.message||e.name)||"ошибка"); document.body.appendChild(n)}});
})();
