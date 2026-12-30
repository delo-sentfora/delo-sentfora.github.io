/* Звук сайта засыпает, когда вкладка уходит в фон (переключили приложение, заблокировали телефон, свернули сайт-приложение),
   и просыпается, когда вернулись. Без этого открытый AudioContext (Башня, бал, кассеты) держал Bluetooth-наушники
   «включёнными»: в них оставался скрип и гул, пока наушники не выключить. Работает для всех звуков сайта сразу. */
(function(){
var A=window.AudioContext||window.webkitAudioContext; if(!A) return;
var all=[];
function W(o){var c=o!==undefined?new A(o):new A(); all.push(c); return c}
W.prototype=A.prototype;
try{window.AudioContext=W; if(window.webkitAudioContext) window.webkitAudioContext=W}catch(e){return}
function sleep(){all=all.filter(function(c){return c.state!=="closed"}); all.forEach(function(c){if(c.state==="running"){c.__sfWoke=1; try{c.suspend()}catch(e){}}})}
function wake(){all.forEach(function(c){if(c.__sfWoke&&c.state==="suspended"){c.__sfWoke=0; try{c.resume()}catch(e){}}})}
document.addEventListener("visibilitychange",function(){if(document.hidden) sleep(); else wake()});
addEventListener("pagehide",sleep);
addEventListener("pageshow",function(e){if(e.persisted&&!document.hidden) wake()});
})();
