/* «Дело о человеке без тени» — детективная пасхалка в архиве библиотеки (1.12).
   Пока только в тесте. День 1 лежит открыто в c/1.json, дни 2–5 — зашифрованными в c/2..5.json:
   ключ на день выдаёт Supabase (supabase/delo.sql) только когда день наступил. Ответа в коде сайта нет,
   обвинение проверяет сервер. Тексты и сборка — tools/delo/ (в зеркало не уходят). */
(function(){
if(!window.SFTEST||window.SFLANG==="en") return;
var KEY="sentfor_delo", MIN_EP=12;
var TIMES=["12:05","15:00","16:30","17:00","18:06","21:00","00:00"];
var PLACES=["in the bedroom, under the mattress","in the greenhouse, in the “C.N. 1986” rose pot","in Edith’s basement","in the hospital archive","at Dr. Moore’s","Warlock took it","at Sydney’s office","in the mailbox"];
var FACES=[]; /* номера подозреваемых, для которых уже есть img/delo/sN.webp */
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
".dl-pp.s-corp::after{content:'CONFIDENTIAL';position:absolute;left:50%;top:58%;transform:translate(-50%,-50%) rotate(-24deg);font:700 34px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.2em;color:rgba(30,40,55,.07);white-space:nowrap;pointer-events:none}"+
/* записка из морга */
".dl-pp.s-scrap{max-width:360px;margin:0 auto;background:#fdfdf8;background-image:linear-gradient(rgba(80,120,200,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(80,120,200,.16) 1px,transparent 1px);background-size:18px 18px;font:500 21px/1.3 var(--hand,'Caveat',cursive);color:#4a4a52;transform:rotate(1.2deg);clip-path:polygon(0 4px,6% 0,13% 5px,22% 1px,31% 6px,40% 0,52% 4px,61% 0,72% 5px,83% 1px,92% 6px,100% 2px,100% 100%,0 100%);padding-top:26px}"+
".dl-pp.s-scrap::before{content:'';position:absolute;left:50%;top:-6px;width:90px;height:22px;margin-left:-45px;background:rgba(235,225,180,.75);transform:rotate(-3deg)}"+
/* журнал 1986 */
".dl-pp.s-journal{background:#efe1bd;background-image:radial-gradient(circle at 80% 20%,rgba(120,70,20,.18),transparent 30%),radial-gradient(circle at 20% 90%,rgba(120,70,20,.15),transparent 35%),linear-gradient(90deg,transparent 54px,rgba(170,40,40,.45) 54px 55px,transparent 55px),repeating-linear-gradient(transparent 0 29px,rgba(60,80,120,.28) 29px 30px);font:500 22px/30px var(--hand,'Caveat',cursive);color:#1c2550;padding:14px 16px 18px 66px}"+
".dl-pp.s-journal .dp-jh{display:block;margin:0 0 6px -50px;font:700 11px 'PT Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#6d5428;line-height:1.4}"+
/* снимки Сидни */
".dl-pp.s-photo{background:#1a1816;color:#e8e2d4;font:500 21px/1.3 var(--hand,'Caveat',cursive)}"+
".dl-pp .dp-film{display:flex;gap:6px;margin-bottom:12px;padding:8px;background:#0b0a09;border-top:6px dotted #2a2724;border-bottom:6px dotted #2a2724}.dl-pp .dp-film i{flex:1;aspect-ratio:3/2;background:#3a3834 center/cover;filter:grayscale(1) contrast(1.2) blur(.6px)}"+
/* записка Надин */
".dl-pp.s-nadin{max-width:330px;margin:4px auto 0;background:#fff27a;font:500 25px/1.25 var(--hand,'Caveat',cursive);color:#26232b;transform:rotate(1.6deg);box-shadow:0 12px 24px rgba(0,0,0,.5);padding:26px 18px 18px}"+
".dl-pp.s-nadin::before{content:'';position:absolute;left:50%;top:-8px;width:80px;height:20px;margin-left:-40px;background:rgba(255,255,255,.45);transform:rotate(2deg)}"+
".dl-toast{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:520;max-width:420px;margin:0 auto;display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;background:#efe8d6;color:#211d17;box-shadow:0 14px 40px rgba(0,0,0,.6);font:15px/1.35 var(--body,'PT Sans',sans-serif);animation:dlt .5s cubic-bezier(.2,.9,.2,1)}@keyframes dlt{from{opacity:0;transform:translateY(30px)}}"+
"#delo~.dl-toast{bottom:calc(70px + env(safe-area-inset-bottom,0px))}"+
".dl-toast b{display:block;font:700 12px 'PT Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#7a2a1d}.dl-toast button{flex:none;min-height:40px;padding:0 14px;border-radius:999px;border:0;background:#211d17;color:#efe8d6;font:600 14px var(--body,'PT Sans',sans-serif);cursor:pointer}"+
".dl-arch{display:inline-flex;align-items:center;gap:6px;margin:6px 0 2px;padding:4px 10px 4px 14px;border:0;border-radius:2px 8px 8px 2px;background:#d9cba8;color:#5a2a1c;font:700 12px 'PT Mono',monospace;letter-spacing:.06em;transform:rotate(-2deg);box-shadow:0 2px 5px rgba(0,0,0,.35);cursor:pointer;position:relative}.dl-arch::before{content:'';position:absolute;left:5px;top:50%;width:5px;height:5px;margin-top:-2.5px;border-radius:50%;background:#2a2520}.dl-arch i{font-style:normal;opacity:.6}.dl-arch.got{opacity:.55}"+
".dl-ov.mark{display:flex;align-items:center;justify-content:center;font:700 30px/1 var(--hand,'Caveat',cursive);color:#1b1c26;opacity:.82;letter-spacing:.06em}"+
".dl-nt{width:100%;margin-top:6px;padding:8px 10px;border:1px dashed #9a8b70;border-radius:4px;background:rgba(255,255,255,.35);color:#211d17;font:500 20px/1.25 var(--hand,'Caveat',cursive);resize:vertical}"+
".dl-nad{position:fixed;left:50%;top:calc(70px + env(safe-area-inset-top,0px));z-index:530;transform:translateX(-50%) rotate(-1.5deg);width:min(86vw,360px);padding:10px 14px 12px;background:#fff6b8;color:#26232b;box-shadow:0 10px 30px rgba(0,0,0,.55);font:500 22px/1.2 var(--hand,'Caveat',cursive);animation:dlt .45s cubic-bezier(.2,.9,.2,1)}.dl-nad b{display:block;font:700 11px 'PT Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#8a5a12}"+
".dl-sms{position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:540;max-width:400px;margin:0 auto;padding:12px 14px;border-radius:18px;background:rgba(30,30,34,.96);color:#f2f2f2;box-shadow:0 14px 40px #000;font:15px/1.35 var(--body,'PT Sans',sans-serif);animation:dlt .5s cubic-bezier(.2,.9,.2,1)}.dl-sms b{display:block;font-size:12px;color:#9aa0aa;font-weight:600;margin-bottom:2px}"+
/* регистратор */
".dl-cam{position:fixed;inset:0;z-index:490;background:#050505;display:flex;flex-direction:column;overflow-y:auto}"+
".dl-cam .dc-mon{position:relative;width:100%;max-width:980px;margin:0 auto;aspect-ratio:16/9;background:#000;overflow:hidden;user-select:none;-webkit-user-select:none;flex:none}"+
".dl-cam .dc-mon img,.dl-cam .dc-mon video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .2s}.dl-cam .dc-mon .on{opacity:1}"+
".dl-cam .dc-mon canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}"+
".dl-cam .dc-osd{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:2.2% 2.6% 0;font:700 clamp(8px,2.5vw,20px)/1 'PT Mono',monospace;color:#f2f2f2;text-shadow:1px 1px 0 #000;pointer-events:none}.dl-cam .dc-osd b{background:rgba(0,0,0,.55);padding:.35em .5em;white-space:nowrap}"+
".dl-cam .dc-osd2{position:absolute;left:2.6%;bottom:3%;display:flex;gap:.8em;font:700 clamp(9px,2.2vw,18px) 'PT Mono',monospace;color:#f2f2f2;text-shadow:1px 1px 0 #000;pointer-events:none}"+
".dl-cam .dc-rec i{display:inline-block;width:.7em;height:.7em;border-radius:50%;background:#e0201e;margin-right:.35em;animation:dlbl 1s steps(2) infinite}@keyframes dlbl{50%{opacity:0}}"+
".dl-cam .dc-ph{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:.5em .8em;background:rgba(0,0,0,.6);font:700 clamp(9px,2.2vw,16px) 'PT Mono',monospace;color:#f4d27a;display:none;text-align:center}.dl-cam .dc-ph.on{display:block}"+
".dl-cam .dc-ns{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#05070a;font:700 clamp(14px,3.4vw,30px) 'PT Mono',monospace;color:#cfd6e0;letter-spacing:.2em}.dl-cam .dc-ns.on{display:flex}"+
".dl-cam .dc-pan{width:100%;max-width:980px;margin:0 auto;padding:12px 12px calc(16px + env(safe-area-inset-bottom,0px))}"+
".dl-cam .dc-ctl{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.dl-cam .dc-ctl button{min-height:44px;min-width:44px;padding:0 12px;border-radius:10px;border:1px solid #3a3630;background:#171613;color:#e8e2d4;font:600 15px 'PT Mono',monospace;cursor:pointer}.dl-cam .dc-ctl button.on{background:#e8e2d4;color:#141310}"+
".dl-cam .dc-ctl .dc-sv{margin-left:auto;background:#3a2a12;border-color:#7a5a22;color:#f3d79a}"+
".dl-cam .dc-tl{position:relative;height:56px;margin-top:12px;border-radius:10px;background:#141310;border:1px solid #2a2824;touch-action:none;cursor:pointer;overflow:hidden}"+
".dl-cam .dc-tl .dc-nt{position:absolute;top:0;bottom:0;background:rgba(40,55,90,.3)}.dl-cam .dc-tl .dc-mk{position:absolute;top:14px;bottom:14px;min-width:3px;background:#e48b2a;border-radius:2px}"+
".dl-cam .dc-tl .dc-hd{position:absolute;top:0;bottom:0;width:2px;background:#fff;margin-left:-1px;box-shadow:0 0 6px #fff}"+
".dl-cam .dc-hrs{display:flex;justify-content:space-between;font:11px 'PT Mono',monospace;color:#6e685c;margin-top:4px}"+
".dl-cam .dc-top{display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px;max-width:980px;width:100%;margin:0 auto}.dl-cam .dc-top b{flex:1;font:600 16px var(--display,'Fira Sans Extra Condensed',sans-serif);letter-spacing:.06em;text-transform:uppercase;color:#cdb98d}"+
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
".dl-pp.s-plan{background:#eef1f3;background-image:linear-gradient(rgba(60,90,130,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(60,90,130,.12) 1px,transparent 1px);background-size:16px 16px;color:#22324a}.dl-pp.s-plan svg{display:block;width:100%;height:auto;margin:4px 0 8px}"+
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
/* материалы 2–5 спрятаны на сайте: тайник вызывает SFdeloFind("слово"), слово открывает свой c/N.json */
var PACK={2:["Statements","I stored the statements where the 1986 cases are kept. The case number is on the tag."],
  3:["Camera and snow","I posted the construction camera footage to my channel before it got erased. Nobody understood what it was."],
  4:["Morgue and the 1986 logbook","Ruth’s logbook is about that girl from the hospital. Anyone who knows her story from the first part will find the pages."],
  5:["Sydney’s last notes","I didn’t develop my last roll at home. The girl from the library works there now."]};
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
  var w=(J().k||{})[d]; return w?unlock(d,w):Promise.reject("locked")}
function loadAll(){rpc("delo_state").then(function(s){if(s&&typeof s==="object") STATE=s}).catch(function(){});
  return loadDay(1).then(function(){return Promise.all([2,3,4,5].map(function(d){return loadDay(d).catch(function(){})}))})}
function packs(){var n=0; for(var d=2;d<=5;d++) if(D[d]) n++; return n}
function scenes(){var a=[]; for(var d=1;d<=5;d++) if(D[d]&&D[d].scenes) D[d].scenes.forEach(function(s){s.day=d; a.push(s)}); return a}
function scene(id){return scenes().filter(function(s){return s.id===id})[0]}
function clue(id){var r=null; scenes().forEach(function(s){(s.spots||[]).forEach(function(p){if(p.id===id) r=p})}); if(!r){var cf=J().cf||{}; if(cf[id]) r=cf[id]} return r}
function found(){P=J(); return P.f||{}}

/* ---------- окно ---------- */
function open(){
  if(box) return; back=document.activeElement; P=J();
  box=H("div"); box.id="delo"; box.setAttribute("role","dialog"); box.setAttribute("aria-modal","true"); box.setAttribute("aria-label","Hellebore in March");
  var top=H("div","dl-top"); var h=H("div","dl-h"); h.innerHTML='Hellebore in March<small>Case No. 23-0302 · Ashby R.</small>'; top.appendChild(h);
  var x=H("button","dl-x","✕"); x.type="button"; x.setAttribute("aria-label","Close"); x.onclick=close; top.appendChild(x); box.appendChild(top);
  body=H("div","dl-body"); box.appendChild(body);
  var tb=H("nav","dl-tabs"); [["folder","🗂","File"],["look","🔍","Examine"],["board","📌","Board"],["accuse","⚖","Accusation"]].forEach(function(t){var b=H("button"); b.type="button"; b.dataset.t=t[0]; b.innerHTML='<i aria-hidden="true">'+t[1]+'</i>'+t[2]; b.onclick=function(){show(t[0])}; tb.appendChild(b)}); box.appendChild(tb);
  document.body.appendChild(box); document.body.classList.add("noscroll"); requestAnimationFrame(function(){box.classList.add("on")});
  body.innerHTML='<div class="dl-wrap"><p class="dl-msg">Getting the file from the archive…</p></div>';
  if(rd()<MIN_EP){body.innerHTML='<div class="dl-wrap dl-intro"><p>This file is in the library archive. It’s found in episode 12.</p></div>'; tb.hidden=true; return}
  loadAll().then(function(){if(!box) return; show(P.in?tab:"intro")}).catch(function(){if(body) body.innerHTML='<div class="dl-wrap"><p class="dl-msg">The archive didn’t open. Check your connection and try again.</p></div>'})}
function close(){if(!box) return; var b=box; box=null; b.classList.remove("on"); document.body.classList.remove("noscroll"); setTimeout(function(){b.remove()},400);
  if(location.hash==="#delo") history.replaceState(null,"",location.pathname+location.search); try{back&&back.focus()}catch(e){}}
document.addEventListener("keydown",function(e){if(e.key!=="Escape") return; if(document.querySelector(".dl-dos")) return; if(document.querySelector(".dl-sc")) return; if(box) close()});
function show(t){tab=t; [].forEach.call(box.querySelectorAll(".dl-tabs button"),function(b){b.classList.toggle("on",b.dataset.t===t)});
  body.scrollTop=0; var w=H("div","dl-wrap"); body.innerHTML=""; body.appendChild(w);
  ({intro:intro,folder:folder,look:look,board:board,accuse:accuse})[t](w)}

/* ---------- вход: папка на столе ---------- */
function intro(w){var sc={id:"folder",img:"img/delo/folder.webp",w:900,h:1600,spots:[],ov:[{q:[56,60.6,69,61.6,66,63.9,51.5,62.4],w:260,h:70,cls:"tkt",x:"ASHBY R. · 03/02/2023\nACCIDENT · CLOSED"}]};
  w.className+=" dl-intro";
  var fr=H("div"); fr.style.cssText="position:relative;height:min(52vh,560px);aspect-ratio:900/1600;max-width:100%;border-radius:10px;overflow:hidden;box-shadow:0 20px 50px #000";
  var stg=H("div","dl-stage"); stg.style.cssText="width:900px;height:1600px"; var im=H("img"); im.src=sc.img; im.alt="A file on the archive desk"; stg.appendChild(im); overlays(stg,sc); fr.appendChild(stg); w.appendChild(fr); w.appendChild(H("div","dl-lbl","ASHBY R. · 03/02/2023 · ACCIDENT · CLOSED"));
  function fit(){var k=fr.clientWidth/900; stg.style.transform="scale("+k+")"} requestAnimationFrame(fit); addEventListener("resize",fit);
  w.appendChild(H("p","","In the library archive, under the 1986 cases, Nadine finds Sydney Whitley’s file. Sydney worked this case in spring, a couple of weeks before she disappeared. There’s no asking her now, only her notes are left. And part of the file is missing."));
  var b=H("button","dl-go","Open the file"); b.type="button"; b.onclick=function(){P=J(); P.in=1; S(P); removeEventListener("resize",fit); show("folder")}; w.appendChild(b)}

/* ---------- папка по дням ---------- */
var ICON={plan:"🗺",tape:"📼",report:"📄",rec:"🎙",pro:"📝",printout:"🧾",corp:"🏢",scrap:"🩺",journal:"📓",photo:"🎞",letter:"✉",nadin:"📌",note:"✎"};
function doc(d){var st=d.s||d.k, e=H("details","dl-doc"), sm=H("summary"); sm.innerHTML='<i aria-hidden="true">'+(ICON[st]||"📄")+'</i>'+esc(d.t); e.appendChild(sm);
  var pp=H("div","dl-pp s-"+st), x=d.x, body;
  if(st==="tape") body=x.split("\n").map(function(l){return '<p class="h'+(l.charAt(0)==="("?" n":"")+'">'+esc(l)+'</p>'}).join("");
  else if(st==="plan") body=PLAN+'<p>'+esc(x)+'</p>';
  else if(st==="rec") body=x.split("\n").map(function(l){return l.indexOf("? ")===0?'<p class="q">— '+esc(l.slice(2))+'</p>':'<p>— '+esc(l)+'</p>'}).join("");
  else body=esc(x);
  var top="", tail="";
  if(st==="letter") top='<span class="dp-to">Miss S. Whitley</span><span class="dp-pm">SAINTFOUR<br>'+esc(d.d||"")+'</span>';
  if(st==="report"||st==="pro") {top='<span class="dp-clip"></span><div class="dp-hd"><span class="dp-bdg">★</span><span><b>Saintfour Police</b><small>'+(st==="report"?"Incident report":"Interview record")+'</small></span></div>'; if(st==="report") tail='<span class="dp-stamp">Case closed</span>'; else tail='<div class="dp-sig">Witness signature ____________</div>'}
  if(st==="rec") top='<div class="dp-dic"><span class="dp-r">●</span> REC <span class="dp-wv"></span> S. WHITLEY RECORDER</div>';
  if(st==="printout") top='<span class="dp-ttl">'+esc(d.t)+'</span>';
  if(st==="corp") top='<div class="dp-corp"><span class="dp-lg"><i>W</i></span><span><b>WARLOCK</b><small>PUBLIC RELATIONS</small></span></div>';
  if(st==="journal") top='<span class="dp-jh">Children’s ward · 1986</span>';
  if(st==="tape") top='<div class="dp-am"><span class="dp-lcd">1 НОВОЕ <i>●</i><br>'+esc(d.d||"")+'</span><button type="button" class="dp-pl" aria-label="Прослушать">▶</button></div>';
  if(st==="photo") top='<div class="dp-film"><i></i><i></i><i></i></div>';
  if(st==="nadin") tail='<div style="text-align:right;margin-top:6px">— N.</div>';
  pp.innerHTML=top+'<div>'+body+'</div>'+tail;
  if(st==="photo"){var fr=pp.querySelectorAll(".dp-film i"); [].forEach.call(fr,function(f,i){f.style.backgroundImage="url(img/delo/x13.webp)"; f.style.backgroundPosition=(i*40)+"% 50%"})}
  if(st==="tape"){var pl=pp.querySelector(".dp-pl"); pl.onclick=function(){pl.disabled=true; var i=0, ps=[].slice.call(pp.querySelectorAll("p")); ps.forEach(function(e){e.classList.add("h")});
    (function nx(){if(i>=ps.length){pl.disabled=false; pl.textContent="↺"; pl.setAttribute("aria-label","One more time"); return} var e=ps[i++]; e.classList.remove("h"); if(e.classList.contains("n")&&!(window.SFnoScare&&SFnoScare())){pp.classList.remove("shk"); void pp.offsetWidth; pp.classList.add("shk")} setTimeout(nx,e.textContent.length*32+600)})()}}
  e.appendChild(pp); return e}
var PLAN='<svg viewBox="0 0 320 300" role="img" aria-label="План: улица, Ashby house с оранжереей, Parrish house, site camera напротив" font-family="PT Mono,monospace" font-size="9" fill="none" stroke="#22324a" stroke-linecap="round">'+
 '<rect x="2" y="26" width="316" height="44" fill="#d9dee3" stroke="none"/><text x="10" y="52" fill="#5b6b80" stroke="none" letter-spacing="3">STREET</text>'+
 '<path d="M160 18 L6 74 L6 84 L48 92 L150 92 L150 96 L152 205 L168 205 L168 96 L172 92 L292 92 L314 84 L314 74 Z" fill="rgba(70,80,95,.28)" stroke="none"/>'+
 '<rect x="148" y="6" width="24" height="12" fill="#22324a"/><circle cx="160" cy="20" r="3" fill="#b3261e" stroke="none"/><text x="178" y="15" fill="#22324a" stroke="none">site camera</text>'+
 '<path d="M10 84 H160 M168 84 H310 M10 84 V292 H310 V84 M170 84 V226 M170 244 V292" stroke-width="1.6"/>'+
 '<path d="M160 84 L166 79" stroke="#b3261e" stroke-width="2"/><text x="118" y="80" fill="#22324a" stroke="none" font-size="8">gate</text>'+
 '<path d="M170 226 L176 231" stroke="#b3261e" stroke-width="2"/><text x="176" y="240" fill="#22324a" stroke="none" font-size="8">gate</text>'+
 '<rect x="40" y="96" width="108" height="64" fill="#fff" stroke-width="1.6"/><text x="62" y="132" fill="#22324a" stroke="none">Ashby house</text><rect x="86" y="92" width="14" height="5" fill="#22324a"/>'+
 '<rect x="190" y="96" width="100" height="64" fill="#fff" stroke-width="1.6"/><text x="206" y="132" fill="#22324a" stroke="none">Parrish house</text><rect x="234" y="92" width="14" height="5" fill="#22324a"/>'+
 '<rect x="50" y="216" width="82" height="50" fill="#fff" stroke-dasharray="3 2" stroke-width="1.4"/><text x="60" y="244" fill="#22324a" stroke="none">greenhouse</text><rect x="128" y="236" width="5" height="12" fill="#22324a"/>'+
 '<path d="M93 160 C 98 185, 120 200, 130 236" stroke-dasharray="2 3"/>'+
 '<rect x="232" y="276" width="10" height="8" fill="rgba(70,80,95,.28)" stroke="none"/><text x="246" y="283" fill="#22324a" stroke="none" font-size="8">in frame</text></svg>';
function scnBtn(s,par){var b=H("button","dl-scn"); b.type="button"; var f=found(), all=[]; [s].concat(scenes().filter(function(x){return x.back===s.id})).forEach(function(x){(x.spots||[]).forEach(function(p){if(!p.go) all.push(p)})}); var n=all.filter(function(p){return f[p.id]}).length;
  b.innerHTML='<img alt="" src="'+(s.kind==="cam"?s.empty:s.img)+'"><span><b>'+(s.kind==="cam"?"Watch footage: ":"Examine: ")+esc(s.t)+'</b><span>'+(s.kind==="cam"?"March 1, 00:00 to 23:59":n?"Spotted "+n+" of "+all.length:"Zoom in and look")+'</span></span>'; b.onclick=function(){view(s.id,function(){show(tab)})}; par.appendChild(b)}
function folder(w){
  for(var d=1;d<=5;d++){var c=H("section","dl-day"), h=H("div","dl-dh"), x=D[d];
    h.innerHTML=d===1?'File from the archive':'Material '+(d-1)+' of 4<small>'+(x?esc(PACK[d][0]):"not found")+'</small>'; c.appendChild(h);
    if(!x){var lk=H("div","dl-sid lost"); lk.innerHTML='<b>Sydney’s notes</b>'+esc(PACK[d][1]); c.appendChild(lk); c.appendChild(H("div","dl-lock","This material is missing from the file. It’s hidden somewhere on the site.")); w.appendChild(c); continue}
    var sid=H("div","dl-sid"+(x.torn?" torn":"")); sid.innerHTML='<b>Sydney’s notes</b>'+esc(x.sid); c.appendChild(sid);
    (x.docs||[]).forEach(function(dc){c.appendChild(doc(dc))});
    (x.scenes||[]).forEach(function(s){if(!s.back) scnBtn(s,c)});
    if(x.torn) c.appendChild(H("div","dl-lock","The rest of the pages are torn out."));
    w.appendChild(c)}
  if(packs()===4){var g=H("button","dl-go","Make an accusation"); g.type="button"; g.onclick=function(){show("accuse")}; w.appendChild(g)}}
function look(w){w.appendChild(H("p","dl-bh","Tap what you want to examine. Two fingers or the mouse wheel work as a magnifier. Everything you spot goes on the board."));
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
function view(id,done){var s=scene(id); if(!s) return; if(s.kind==="cam") return cam(s,done);
  var root=H("div","dl-sc"); root.setAttribute("role","dialog"); root.setAttribute("aria-label",s.t);
  var vp=H("div","dl-vp"), stg=H("div","dl-stage"); stg.style.width=s.w+"px"; stg.style.height=s.h+"px";
  var im=H("img"); im.src=s.img; im.alt=s.t; im.draggable=false; stg.appendChild(im); overlays(stg,s); vp.appendChild(stg); root.appendChild(vp);
  var bar=H("div","dl-sbar"), bk=H("button","dl-sbtn","←"); bk.type="button"; bk.setAttribute("aria-label","Back"); var tt=H("b","",s.t), cnt=H("span"), zo=H("button","dl-sbtn","⤢"); zo.type="button"; zo.setAttribute("aria-label","Show all");
  bar.appendChild(bk); bar.appendChild(tt); bar.appendChild(cnt); bar.appendChild(zo); root.appendChild(bar);
  var cap=H("div","dl-cap off"); root.appendChild(cap); var hint=H("div","dl-hint",s.cap?"on the back: "+s.cap:"tap to step closer"); root.appendChild(hint);
  document.body.appendChild(root);
  var real=s.spots.filter(function(p){return !p.go});
  function count(){var f=found(), n=real.filter(function(p){return f[p.id]}).length; cnt.textContent="spotted "+n+"/"+real.length}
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
    cap.innerHTML='<small>'+esc(p.n)+(fresh?" · pinned":"")+'</small>'+esc(p.t); cap.classList.remove("off"); hint.style.opacity=0;
    if(p.go&&scene(p.go)){var g=H("button","dl-go ghost","Step closer"); g.type="button"; g.onclick=function(e){e.stopPropagation(); shut(); view(p.go,function(){view(id,done)})}; cap.appendChild(g)}
    clearTimeout(capT); if(!p.go) capT=setTimeout(function(){cap.classList.add("off")},6000)}
  function ring(p){var e=H("i","dl-ring"); var R=p.r/100*s.w*2; e.style.cssText="left:"+(p.x/100*s.w)+"px;top:"+(p.y/100*s.h)+"px;width:"+R+"px;height:"+R+"px"; stg.appendChild(e); setTimeout(function(){e.remove()},1200)}
  function tap(cx,cy){var r=vp.getBoundingClientRect(), x=(cx-r.left-tx)/sc, y=(cy-r.top-ty)/sc, best=null, bd=1e9;
    s.spots.forEach(function(p){var dx=x-p.x/100*s.w, dy=y-p.y/100*s.h, d=Math.sqrt(dx*dx+dy*dy), lim=Math.max(p.r/100*s.w,24/sc); if(d<lim&&d<bd){bd=d; best=p}});
    if(best){ring(best); focus(best.x/100*s.w,best.y/100*s.h,Math.max(s0*2.4,sc)); say(best)}
    else {cap.classList.add("off"); if(sc<s0*1.8) zoomAt(cx,cy,s0*2.2,true)}}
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
function cam(s,done){var DAY=86400, EV=s.ev.map(function(e){return {a:hm(e.a),b:hm(e.b),img:e.img,n:e.n}}), SNOW1=hm(s.snow1||"20:30"), CARS=[];
  (function(){var seed=7; function rnd(){seed=(seed*16807)%2147483647; return seed/2147483647}
    for(var t0=7*3600;t0<SNOW1-120;){t0+=(t0<18.5*3600?40:70)*60*(0.6+rnd()*0.8); var g=s.seg[rnd()<.5?0:1], d=g[1]-g[0];
      if(t0<SNOW1-60&&!EV.some(function(e){return t0+d>e.a-120&&t0<e.b+120})) CARS.push({a:t0,b:t0+d,o:g[0]})}})();
  var root=H("div","dl-cam"); root.setAttribute("role","dialog"); root.setAttribute("aria-label",s.t);
  root.innerHTML='<div class="dc-top"><button class="dl-sbtn" type="button" aria-label="Back">←</button><b>Footage · '+esc(s.t)+'</b></div><div class="dc-mon"><img alt=""><img alt=""><video muted playsinline preload="auto"><source src="'+s.video+'.mp4" type="video/mp4"></video><canvas></canvas><div class="dc-osd"><b>CAM 03 · VANCE DEV</b><b class="dc-ts"></b></div><div class="dc-osd2"><span class="dc-rec"><i></i>REC</span><span class="dc-ir" hidden>IR</span><span class="dc-spd"></span></div><div class="dc-ph"></div><div class="dc-ns">NO SIGNAL</div></div>'+
    '<div class="dc-pan"><div class="dc-ctl"><button type="button" class="dc-pp" aria-label="Pause">❚❚</button><button type="button" class="dc-bk">−5m</button><button type="button" class="dc-fw">+5m</button><span class="dc-sp"></span><button type="button" class="dc-sv">Save frame</button></div><div class="dc-tl"><div class="dc-hd"></div></div><div class="dc-hrs"><span>00</span><span>04</span><span>08</span><span>12</span><span>16</span><span>20</span><span>24</span></div><p class="dl-bh" style="margin-top:12px">Drag the timeline or speed it up. Orange means movement on the street. “Save frame” pins a timestamped frame to the board.</p></div>';
  document.body.appendChild(root);
  var q=function(c){return root.querySelector(c)}, im=root.querySelectorAll(".dc-mon img"), front=im[0], backI=im[1], vv=q("video"), cv=q("canvas"), cx=cv.getContext("2d"), ts=q(".dc-ts"), ir=q(".dc-ir"), spd=q(".dc-spd"), ph=q(".dc-ph"), ns=q(".dc-ns"), tl=q(".dc-tl"), hd=q(".dc-hd"), mon=q(".dc-mon");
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
  var pp=q(".dc-pp"); pp.onclick=function(){play=!play; pp.textContent=play?"❚❚":"▶"; pp.setAttribute("aria-label",play?"Pause":"Play")};
  q(".dc-bk").onclick=function(){seek(t-300)}; q(".dc-fw").onclick=function(){seek(t+300)};
  var sp=q(".dc-sp"); sp.style.cssText="display:flex;gap:4px"; [1,16,60,600].forEach(function(v){var b=H("button",v===speed?"on":"","x"+v); b.type="button"; b.onclick=function(){speed=v; [].forEach.call(sp.children,function(y){y.classList.toggle("on",y===b)})}; sp.appendChild(b)});
  q(".dc-sv").onclick=function(){var e=at(EV,t), c=e?null:at(CARS,t), mm=hms(t).slice(0,5), id="cam"+mm.replace(":","");
    var n="Camera, "+mm, tx=e?e.n:c?"A car drives by without stopping":(t>=SNOW1?"Nobody on the street. It has stopped snowing":"Nobody on the street");
    P=J(); P.cf=P.cf||{}; P.cf[id]={n:n,t:tx,e:e&&e.k?"cam"+e.k:(e?"":"cam0")}; P.f=P.f||{}; P.f[id]=1; S(P); nadin(n+": "+tx.toLowerCase(),"Frame pinned")};
  var W=0,Hh=0; function size(){var r=mon.getBoundingClientRect(), d=Math.min(2,devicePixelRatio||1); W=cv.width=Math.round(r.width*d); Hh=cv.height=Math.round(r.height*d)} size(); addEventListener("resize",size);
  var gr=document.createElement("canvas"); gr.width=gr.height=128; var gx=gr.getContext("2d"), gd=gx.createImageData(128,128), last=performance.now(), glUntil=0;
  function loop(now){if(!alive) return; var dt=Math.min(.1,(now-last)/1000); last=now;
    if(play&&!drag){t+=dt*speed; if(t>=DAY) t=0}
    var e=at(EV,t), c=e?null:at(CARS,t); src(e&&e.img?e.img:s.empty);
    ph.textContent=e&&!e.img?"[ frame in progress ] "+e.n:""; ph.classList.toggle("on",!!(e&&!e.img));
    var L=light(t), f=L>0.15?"grayscale(1) brightness("+(0.55+0.45*L)+") contrast("+(1.05+0.15*(1-L))+")":"grayscale(1) brightness(.42) contrast(1.55)";
    front.style.filter=backI.style.filter=vv.style.filter=f; ir.hidden=L>0.15;
    if(c){var tg=c.o+(t-c.a); if(Math.abs(vv.currentTime-tg)>0.25) try{vv.currentTime=tg}catch(er){} vv.playbackRate=Math.min(4,Math.max(.5,play?speed:1)); if(play&&vv.paused) vv.play().catch(function(){}); if(!play&&!vv.paused) vv.pause(); vv.classList.add("on")}
    else {vv.classList.remove("on"); if(!vv.paused) vv.pause()}
    ts.textContent="03/01/2023 WED "+hms(t); spd.textContent="x"+speed; hd.style.left=(t/DAY*100)+"%";
    cx.clearRect(0,0,W,Hh); var d=gd.data; for(var i=0;i<d.length;i+=4){var v=Math.random()*255|0; d[i]=d[i+1]=d[i+2]=v; d[i+3]=255} gx.putImageData(gd,0,0);
    cx.globalAlpha=L>0.15?0.07:0.16; cx.globalCompositeOperation="overlay"; cx.fillStyle=cx.createPattern(gr,"repeat"); cx.fillRect(0,0,W,Hh); cx.globalCompositeOperation="source-over"; cx.globalAlpha=1;
    cx.fillStyle="rgba(0,0,0,.12)"; for(var y=0;y<Hh;y+=3*(W/1280+1)) cx.fillRect(0,y,W,1);
    var ss=now-seekAt; if(Math.random()<0.004) glUntil=now+120+Math.random()*180;
    if(ss<260||now<glUntil) for(var j=0;j<6;j++){var yy=Math.random()*Hh, hh=(Math.random()*18+4)*(W/900); cx.fillStyle="rgba(255,255,255,"+(Math.random()*.25+.05)+")"; cx.fillRect(0,yy,W,hh)}
    ns.classList.toggle("on",ss<90&&Math.random()<.5);
    requestAnimationFrame(loop)}
  requestAnimationFrame(loop);
  function shut(){alive=false; removeEventListener("resize",size); document.removeEventListener("keydown",key,true); vv.pause(); root.remove(); if(done) done()}
  function key(e){if(e.key==="Escape"){e.stopPropagation(); shut()}} document.addEventListener("keydown",key,true);
  q(".dc-top button").onclick=shut}

/* ---------- голос Надин и чужие сообщения ---------- */
var NAD={bolt:"Did she lock herself in? Or was she locked in?",glass:"She wanted to get out. From whom?",potep:"“E.P.” Who is that?",bowl2:"Someone sat across from her and didn’t eat.",ring:"Why only around this pot?",clock:"18:06 again. Like Sydney’s clock.",trail:"Someone went in. Nobody came out.",label:"“C.N.” Candy Nelson?"};
function nadin(x,head){var o=document.querySelector(".dl-nad"); if(o) o.remove(); var e=H("div","dl-nad"); e.setAttribute("role","status"); e.innerHTML='<b>'+esc(head||"Nadine")+'</b>'+esc(x); document.body.appendChild(e); setTimeout(function(){if(e.isConnected) e.remove()},4200)}
function sms(){var P=J(); if(P.sms||(window.SFnoScare&&SFnoScare())) return; P.sms=1; S(P);
  setTimeout(function(){var e=H("div","dl-sms"); e.setAttribute("role","status"); e.innerHTML='<b>Unknown number · now</b>Stop digging, girl. Ruth was digging too.'; document.body.appendChild(e); setTimeout(function(){if(e.isConnected) e.remove()},6500)},2500)}

/* ---------- доска ---------- */
function face(n){var e=H("span","dl-ph"+(FACES.indexOf(n)<0?" none":"")); if(FACES.indexOf(n)>=0) e.style.backgroundImage="url(img/delo/s"+n+".webp)"; return e}
function board(w){P=J(); var sus=D[1].sus, f=P.f||{}, ln=P.ln||[], mk=P.mk||{}, sel=null;
  w.appendChild(H("p","dl-bh","Tap a clue, then a person, to pin a thread. Tap a person without a clue to open their file and mark them: suspect or cross out."));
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
  if(!ids.length) cl.appendChild(H("div","dl-empty","No clues yet. Look around the greenhouse and the kitchen."));
  ids.forEach(function(k,i){var c=H("button","dl-chip",clue(k).n); c.type="button"; c.style.setProperty("--r",((i*53)%5-2)+"deg");
    c.onclick=function(){if(sel) chips[sel].classList.remove("sel"); sel=sel===k?null:k; if(sel) c.classList.add("sel"); mark()}; chips[k]=c; cl.appendChild(c)});
  bd.appendChild(cl); bd.appendChild(svg); w.appendChild(bd);
  function mark(){Object.keys(cards).forEach(function(n){cards[n].classList.toggle("tgt",!!sel)})}
  function lines(){while(svg.firstChild) svg.removeChild(svg.firstChild); var R=bd.getBoundingClientRect();
    ln.forEach(function(k){var a=k.split("|"), c1=chips[a[0]], c2=cards[a[1]]; if(!c1||!c2) return; var r1=c1.getBoundingClientRect(), r2=c2.getBoundingClientRect();
      var l=document.createElementNS("http://www.w3.org/2000/svg","line"); l.setAttribute("x1",r1.left+r1.width/2-R.left); l.setAttribute("y1",r1.top+4-R.top); l.setAttribute("x2",r2.left+r2.width/2-R.left); l.setAttribute("y2",r2.top+1-R.top); svg.appendChild(l)})}
  requestAnimationFrame(lines); var rz=function(){if(!svg.isConnected) return removeEventListener("resize",rz); lines()}; addEventListener("resize",rz)}
function dossier(p,after){P=J(); var mk=P.mk||{}, ov=H("div","dl-dos"), sh=H("div","dl-sheet");
  var said=[]; for(var d=1;d<=5;d++) if(D[d]) (D[d].docs||[]).forEach(function(x){var sur=p.name.split(" ")[1]; if(x.t.indexOf(p.name)>=0||(sur&&x.x.indexOf(sur)>=0&&x.k!=="rep")) said.push(x.t)});
  sh.innerHTML='<span class="dl-stmp">case closed</span><div class="dl-k">Saintfour Police · case No. 23-0302</div><h3>File No. '+p.n+'</h3>';
  var gr=H("div","dl-sh-g"); gr.appendChild(face(p.n)); var fl=H("div"); fl.style.flex="1";
  fl.innerHTML='<div class="dl-f"><small>Name</small>'+esc(p.name)+'</div><div class="dl-f"><small>Who</small>'+esc(p.who)+'</div><div class="dl-f"><small>Questioned</small>in the R. Ashby case, March 2023</div>'; gr.appendChild(fl); sh.appendChild(gr);
  sh.appendChild(H("div","dl-k","Mentioned in")); var ul=H("ul"); (said.length?said:["nowhere yet"]).forEach(function(t){ul.appendChild(H("li","",t))}); sh.appendChild(ul);
  var AS=D[2]&&D[2].ask&&D[2].ask[p.n];
  if(AS){sh.appendChild(H("div","dl-k","Show evidence")); var f0=P.f||{}, ak=P.ak||{}, ids=Object.keys(f0).filter(function(k){return clue(k)}), ab=H("div","dl-ask"), an=H("div");
    if(!ids.length) ab.appendChild(H("small","","Find something first."));
    ids.forEach(function(k){var c=clue(k), b=H("button",ak[p.n+"|"+k]?"was":"",c.n); b.type="button";
      b.onclick=function(){var key=c.e!=null?c.e:k, t=AS[key], L=AS._||["…"]; if(!t){var h=0; for(var i=0;i<k.length;i++) h=(h*31+k.charCodeAt(i))%997; t=L[h%L.length]}
        [].forEach.call(ab.children,function(y){y.classList.remove("on")}); b.classList.add("on","was"); an.innerHTML='<div class="dl-ans"><small>'+esc(p.name.split(" ")[0])+'</small>'+esc(t)+'</div>';
        var Q=J(); Q.ak=Q.ak||{}; Q.ak[p.n+"|"+k]=1; S(Q)}; ab.appendChild(b)});
    sh.appendChild(ab); sh.appendChild(an)}
  sh.appendChild(H("div","dl-k","My notes")); var ta=H("textarea","dl-nt"); ta.rows=3; ta.placeholder="What I think about them…"; ta.value=(P.nt||{})[p.n]||""; ta.oninput=function(){var Q=J(); Q.nt=Q.nt||{}; Q.nt[p.n]=ta.value.slice(0,600); S(Q)}; sh.appendChild(ta);
  var ms=H("div","dl-marks"); [[0,"No mark"],[1,"Suspect"],[2,"Cross out"]].forEach(function(m){var b=H("button",(mk[p.n]||0)===m[0]?"on":"",m[1]); b.type="button";
    b.onclick=function(){P=J(); P.mk=P.mk||{}; P.mk[p.n]=m[0]; S(P); shut(); after()}; ms.appendChild(b)}); sh.appendChild(ms);
  var x=H("button","dl-go ghost","Close"); x.type="button"; x.style.cssText="margin-top:12px;width:100%;color:#211d17;border-color:#211d17"; x.onclick=function(){shut()}; sh.appendChild(x);
  ov.appendChild(sh); ov.onclick=function(e){if(e.target===ov) shut()}; document.body.appendChild(ov);
  function key(e){if(e.key==="Escape"){e.stopPropagation(); shut()}} document.addEventListener("keydown",key,true);
  function shut(){document.removeEventListener("keydown",key,true); ov.remove()}}

/* ---------- обвинение ---------- */
function accuse(w){P=J();
  if(P.ok) return final(w);
  if(packs()<4){w.appendChild(H("p","dl-wrong","I’m missing pieces."));
    w.appendChild(H("p","dl-msg","Materials found: "+packs()+" of 4. The rest are hidden on the site. You can accuse once you have them all.")); return}
  var ch={who:0,when:"",where:0}, f=H("div","dl-form");
  function q(title,list,k,val){var b=H("div","dl-q"); b.appendChild(H("h4","",title)); var o=H("div","dl-opts");
    list.forEach(function(it,i){var x=H("button","",it.t); x.type="button"; x.onclick=function(){ch[k]=it.v; [].forEach.call(o.children,function(y){y.classList.remove("on")}); x.classList.add("on"); go.disabled=!(ch.who&&ch.when&&ch.where)||STATE.tried}; o.appendChild(x)});
    b.appendChild(o); f.appendChild(b)}
  q("Who poisoned Ruth Ashby",D[1].sus.map(function(p){return {t:p.name,v:p.n}}),"who");
  q("When Ruth was poisoned",TIMES.map(function(t){return {t:t,v:t}}),"when");
  q("Where Ruth hid the 1986 logbook",PLACES.map(function(t,i){return {t:t,v:i+1}}),"where");
  var go=H("button","dl-go","Accuse"); go.type="button"; go.disabled=true; var msg=H("div","dl-msg");
  f.appendChild(go); f.appendChild(msg); w.appendChild(f);
  w.appendChild(H("p","dl-bh","One attempt a day, a new one after midnight Warsaw time. If you’re wrong, nobody will tell you which part."));
  if(STATE.tried) msg.textContent="You already tried today. Next attempt after midnight.";
  go.onclick=function(){if(go.disabled) return; go.disabled=true; msg.textContent="Sydney is reading…";
    var nick=""; try{nick=(localStorage.getItem("sentfor_nick")||"").trim()}catch(e){}
    rpc("delo_accuse",{p_who:ch.who,p_when:ch.when,p_where:ch.where,p_nick:nick||null}).then(function(r){
      if(r&&r.ok){P=J(); P.ok=1; P.n=r.n||0; if(r.fin) P.fin=r.fin; if(r.nad) P.nad=r.nad; S(P); w.innerHTML=""; final(w,true); return}
      var e=r&&r.err; STATE.tried=e==="no"||e==="wait";
      if(e==="no"){w.innerHTML=""; w.appendChild(H("p","dl-wrong","No. It doesn’t add up.")); if(r.note){var sn=H("div","dl-sid"); sn.innerHTML='<b>In the margin, in Sidney\'s hand</b>'+esc(r.note); w.appendChild(sn)} w.appendChild(H("p","dl-msg","Next attempt tomorrow after midnight."))}
      else msg.textContent=e==="wait"?"You already tried today. Next attempt after midnight.":"Couldn’t reach the archive. Try again.";
      if(e!=="no"&&e!=="wait") go.disabled=false})
    .catch(function(){msg.textContent="Couldn’t reach the archive. Try again."; go.disabled=false})}}
function final(w,fresh){P=J(); w.className+=" dl-fin";
  if(P.fin){var pg=H("div","dl-sid torn"); pg.innerHTML='<b>Torn-out page</b>'+esc(P.fin); w.appendChild(pg)}
  else w.appendChild(H("p","dl-wrong","You made it to the end. I didn’t."));
  var ph=scene("rose"), pol=H("button","dl-pol"); pol.type="button"; pol.setAttribute("aria-label","Flip the polaroid");
  pol.innerHTML='<span><span class="fa">polaroid from the notebook</span><span class="fb"><i style="background-image:url('+(ph?ph.img:"img/delo/x13.webp")+')"></i><b>Ashby greenhouse · 3/12 · 18:06</b></span></span>';
  pol.onclick=function(){pol.classList.toggle("flip")}; w.appendChild(pol);
  if(fresh) setTimeout(function(){pol.classList.add("flip")},1600);
  var fl=H("div","dl-file"); fl.innerHTML='<div class="dl-k">Case No. 23-0302 · solved</div><b>Saintfour Detective'+(P.n?" № "+P.n:"")+'</b><div>The killer is named. But why the hellebore grew through Ruth and why the clock stopped at 18:06, nobody knows.</div>';
  w.appendChild(fl)}

/* ---------- вход ---------- */
window.SFdelo=open;
/* тайник на сайте: SFdeloFind("слово") — открывает материал, если слово подходит. Возвращает Promise<true|false> */
window.SFdeloFind=function(w){if(!C) return Promise.resolve(false); var P=J(); P.k=P.k||{};
  var tries=[2,3,4,5].filter(function(d){return !P.k[d]});
  return tries.reduce(function(pr,d){return pr.then(function(hit){if(hit) return hit; return unlock(d,w).then(function(){return d}).catch(function(){return 0})})},Promise.resolve(0))
  .then(function(d){if(!d){var k=J().k||{}; for(var x in k) if(norm(k[x])===norm(w)) return true; return false}
    P=J(); P.k=P.k||{}; P.k[d]=norm(w); S(P); toast(d); if(box) show(tab); if(Object.keys(P.k).length>=3) sms(); return true})};
/* тайники по всему сайту: любой элемент с data-dlw */
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-dlw]"); if(!t) return; e.preventDefault(); e.stopPropagation();
  t.classList.add("dl-hit"); SFdeloFind(t.getAttribute("data-dlw")).then(function(ok){if(ok&&t.classList.contains("dl-arch")) t.classList.add("got")})},true);
function toast(d){var o=document.querySelector(".dl-toast"); if(o) o.remove(); var t=H("div","dl-toast"); t.setAttribute("role","status");
  var n=0; for(var i=2;i<=5;i++) if(D[i]) n++;
  t.innerHTML='<span style="font-size:26px" aria-hidden="true">📁</span><span style="flex:1"><b>Case material '+n+' of 4</b>'+esc(PACK[d][0])+'</span>';
  if(!box){var b=H("button","","To the file"); b.type="button"; b.onclick=function(){t.remove(); open()}; t.appendChild(b)}
  document.body.appendChild(t); setTimeout(function(){if(t.isConnected) t.remove()},7000)}
window.SFdeloRow=function(row,b){var P=J(); if(rd()<MIN_EP) return "";
  return row("Library archive","Hellebore in March",P.ok?"Solved"+(P.n?" · Saintfour Detective No. "+P.n:""):P.in?"Materials found: "+Object.keys(P.k||{}).length+" of 4":"Sydney’s notes she never got to finish",b("delo",P.ok?"Reread":"Open","pri"))};
function hash(){if(location.hash==="#delo") open()} hash(); addEventListener("hashchange",hash);
})();
