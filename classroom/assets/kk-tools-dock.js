/* أدوات الفصل: زر ملء الشاشة + زر القلم (السبورة) — نفس سلوك أزرار المنصة */
(function(){if(window.__kkToolsDock)return;window.__kkToolsDock=1;
var CSS='#kkDock{position:fixed;left:auto;right:10px;bottom:calc(60px + env(safe-area-inset-bottom,0px));z-index:9990;display:flex;flex-direction:row;gap:8px;margin:0}'+
'#kkDock button{width:44px;height:44px;font-size:20px;border-radius:50%;border:2px solid #f0b429;background:#06222ee6;color:#f0b429;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0;box-shadow:0 4px 14px #0007}'+
'#kkBd{position:fixed;inset:0;z-index:9999;background:#fff;display:none;flex-direction:column}'+
'#kkBd.tr{background:transparent}'+
'#kkBd .tb{display:flex;gap:6px;align-items:center;padding:8px;background:#06222e;flex-wrap:wrap}'+
'#kkBd .tb button{border:1px solid #1f5a70;background:#0d3445;color:#f6efdc;border-radius:10px;padding:7px 12px;font-size:14px;font-weight:800;cursor:pointer;font-family:inherit}'+
'#kkBd .tb button.c{width:30px;height:30px;padding:0;border-radius:50%;border:2px solid #fff3}'+
'#kkBd .tb button.c.on{border-color:#f0b429;box-shadow:0 0 0 2px #f0b429}'+
'#kkBd .tb button.on{background:#f0b429;color:#06222e}'+
'#kkBd canvas{flex:1;touch-action:none;cursor:crosshair}'+
'#kkToast{position:fixed;bottom:120px;left:50%;transform:translateX(-50%);background:#06222eee;color:#f0b429;border:1px solid #f0b429;border-radius:12px;padding:10px 16px;font-size:14px;font-weight:800;z-index:10001;display:none;max-width:88vw;text-align:center}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
function toast(t){var e=document.getElementById('kkToast');if(!e){e=document.createElement('div');e.id='kkToast';document.body.appendChild(e)}e.textContent=t;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(function(){e.style.display='none'},4000)}
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement}
function togFS(){var de=document.documentElement;
if(fsEl()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
var rq=de.requestFullscreen||de.webkitRequestFullscreen;
if(rq){try{var r=rq.call(de);if(r&&r.catch)r.catch(function(){toast('تعذّر ملء الشاشة الكامل على هذا الجهاز. للنسخ على شاشة استخدم نسخ الشاشة من جهازك.')});return}catch(e){}}
toast('هذا الجهاز لا يدعم ملء الشاشة الكامل، استخدم نسخ الشاشة من جهازك.')}
var dk=document.createElement('div');dk.id='kkDock';
dk.innerHTML='<button type="button" id="kkFs" aria-label="ملء الشاشة" title="ملء الشاشة">⛶</button><button type="button" id="kkPen" aria-label="القلم" title="القلم">✏️</button>';
document.body.appendChild(dk);
document.getElementById('kkFs').onclick=togFS;
var bd,cv,cx,col='#10202a',er=false,hist=[],drawing=false,cur=null;
function mk(){bd=document.createElement('div');bd.id='kkBd';
bd.innerHTML='<div class="tb"><button type="button" data-a="x">✕ إغلاق</button>'+['#10202a','#1d4ed8','#dc2626','#16a34a'].map(function(c,i){return '<button type="button" class="c'+(i?'':' on')+'" data-c="'+c+'" style="background:'+c+'"></button>'}).join('')+'<button type="button" data-a="e">ممحاة</button><button type="button" data-a="u">↶ تراجع</button><button type="button" data-a="k">مسح</button><button type="button" data-a="t">خلفية: بيضاء</button><button type="button" data-a="f">⛶</button></div><canvas></canvas>';
document.body.appendChild(bd);cv=bd.querySelector('canvas');cx=cv.getContext('2d');
bd.querySelector('.tb').onclick=function(e){var b=e.target.closest('button');if(!b)return;var a=b.dataset.a;
if(b.dataset.c){col=b.dataset.c;er=false;[].forEach.call(bd.querySelectorAll('.c'),function(x){x.classList.toggle('on',x===b)});bd.querySelector('[data-a=e]').classList.remove('on')}
else if(a==='x')bd.style.display='none';
else if(a==='e'){er=!er;b.classList.toggle('on',er)}
else if(a==='u'){hist.pop();redraw()}
else if(a==='k'){hist=[];redraw()}
else if(a==='t'){var t=bd.classList.toggle('tr');b.textContent=t?'خلفية: شفافة (فوق الدرس)':'خلفية: بيضاء'}
else if(a==='f')togFS()};
size();
cv.addEventListener('pointerdown',function(e){drawing=true;cur={c:col,w:er?26:4,er:er,pts:[[e.offsetX,e.offsetY]]};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',function(e){if(!drawing)return;cur.pts.push([e.offsetX,e.offsetY]);stroke(cur,true)});
cv.addEventListener('pointerup',function(){if(!drawing)return;drawing=false;hist.push(cur);cur=null});
cv.addEventListener('pointercancel',function(){drawing=false;cur=null});
window.addEventListener('resize',function(){if(bd.style.display!=='none')size()});
}
function size(){var r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;cx.setTransform(d,0,0,d,0,0);cx.lineCap='round';cx.lineJoin='round';redraw()}
function stroke(s){cx.strokeStyle=s.er?(bd.classList.contains('tr')?'rgba(0,0,0,1)':'#ffffff'):s.c;cx.globalCompositeOperation=s.er?'destination-out':'source-over';if(s.er&&!bd.classList.contains('tr')){cx.globalCompositeOperation='source-over';cx.strokeStyle='#ffffff'}cx.lineWidth=s.w;cx.beginPath();s.pts.forEach(function(p,i){i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1])});if(s.pts.length===1)cx.lineTo(s.pts[0][0]+.1,s.pts[0][1]);cx.stroke();cx.globalCompositeOperation='source-over'}
function redraw(){cx.clearRect(0,0,cv.width,cv.height);hist.forEach(stroke)}
document.getElementById('kkPen').onclick=function(){if(!bd)mk();bd.style.display=bd.style.display==='flex'?'none':'flex';if(bd.style.display==='flex')size()};
})();