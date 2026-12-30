(function(){
if(window.SFLANG==="en") return;
var KEY="sentfor_delo", MIN_EP=12;
if(window.SFTEST&&/[?&]deloreset/.test(location.search)){try{localStorage.removeItem(KEY)}catch(e){} try{history.replaceState(null,"",location.pathname+"?test"+(location.hash||"#delo"))}catch(e){}}
var FACES=[1,2,3,4,5,6]; /* номера подозреваемых, для которых уже есть img/delo/sN.webp */
function J(){try{return JSON.parse(localStorage.getItem(KEY)||"null")||{}}catch(e){return {}}}
function S(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
function H(t,c,x){var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
function rd(){return (window.SF&&SF.read)||1}
var C=window.crypto&&crypto.subtle;

/* ---------- стили ---------- */
var st=document.createElement("style"); st.textContent=
"#delo{position:fixed;inset:0;z-index:480;background:#0d0c0b;color:#e8e1d2;display:flex;flex-direction:column;font:16px/1.45 var(--body,'PT Sans',sans-serif);opacity:0;transition:opacity .4s}#delo.on{opacity:1}"+
".dl-top{display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px;background:linear-gradient(#1a1714,#11100e);border-bottom:1px solid #2c2722}"+
".dl-top .dl-h{flex:1;display:block;margin:0;padding:0;border:0;font:600 19px/1.1 var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.04em;text-transform:uppercase}.dl-top .dl-h small{display:block;font:12px 'PT Mono',monospace;letter-spacing:.06em;text-transform:none;color:#9a8f7c}"+
".dl-top h2::before,.dl-top h2::after{display:none!important}"+
".dl-x{width:42px;height:42px;border-radius:50%;border:1px solid #4a4238;background:transparent;color:#e8e1d2;font-size:18px;cursor:pointer;flex:none}"+
".dl-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}"+
".dl-wrap{max-width:640px;margin:0 auto;padding:16px 14px 30px;display:flex;flex-direction:column;gap:16px}"+
".dl-tabs{display:flex;background:#151310;border-top:1px solid #2c2722;padding:0 0 env(safe-area-inset-bottom,0px)}"+
".dl-tabs button{flex:1;min-height:56px;border:0;background:transparent;color:#8d8372;font:600 14px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.06em;text-transform:uppercase;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}"+
".dl-tabs button i{font-style:normal;font-size:19px;line-height:1}.dl-tabs button.on{color:#f0d79a}"+
/* день */
".dl-day{border:1px solid #2c2722;border-radius:14px;background:#151310;overflow:hidden}.dl-dh{display:flex;justify-content:space-between;align-items:baseline;padding:12px 14px 4px;font:600 15px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.08em;text-transform:uppercase;color:#cdb98d}.dl-dh small{font:12px 'PT Mono',monospace;color:#8d8372;letter-spacing:0;text-transform:none}"+
".dl-lock{padding:6px 14px 16px;color:#8d8372;font-size:15px}"+
".dl-sid{position:relative;margin:10px 12px 14px;padding:34px 16px 16px 42px;background:#fbf4cf repeating-linear-gradient(#fbf4cf 0 29px,#b9c9e6 29px 30px);background-position:0 25px;color:#1d2a6e;font:500 22px/30px var(--hand,'Caveat',cursive);white-space:pre-line;box-shadow:0 8px 20px rgba(0,0,0,.45);transform:rotate(-.4deg);border-radius:2px}"+
".dl-sid::before{content:'';position:absolute;left:30px;top:0;bottom:0;width:1px;background:#e39a9a}"+
".dl-sid::after{content:'';position:absolute;left:10px;right:10px;top:-7px;height:22px;background:radial-gradient(circle at 50% 70%,#0d0c0b 0 4px,transparent 4.5px) 0 0/22px 22px repeat-x,radial-gradient(ellipse at 50% 30%,transparent 0 5px,#8d8f96 5.5px 7px,transparent 7.5px) 0 0/22px 22px repeat-x}"+
".dl-sid b{display:block;font:11px 'PT Mono',monospace;color:#8a7c4f;letter-spacing:.1em;text-transform:uppercase;line-height:1;margin:-18px 0 8px}"+
".dl-sid.lost{background:#e9e2c8 repeating-linear-gradient(#e9e2c8 0 29px,#c4c8cf 29px 30px);background-position:0 25px;color:#5b5f6e;clip-path:polygon(0 0,100% 0,100% 82%,96% 86%,91% 81%,85% 88%,78% 82%,71% 89%,63% 83%,55% 90%,47% 84%,39% 90%,31% 83%,23% 89%,15% 82%,8% 88%,0 83%);padding-bottom:40px}"+
".dl-sid.torn{clip-path:polygon(0 0,100% 0,100% 90%,94% 94%,88% 89%,80% 95%,71% 90%,63% 96%,54% 90%,45% 95%,37% 89%,28% 96%,19% 90%,10% 95%,0 90%);padding-bottom:40px}"+
/* папка документов: ярлык + бумага */
".dl-doc{margin:10px 12px}"+
".dl-doc summary{list-style:none;cursor:pointer;display:flex;gap:10px;align-items:center;padding:11px 14px;border-radius:8px 8px 8px 8px;background:#c9ad7c linear-gradient(180deg,rgba(255,255,255,.18),rgba(0,0,0,.06));color:#2a1f12;font:700 14px/1.25 'PT Mono',monospace;box-shadow:0 3px 10px rgba(0,0,0,.4)}"+
".dl-doc summary::-webkit-details-marker{display:none}.dl-doc summary i{font-style:normal;font-size:18px}.dl-doc summary::after{content:'+';margin-left:auto;font-size:20px;color:#6b5434}.dl-doc[open] summary::after{content:'−'}"+
".dl-doc[open] summary{border-radius:8px 8px 0 0}"+
".dl-pp{position:relative;padding:18px 16px 18px;color:#1f1b16;font:14px/1.6 'PT Mono',monospace;white-space:pre-line;box-shadow:0 10px 24px rgba(0,0,0,.5)}"+
".dl-pp p{margin:0 0 10px}.dl-pp .q{color:#7a6b55;font-style:italic}"+
/* письмо Рут */
".dl-pp.s-letter{background:#f6eedc;background-image:radial-gradient(circle at 15% 10%,rgba(150,110,60,.12),transparent 40%),radial-gradient(circle at 90% 85%,rgba(150,110,60,.15),transparent 35%);font:500 23px/1.35 var(--hand,'Caveat',cursive);color:#3b2716;padding:58px 20px 22px;border:1px solid #e1d4b8}"+
".dl-pp.s-letter .dp-pm{position:absolute;right:16px;top:10px;width:88px;height:88px;border:2px dashed rgba(140,40,30,.55);border-radius:50%;display:grid;place-items:center;text-align:center;font:700 9px/1.3 'PT Mono',monospace;color:rgba(140,40,30,.75);transform:rotate(-14deg)}"+
".dl-pp.s-letter .dp-to{position:absolute;left:20px;top:16px;font:12px 'PT Mono',monospace;color:#7a6346}"+
/* рапорт и протокол */
".dl-pp.s-report{padding-bottom:70px}.dl-pp.s-report,.dl-pp.s-pro{background:#f3f1ea;background-image:linear-gradient(rgba(0,0,0,.025) 1px,transparent 1px);background-size:100% 26px;padding-top:16px}"+
".dl-pp .dp-hd{display:flex;gap:12px;align-items:center;border-bottom:2px solid #1f1b16;padding-bottom:10px;margin-bottom:12px;white-space:normal}"+
".dl-pp .dp-hd .dp-bdg{flex:none;width:42px;height:42px;border-radius:50%;border:2px solid #1f1b16;display:grid;place-items:center;font-size:20px}"+
".dl-pp .dp-hd b{display:block;font:700 15px/1.2 var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.08em;text-transform:uppercase}.dl-pp .dp-hd small{display:block;font:11px 'PT Mono',monospace;letter-spacing:.08em;color:#5a5346}"+
".dl-pp .dp-stamp{position:absolute;right:14px;bottom:18px;border:3px solid rgba(160,25,25,.75);color:rgba(160,25,25,.8);font:700 15px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.12em;padding:4px 10px;transform:rotate(-12deg);text-transform:uppercase;pointer-events:none}"+
".dl-pp .dp-clip{position:absolute;right:22px;top:-10px;width:16px;height:44px;border:3px solid #9aa0a8;border-radius:10px;border-bottom-color:transparent}"+
".dl-pp .dp-sig{margin-top:14px;font:12px 'PT Mono',monospace;color:#5a5346;white-space:normal}"+
/* диктофон */
".dl-pp.s-rec{background:#f7f5ef;padding-top:0}"+
".dl-pp .dp-dic{display:flex;align-items:center;gap:10px;margin:0 -16px 14px;padding:10px 14px;background:#151515;color:#c9f0c0;font:700 12px 'PT Mono',monospace;letter-spacing:.08em;white-space:normal}"+
".dl-pp .dp-dic .dp-r{color:#ff4a3d;animation:dlbl 1s steps(2) infinite}.dl-pp .dp-dic .dp-wv{flex:1;height:16px;background:repeating-linear-gradient(90deg,#5fd36b 0 2px,transparent 2px 5px);-webkit-mask:linear-gradient(90deg,#000,#000);mask:radial-gradient(ellipse 60% 100% at 50% 50%,#000 30%,rgba(0,0,0,.25) 70%);opacity:.8}"+
/* распечатка */
".dl-pp.s-printout{max-width:320px;margin:0 auto;background:#fff;font:13px/1.6 'PT Mono',monospace;text-align:left;clip-path:polygon(0 6px,5% 0,10% 6px,15% 0,20% 6px,25% 0,30% 6px,35% 0,40% 6px,45% 0,50% 6px,55% 0,60% 6px,65% 0,70% 6px,75% 0,80% 6px,85% 0,90% 6px,95% 0,100% 6px,100% calc(100% - 6px),95% 100%,90% calc(100% - 6px),85% 100%,80% calc(100% - 6px),75% 100%,70% calc(100% - 6px),65% 100%,60% calc(100% - 6px),55% 100%,50% calc(100% - 6px),45% 100%,40% calc(100% - 6px),35% 100%,30% calc(100% - 6px),25% 100%,20% calc(100% - 6px),15% 100%,10% calc(100% - 6px),5% 100%,0 calc(100% - 6px));padding:22px 18px}"+
".dl-pp.s-printout .dp-ttl{display:block;text-align:center;font-weight:700;border-bottom:1px dashed #555;padding-bottom:6px;margin-bottom:8px;white-space:normal}"+
/* «Уорлок» */
".dl-pp.s-corp{background:#eef0f2;font:14px/1.6 var(--body,'PT Sans',sans-serif);color:#1d2228;padding-top:0}"+
".dl-pp .dp-corp{display:flex;align-items:center;gap:12px;margin:0 -16px 16px;padding:14px 16px;background:#23282f;color:#e7eaee;white-space:normal}.dl-pp .dp-corp .dp-lg{width:34px;height:34px;border:2px solid #c9ced6;transform:rotate(45deg);display:grid;place-items:center}.dl-pp .dp-corp .dp-lg i{transform:rotate(-45deg);font:700 15px var(--display,'Fira Sans Extra Condensed',sans-serif);font-style:normal}.dl-pp .dp-corp b{display:block;font:700 15px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.3em}.dl-pp .dp-corp small{font:10px 'PT Mono',monospace;letter-spacing:.12em;color:#9aa3ae}"+
".dl-pp.s-corp::after{content:'КОНФИДЕНЦИАЛЬНО';position:absolute;left:50%;top:58%;transform:translate(-50%,-50%) rotate(-24deg);font:700 34px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.2em;color:rgba(30,40,55,.07);white-space:nowrap;pointer-events:none}"+
/* записка из морга */
".dl-pp.s-scrap{max-width:360px;margin:0 auto;background:#fdfdf8;background-image:linear-gradient(rgba(80,120,200,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(80,120,200,.16) 1px,transparent 1px);background-size:18px 18px;font:500 21px/1.3 var(--hand,'Caveat',cursive);color:#4a4a52;transform:rotate(1.2deg);clip-path:polygon(0 4px,6% 0,13% 5px,22% 1px,31% 6px,40% 0,52% 4px,61% 0,72% 5px,83% 1px,92% 6px,100% 2px,100% 100%,0 100%);padding-top:26px}"+
".dl-pp.s-scrap::before{content:'';position:absolute;left:50%;top:-6px;width:90px;height:22px;margin-left:-45px;background:rgba(235,225,180,.75);transform:rotate(-3deg)}"+
/* журнал 1986 */
".dl-pp.s-journal{background:#efe1bd;background-image:radial-gradient(circle at 80% 20%,rgba(120,70,20,.18),transparent 30%),radial-gradient(circle at 20% 90%,rgba(120,70,20,.15),transparent 35%),linear-gradient(90deg,transparent 54px,rgba(170,40,40,.45) 54px 55px,transparent 55px),repeating-linear-gradient(transparent 0 29px,rgba(60,80,120,.28) 29px 30px);font:500 22px/30px var(--hand,'Caveat',cursive);color:#1c2550;padding:14px 16px 18px 66px}"+
".dl-pp.s-journal .dp-jh{display:block;margin:0 0 6px -50px;font:700 11px 'PT Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#6d5428;line-height:1.4}"+
/* снимки Сидни */
".dl-pp .dp-print{margin:10px auto 14px;width:86%;background:#f4efe4;padding:8px 8px 26px;transform:rotate(-1.2deg);box-shadow:0 6px 16px rgba(0,0,0,.5)}.dl-pp .dp-print img{display:block;width:100%;height:auto;filter:contrast(1.05) saturate(.85)}"+
".dl-pp .dp-jimg{margin:-4px -16px 12px}.dl-pp .dp-jimg img{display:block;width:100%;height:auto;filter:sepia(.25) blur(.6px);opacity:.92}"+
".dl-pp.s-photo{background:#1a1816;color:#e8e2d4;font:500 21px/1.3 var(--hand,'Caveat',cursive)}"+
".dl-pp .dp-film{display:flex;gap:6px;margin-bottom:12px;padding:8px;background:#0b0a09;border-top:6px dotted #2a2724;border-bottom:6px dotted #2a2724}.dl-pp .dp-film i{flex:1;aspect-ratio:3/2;background:#3a3834 center/cover;filter:grayscale(1) contrast(1.2) blur(.6px)}"+
/* записка Надин */
".dl-pp.s-nadin{max-width:330px;margin:4px auto 0;background:#fff27a;font:500 25px/1.25 var(--hand,'Caveat',cursive);color:#26232b;transform:rotate(1.6deg);box-shadow:0 12px 24px rgba(0,0,0,.5);padding:26px 18px 18px}"+
".dl-pp.s-nadin::before{content:'';position:absolute;left:50%;top:-8px;width:80px;height:20px;margin-left:-40px;background:rgba(255,255,255,.45);transform:rotate(2deg)}"+
".dl-toast{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:520;max-width:420px;margin:0 auto;display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;background:#efe8d6;color:#211d17;box-shadow:0 14px 40px rgba(0,0,0,.6);font:15px/1.35 var(--body,'PT Sans',sans-serif);animation:dlt .5s cubic-bezier(.2,.9,.2,1)}@keyframes dlt{from{opacity:0;transform:translateY(30px)}}"+
"#delo~.dl-toast{bottom:calc(70px + env(safe-area-inset-bottom,0px))}"+
".dl-toast b{display:block;font:700 12px 'PT Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#7a2a1d}.dl-toast button{flex:none;min-height:40px;padding:0 14px;border-radius:999px;border:0;background:#211d17;color:#efe8d6;font:600 14px var(--body,'PT Sans',sans-serif);cursor:pointer}"+
".dl-archive{margin:22px auto 8px;max-width:560px}"+
".dl-lock2{display:block;padding:14px 16px 12px;background:#e9dfc6;color:#3b2a1c;border:1px solid #b9a77f;border-radius:4px;box-shadow:0 3px 10px rgba(0,0,0,.25);font:14px/1.35 'PT Mono',monospace;background-image:repeating-linear-gradient(0deg,transparent 0 23px,rgba(90,60,30,.12) 23px 24px)}"+
".dl-lock2 b{display:block;font-size:13px;letter-spacing:.08em;text-transform:uppercase}.dl-lock2 small{display:block;margin:4px 0 8px;opacity:.75;font-size:12px}"+
".dl-l2r{display:flex;gap:8px}.dl-lock2 input{flex:1;min-width:0;padding:8px 10px;border:1px solid #8a7550;border-radius:3px;background:#fffaf0;font:700 16px 'PT Mono',monospace;letter-spacing:.18em;color:#3b2a1c}"+
".dl-lock2 button{padding:8px 12px;border:0;border-radius:3px;background:#5a2a1c;color:#f3e7cf;font:700 12px 'PT Mono',monospace;letter-spacing:.06em;cursor:pointer}.dl-lock2 button:disabled{opacity:.5}"+
".dl-l2m{display:block;min-height:16px;margin-top:6px;font-style:normal;font-size:12px;color:#8a1d16}.dl-lock2.got{border-color:#4f7a3a}.dl-lock2.got .dl-l2m{color:#3d6b2a}"+
".lb-delo:empty{display:none}.lb-delo{width:min(100%,420px);margin-top:12px}.lb-has-delo .lb-ph img{max-height:calc(100dvh - 340px)}.lb-has-delo .lb-ph .lb-scr{max-height:none}"+
".dl-lock2{align-self:start}.dl-lock2.no{animation:dlSh .4s}"+
".dl-arch{display:inline-flex;align-items:center;gap:6px;margin:6px 0 2px;padding:4px 10px 4px 14px;border:0;border-radius:2px 8px 8px 2px;background:#d9cba8;color:#5a2a1c;font:700 12px 'PT Mono',monospace;letter-spacing:.06em;transform:rotate(-2deg);box-shadow:0 2px 5px rgba(0,0,0,.35);cursor:pointer;position:relative}.dl-arch::before{content:'';position:absolute;left:5px;top:50%;width:5px;height:5px;margin-top:-2.5px;border-radius:50%;background:#2a2520}.dl-arch i{font-style:normal;opacity:.6}.dl-arch.got{opacity:.55}"+
".dl-ov.mark{display:flex;align-items:center;justify-content:center;font:700 30px/1 var(--hand,'Caveat',cursive);color:#1b1c26;opacity:.82;letter-spacing:.06em}"+
".dl-nt{width:100%;margin-top:6px;padding:8px 10px;border:1px dashed #9a8b70;border-radius:4px;background:rgba(255,255,255,.35);color:#211d17;font:500 20px/1.25 var(--hand,'Caveat',cursive);resize:vertical}"+
".dl-nad{position:fixed;left:50%;top:calc(70px + env(safe-area-inset-top,0px));z-index:530;transform:translateX(-50%) rotate(-1.5deg);width:min(86vw,360px);padding:10px 14px 12px;background:#fff6b8;color:#26232b;box-shadow:0 10px 30px rgba(0,0,0,.55);font:500 22px/1.2 var(--hand,'Caveat',cursive);animation:dlt .45s cubic-bezier(.2,.9,.2,1)}.dl-nad b{display:block;font:700 11px 'PT Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#8a5a12}"+
".dl-sms{position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:540;max-width:400px;margin:0 auto;padding:12px 14px;border-radius:18px;background:rgba(30,30,34,.96);color:#f2f2f2;box-shadow:0 14px 40px #000;font:15px/1.35 var(--body,'PT Sans',sans-serif);animation:dlt .5s cubic-bezier(.2,.9,.2,1)}.dl-sms b{display:block;font-size:12px;color:#9aa0aa;font-weight:600;margin-bottom:2px}"+
/* регистратор */
".dl-cam{position:fixed;inset:0;z-index:490;background:#1a1d21;display:flex;flex-direction:column;overflow-y:auto;font-family:Tahoma,Verdana,Arial,sans-serif}"+
".dl-cam .dc-mon{position:relative;width:100%;max-width:980px;margin:0 auto;aspect-ratio:16/9;background:#000;overflow:hidden;user-select:none;-webkit-user-select:none;flex:none}"+
".dl-cam .dc-mon img,.dl-cam .dc-mon video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .2s}.dl-cam .dc-mon .on{opacity:1}"+
".dl-cam .dc-mon canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}"+
".dl-cam .dc-osd{position:absolute;left:2.4%;top:2.6%;pointer-events:none;font:400 clamp(9px,2.6vw,21px)/1 'Courier New','PT Mono',monospace;letter-spacing:.04em;color:#fff;text-shadow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000}.dl-cam .dc-osd b{font-weight:700}.dl-cam .dc-cn{position:absolute;right:2.4%;bottom:3.2%;pointer-events:none;font:700 clamp(9px,2.4vw,19px)/1 'Courier New','PT Mono',monospace;color:#fff;text-shadow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000}"+
".dl-cam .dc-osd2{position:absolute;left:2.4%;bottom:3.2%;display:flex;gap:.8em;font:700 clamp(9px,2.2vw,18px) 'Courier New','PT Mono',monospace;color:#fff;text-shadow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000;pointer-events:none}"+
".dl-cam .dc-rec i{display:inline-block;width:.7em;height:.7em;border-radius:50%;background:#e0201e;margin-right:.35em;animation:dlbl 1s steps(2) infinite}@keyframes dlbl{50%{opacity:0}}"+
".dl-cam .dc-ph{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:.5em .8em;background:rgba(0,0,0,.6);font:700 clamp(9px,2.2vw,16px) 'PT Mono',monospace;color:#f4d27a;display:none;text-align:center}.dl-cam .dc-ph.on{display:block}"+
".dl-cam .dc-ns{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#05070a;font:700 clamp(14px,3.4vw,30px) 'PT Mono',monospace;color:#cfd6e0;letter-spacing:.2em}.dl-cam .dc-ns.on{display:flex}"+
".dl-cam .dc-cap{width:100%;max-width:980px;margin:0 auto;box-sizing:border-box;min-height:38px;padding:9px 10px 9px 26px;position:relative;background:#111316;border-bottom:1px solid #000;font:13px/1.35 Tahoma,Verdana,Arial,sans-serif;color:#7d848c}.dl-cam .dc-cap:before{content:\"\";position:absolute;left:10px;top:14px;width:8px;height:8px;border-radius:50%;background:#3b4046}.dl-cam .dc-cap.on{color:#e4e7ea}.dl-cam .dc-cap.on:before{background:#c63a2b}"+
".dl-cam .dc-pan{width:100%;max-width:980px;margin:0 auto;padding:8px 8px calc(16px + env(safe-area-inset-bottom,0px));background:#1a1d21}"+
".dl-cam .dc-ctl{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:6px;background:#24282d;border:1px solid #0e1012;border-radius:2px}.dl-cam .dc-ctl button{min-height:42px;min-width:44px;padding:0 10px;border-radius:2px;border:1px solid #0e1012;background:linear-gradient(#41474f,#2c3137);box-shadow:inset 0 1px 0 rgba(255,255,255,.08);color:#dde1e6;font:400 14px Tahoma,Verdana,Arial,sans-serif;cursor:pointer}.dl-cam .dc-ctl button:active{background:#1d2024}.dl-cam .dc-ctl button.on{background:#111316;box-shadow:inset 0 1px 3px rgba(0,0,0,.7);color:#f5c542}.dl-cam .dc-sp{gap:0!important}.dl-cam .dc-sp button{border-radius:0;margin-left:-1px;min-width:46px}"+
".dl-cam .dc-ctl .dc-sv{margin-left:auto}"+
".dl-cam .dc-tl{position:relative;height:50px;margin-top:8px;border-radius:0;background:#0c0e10 repeating-linear-gradient(90deg,#3b4046 0 1px,transparent 1px calc(100% / 24)) bottom/100% 7px no-repeat;border:1px solid #000;outline:1px solid #2c3137;touch-action:none;cursor:pointer;overflow:hidden}.dl-cam .dc-tl .dc-rc{position:absolute;left:0;right:0;top:30px;height:7px;background:#2e8b3e}"+
".dl-cam .dc-tl .dc-nt{position:absolute;top:0;bottom:0;background:rgba(0,0,0,.35)}.dl-cam .dc-tl .dc-mk{position:absolute;top:9px;height:15px;min-width:2px;background:#c63a2b}"+
".dl-cam .dc-tl .dc-hd{position:absolute;top:0;bottom:0;width:1px;background:#f5c542;margin-left:0}.dl-cam .dc-tl .dc-hd:before{content:\"\";position:absolute;left:-5px;top:0;border:5px solid transparent;border-top:6px solid #f5c542}"+
".dl-cam .dc-hrs{display:flex;justify-content:space-between;font:10px Tahoma,Verdana,Arial,sans-serif;color:#7d848c;margin-top:3px}.dl-cam .dc-hint{margin-top:10px;font:13px/1.45 Tahoma,Verdana,Arial,sans-serif!important;color:#8a9096!important}"+
".dl-cam .dc-top{display:flex;align-items:center;gap:8px;padding:calc(6px + env(safe-area-inset-top,0px)) 8px 6px;width:100%;background:linear-gradient(#2f343a,#23272c);border-bottom:1px solid #0e1012}.dl-cam .dc-top .dl-sbtn{width:40px;height:40px;border-radius:2px;border:1px solid #0e1012;background:linear-gradient(#41474f,#2c3137);color:#dde1e6}.dl-cam .dc-top b{flex:1;font:700 14px Tahoma,Verdana,Arial,sans-serif;letter-spacing:0;text-transform:none;color:#e4e7ea}.dl-cam .dc-ch{font:12px Tahoma,Verdana,Arial,sans-serif;color:#8a9096;white-space:nowrap}"+
".dl-scn{display:flex;gap:10px;align-items:center;margin:8px 12px 14px;padding:8px;border:1px solid #3a332b;border-radius:12px;background:#1d1a16;color:#e8e1d2;width:calc(100% - 24px);text-align:left;cursor:pointer;font:inherit}"+
".dl-scn img{width:64px;height:64px;object-fit:cover;border-radius:8px;flex:none}.dl-scn b{display:block;font:600 16px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.04em}.dl-scn span{font-size:13px;color:#9a8f7c}"+
".dl-lbl{margin-top:-6px;padding:6px 12px;background:#e6dfcc;color:#5a2a1c;font:700 13px 'PT Mono',monospace;letter-spacing:.06em;transform:rotate(-1.5deg);box-shadow:0 4px 12px rgba(0,0,0,.5)}"+
".dl-intro{display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center}.dl-intro p{margin:0;color:#b8ac95}"+
".dl-go{min-height:50px;padding:0 26px;border-radius:999px;border:1px solid #cdb98d;background:#cdb98d;color:#17140f;font:700 17px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.08em;text-transform:uppercase;cursor:pointer}.dl-go[disabled]{opacity:.35;cursor:default}"+
".dl-go.ghost{background:transparent;color:#cdb98d}"+
/* сцена */
".dl-sc{position:fixed;inset:0;z-index:490;background:#000;display:flex;flex-direction:column;touch-action:none}"+
".dl-vp{flex:1;position:relative;overflow:hidden;cursor:zoom-in}.dl-stage{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}.dl-stage>img{display:block;width:100%;height:100%;user-select:none;-webkit-user-select:none;-webkit-user-drag:none;pointer-events:none}"+
".dl-stage.anim{transition:transform .55s cubic-bezier(.3,.8,.2,1)}"+
".dl-ov{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none;white-space:pre-line;overflow:hidden}"+
".dl-ov.hand{font:500 30px/1.18 var(--hand,'Caveat',cursive);color:#2b2a35;opacity:.86;padding:6px 10px}"+
".dl-ov.tkt{font:700 17px/1.45 'PT Mono',monospace;color:#6a2f1f;opacity:.78;text-align:center;padding:10px 6px;letter-spacing:.04em}"+
".dl-ov.tag{display:flex;align-items:center;justify-content:center;font:700 21px 'PT Mono',monospace;color:#4a360c;opacity:.75;letter-spacing:.05em;text-shadow:0 1px 0 rgba(255,240,190,.5)}"+
".dl-ring{position:absolute;border-radius:50%;border:2px solid rgba(255,230,170,.0);box-shadow:0 0 0 0 rgba(255,230,170,0);pointer-events:none;transform:translate(-50%,-50%);animation:dlring 1.1s ease-out forwards}@keyframes dlring{0%{border-color:rgba(255,230,170,.9)}100%{border-color:rgba(255,230,170,0);transform:translate(-50%,-50%) scale(1.5)}}"+
".dl-sbar{position:absolute;left:0;right:0;top:0;display:flex;gap:8px;align-items:center;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 18px;background:linear-gradient(rgba(0,0,0,.75),transparent);pointer-events:none}.dl-sbar>*{pointer-events:auto}"+
".dl-sbar b{flex:1;font:600 17px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.05em;text-transform:uppercase;text-shadow:0 1px 4px #000}.dl-sbar span{font:13px 'PT Mono',monospace;color:#cdb98d}"+
".dl-sbtn{min-width:42px;height:42px;border-radius:21px;border:1px solid rgba(232,225,210,.4);background:rgba(15,13,11,.75);color:#e8e1d2;font-size:17px;cursor:pointer;padding:0 12px}"+
".dl-cap{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:560px;margin:0 auto;padding:12px 16px;border-radius:12px;background:rgba(241,234,216,.96);color:#23262e;font:500 22px/1.25 var(--hand,'Caveat',cursive);box-shadow:0 10px 30px rgba(0,0,0,.6);transition:opacity .25s,transform .25s}.dl-cap.off{opacity:0;transform:translateY(12px);pointer-events:none}"+
".dl-cap .dl-go{display:block;margin-top:8px;min-height:42px;color:#3a2f1e;border-color:#3a2f1e;font-size:15px}"+
".dl-cap small{display:block;font:11px 'PT Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#7c6f5c}.dl-cap button{margin-top:8px}"+
".dl-hint{position:absolute;left:0;right:0;bottom:calc(16px + env(safe-area-inset-bottom,0px));text-align:center;font:13px 'PT Mono',monospace;color:rgba(232,225,210,.7);pointer-events:none;transition:opacity .4s}"+
/* доска */
".dl-board{position:relative;border-radius:14px;padding:14px 10px 16px;background:radial-gradient(circle at 20% 30%,rgba(255,255,255,.08),transparent 40%),radial-gradient(#7d5a31 1px,transparent 1.5px) 0 0/7px 7px,#9c7443;box-shadow:inset 0 0 0 8px #4a3420,inset 0 0 30px rgba(0,0,0,.5)}"+
".dl-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:3}.dl-svg line{stroke:#b3191b;stroke-width:2.2;stroke-linecap:round;filter:drop-shadow(0 1px 1px rgba(0,0,0,.5))}"+
".dl-sus{display:grid;grid-template-columns:repeat(3,1fr);gap:12px 8px;position:relative}"+
".dl-card{position:relative;background:#efe8d6;color:#211d17;padding:5px 5px 6px;border:0;border-radius:2px;box-shadow:0 4px 10px rgba(0,0,0,.45);cursor:pointer;font:inherit;text-align:center;transform:rotate(var(--r,0deg))}"+
".dl-card::before{content:'';position:absolute;top:-5px;left:50%;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a7a,#b3191b 60%,#5e0b0b);box-shadow:0 2px 3px rgba(0,0,0,.5);z-index:2}"+
".dl-ph{display:block;width:100%;aspect-ratio:4/5;background:#2a2824 center/cover;position:relative;overflow:hidden}"+
".dl-ph.none::after{content:'';position:absolute;inset:16% 22% 0;background:radial-gradient(circle at 50% 24%,#55504a 0 19%,transparent 20%),radial-gradient(ellipse at 50% 100%,#55504a 0 48%,transparent 49%)}"+
".dl-card b{display:block;font:700 13px/1.15 var(--display,'Fira Sans Extra Condensed',sans-serif);margin-top:5px}.dl-card small{display:block;font:10px/1.2 'PT Mono',monospace;color:#6b604f}"+
".dl-card .dl-no{position:absolute;right:8px;top:8px;font:700 15px var(--display,'Fira Sans Extra Condensed',sans-serif);color:#fff;text-shadow:0 0 4px #000;z-index:1}"+
".dl-card.m1::after{content:'?';position:absolute;inset:auto auto 30% 50%;transform:translateX(-50%) rotate(-8deg);font:700 48px/1 var(--hand,'Caveat',cursive);color:#c21d1d;text-shadow:0 0 3px #fff}"+
".dl-card.m2 .dl-ph{filter:grayscale(1) brightness(.6)}.dl-card.m2::after{content:'';position:absolute;left:4%;right:4%;top:38%;height:4px;background:#c21d1d;transform:rotate(-24deg);box-shadow:0 0 0 1px rgba(255,255,255,.3)}"+
".dl-card.tgt{outline:3px dashed #f0d79a;outline-offset:2px}"+
".dl-clues{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;position:relative}"+
".dl-chip{position:relative;padding:7px 10px 6px;background:#fff8de;color:#211d17;border:0;border-radius:2px;box-shadow:0 3px 6px rgba(0,0,0,.4);font:500 19px/1.1 var(--hand,'Caveat',cursive);cursor:pointer;transform:rotate(var(--r,0deg))}"+
".dl-chip.sel{background:#ffe27a;outline:2px solid #b3191b}"+
".dl-bh{font-size:14px;color:#b8ac95;margin:0}.dl-empty{font:500 21px var(--hand,'Caveat',cursive);color:#2b1d0e;padding:6px 4px}"+
/* досье */
".dl-ask{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}.dl-ask button{border:1px dashed #6b5a40;background:#efe6cf;color:#211d17;border-radius:4px;padding:6px 9px;font:12px/1.2 'PT Mono',monospace;cursor:pointer}.dl-ask button.on{background:#211d17;color:#efe6cf;border-style:solid}.dl-ask button.was::after{content:' ✓';color:#8a3b2a}"+
".dl-ans{position:relative;margin:2px 0 10px;padding:10px 12px 10px 14px;background:#fffdf4;border-left:3px solid #8a3b2a;font:500 21px/1.25 var(--hand,'Caveat',cursive);color:#1d2a6e;box-shadow:0 2px 6px rgba(0,0,0,.15);animation:dlIn .35s}.dl-ans small{display:block;font:10px 'PT Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#8a7c4f;margin-bottom:2px}"+
"@keyframes dlIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}"+
".dl-pp.s-plan{background:#f6f1e4;background-image:linear-gradient(90deg,transparent 49.6%,rgba(0,0,0,.06) 50%,transparent 50.4%),radial-gradient(circle at 15% 10%,rgba(150,120,60,.12),transparent 40%);color:#3a3a36}.dl-pp.s-plan svg{display:block;width:100%;height:auto;margin:4px 0 8px;box-shadow:0 2px 8px rgba(0,0,0,.12)}"+
".dl-pp .dp-rp{margin-left:auto;border:0;border-radius:50%;width:30px;height:30px;background:#b3261e;color:#fff;font-size:12px;cursor:pointer;flex:none}.dl-pp.s-rec p{transition:background .3s}.dl-pp.s-rec p.cur{background:rgba(255,214,110,.35);box-shadow:-6px 0 0 rgba(255,214,110,.35)}"+
".dl-pp .dp-au{display:flex;align-items:center;gap:10px;margin:4px 0 10px}.dl-pp .dp-bar{flex:1;height:6px;border-radius:3px;background:rgba(127,127,127,.3);overflow:hidden}.dl-pp .dp-bar i{display:block;height:100%;width:0;background:#b3261e}"+
".dl-pp .dp-tm{font:12px 'PT Mono',monospace;opacity:.75;min-width:76px;text-align:right}.dl-pp .dp-hint{margin:0 0 8px!important;font-size:12px;opacity:.7}"+
".dl-pp .dp-nt{display:block;width:100%;box-sizing:border-box;padding:8px 10px;border:1px dashed rgba(127,127,127,.6);border-radius:4px;background:rgba(255,255,255,.06);color:inherit;font:500 20px/1.25 var(--hand,'Caveat',cursive);resize:vertical}"+
".dl-pp.s-tape{background:#1b1c1e;color:#d8d4cc;padding-top:0;font:14px/1.6 'PT Mono',monospace}.dl-pp .dp-am{display:flex;align-items:center;gap:10px;margin:0 -16px 14px;padding:12px 14px;background:linear-gradient(#2c2d30,#202124);border-bottom:1px solid #000;white-space:normal}"+
".dl-pp .dp-lcd{flex:1;background:#9fb38a;color:#1f2a18;border-radius:4px;padding:6px 8px;font:700 12px/1.3 'PT Mono',monospace;box-shadow:inset 0 2px 4px rgba(0,0,0,.35)}.dl-pp .dp-lcd i{font-style:normal;animation:dlBl 1s steps(2) infinite}@keyframes dlBl{50%{opacity:0}}"+
".dl-pp .dp-pl{flex:none;width:46px;height:46px;border-radius:50%;border:0;background:#b3261e;color:#fff;font-size:18px;cursor:pointer;box-shadow:0 3px 0 #6d140f}.dl-pp .dp-pl:active{transform:translateY(2px);box-shadow:0 1px 0 #6d140f}"+
".dl-pp.s-tape p{margin:0 0 8px;transition:opacity .6s}.dl-pp.s-tape p.h{opacity:0}.dl-pp.s-tape p.n{color:#8f8a80;font-style:italic}.dl-pp.s-tape.shk{animation:dlSh .4s}@keyframes dlSh{20%{transform:translate(-3px,1px)}40%{transform:translate(3px,-1px)}60%{transform:translate(-2px,0)}80%{transform:translate(2px,1px)}}"+
".dl-ns{position:relative;margin:0 auto 14px;width:min(92%,330px);padding:12px 14px 14px;background:#fff6b8;color:#2b2a5e;font:500 22px/1.25 var(--hand,'Caveat',cursive);transform:rotate(-1.5deg);box-shadow:0 6px 14px rgba(0,0,0,.45)}.dl-ns::before{content:'';position:absolute;top:-7px;left:50%;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#b3261e;box-shadow:0 2px 3px rgba(0,0,0,.5)}"+
".dl-ns s{text-decoration:none;background:linear-gradient(#b3261e,#b3261e) no-repeat 0 55%/0 2px;transition:background-size 1.2s ease}.dl-ns.x s{background-size:100% 2px}.dl-ns b{display:block;font-weight:700;color:#8a1d16;margin-top:6px;opacity:0;transition:opacity .8s 1.2s}.dl-ns.x b{opacity:1}"+
".dl-dos{position:fixed;inset:0;z-index:495;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:16px}"+
".dl-sheet{position:relative;width:min(100%,430px);max-height:100%;overflow-y:auto;background:#e3d9c1 radial-gradient(circle at 80% 10%,rgba(255,255,255,.35),transparent 50%);color:#211d17;border-radius:3px;padding:18px 16px 16px;font:14px/1.45 'PT Mono',monospace;box-shadow:0 20px 60px #000}"+
".dl-sheet h3{margin:0;font:700 22px/1 var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.06em;text-transform:uppercase}.dl-sheet .dl-k{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#7a2a1d}"+
".dl-sh-g{display:flex;gap:12px;margin:12px 0}.dl-sh-g .dl-ph{width:120px;flex:none;border:6px solid #f4efe3;box-shadow:0 3px 8px rgba(0,0,0,.35);transform:rotate(-2deg)}"+
".dl-f{border-bottom:1px dashed #9a8b70;padding:3px 0}.dl-f small{display:block;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#7c6f5c}"+
".dl-stmp{position:absolute;right:12px;top:54px;border:3px solid #9b1c1c;color:#9b1c1c;font:700 13px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.08em;padding:3px 7px;transform:rotate(8deg);opacity:.75;text-transform:uppercase}"+
".dl-sheet ul{margin:6px 0 0;padding-left:18px}.dl-marks{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}.dl-marks button{flex:1;min-height:44px;border-radius:8px;border:1px solid #6b604f;background:transparent;color:#211d17;font:600 14px 'PT Mono',monospace;cursor:pointer}.dl-marks button.on{background:#211d17;color:#efe8d6}"+
/* обвинение */
".dl-in{display:block;width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border-radius:10px;border:1px solid #4a4238;background:#1d1a16;color:#efe6d4;font:500 17px/1.3 var(--hand,'Caveat',cursive);font-size:20px}.dl-in:focus{outline:2px solid #b9863a;outline-offset:1px}.dl-q{display:block}.dl-qs{display:block;margin:-4px 0 6px;opacity:.7;font-size:12px}"+
".dl-form{display:flex;flex-direction:column;gap:18px}.dl-q h4{margin:0 0 8px;font:600 16px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.08em;text-transform:uppercase;color:#cdb98d}"+
".dl-opts{display:flex;flex-wrap:wrap;gap:8px}.dl-opts button{min-height:44px;padding:6px 14px;border-radius:10px;border:1px solid #4a4238;background:#1d1a16;color:#e8e1d2;font:15px var(--body,'PT Sans',sans-serif);cursor:pointer;text-align:left}.dl-opts button.on{border-color:#f0d79a;background:#3a301e;color:#fff3cf}"+
".dl-msg{min-height:1.4em;color:#cdb98d;text-align:center}.dl-wrong{font:500 30px var(--hand,'Caveat',cursive);color:#e7d9b8;text-align:center}"+
/* финал */
".dl-fin{display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center;padding-top:10px}"+
".dl-pol{width:min(78vw,300px);aspect-ratio:.86;perspective:900px;cursor:pointer;background:none;border:0;padding:0}.dl-pol>span{position:relative;display:block;width:100%;height:100%;transition:transform 1.1s cubic-bezier(.3,.8,.2,1);transform-style:preserve-3d}.dl-pol.flip>span{transform:rotateY(180deg)}"+
".dl-pol .fa,.dl-pol .fb{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:3px;box-shadow:0 18px 40px #000}"+
".dl-pol .fa{background:#111;display:grid;place-items:center;color:#5d574d;font:500 24px var(--hand,'Caveat',cursive)}.dl-pol .fb{transform:rotateY(180deg);background:#f4efe3;padding:10px 10px 0}"+
".dl-pol .fb i{display:block;height:78%;background:#000 center/cover;filter:grayscale(1) contrast(1.2) brightness(.55)}.dl-pol .fb b{display:block;font:500 24px/1.6 var(--hand,'Caveat',cursive);color:#23262e}"+
".dl-file{width:min(100%,330px);padding:18px;border-radius:6px;background:linear-gradient(160deg,#e9e2d0,#cfc5ad);color:#1d1812;text-align:left;font-family:'PT Mono',monospace;position:relative;box-shadow:0 20px 50px #000}.dl-file .dl-k{font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.7}.dl-file b{display:block;font:700 22px var(--body,'PT Sans',sans-serif);margin:6px 0}"+
"@media (min-width:700px){.dl-sus{grid-template-columns:repeat(6,1fr)}}";
document.head.appendChild(st);

/* ---------- данные ---------- */
var D={}, STATE={}, P=J(), box=null, body=null, tab="folder", back=null;
function u8(b){var s=atob(b),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
function getJ(u){return fetch(u,{cache:"no-cache"}).then(function(r){if(!r.ok) throw 0; return r.json()})}
function rpc(fn,a){if(!window.SB||!SB.on||!SB.rpc) return Promise.reject("nosb"); return SB.rpc(fn,a||{})}
var FILES={};
function file(d){return FILES[d]||(FILES[d]=getJ("c/"+d+".json").catch(function(e){delete FILES[d]; throw e}))}
function norm(w){return String(w||"").trim().toLowerCase().replace(/ё/g,"е").replace(/\s+/g,"-")}
function unlock(d,w){return file(d).then(function(f){return C.importKey("raw",new TextEncoder().encode(norm(w)),"PBKDF2",false,["deriveKey"]).then(function(b){
    return C.deriveKey({name:"PBKDF2",salt:u8(f.s),iterations:f.n,hash:"SHA-256"},b,{name:"AES-GCM",length:256},false,["decrypt"])}).then(function(k){return C.decrypt({name:"AES-GCM",iv:u8(f.i)},k,u8(f.c))})})
  .then(function(pt){D[d]=JSON.parse(new TextDecoder().decode(pt)); return D[d]})}
function loadDay(d){if(D[d]) return Promise.resolve(D[d]);
  if(d===1) return getJ("c/1.json").then(function(x){D[1]=x; return x});
  var w=(J().k||{})[d]; if(!w) return Promise.reject("locked");
  /* файл скачался, а ключ не подошёл — материал пересобрали: снова считается ненайденным. Нет сети — не трогаем */
  return file(d).then(function(){return unlock(d,w).catch(function(e){var P=J(); if(P.k){delete P.k[d]; S(P)} throw e})})}
function loadAll(){(window.SB&&SB.on&&SB.user&&SB.user()?rpc("delo_state"):Promise.reject("noauth")).then(function(s){if(s&&typeof s==="object") STATE=s}).catch(function(){});
  return loadDay(1).then(function(){return Promise.all([2,3,4,5].map(function(d){return loadDay(d).catch(function(){})}))})}
function packs(){var n=0; for(var d=2;d<=5;d++) if(D[d]) n++; return n}
function scenes(){var a=[]; for(var d=1;d<=5;d++) if(D[d]&&D[d].scenes) D[d].scenes.forEach(function(s){s.day=d; a.push(s)}); return a}
function scene(id){return scenes().filter(function(s){return s.id===id})[0]}
function clue(id){var r=null; scenes().forEach(function(s){(s.spots||[]).forEach(function(p){if(p.id===id) r=p})}); if(!r){var cf=J().cf||{}; if(cf[id]) r=cf[id]} return r}
function found(){P=J(); return P.f||{}}

/* ---------- окно ---------- */
function open(){
  if(box) return; back=document.activeElement; P=J();
  box=H("div"); box.id="delo"; box.setAttribute("role","dialog"); box.setAttribute("aria-modal","true"); box.setAttribute("aria-label","Морозник в марте");
  var top=H("div","dl-top"); var h=H("div","dl-h"); h.innerHTML='Морозник в марте<small>Дело № 23-0302 · Эшби Р.</small>'; top.appendChild(h);
  var x=H("button","dl-x","✕"); x.type="button"; x.setAttribute("aria-label","Закрыть"); x.onclick=close; top.appendChild(x); box.appendChild(top);
  body=H("div","dl-body"); box.appendChild(body);
  var tb=H("nav","dl-tabs"); [["folder","🗂","Папка"],["look","🔍","Осмотр"],["board","📌","Доска"],["accuse","⚖","Обвинение"]].forEach(function(t){var b=H("button"); b.type="button"; b.dataset.t=t[0]; b.innerHTML='<i aria-hidden="true">'+t[1]+'</i>'+t[2]; b.onclick=function(){show(t[0])}; tb.appendChild(b)}); box.appendChild(tb);
  document.body.appendChild(box); document.body.classList.add("noscroll"); requestAnimationFrame(function(){box.classList.add("on")});
  body.innerHTML='<div class="dl-wrap"><p class="dl-msg">Достаю папку из архива…</p></div>';
  if(rd()<MIN_EP){body.innerHTML='<div class="dl-wrap dl-intro"><p>Эта папка лежит в архиве библиотеки. Её найдут в 12 серии.</p></div>'; tb.hidden=true; return}
  loadAll().then(function(){if(!box) return; show(P.in?tab:"intro")}).catch(function(){if(body) body.innerHTML='<div class="dl-wrap"><p class="dl-msg">Архив не открылся. Проверь интернет и попробуй ещё раз.</p></div>'})}
function close(){if(!box) return; hush(); var b=box; box=null; b.classList.remove("on"); document.body.classList.remove("noscroll"); setTimeout(function(){b.remove()},400);
  if(location.hash==="#delo") history.replaceState(null,"",location.pathname+location.search); try{back&&back.focus()}catch(e){}}
document.addEventListener("keydown",function(e){if(e.key!=="Escape") return; if(document.querySelector(".dl-dos")) return; if(document.querySelector(".dl-sc")) return; if(box) close()});
function show(t){hush(); tab=t; [].forEach.call(box.querySelectorAll(".dl-tabs button"),function(b){b.classList.toggle("on",b.dataset.t===t)});
  body.scrollTop=0; var w=H("div","dl-wrap"); body.innerHTML=""; body.appendChild(w);
  ({intro:intro,folder:folder,look:look,board:board,accuse:accuse})[t](w)}

/* ---------- вход: папка на столе ---------- */
function intro(w){var sc={id:"folder",img:"img/delo/folder.webp",w:900,h:1600,spots:[],ov:[{q:[56,60.6,69,61.6,66,63.9,51.5,62.4],w:260,h:70,cls:"tkt",x:"ЭШБИ Р. · 02.03.2023\nНЕСЧАСТНЫЙ СЛУЧАЙ · ЗАКРЫТО"}]};
  w.className+=" dl-intro";
  var fr=H("div"); fr.style.cssText="position:relative;height:min(52vh,560px);aspect-ratio:900/1600;max-width:100%;border-radius:10px;overflow:hidden;box-shadow:0 20px 50px #000";
  var stg=H("div","dl-stage"); stg.style.cssText="width:900px;height:1600px"; var im=H("img"); im.src=sc.img; im.alt="Папка на столе в архиве"; stg.appendChild(im); overlays(stg,sc); fr.appendChild(stg); w.appendChild(fr); w.appendChild(H("div","dl-lbl","ЭШБИ Р. · 02.03.2023 · НЕСЧАСТНЫЙ СЛУЧАЙ · ЗАКРЫТО"));
  function fit(){var k=fr.clientWidth/900; stg.style.transform="scale("+k+")"} requestAnimationFrame(fit); addEventListener("resize",fit);
  w.appendChild(H("p","","В архиве библиотеки, под делами 1986 года, Надин находит папку Сидни Уитли. Сидни вела это дело весной, за пару недель до того, как пропала. Спросить её уже нельзя, остались только заметки. И части папки не хватает."));
  var b=H("button","dl-go","Открыть дело"); b.type="button"; b.onclick=function(){P=J(); P.in=1; S(P); moved(); removeEventListener("resize",fit); show("folder")}; w.appendChild(b)}

/* ---------- папка по дням ---------- */
var ICON={plan:"🗺",tape:"📼",report:"📄",rec:"🎙",pro:"📝",printout:"🧾",corp:"🏢",scrap:"🩺",journal:"📓",photo:"🎞",letter:"✉",nadin:"📌",note:"✎"};
var AUD=null;
function hush(){if(AUD&&!AUD.paused) try{AUD.pause()}catch(e){}}
function audUrl(u){try{var p=u.split(","); return URL.createObjectURL(new Blob([u8(p[1])],{type:"audio/mpeg"}))}catch(e){return u}} /* iPhone надёжнее играет blob, чем длинный data: */
function doc(d){var st=d.s||d.k, e=H("details","dl-doc"), sm=H("summary"); sm.innerHTML='<i aria-hidden="true">'+(ICON[st]||"📄")+'</i>'+esc(d.t); e.appendChild(sm);
  var pp=H("div","dl-pp s-"+st), x=d.x, body;
  /* есть запись — только звук и место для своих пометок: слушаешь и записываешь сама */
  var AU=d.audio&&(st==="rec"||st==="tape");
  if(AU) body='<div class="dp-au"><span class="dp-bar"><i></i></span><span class="dp-tm">0:00</span></div><p class="dp-hint">Текста нет, только запись. Слушай и записывай, что важно.</p><textarea class="dp-nt" rows="4" placeholder="Мои пометки…"></textarea>';
  else if(st==="tape") body=x.split("\n").map(function(l){return '<p class="h'+(l.charAt(0)==="("?" n":"")+'">'+esc(l)+'</p>'}).join("");
  else if(st==="plan") body=PLAN+'<p>'+esc(x)+'</p>';
  else if(st==="rec") body=x.split("\n").map(function(l){return l.indexOf("? ")===0?'<p class="q">— '+esc(l.slice(2))+'</p>':'<p>— '+esc(l)+'</p>'}).join("");
  else body=esc(x);
  var top="", tail="";
  if(st==="letter") top='<span class="dp-to">Мисс С. Уитли</span><span class="dp-pm">СЕНТФОР<br>'+esc(d.d||"")+'</span>';
  if(st==="report"||st==="pro") {top='<span class="dp-clip"></span><div class="dp-hd"><span class="dp-bdg">★</span><span><b>Полиция Сентфора</b><small>'+(st==="report"?"Рапорт о происшествии":"Протокол опроса")+'</small></span></div>'; if(st==="report") tail='<span class="dp-stamp">Дело закрыто</span>'; else tail='<div class="dp-sig">Подпись опрошенного ____________</div>'}
  if(st==="rec") top='<div class="dp-dic"><span class="dp-r">●</span> REC <span class="dp-wv"></span> ДИКТОФОН С. УИТЛИ'+(d.audio?'<button type="button" class="dp-rp" aria-label="Прослушать">▶</button>':'')+'</div>';
  if(st==="printout") top='<span class="dp-ttl">'+esc(d.t)+'</span>';
  if(st==="corp") top='<div class="dp-corp"><span class="dp-lg"><i>W</i></span><span><b>УОРЛОК</b><small>ОТДЕЛ ПО СВЯЗЯМ С ОБЩЕСТВЕННОСТЬЮ</small></span></div>';
  if(st==="journal") top='<span class="dp-jh">Детское отделение · 1986</span>';
  if(st==="tape") top='<div class="dp-am"><span class="dp-lcd">1 НОВОЕ <i>●</i><br>'+esc(d.d||"")+'</span><button type="button" class="dp-pl" aria-label="Прослушать">▶</button></div>';
  if(st==="photo") top='<div class="dp-film"><i></i><i></i><i></i></div>';
  if(st==="nadin") tail='<div style="text-align:right;margin-top:6px">— Н.</div>';
  pp.innerHTML=top+'<div>'+body+'</div>'+tail;
  if(st==="photo"){var fr=pp.querySelectorAll(".dp-film i"); [].forEach.call(fr,function(f,i){f.style.backgroundImage="url("+(d.img||"img/delo/x13.webp")+")"; f.style.backgroundPosition=d.img?"50% "+(i*50)+"%":(i*40)+"% 50%"});
    if(d.img){var pr=H("div","dp-print"); pr.innerHTML='<img alt="Снимок Сидни" src="'+d.img+'">'; pp.insertBefore(pr,pp.children[1]||null)}}
  if(st==="journal"&&d.img){var jp=H("div","dp-jimg"); jp.innerHTML='<img alt="" src="'+d.img+'">'; pp.insertBefore(jp,pp.firstChild)}
  if(AU){var btn=pp.querySelector(st==="tape"?".dp-pl":".dp-rp"), au=null, bar=pp.querySelector(".dp-bar i"), tm=pp.querySelector(".dp-tm"), nt=pp.querySelector(".dp-nt"), key=d.t;
    var knT=d.sh||-1, shook=false;
    var Q=J(); nt.value=(Q.rn&&Q.rn[key])||""; nt.addEventListener("input",function(){var R=J(); R.rn=R.rn||{}; R.rn[key]=nt.value; S(R)});
    function mm(t){t=Math.max(0,Math.floor(t)); return Math.floor(t/60)+":"+("0"+t%60).slice(-2)}
    function stop(t){btn.textContent=t; btn.setAttribute("aria-label",t==="↺"?"Ещё раз":"Прослушать"); pp.classList.remove("rplay")}
    btn.onclick=function(){if(!au){au=new Audio(audUrl(d.audio));
        au.ontimeupdate=function(){var D=isFinite(au.duration)&&au.duration||0; bar.style.width=(D?au.currentTime/D*100:0)+"%"; tm.textContent=mm(au.currentTime)+(D?" / "+mm(D):"");
          if(knT>=0&&!shook&&au.currentTime>=knT){shook=true; if(!(window.SFnoScare&&SFnoScare())){pp.classList.remove("shk"); void pp.offsetWidth; pp.classList.add("shk")}}};
        au.onpause=function(){if(!au.ended) stop("▶")}; au.onended=function(){stop("↺"); shook=false}}
      if(!au.paused){au.pause(); return}
      if(au.ended) au.currentTime=0; if(AUD!==au) hush(); AUD=au;
      au.play().then(function(){btn.textContent="❚❚"; btn.setAttribute("aria-label","Пауза"); pp.classList.add("rplay"); if(window.SFsfx&&SFsfx.duck) SFsfx.duck((isFinite(au.duration)?au.duration-au.currentTime:60)+1)})
        .catch(function(){tm.textContent="не играет, нажми ещё раз"})};
    e.addEventListener("toggle",function(){if(!e.open&&au&&!au.paused) au.pause()})}
  if(st==="tape"&&!AU){var pl=pp.querySelector(".dp-pl"), au=null;
    function shake(e){if(e.classList.contains("n")&&!(window.SFnoScare&&SFnoScare())){pp.classList.remove("shk"); void pp.offsetWidth; pp.classList.add("shk")}}
    pl.onclick=function(){var ps=[].slice.call(pp.querySelectorAll("p")); ps.forEach(function(e){e.classList.add("h")});
      /* есть запись: строки проступают по времени звука; нет — по таймеру */
      if(d.audio){if(au){au.pause(); au.currentTime=0} else au=new Audio(d.audio); var cu=d.cues||[];
        pl.textContent="■"; pl.setAttribute("aria-label","Стоп");
        au.ontimeupdate=function(){ps.forEach(function(e,i){if(e.classList.contains("h")&&au.currentTime>=(cu[i]||0)){e.classList.remove("h"); shake(e)}})};
        au.onended=function(){ps.forEach(function(e){e.classList.remove("h")}); pl.textContent="↺"; pl.setAttribute("aria-label","Ещё раз"); pl.dataset.on=""};
        if(pl.dataset.on==="1"){au.pause(); pl.dataset.on=""; pl.textContent="▶"; pl.setAttribute("aria-label","Прослушать"); ps.forEach(function(e){e.classList.remove("h")}); return}
        pl.dataset.on="1"; au.play().catch(function(){pl.dataset.on=""; ps.forEach(function(e){e.classList.remove("h")})}); return}
      pl.disabled=true; var i=0;
      (function nx(){if(i>=ps.length){pl.disabled=false; pl.textContent="↺"; pl.setAttribute("aria-label","Ещё раз"); return} var e=ps[i++]; e.classList.remove("h"); shake(e); setTimeout(nx,e.textContent.length*32+600)})()}}
  e.appendChild(pp); return e}
var PLAN='<svg viewBox="0 0 340 340" role="img" aria-label="Генплан застройщика: улица, участок Эшби с теплицей, участок Пэрриш; маркером отмечено, что видит камера стройки" font-family="PT Mono,monospace" fill="none" stroke="#3a3a36" stroke-width=".6"><defs><filter id="dpWob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter><pattern id="dpH" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="#3a3a36" stroke-width=".5"/></pattern><pattern id="dpM" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="7" stroke="#c0392b" stroke-width="1.3" opacity=".55"/></pattern></defs><rect x="6" y="6" width="328" height="328" stroke-width=".8"/><rect x="6" y="6" width="328" height="34" fill="url(#dpH)" opacity=".35" stroke="none"/><path d="M6 44H334M6 80H334"/><path d="M6 62H334" stroke-dasharray="6 5" stroke-width=".4"/><g transform="translate(340 0) scale(-1 1)"><path d="M14 88H326V318H14Z M170 88V318" stroke-dasharray="4 2"/><path d="M146 88h12" stroke="#fff" stroke-width="2"/><path d="M146 88l8 -6" stroke-width=".7"/><path d="M170 226v12" stroke="#fff" stroke-width="2"/><path d="M170 226l-6 7" stroke-width=".7"/><rect x="34" y="100" width="104" height="62" fill="url(#dpH)" stroke-width=".9"/><rect x="80" y="96" width="14" height="5" fill="#f6f1e4"/><rect x="192" y="100" width="104" height="62" fill="url(#dpH)" stroke-width=".9"/><rect x="236" y="96" width="14" height="5" fill="#f6f1e4"/><rect x="48" y="226" width="72" height="44" stroke-width=".7"/><path d="M48 226l72 44M120 226l-72 44" stroke-width=".3"/><path d="M14 324H170M14 321v6M170 321v6" stroke="#6b6a62" stroke-width=".4"/></g><g fill="#3a3a36" stroke="none"><text x="196" y="20" font-size="7" letter-spacing="1">СТРОЙПЛОЩАДКА · С-4</text><text x="20" y="59" font-size="7" letter-spacing="2">УЛ. ПАЙН-ХИЛЛ</text></g><g font-size="6.5" fill="#3a3a36" stroke="none"><text x="178" y="306">уч. 14 · Эшби Р.</text><text x="96" y="306">уч. 16 · Пэрриш Э.</text><text x="246" y="134">ж.д.</text><text x="88" y="134">ж.д.</text><text x="240" y="282">теплица</text><text x="134" y="250" font-size="6">калитка</text></g><text x="240" y="332" font-size="5.5" fill="#6b6a62" stroke="none">24,0</text><g transform="translate(12 280)" font-size="5.5" fill="#3a3a36" stroke="none"><rect x="0" y="0" width="80" height="36" fill="#f6f1e4" stroke="#3a3a36" stroke-width=".6"/><path d="M0 12H80M0 24H80" stroke="#3a3a36" stroke-width=".4"/><text x="4" y="9">ВЭНС ДЕВЕЛОПМЕНТ</text><text x="4" y="21">Генплан, сектор С-4</text><text x="4" y="33">лист 2 · М 1:250</text></g><g transform="translate(340 0) scale(-1 1)"><g filter="url(#dpWob)" stroke="#c0392b" stroke-linecap="round" stroke-linejoin="round"><circle cx="166" cy="24" r="4.5" stroke-width="1.8" fill="#c0392b" fill-opacity=".3"/><path d="M163 28 L12 84 L14 96 L32 99 L140 99 L148 98 L151 198 L168 200 L169 98 L184 96 L206 87 L203 80 L170 28" fill="url(#dpM)" stroke-width="1.4"/><ellipse cx="152" cy="86" rx="15" ry="9" stroke-width="1.2"/></g></g><g font-family="Caveat,cursive" fill="#c0392b" stroke="none"><text x="112" y="30" font-size="14" transform="rotate(-4 112 30)">камера 03</text><text x="78" y="78" font-size="13" transform="rotate(-3 78 78)">в кадре →</text><text x="208" y="78" font-size="13" transform="rotate(-3 208 78)">← бок. калитка</text><text x="58" y="224" font-size="14" fill="#2b3a6b" transform="rotate(-5 58 224)">Г. Вэнс</text></g></svg>';
function scnBtn(s,par){var b=H("button","dl-scn"); b.type="button"; var f=found(), all=[]; [s].concat(scenes().filter(function(x){return x.back===s.id})).forEach(function(x){(x.spots||[]).forEach(function(p){if(!p.go) all.push(p)})}); var n=all.filter(function(p){return f[p.id]}).length;
  b.innerHTML='<img alt="" src="'+(s.kind==="cam"?s.empty:s.img)+'"><span><b>'+(s.kind==="cam"?"Смотреть запись: ":"Осмотреть: ")+esc(s.t)+'</b><span>'+(s.kind==="cam"?"1 марта, с 00:00 до 23:59":n?"Замечено "+n+" из "+all.length:"Приблизь и рассмотри")+'</span></span>'; b.onclick=function(){view(s.id,function(){show(tab)})}; par.appendChild(b)}
function folder(w){
  for(var d=1;d<=5;d++){var c=H("section","dl-day"), h=H("div","dl-dh"), x=D[d];
    h.innerHTML=d===1?'Папка из архива':'Материал '+(d-1)+' из 4<small>'+(x?esc(x.name||""):"не найден")+'</small>'; c.appendChild(h);
    if(!x&&(J().k||{})[d]){h.querySelector("small").textContent=""; c.appendChild(H("div","dl-lock","Этот материал у тебя есть, но не загрузился. Проверь интернет и открой папку ещё раз.")); w.appendChild(c); continue}
    if(!x){var lk=H("div","dl-sid lost"); lk.innerHTML='<b>Заметки Сидни</b>'+esc((D[d-1]||{}).next||""); c.appendChild(lk); c.appendChild(H("div","dl-lock","Этого материала в папке нет. Он спрятан где-то на сайте.")); w.appendChild(c); break} /* следующая подсказка — только когда найден этот материал */
    var sid=H("div","dl-sid"+(x.torn?" torn":"")); sid.innerHTML='<b>Заметки Сидни</b>'+esc(x.sid); c.appendChild(sid);
    (x.docs||[]).forEach(function(dc){c.appendChild(doc(dc))});
    (x.scenes||[]).forEach(function(s){if(!s.back) scnBtn(s,c)});
    if(x.torn) c.appendChild(H("div","dl-lock","Дальше страницы вырваны."));
    w.appendChild(c)}
  if(packs()===4){var g=H("button","dl-go","Выдвинуть обвинение"); g.type="button"; g.onclick=function(){show("accuse")}; w.appendChild(g)}}
function look(w){w.appendChild(H("p","dl-bh","Нажми туда, что хочешь рассмотреть. Два пальца или колёсико мыши — лупа. Всё, что заметишь, попадёт на доску."));
  scenes().forEach(function(s){if(!s.back) scnBtn(s,w)})}

/* ---------- сцена с лупой ---------- */
function hom(w,h,q){/* матрица, которая кладёт прямоугольник w×h на четырёхугольник q (по часовой с левого верхнего) */
  var src=[[0,0],[w,0],[w,h],[0,h]], A=[], B=[];
  for(var i=0;i<4;i++){var x=src[i][0],y=src[i][1],X=q[i*2],Y=q[i*2+1];
    A.push([x,y,1,0,0,0,-x*X,-y*X]); B.push(X); A.push([0,0,0,x,y,1,-x*Y,-y*Y]); B.push(Y)}
  for(var c=0;c<8;c++){var p=c; for(var r=c+1;r<8;r++) if(Math.abs(A[r][c])>Math.abs(A[p][c])) p=r;
    var t=A[c];A[c]=A[p];A[p]=t; t=B[c];B[c]=B[p];B[p]=t;
    for(r=0;r<8;r++) if(r!==c){var f=A[r][c]/A[c][c]; for(var k=c;k<8;k++) A[r][k]-=f*A[c][k]; B[r]-=f*B[c]}}
  var m=B.map(function(v,i){return v/A[i][i]});
  return "matrix3d("+[m[0],m[3],0,m[6],m[1],m[4],0,m[7],0,0,1,0,m[2],m[5],0,1].join(",")+")"}
function overlays(stg,s){(s.ov||[]).forEach(function(o){var e=H("div","dl-ov "+o.cls,o.x); e.style.width=o.w+"px"; e.style.height=o.h+"px";
  e.style.transform=hom(o.w,o.h,o.q.map(function(v,i){return v/100*(i%2?s.h:s.w)})); stg.appendChild(e)})}
function view(id,done){var s=scene(id); if(!s) return; hush(); if(s.kind==="cam") return cam(s,done);
  var root=H("div","dl-sc"); root.setAttribute("role","dialog"); root.setAttribute("aria-label",s.t);
  var vp=H("div","dl-vp"), stg=H("div","dl-stage"); stg.style.width=s.w+"px"; stg.style.height=s.h+"px";
  var im=H("img"); im.src=s.img; im.alt=s.t; im.draggable=false; stg.appendChild(im); overlays(stg,s); vp.appendChild(stg); root.appendChild(vp);
  var bar=H("div","dl-sbar"), bk=H("button","dl-sbtn","←"); bk.type="button"; bk.setAttribute("aria-label","Назад"); var tt=H("b","",s.t), cnt=H("span"), zo=H("button","dl-sbtn","⤢"); zo.type="button"; zo.setAttribute("aria-label","Показать целиком");
  bar.appendChild(bk); bar.appendChild(tt); bar.appendChild(cnt); bar.appendChild(zo); root.appendChild(bar);
  var cap=H("div","dl-cap off"); root.appendChild(cap); var hint=H("div","dl-hint",s.cap?"на обороте: "+s.cap:"нажми, чтобы подойти ближе, ещё раз — отойти"); root.appendChild(hint);
  document.body.appendChild(root);
  var real=s.spots.filter(function(p){return !p.go});
  function count(){var f=found(), n=real.filter(function(p){return f[p.id]}).length; cnt.textContent="замечено "+n+"/"+real.length}
  count();
  var sc=1,tx=0,ty=0,s0=1;
  function apply(anim){stg.classList.toggle("anim",!!anim); stg.style.transform="translate("+tx+"px,"+ty+"px) scale("+sc+")"}
  function clamp(){var W=vp.clientWidth,Hh=vp.clientHeight,w=s.w*sc,h=s.h*sc;
    tx=w<=W?(W-w)/2:Math.min(0,Math.max(W-w,tx)); ty=h<=Hh?(Hh-h)/2:Math.min(0,Math.max(Hh-h,ty))}
  function fit(){s0=Math.min(vp.clientWidth/s.w,vp.clientHeight/s.h); sc=s0; clamp(); apply()}
  function zoomAt(cx,cy,ns,anim){ns=Math.max(s0,Math.min(s0*5,ns)); var r=vp.getBoundingClientRect(), px=cx-r.left, py=cy-r.top;
    tx=px-(px-tx)*ns/sc; ty=py-(py-ty)*ns/sc; sc=ns; clamp(); apply(anim)}
  function focus(x,y,ns){var r=vp.getBoundingClientRect(); ns=Math.max(sc,ns); sc=ns; tx=r.width/2-x*sc; ty=r.height*0.42-y*sc; clamp(); apply(true)}
  fit(); addEventListener("resize",fit);
  var capT=0;
  function say(p){var f=found(), fresh=!f[p.id]&&!p.go; if(!p.go){P=J(); P.f=P.f||{}; P.f[p.id]=1; S(P); count()} if(fresh&&NAD[p.id]) setTimeout(function(){nadin(NAD[p.id])},1800);
    cap.innerHTML='<small>'+esc(p.n)+(fresh?" · на доске":"")+'</small>'+esc(p.t); cap.classList.remove("off"); hint.style.opacity=0;
    if(p.go&&scene(p.go)){var g=H("button","dl-go ghost","Подойти ближе"); g.type="button"; g.onclick=function(e){e.stopPropagation(); shut(); view(p.go,function(){view(id,done)})}; cap.appendChild(g)}
    clearTimeout(capT); if(!p.go) capT=setTimeout(function(){cap.classList.add("off")},6000)}
  function ring(p){var e=H("i","dl-ring"); var R=p.r/100*s.w*2; e.style.cssText="left:"+(p.x/100*s.w)+"px;top:"+(p.y/100*s.h)+"px;width:"+R+"px;height:"+R+"px"; stg.appendChild(e); setTimeout(function(){e.remove()},1200)}
  function tap(cx,cy){var r=vp.getBoundingClientRect(), x=(cx-r.left-tx)/sc, y=(cy-r.top-ty)/sc, best=null, bd=1e9;
    s.spots.forEach(function(p){[[p.x,p.y]].concat(p.more||[]).forEach(function(c){var dx=x-c[0]/100*s.w, dy=y-c[1]/100*s.h, d=Math.sqrt(dx*dx+dy*dy), lim=Math.max(p.r/100*s.w,24/sc); if(d<lim&&d<bd){bd=d; best=p}})}); /* more — ещё точки той же улики (кровь на двух стёклах) */
    if(best){ring(best); focus(best.x/100*s.w,best.y/100*s.h,Math.max(s0*2.4,sc)); say(best)}
    else {cap.classList.add("off"); if(sc>s0*1.3){sc=s0; clamp(); apply(true)} else zoomAt(cx,cy,s0*2.2,true)}}
  /* жесты: один палец — двигать, два — лупа, касание без сдвига — подойти */
  var pts={}, start=null, moved=false, pinch=null;
  vp.addEventListener("pointerdown",function(e){vp.setPointerCapture(e.pointerId); pts[e.pointerId]={x:e.clientX,y:e.clientY}; var k=Object.keys(pts);
    if(k.length===1){start={x:e.clientX,y:e.clientY,tx:tx,ty:ty,t:Date.now()}; moved=false}
    else if(k.length===2){var a=pts[k[0]],b=pts[k[1]]; pinch={d:Math.hypot(a.x-b.x,a.y-b.y),sc:sc}; moved=true}});
  vp.addEventListener("pointermove",function(e){if(!pts[e.pointerId]) return; pts[e.pointerId]={x:e.clientX,y:e.clientY}; var k=Object.keys(pts);
    if(k.length>=2&&pinch){var a=pts[k[0]],b=pts[k[1]], d=Math.hypot(a.x-b.x,a.y-b.y); zoomAt((a.x+b.x)/2,(a.y+b.y)/2,pinch.sc*d/pinch.d); return}
    if(start){var dx=e.clientX-start.x, dy=e.clientY-start.y; if(Math.abs(dx)+Math.abs(dy)>8) moved=true; if(moved){tx=start.tx+dx; ty=start.ty+dy; clamp(); apply()}}});
  function up(e){var was=pts[e.pointerId]; delete pts[e.pointerId]; var k=Object.keys(pts);
    if(k.length<2) pinch=null;
    if(!k.length){if(was&&start&&!moved&&Date.now()-start.t<600) tap(e.clientX,e.clientY); start=null}
    else if(k.length===1){var p=pts[k[0]]; start={x:p.x,y:p.y,tx:tx,ty:ty,t:0}}}
  vp.addEventListener("pointerup",up); vp.addEventListener("pointercancel",up);
  vp.addEventListener("wheel",function(e){e.preventDefault(); zoomAt(e.clientX,e.clientY,sc*Math.exp(-e.deltaY*0.0015))},{passive:false});
  zo.onclick=function(){fit(); stg.classList.add("anim"); cap.classList.add("off")};
  function shut(){removeEventListener("resize",fit); document.removeEventListener("keydown",key); root.remove()}
  function key(e){if(e.key==="Escape"){e.stopPropagation(); shut(); if(s.back) view(s.back,done); else if(done) done()}}
  document.addEventListener("keydown",key);
  bk.onclick=function(){shut(); if(s.back) view(s.back,done); else if(done) done()}}

/* ---------- запись с камеры: как видеорегистратор ---------- */
function hm(x){var a=x.split(":"); return (+a[0])*3600+(+a[1])*60}
function cam(s,done){var DAY=86400, EV=s.ev.map(function(e){return {a:hm(e.a),b:hm(e.b),img:e.img,n:e.n,k:e.k,vid:e.vid,hold:e.hold,hn:e.hn}}), SNOW0=hm(s.snow0||"05:50"), SNOW1=hm(s.snow1||"20:30"), CARS=[];
  (function(){var seed=7; function rnd(){seed=(seed*16807)%2147483647; return seed/2147483647}
    for(var t0=7*3600;t0<SNOW1-120;){t0+=(t0<18.5*3600?40:70)*60*(0.6+rnd()*0.8); var g=s.seg[rnd()<.5?0:1], d=g[1]-g[0];
      if(t0<SNOW1-60&&!EV.some(function(e){return t0+d>e.a-120&&t0<e.b+120})) CARS.push({a:t0,b:t0+d,o:g[0]})}})();
  var root=H("div","dl-cam"); root.setAttribute("role","dialog"); root.setAttribute("aria-label",s.t);
  root.innerHTML='<div class="dc-top"><button class="dl-sbtn" type="button" aria-label="Назад">←</button><b>'+esc(s.t)+'</b><span class="dc-ch">CH03 · 01.03.2023</span></div><div class="dc-mon"><img alt=""><img alt=""><video muted playsinline preload="auto"><source src="'+s.video+'.mp4" type="video/mp4"></video><video class="dc-ev" muted playsinline preload="auto"></video><canvas></canvas><div class="dc-osd"><b class="dc-ts"></b></div><div class="dc-cn">CAM03 VANCE</div><div class="dc-osd2"><span class="dc-rec"><i></i>REC</span><span class="dc-ir" hidden>IR</span><span class="dc-spd"></span></div><div class="dc-ph"></div><div class="dc-ns">НЕТ СИГНАЛА</div></div><div class="dc-cap"></div>'+
    '<div class="dc-pan"><div class="dc-ctl"><button type="button" class="dc-pp" aria-label="Пауза">❚❚</button><button type="button" class="dc-bk">−5м</button><button type="button" class="dc-fw">+5м</button><span class="dc-sp"></span><button type="button" class="dc-sv">Сохранить кадр</button></div><div class="dc-tl"><div class="dc-rc"></div><div class="dc-hd"></div></div><div class="dc-hrs"><span>00</span><span>04</span><span>08</span><span>12</span><span>16</span><span>20</span><span>24</span></div><p class="dl-bh dc-hint">Тяни шкалу пальцем или включи ускорение. Красные отметки — движение на улице. «Сохранить кадр» отправит кадр с временем на доску.</p></div>';
  document.body.appendChild(root);
  var q=function(c){return root.querySelector(c)}, im=root.querySelectorAll(".dc-mon img"), front=im[0], backI=im[1], vv=q("video"), ve=q(".dc-ev"), evNow=null, evSlow=0, cv=q("canvas"), cx=cv.getContext("2d"), ts=q(".dc-ts"), ir=q(".dc-ir"), spd=q(".dc-spd"), ph=q(".dc-ph"), cap=q(".dc-cap"), capT="", ns=q(".dc-ns"), tl=q(".dc-tl"), hd=q(".dc-hd"), mon=q(".dc-mon");
  var t=11*3600+55*60, play=true, speed=60, cur="", seekAt=0, alive=true, drag=false;
  function pad(n){return ("0"+n).slice(-2)} function hms(x){x=Math.floor(x); return pad(Math.floor(x/3600))+":"+pad(Math.floor(x/60)%60)+":"+pad(x%60)}
  function at(list,x){for(var i=0;i<list.length;i++) if(x>=list[i].a&&x<list[i].b) return list[i]; return null}
  function light(x){var h=x/3600; if(h<6.3||h>18.6) return 0; if(h<7.5) return (h-6.3)/1.2; if(h>17) return 1-(h-17)/1.6; return 1}
  function src(u){if(u===cur) return; cur=u; backI.onload=function(){backI.classList.add("on"); front.classList.remove("on"); var z=front; front=backI; backI=z}; backI.src=u}
  function band(a,b,c){var e=H("div",c); e.style.left=(a/DAY*100)+"%"; e.style.width=((b-a)/DAY*100)+"%"; tl.insertBefore(e,hd)}
  band(0,6.3*3600,"dc-nt"); band(18.6*3600,DAY,"dc-nt"); EV.concat(CARS).forEach(function(e){band(e.a,e.b,"dc-mk")});
  function seek(x){t=Math.max(0,Math.min(DAY-1,x)); seekAt=performance.now()}
  function fx(x){var r=tl.getBoundingClientRect(); return (x-r.left)/r.width*DAY}
  tl.addEventListener("pointerdown",function(e){drag=true; tl.setPointerCapture(e.pointerId); seek(fx(e.clientX))});
  tl.addEventListener("pointermove",function(e){if(drag) seek(fx(e.clientX))}); tl.addEventListener("pointerup",function(){drag=false}); tl.addEventListener("pointercancel",function(){drag=false});
  var pp=q(".dc-pp"); pp.onclick=function(){play=!play; pp.textContent=play?"❚❚":"▶"; pp.setAttribute("aria-label",play?"Пауза":"Воспроизвести")};
  q(".dc-bk").onclick=function(){seek(t-300)}; q(".dc-fw").onclick=function(){seek(t+300)};
  var sp=q(".dc-sp"); sp.style.cssText="display:flex;gap:4px";
  function setSpeed(v){speed=v; [].forEach.call(sp.children,function(y){y.classList.toggle("on",y.textContent==="x"+v)})}
  [1,16,60,600].forEach(function(v){var b=H("button",v===speed?"on":"","x"+v); b.type="button"; b.onclick=function(){evSlow=0; setSpeed(v)}; sp.appendChild(b)});
  function gone(e){return !!(e&&e.vid&&t-e.a>=(ve.duration||9.8)-0.06)} /* ролик события уже кончился */
  q(".dc-sv").onclick=function(){var e=at(EV,t); if(gone(e)&&!e.hold) e=null; var c=e?null:at(CARS,t), mm=hms(t).slice(0,5), id="cam"+mm.replace(":","");
    var n="Камера, "+mm, tx=e?(gone(e)&&e.hn||e.n):c?"По дороге проезжает машина, не останавливается":"На улице никого";
    P=J(); P.cf=P.cf||{}; P.cf[id]={n:n,t:tx,e:e&&e.k?"cam"+e.k:(e?"":"cam0")}; P.f=P.f||{}; P.f[id]=1; S(P); nadin(n+": "+tx.toLowerCase(),"Кадр на доске")};
  var W=0,Hh=0; function size(){var r=mon.getBoundingClientRect(), d=Math.min(2,devicePixelRatio||1); W=cv.width=Math.round(r.width*d); Hh=cv.height=Math.round(r.height*d)} size(); addEventListener("resize",size);
  var gr=document.createElement("canvas"); gr.width=gr.height=128; var gx=gr.getContext("2d"), gd=gx.createImageData(128,128), last=performance.now(), glUntil=0;
  function loop(now){if(!alive) return; var dt=Math.min(.1,(now-last)/1000); last=now;
    if(play&&!drag){t+=dt*speed; if(t>=DAY) t=0}
    var e=at(EV,t), c=e?null:at(CARS,t); var want=e&&e.img?e.img:s.empty;
    ph.textContent=e&&!e.img&&!e.vid?"[ кадр готовится ] "+e.n:""; ph.classList.toggle("on",!!(e&&!e.img&&!e.vid));
    /* событие с видео: на ускорении камера сама сбавляет до x1, пока идёт движение, потом возвращает скорость; дальше держится последний кадр */
    if(e&&e.vid){if(evNow!==e){evNow=e; ve.src=e.vid+".mp4"; ve.load(); if(play&&!drag&&speed>1&&t-e.a<speed*0.25){evSlow=speed; setSpeed(1); t=e.a}}
      if(evSlow&&ve.readyState<2) t=e.a;
      var dur=ve.duration||9.8, vt=Math.min(dur-0.05,Math.max(0,t-e.a));
      if(play&&speed===1&&vt<dur-0.1){if(ve.paused) ve.play().catch(function(){}); if(Math.abs(ve.currentTime-vt)>0.4) try{ve.currentTime=vt}catch(er){}}
      else {if(!ve.paused) ve.pause(); if(Math.abs(ve.currentTime-vt)>0.08) try{ve.currentTime=vt}catch(er){}}
      if(evSlow&&vt>=dur-0.1){setSpeed(evSlow); evSlow=0}
      /* запись кончилась: дальше пустая улица или кадр-«хвост» (машина доктора стоит у дома) */
      var over=t-e.a>=dur-0.06; if(over&&e.hold) want=e.hold;
      ve.style.filter=front.style.filter; ve.classList.toggle("on",ve.readyState>=2&&!over)}
    else {if(evNow){evNow=null; ve.classList.remove("on"); if(!ve.paused) ve.pause(); if(evSlow){setSpeed(evSlow); evSlow=0}}}
    src(want);
    var end=gone(e), vis=e&&!(end&&!e.hold), cT=vis?(end&&e.hn||e.n):c?"Машина проезжает мимо":""; if(cT!==capT){capT=cT; cap.textContent=cT||"Движения нет"; cap.classList.toggle("on",!!cT)}
    var L=light(t), f=L>0.15?"grayscale(1) brightness("+(0.55+0.45*L)+") contrast("+(1.05+0.15*(1-L))+")":"grayscale(1) brightness(.42) contrast(1.55)";
    front.style.filter=backI.style.filter=vv.style.filter=f; ir.hidden=L>0.15;
    if(c){var tg=c.o+(t-c.a); if(Math.abs(vv.currentTime-tg)>0.25) try{vv.currentTime=tg}catch(er){} vv.playbackRate=Math.min(4,Math.max(.5,play?speed:1)); if(play&&vv.paused) vv.play().catch(function(){}); if(!play&&!vv.paused) vv.pause(); vv.classList.add("on")}
    else {vv.classList.remove("on"); if(!vv.paused) vv.pause()}
    ts.textContent="03-01-2023 Wed "+hms(t); spd.textContent="x"+speed; hd.style.left=(t/DAY*100)+"%";
    cx.clearRect(0,0,W,Hh); var d=gd.data; for(var i=0;i<d.length;i+=4){var v=Math.random()*255|0; d[i]=d[i+1]=d[i+2]=v; d[i+3]=255} gx.putImageData(gd,0,0);
    cx.globalAlpha=L>0.15?0.07:0.16; cx.globalCompositeOperation="overlay"; cx.fillStyle=cx.createPattern(gr,"repeat"); cx.fillRect(0,0,W,Hh); cx.globalCompositeOperation="source-over"; cx.globalAlpha=1;
    /* снег идёт ровно столько, сколько по сводке погоды: видно по записи, словами не пишем */
    if(t>=SNOW0&&t<SNOW1){cx.fillStyle="rgba(255,255,255,"+(L>0.15?.75:.4)+")"; for(var fi=0;fi<46;fi++){var fz=.5+(fi*37%50)/50, fy=((fi*61%97)/97+(play?now:0)/1000*(.09+.09*fz))%1, fx0=((fi*83%101)/101+Math.sin(now/1700+fi)*.012+1)%1; cx.beginPath(); cx.arc(fx0*W,fy*Hh,Math.max(.7,W/900*1.5*fz),0,7); cx.fill()}}
    cx.fillStyle="rgba(0,0,0,.12)"; for(var y=0;y<Hh;y+=3*(W/1280+1)) cx.fillRect(0,y,W,1);
    var ss=now-seekAt; if(Math.random()<0.004) glUntil=now+120+Math.random()*180;
    if(ss<260||now<glUntil) for(var j=0;j<6;j++){var yy=Math.random()*Hh, hh=(Math.random()*18+4)*(W/900); cx.fillStyle="rgba(255,255,255,"+(Math.random()*.25+.05)+")"; cx.fillRect(0,yy,W,hh)}
    ns.classList.toggle("on",ss<90&&Math.random()<.5);
    requestAnimationFrame(loop)}
  requestAnimationFrame(loop);
  function shut(){alive=false; removeEventListener("resize",size); document.removeEventListener("keydown",key,true); vv.pause(); ve.pause(); root.remove(); if(done) done()}
  function key(e){if(e.key==="Escape"){e.stopPropagation(); shut()}} document.addEventListener("keydown",key,true);
  q(".dc-top button").onclick=shut}

/* ---------- голос Надин и чужие сообщения ---------- */
var NAD={bolt:"Заперлась сама? Или её заперли?",glass:"Она хотела выбраться. От кого?",clock:"Опять 18:06. Как часы Сидни.",trail:"Туда вошли. Обратно никто не вышел."};
function nadin(x,head){var o=document.querySelector(".dl-nad"); if(o) o.remove(); var e=H("div","dl-nad"); e.setAttribute("role","status"); e.innerHTML='<b>'+esc(head||"Надин")+'</b>'+esc(x); document.body.appendChild(e); setTimeout(function(){if(e.isConnected) e.remove()},4200)}
function sms(){var P=J(); if(P.sms||(window.SFnoScare&&SFnoScare())) return; P.sms=1; S(P);
  setTimeout(function(){var e=H("div","dl-sms"); e.setAttribute("role","status"); e.innerHTML='<b>Неизвестный номер · сейчас</b>Перестань копать, девочка. Рут тоже копала.'; document.body.appendChild(e); setTimeout(function(){if(e.isConnected) e.remove()},6500)},2500)}

/* ---------- доска ---------- */
function face(n){var e=H("span","dl-ph"+(FACES.indexOf(n)<0?" none":"")); if(FACES.indexOf(n)>=0) e.style.backgroundImage="url(img/delo/s"+n+".webp)"; return e}
function board(w){P=J(); var sus=D[1].sus, f=P.f||{}, ln=P.ln||[], mk=P.mk||{}, sel=null;
  w.appendChild(H("p","dl-bh","Нажми на улику, потом на человека: протянется нить. Нажми на человека без улики, чтобы открыть его досье и отметить: подозреваю или вычеркнуть."));
  var nt=(D[1].docs||[]).filter(function(x){return x.s==="nadin"})[0];
  var bd=H("div","dl-board"), svg=document.createElementNS("http://www.w3.org/2000/svg","svg"); svg.setAttribute("class","dl-svg");
  if(nt){var ns=H("div","dl-ns"+(P.ok&&P.nad?" x":"")); ns.innerHTML='<s>'+esc(nt.x)+'</s>'+(P.ok&&P.nad?'<b>'+esc(P.nad)+'</b>':''); bd.appendChild(ns);
    if(P.ok&&P.nad&&!P.nx){ns.classList.remove("x"); setTimeout(function(){ns.classList.add("x")},600); var Q=J(); Q.nx=1; S(Q)}}
  var g=H("div","dl-sus"), cards={}, chips={};
  sus.forEach(function(p,i){var c=H("button","dl-card m"+(mk[p.n]||0)); c.type="button"; c.style.setProperty("--r",((i*37)%7-3)+"deg");
    c.appendChild(face(p.n)); c.appendChild(H("span","dl-no","№ "+p.n)); c.appendChild(H("b","",p.name)); c.appendChild(H("small","",p.who));
    c.onclick=function(){if(sel){var k=sel+"|"+p.n, i2=ln.indexOf(k); if(i2>=0) ln.splice(i2,1); else ln.push(k); P=J(); P.ln=ln; S(P); chips[sel].classList.remove("sel"); sel=null; mark(); lines()} else dossier(p,function(){show("board")})};
    cards[p.n]=c; g.appendChild(c)});
  bd.appendChild(g);
  var cl=H("div","dl-clues"), ids=Object.keys(f).filter(function(k){return clue(k)});
  if(!ids.length) cl.appendChild(H("div","dl-empty","Пока ни одной улики. Осмотри оранжерею и кухню."));
  ids.forEach(function(k,i){var c=H("button","dl-chip",clue(k).n); c.type="button"; c.style.setProperty("--r",((i*53)%5-2)+"deg");
    c.onclick=function(){if(sel) chips[sel].classList.remove("sel"); sel=sel===k?null:k; if(sel) c.classList.add("sel"); mark()}; chips[k]=c; cl.appendChild(c)});
  bd.appendChild(cl); bd.appendChild(svg); w.appendChild(bd);
  function mark(){Object.keys(cards).forEach(function(n){cards[n].classList.toggle("tgt",!!sel)})}
  function lines(){while(svg.firstChild) svg.removeChild(svg.firstChild); var R=bd.getBoundingClientRect();
    ln.forEach(function(k){var a=k.split("|"), c1=chips[a[0]], c2=cards[a[1]]; if(!c1||!c2) return; var r1=c1.getBoundingClientRect(), r2=c2.getBoundingClientRect();
      var l=document.createElementNS("http://www.w3.org/2000/svg","line"); l.setAttribute("x1",r1.left+r1.width/2-R.left); l.setAttribute("y1",r1.top+4-R.top); l.setAttribute("x2",r2.left+r2.width/2-R.left); l.setAttribute("y2",r2.top+1-R.top); svg.appendChild(l)})}
  requestAnimationFrame(lines); var rz=function(){if(!svg.isConnected) return removeEventListener("resize",rz); lines()}; addEventListener("resize",rz)}
function dossier(p,after){P=J(); var mk=P.mk||{}, ov=H("div","dl-dos"), sh=H("div","dl-sheet");
  /* «Эшби» — это ещё и Рут, поэтому внука ищем по имени; что говорят в записях, не подсказываем */
  var nm=p.name.split(" "), keys=nm[1]==="Эшби"?[nm[0],nm[0].charAt(0)+". "+nm[1]]:[nm[1]], said=[];
  for(var d=1;d<=5;d++) if(D[d]) (D[d].docs||[]).forEach(function(x){if(x.s==="nadin") return; var tx=x.t+" "+(x.x||""); if(keys.some(function(k){return tx.indexOf(k)>=0})) said.push(x.t)});
  sh.innerHTML='<span class="dl-stmp">дело закрыто</span><div class="dl-k">Полиция Сентфора · дело № 23-0302</div><h3>Досье № '+p.n+'</h3>';
  var gr=H("div","dl-sh-g"); gr.appendChild(face(p.n)); var fl=H("div"); fl.style.flex="1";
  fl.innerHTML='<div class="dl-f"><small>Имя</small>'+esc(p.name)+'</div><div class="dl-f"><small>Кто</small>'+esc(p.who)+'</div><div class="dl-f"><small>Опрошен</small>по делу Р. Эшби, март 2023</div>'; gr.appendChild(fl); sh.appendChild(gr);
  sh.appendChild(H("div","dl-k","Где упоминается")); var ul=H("ul"); (said.length?said:["пока нигде"]).forEach(function(t){ul.appendChild(H("li","",t))}); sh.appendChild(ul);
  var AS=null; [2,3].forEach(function(i){if(!AS&&D[i]&&D[i].ask) AS=D[i].ask[p.n]});
  if(AS){sh.appendChild(H("div","dl-k","Предъявить улику")); var f0=P.f||{}, ak=P.ak||{}, ids=Object.keys(f0).filter(function(k){return clue(k)}), ab=H("div","dl-ask"), an=H("div");
    if(!ids.length) ab.appendChild(H("small","","Сначала найди хоть что-нибудь."));
    ids.forEach(function(k){var c=clue(k), b=H("button",ak[p.n+"|"+k]?"was":"",c.n); b.type="button";
      b.onclick=function(){var key=c.e!=null?c.e:k, t=AS[key], L=AS._||["…"]; if(!t){var h=0; for(var i=0;i<k.length;i++) h=(h*31+k.charCodeAt(i))%997; t=L[h%L.length]}
        [].forEach.call(ab.children,function(y){y.classList.remove("on")}); b.classList.add("on","was"); an.innerHTML='<div class="dl-ans"><small>'+esc(p.name.split(" ")[0])+'</small>'+esc(t)+'</div>';
        var Q=J(); Q.ak=Q.ak||{}; Q.ak[p.n+"|"+k]=1; S(Q)}; ab.appendChild(b)});
    sh.appendChild(ab); sh.appendChild(an)}
  sh.appendChild(H("div","dl-k","Мои заметки")); var ta=H("textarea","dl-nt"); ta.rows=3; ta.placeholder="Что я о нём думаю…"; ta.value=(P.nt||{})[p.n]||""; ta.oninput=function(){var Q=J(); Q.nt=Q.nt||{}; Q.nt[p.n]=ta.value.slice(0,600); S(Q)}; sh.appendChild(ta);
  var ms=H("div","dl-marks"); [[0,"Без отметки"],[1,"Подозреваю"],[2,"Вычеркнуть"]].forEach(function(m){var b=H("button",(mk[p.n]||0)===m[0]?"on":"",m[1]); b.type="button";
    b.onclick=function(){P=J(); P.mk=P.mk||{}; P.mk[p.n]=m[0]; S(P); shut(); after()}; ms.appendChild(b)}); sh.appendChild(ms);
  var x=H("button","dl-go ghost","Закрыть"); x.type="button"; x.style.cssText="margin-top:12px;width:100%;color:#211d17;border-color:#211d17"; x.onclick=function(){shut()}; sh.appendChild(x);
  ov.appendChild(sh); ov.onclick=function(e){if(e.target===ov) shut()}; document.body.appendChild(ov);
  function key(e){if(e.key==="Escape"){e.stopPropagation(); shut()}} document.addEventListener("keydown",key,true);
  function shut(){document.removeEventListener("keydown",key,true); ov.remove()}}

/* ---------- обвинение ---------- */
function accuse(w){P=J();
  if(P.ok) return final(w);
  if(packs()<4){w.appendChild(H("p","dl-wrong","Мне не хватает кусков."));
    w.appendChild(H("p","dl-msg","Найдено материалов: "+packs()+" из 4. Остальные спрятаны на сайте. Обвинить можно, когда соберёшь всё.")); return}
  /* ответы пишутся своими словами, сервер их сверяет и хранит; подсказок-вариантов нет */
  var f=H("div","dl-form"), inp={};
  function q(k,title,ph,sub){var b=H("label","dl-q"); b.appendChild(H("h4","",title)); if(sub) b.appendChild(H("small","dl-qs",sub));
    var x=H("input","dl-in"); x.type="text"; x.maxLength=k==="where"?120:80; x.placeholder=ph; x.autocomplete="off"; x.setAttribute("autocapitalize","sentences");
    x.oninput=function(){upd()}; b.appendChild(x); inp[k]=x; f.appendChild(b)}
  q("who","Кто убил Рут Эшби","имя");
  q("when","Когда убийца это сделал","время, цифрами");
  q("where","Где спрятано то, что искали все","где именно");
  var go=H("button","dl-go","Обвинить"); go.type="button"; go.disabled=true; var msg=H("div","dl-msg");
  f.appendChild(go); f.appendChild(msg); w.appendChild(f);
  w.appendChild(H("p","dl-bh","Одна попытка в сутки: следующая ровно через 24 часа после неверной. Если ошибёшься, никто не скажет, в чём именно."));
  function left(){var n=STATE.next?new Date(STATE.next)-Date.now():0; return n>0?n:0}
  function wait(){var n=left(); if(!n) return ""; var h=Math.floor(n/3600000), m=Math.ceil(n%3600000/60000); if(m===60){h++; m=0}
    return "Следующая попытка через "+(h?h+" ч ":"")+m+" мин."}
  function upd(){go.disabled=!!left()||!(inp.who.value.trim()&&inp.when.value.trim()&&inp.where.value.trim()); if(left()) msg.textContent=wait()}
  upd(); var tk=setInterval(function(){if(!w.isConnected) return clearInterval(tk); if(STATE.next) upd()},20000);
  go.onclick=function(){if(go.disabled) return; go.disabled=true; msg.textContent="Сидни читает…";
    var nick=""; try{nick=(localStorage.getItem("sentfor_nick")||"").trim()}catch(e){}
    rpc("delo_accuse",{p_who:inp.who.value.trim(),p_when:inp.when.value.trim(),p_where:inp.where.value.trim(),p_nick:nick||null}).then(function(r){
      if(r&&r.ok){P=J(); P.ok=1; P.n=r.n||0; if(r.fin) P.fin=r.fin; if(r.nad) P.nad=r.nad; S(P); w.innerHTML=""; final(w,true); return}
      var e=r&&r.err; if(r&&("next" in r)) STATE.next=r.next;
      if(e==="no"){w.innerHTML=""; w.appendChild(H("p","dl-wrong","Нет. Не сходится.")); if(r.note){var sn=H("div","dl-sid"); sn.innerHTML='<b>На полях, рукой Сидни</b>'+esc(r.note); w.appendChild(sn)} w.appendChild(H("p","dl-msg",wait()||"Можно попробовать ещё раз."))}
      else {msg.textContent=e==="wait"?wait():e==="empty"?"Заполни все три строки.":e==="time"?"Напиши время цифрами, например 09:15. Попытка не потрачена.":"Не вышло связаться с архивом. Попробуй ещё раз."; upd()}})
    .catch(function(){msg.textContent="Не вышло связаться с архивом. Попробуй ещё раз."; upd()})}}
function final(w,fresh){P=J(); w.className+=" dl-fin";
  if(P.fin){var fp=P.fin.split("\n\n"); if(fp.length>1&&/:$/.test(fp[0])) fp.shift(); var pg=H("div","dl-sid torn"); pg.innerHTML='<b>Вырванная страница</b>'+esc(fp[0]); w.appendChild(pg);
    fp.slice(1).forEach(function(x){w.appendChild(H("p","dl-msg",x))})}
  else w.appendChild(H("p","dl-wrong","Ты дошёл(а) до конца. Я — нет."));
  var ph=scene("rose"), pol=H("button","dl-pol"); pol.type="button"; pol.setAttribute("aria-label","Перевернуть полароид");
  pol.innerHTML='<span><span class="fa">полароид из блокнота</span><span class="fb"><i style="background-image:url('+(ph?ph.img:"img/delo/x13.webp")+')"></i><b>'+esc(ph&&ph.cap||"")+'</b></span></span>';
  pol.onclick=function(){pol.classList.toggle("flip")}; w.appendChild(pol);
  if(fresh) setTimeout(function(){pol.classList.add("flip")},1600);
  var fl=H("div","dl-file"); fl.innerHTML='<div class="dl-k">Дело № 23-0302 · раскрыто</div><b>Детектив Сентфора'+(P.n?" № "+P.n:"")+'</b><div>Убийца назван. Но почему морозник пророс сквозь Рут и почему часы встали на 18:06, не знает никто.</div>';
  w.appendChild(fl)}

function ready(d){var P=J(), k=P.k||{}; if(!P.in) return false; for(var i=2;i<d;i++) if(!k[i]) return false; return true}
window.SFdeloReady=ready;
function moved(){archive(); if(window.SFmx) try{SFmx()}catch(e){}}
window.SFdeloPacks=function(){var k=J().k||{}; return Object.keys(k).length};
window.SFdeloLock=function(o){var w=H("div","dl-lock2"); w.innerHTML='<b>'+esc(o.t)+'</b>'+(o.sub?'<small>'+esc(o.sub)+'</small>':'')+'<span class="dl-l2r"><input inputmode="numeric" autocomplete="off" maxlength="'+(o.len||8)+'" placeholder="'+esc(o.ph||"")+'" aria-label="'+esc(o.t)+'"><button type="button">Открыть</button></span><i class="dl-l2m" role="status"></i>';
  var inp=w.querySelector("input"), bt=w.querySelector("button"), msg=w.querySelector(".dl-l2m");
  ["click","pointerdown","keydown"].forEach(function(ev){w.addEventListener(ev,function(e){e.stopPropagation()})});
  function got(){w.classList.add("got"); msg.textContent="Открыто. Материал в деле."; inp.disabled=true; bt.disabled=true}
  function go(){var v=(o.fmt?o.fmt(inp.value):inp.value).trim(); if(!v) return; bt.disabled=true; msg.textContent="…";
    SFdeloFind(v).then(function(ok){bt.disabled=false; if(ok) got();
      else {msg.textContent=o.no||"Не подходит."; w.classList.remove("no"); void w.offsetWidth; w.classList.add("no")}})}
  bt.onclick=go; inp.addEventListener("keydown",function(e){if(e.key==="Enter") go()}); if(o.d&&(J().k||{})[o.d]) got(); return w};
/* полицейский архив: дела выдаются по номеру. С 19 серии замок — под большим фото архива (карта → Библиотека, js/map.js);
   карта закрыта до 19 серии, поэтому тем, кто дочитал меньше, — во вкладке ТС1 */
window.SFdeloArchive=function(){return ready(2)?SFdeloLock({d:2,t:"Архив полиции Сентфора",sub:"Закрытые дела. Копии выдают по номеру дела.",ph:"__-____",len:8,no:"Дела с таким номером в архиве нет.",
    fmt:function(v){var d=v.replace(/\D/g,""); return d.length===6?d.slice(0,2)+"-"+d.slice(2):v}}):null};
function archive(){var sec=document.querySelector("section[data-tab=ts1lore]"); if(!sec) return; var old=sec.querySelector(".dl-archive"); if(!ready(2)||rd()>=19){if(old) old.remove(); return} if(old) return;
  var a=H("div","dl-archive"); a.setAttribute("data-ep","12");
  a.appendChild(SFdeloArchive());
  sec.appendChild(a); if(window.SFapply) try{SFapply()}catch(e){}}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",moved); else moved();
document.addEventListener("sf:read",function(){setTimeout(archive,0)}); /* сменили серию */

/* ---------- вход ---------- */
window.SFdelo=open;
/* v — то, что ввёл читатель; без v открывается следующий материал, ключ к которому лежит в предыдущем */
function take(v){if(!C) return Promise.resolve(false); var k=J().k||{}, d=[2,3,4,5].filter(function(i){return !k[i]})[0];
  if(!d||!ready(d)) return Promise.resolve(false);
  return loadDay(d-1).then(function(prev){var w=v==null?(d===4||!prev.kw?null:prev.kw):v+(d===4?"~"+prev.kw:""); if(!w) throw 0; return unlock(d,w).then(function(){
    var P=J(); P.k=P.k||{}; P.k[d]=norm(w); S(P); setTimeout(moved,2500); toast(d); if(box) show(tab); if(Object.keys(P.k).length>=3) sms(); return true})}).catch(function(){return false})}
window.SFdeloFind=function(v){return v?take(String(v)):Promise.resolve(false)};
window.SFdeloOpen=function(d){var k=J().k||{}; if(k[d]) return Promise.resolve(true); return ready(d)&&(d===3||d===5)?take():Promise.resolve(false)};
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-dl]"); if(!t) return; e.preventDefault(); e.stopPropagation(); SFdeloOpen(+t.getAttribute("data-dl"))},true);
function toast(d){var o=document.querySelector(".dl-toast"); if(o) o.remove(); var t=H("div","dl-toast"); t.setAttribute("role","status");
  var n=Object.keys(J().k||{}).length;
  t.innerHTML='<span style="font-size:26px" aria-hidden="true">📁</span><span style="flex:1"><b>Материал дела '+n+' из 4</b>'+esc((D[d]||{}).name||"")+'</span>';
  if(!box){var b=H("button","","В папку"); b.type="button"; b.onclick=function(){t.remove(); open()}; t.appendChild(b)}
  document.body.appendChild(t); setTimeout(function(){if(t.isConnected) t.remove()},7000)}
window.SFdeloRow=function(row,b){var P=J(); if(rd()<MIN_EP) return "";
  return row("Архив библиотеки","Морозник в марте",P.ok?"Раскрыто"+(P.n?" · Детектив Сентфора № "+P.n:""):P.in?"Найдено материалов: "+Object.keys(P.k||{}).length+" из 4":"Заметки Сидни, которые она не успела закончить",b("delo",P.ok?"Перечитать":"Открыть","pri"))};
function hash(){if(location.hash==="#delo") open()} hash(); addEventListener("hashchange",hash);
})();
