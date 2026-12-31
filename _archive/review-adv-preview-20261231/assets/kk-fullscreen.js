/* kk-fullscreen: one fullscreen button per page. Uses the Fullscreen API on the content area,
   with a CSS fallback (hides header/footer/margins) for browsers that block it. */
(function(){
if(window.__kkFS)return;window.__kkFS=1;
var css='#kkfs{position:fixed;z-index:2147483000;bottom:14px;right:10px;width:46px;height:46px;border-radius:50%;border:2px solid #f2b72a;background:#0b2a4a;color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.45);cursor:pointer;padding:0;line-height:1}'+
'#kkfs:active{transform:scale(.94)}'+
'html.kkfs-on,html.kkfs-on body{overflow:hidden!important}'+
'html.kkfs-on body>*:not(.kkfs-host):not(#kkfs){display:none!important}'+
'html.kkfs-on .kkfs-host{display:block!important;position:fixed!important;inset:0!important;overflow:auto!important;z-index:2147482000!important;background:#071b2b!important;width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important;border-radius:0!important}'+
'html.kkfs-on .kkfs-host video{width:100%!important;height:100%!important;object-fit:contain!important}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function host(){return document.getElementById('app')||document.querySelector('main')||document.querySelector('.wrap,.container,.page,.content')||document.body}
function on(){return !!(document.fullscreenElement||document.webkitFullscreenElement||document.documentElement.classList.contains('kkfs-on'))}
function vid(){var v=document.querySelector('video[controls],video');return(v&&v.offsetWidth>120)?v:null}
function enter(){
var v=vid(),h=v||host();
var req=h.requestFullscreen||h.webkitRequestFullscreen;
if(!req){fb(true);return}
try{
var p=req.call(h);
if(p&&p.then)p.then(function(){keep()},function(){fb(true)});
else setTimeout(function(){if(document.fullscreenElement||document.webkitFullscreenElement)keep();else fb(true)},300);
}catch(e){fb(true)}
bt();
}
function fb(v){
var h=host();
if(v){h.classList.add('kkfs-host');document.documentElement.classList.add('kkfs-on')}
else{h.classList.remove('kkfs-host');document.documentElement.classList.remove('kkfs-on')}
bt();
}
function exit(){
try{
if(document.exitFullscreen&&document.fullscreenElement)document.exitFullscreen();
else if(document.webkitExitFullscreen&&document.webkitFullscreenElement)document.webkitExitFullscreen();
}catch(e){}
fb(false);
var b=document.getElementById('kkfs');if(b&&b.parentNode!==document.body)document.body.appendChild(b);
}
function keep(){var b=document.getElementById('kkfs'),h=host();if(b&&h&&b.parentNode!==h)h.appendChild(b)}
function bt(){var b=document.getElementById('kkfs');if(b)b.textContent=on()?'✕':'⛶'}
function native(){
var sel='[data-fs],[id*=fullscreen],[class*=fullscreen],[id*=Fullscreen],[class*=Fullscreen],'+
'[aria-label*="ملء الشاشة"],[title*="ملء الشاشة"],[aria-label*="تكبير"],[title*="تكبير"],'+
'[aria-label*="Fullscreen"],[title*="Fullscreen"]';
try{
var els=document.querySelectorAll(sel);
for(var i=0;i<els.length;i++){var e=els[i];if(e===document.getElementById('kkfs'))continue;
if(e.offsetWidth>0&&e.offsetHeight>0)return e}
}catch(x){}
return null;
}
function mk(){
if(document.getElementById('kkfs'))return;
if(native())return;
var b=document.createElement('button');
b.id='kkfs';b.type='button';b.title='تكبير الشاشة';b.setAttribute('aria-label','تكبير الشاشة');b.textContent='⛶';
b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();on()?exit():enter()},false);
document.body.appendChild(b);
['fullscreenchange','webkitfullscreenchange'].forEach(function(ev){document.addEventListener(ev,bt)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.documentElement.classList.contains('kkfs-on'))fb(false)});
var chk=function(){var n=native();if(n){var m=document.getElementById('kkfs');if(m&&n!==m)m.remove()}};
setTimeout(chk,1200);setTimeout(chk,2600);setTimeout(chk,5000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mk);else mk();
setTimeout(mk,700);
})();