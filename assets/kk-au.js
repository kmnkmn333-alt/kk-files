/* Auto update: check for a new version every 60 s while the page is open, and reload by itself
   only when the student is idle (no recent touch/key, no text typed, no media playing). Otherwise the
   existing "platform updated" banner stays and the reload waits for an idle moment. */
(function(){
if(window.__kkau||window.top!==window.self||!('serviceWorker' in navigator)||location.protocol!=='https:')return;window.__kkau=1;
var last=Date.now(),pending=false,had=!!navigator.serviceWorker.controller,IDLE=60000;
function act(){last=Date.now()}
['pointerdown','touchstart','keydown','input','wheel','scroll','mousedown'].forEach(function(t){addEventListener(t,act,{passive:true,capture:true})});
function busy(){
if(Date.now()-last<IDLE)return true;
if(/exam|quiz|test|million|mult|think|game|challenge|review|classroom|calc/i.test(location.pathname))return true;
var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='button'&&a.type!=='submit')return true;
var f=document.querySelectorAll('textarea,input[type=text],input[type=number],input:not([type])');
for(var i=0;i<f.length;i++){if(f[i].value&&f[i].getClientRects().length>0)return true}
var m=document.querySelectorAll('video,audio');for(i=0;i<m.length;i++){if(!m[i].paused&&!m[i].ended)return true}
if(document.fullscreenElement)return true;
return false}
function okR(){try{var a=JSON.parse(sessionStorage.kkRL||'[]').filter(function(t){return Date.now()-t<600000});if(a.length>=2)return false;a.push(Date.now());sessionStorage.kkRL=JSON.stringify(a);return true}catch(e){return true}}
function go(){return}
function tick(){if(!pending)return;if(!busy())go()}
function flag(){pending=true;tick()}
navigator.serviceWorker.addEventListener('message',function(e){if(e.data==='kk-new')flag()});
navigator.serviceWorker.addEventListener('controllerchange',function(){if(had)flag();had=true});
navigator.serviceWorker.getRegistration().then(function(r){if(!r)return;
function up(){try{r.update()}catch(e){}}
setInterval(up,60000);
addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){up();tick()}});
r.addEventListener('updatefound',function(){var w=r.installing;if(w)w.addEventListener('statechange',function(){if(w.state==='activated'&&had)flag()})})
}).catch(function(){});
setInterval(tick,5000);
})();