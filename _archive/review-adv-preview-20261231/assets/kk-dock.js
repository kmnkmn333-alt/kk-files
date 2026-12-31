(function(){if(window.__kkDock)return;window.__kkDock=1;
var CSS='#kkDock{position:fixed!important;right:8px!important;left:auto!important;top:auto!important;bottom:calc(60px + env(safe-area-inset-bottom,0px))!important;z-index:9990;display:flex!important;flex-direction:row!important;gap:6px!important;opacity:.85;transform:scale(.8)!important;transform-origin:right bottom!important;margin:0!important}'+
'#kkDock button{width:38px!important;height:38px!important;font-size:17px!important;border-radius:50%;border:2px solid #f0b429;background:#06222ee6;color:#f0b429;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0;box-shadow:0 4px 14px #0007;touch-action:manipulation}'+
'#kkDock button::after{content:"";position:absolute;inset:-6px}#kkDock button{position:relative}@media print{#kkDock{display:none!important}}';
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement}
function toast(t){var d=document.getElementById('kkToast');if(!d){d=document.createElement('div');d.id='kkToast';d.style.cssText='position:fixed;left:12px;right:12px;bottom:110px;z-index:10001;background:#06222e;color:#fff;border:2px solid #f0b429;border-radius:12px;padding:10px 12px;font:700 14px Tajawal,Tahoma,Arial;text-align:center;display:none';document.body.appendChild(d)}d.textContent=t;d.style.display='block';clearTimeout(d._t);d._t=setTimeout(function(){d.style.display='none'},4000)}
function tog(){var de=document.documentElement;if(fsEl()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}var rq=de.requestFullscreen||de.webkitRequestFullscreen;if(rq){try{var r=rq.call(de);if(r&&r.catch)r.catch(function(){toast('تعذّر ملء الشاشة على هذا الجهاز')});return}catch(e){}}toast('هذا الجهاز لا يدعم ملء الشاشة الكامل')}
function go(){var d=document.getElementById('kkDock');if(!d){d=document.createElement('div');d.id='kkDock';d.innerHTML='<button type="button" id="kkFs" aria-label="ملء الشاشة" title="ملء الشاشة">⛶</button>';document.body.appendChild(d);d.firstChild.onclick=tog}
var st=document.getElementById('kk-dock-final');if(st)st.remove();st=document.createElement('style');st.id='kk-dock-final';st.textContent=CSS;document.head.appendChild(st)}
function init(){setTimeout(go,400);addEventListener('load',function(){setTimeout(go,900)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
/* kk-autoupd: apply new platform versions automatically at a safe moment */
(function(){if(window.kkAuto)return;var pend=0,tm;
var act=0;['pointerdown','keydown','touchstart'].forEach(function(t){document.addEventListener(t,function(){act=Date.now()},true)});
function busy(){var q=document.querySelectorAll('.timer');for(var i=0;i<q.length;i++){if(q[i].offsetParent!==null)return true}if(Date.now()-act<45000){var o=document.querySelectorAll('.opt,input,textarea');for(var j=0;j<o.length;j++){if(o[j].offsetParent!==null)return true}}return false}
function okR(){try{var a=JSON.parse(sessionStorage.kkRL||'[]').filter(function(t){return Date.now()-t<600000});if(a.length>=2)return false;a.push(Date.now());sessionStorage.kkRL=JSON.stringify(a);return true}catch(e){return true}}function rl(){return}
function now(){if(pend&&(document.hidden||!busy()))rl()}
window.kkAuto=function(){pend=1;clearTimeout(tm);tm=setTimeout(now,500);return true};
window.addEventListener('hashchange',function(){if(pend)setTimeout(rl,50)});
document.addEventListener('visibilitychange',function(){if(document.hidden){if(pend)rl()}else chk()});
setInterval(now,15000);
function chk(){try{if(navigator.serviceWorker)navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update()}).catch(function(){})}catch(e){}}
setTimeout(chk,3000);setInterval(chk,600000);window.addEventListener('pageshow',function(e){if(e.persisted)chk()})})();
(function(){try{var sw=navigator.serviceWorker;if(!sw)return;var had=!!sw.controller;sw.addEventListener('message',function(e){if(e.data==='kk-new'&&window.kkAuto)window.kkAuto()});sw.addEventListener('controllerchange',function(){if(had&&window.kkAuto)window.kkAuto()})}catch(e){}})();