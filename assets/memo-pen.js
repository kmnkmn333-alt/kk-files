/* ✏️ القلم على المذكرات — عارض مذكرات داخلي مع سبورة فوق الصفحة
   منصة الأستاذ خالد كمال — نفس مكوّن سبورة الدروس (ألوان/قلم/ماركر/ممحاة/تراجع/مسح/خلفيات)
   مع وضع الخلفية الشفافة فوق صفحة المذكرة. الصفحات صور مُعدّة مسبقًا بجودة عالية. */
(function(){
var COLS=['#10202a','#1d4ed8','#dc2626','#16a34a'];
var WBG=['على المذكرة','ساده','مربعات','أسطر','محاور','خط الأعداد'];/* 0 = شفافة فوق المذكرة */
/* خلفيات السبورة — نفس دالة wbBG المستخدمة في الدروس */
function wbBG(c,w,h,t){c.clearRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#cfd8dc';c.lineWidth=1;c.fillStyle='#546e7a';c.font='11px system-ui';c.textAlign='center';c.direction='ltr';var u=28,i;
if(t===1||t===3){for(i=0;i<=w;i+=u){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke()}for(i=0;i<=h;i+=u){c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke()}}
if(t===2){for(i=u;i<=h;i+=u){c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke()}}
if(t===3){var ox=Math.round(w/2/u)*u,oy=Math.round(h/2/u)*u;c.strokeStyle='#10202a';c.lineWidth=2;c.beginPath();c.moveTo(0,oy);c.lineTo(w,oy);c.moveTo(ox,0);c.lineTo(ox,h);c.stroke();for(i=ox%(u*2);i<=w;i+=u*2){var v=(i-ox)/u;if(v)c.fillText(v,i,oy+13)}for(i=oy%(u*2);i<=h;i+=u*2){var v2=(oy-i)/u;if(v2)c.fillText(v2,ox-12,i+4)}}
if(t===4){var y=h/2,x0=w/2,s=Math.floor(w/22);c.strokeStyle='#10202a';c.lineWidth=3;c.beginPath();c.moveTo(6,y);c.lineTo(w-6,y);c.stroke();c.font='bold 13px system-ui';for(i=-10;i<=10;i++){var px=x0+i*s;c.lineWidth=i%5?1.5:2.5;c.beginPath();c.moveTo(px,y-(i%5?6:11));c.lineTo(px,y+(i%5?6:11));c.stroke();if(i%2===0)c.fillText(i,px,y+28)}}}
var css=document.createElement('style');
css.textContent=
'.kkmp-pen{flex:1;text-align:center;border-radius:10px;padding:10px;font-weight:700;border:0;font:inherit;cursor:pointer;background:#7c3aed;color:#fff}'
+'#kkmp-ov{position:fixed;inset:0;z-index:100000;background:#06222e;display:flex;flex-direction:column;direction:rtl;font-family:Tajawal,Tahoma,Arial,sans-serif}'
+'#kkmp-top{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#0d3445;border-bottom:1px solid #1f5a70;flex:none}'
+'#kkmp-top .t{flex:1;color:#f6efdc;font-weight:700;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}'
+'#kkmp-top button{border:0;border-radius:9px;padding:8px 12px;font:inherit;font-weight:700;cursor:pointer;background:#19b7a3;color:#06222e}'
+'#kkmp-top button.off{opacity:.35;pointer-events:none}'
+'#kkmp-x{background:#f0b429}'
+'#kkmp-pg{color:#f0b429;font-weight:800;font-size:14px;min-width:58px;text-align:center}'
+'#kkmp-st{flex:1;overflow:auto;padding:10px;-webkit-overflow-scrolling:touch}'
+'.kkmp-w{position:relative;margin:0 auto;border-radius:10px;overflow:hidden;border:2px solid #1f5a70;background:#fff;box-shadow:0 4px 18px rgba(0,0,0,.4)}'
+'.kkmp-w canvas{position:absolute;left:0;top:0;display:block;width:100%;height:100%}'
+'.kkmp-w img.kkmp-page{display:block;width:100%;height:auto}'
+'#kkmp-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#0b5d7a;font-weight:800;font-size:15px;background:#fff;z-index:3;min-height:120px}'
+'#kkmp-tb{display:flex;align-items:center;gap:7px;padding:8px 10px;background:#0d3445;border-top:1px solid #1f5a70;flex:none;flex-wrap:wrap;justify-content:center}'
+'#kkmp-tb .kb-c{width:32px;height:32px;border-radius:50%;border:3px solid #fff;cursor:pointer;flex:none}'
+'#kkmp-tb .kb-c.on,#kkmp-tb button.on{outline:3px solid #f0b429;outline-offset:1px}'
+'#kkmp-tb button{border:0;border-radius:9px;padding:8px 10px;font:inherit;font-weight:700;cursor:pointer;background:#1f5a70;color:#f6efdc;font-size:15px;flex:none}'
+'#kkmp-tb button.wide{font-size:13px;padding:8px 12px}'
+'@media print{#kkmp-ov,.kkmp-pen{display:none!important}}';
document.head.appendChild(css);
var OV=null,MAN=null;
function seg(c,s,W,H){c.globalCompositeOperation=s.e?'destination-out':'source-over';c.strokeStyle=s.c;c.lineWidth=s.w;c.lineCap=c.lineJoin='round';c.beginPath();s.p.forEach(function(q,i){i?c.lineTo(q[0]*W,q[1]*H):c.moveTo(q[0]*W,q[1]*H)});if(s.p.length===1)c.lineTo(s.p[0][0]*W+.1,s.p[0][1]*H);c.stroke()}
function strokes(){return OV.pages[OV.pg]||(OV.pages[OV.pg]=[])}
function pad(n,d){var s=String(n);while(s.length<d)s='0'+s;return s}
function render(){
var w=document.querySelector('#kkmp-st .kkmp-w');if(!w||!w.clientHeight)return;
var cb=w.querySelector('.kkmp-bg'),cs=w.querySelector('.kkmp-draw'),pf=w.querySelector('.kkmp-page');
var W=w.clientWidth,H=w.clientHeight,dp=Math.min(2,window.devicePixelRatio||1);
[cb,cs].forEach(function(c){c.width=W*dp;c.height=H*dp;c.getContext('2d').setTransform(dp,0,0,dp,0,0)});
if(OV.bg===0){cb.style.display='none';pf.style.visibility='visible'}
else{cb.style.display='block';pf.style.visibility='hidden';wbBG(cb.getContext('2d'),W,H,OV.bg-1)}
var c=cs.getContext('2d');c.clearRect(0,0,W,H);strokes().forEach(function(s){seg(c,s,W,H)});
}
function showPage(n){
OV.pg=Math.max(1,Math.min(OV.n,n));
document.getElementById('kkmp-pg').textContent='ص '+OV.pg+'/'+OV.n;
document.getElementById('kkmp-prv').classList.toggle('off',OV.pg<=1);
document.getElementById('kkmp-nxt').classList.toggle('off',OV.pg>=OV.n);
var load=document.getElementById('kkmp-load');load.style.display='flex';
var pf=document.querySelector('.kkmp-page');
var tk=++OV.tk;
pf.onload=function(){if(tk!==OV.tk)return;load.style.display='none';render();
/* انتظر اكتمال الأبعاد ثم أعد الرسم (لثبات المقاسات) */
requestAnimationFrame(render)};
pf.onerror=function(){if(tk!==OV.tk)return;load.textContent='تعذّر تحميل الصفحة.'};
pf.src='pages/'+OV.base+'/p-'+pad(OV.pg,OV.d)+'.jpg';
}
function open(url,title){
close();
var base=url.split('/').pop().replace(/\.pdf$/i,'');
document.body.style.overflow='hidden';
var o=document.createElement('div');o.id='kkmp-ov';
o.innerHTML='<div id="kkmp-top"><button id="kkmp-x">✕</button><div class="t">'+title+'</div>'
+'<button id="kkmp-prv">‹ السابق</button><span id="kkmp-pg">ص …</span><button id="kkmp-nxt">التالي ›</button></div>'
+'<div id="kkmp-st"><div class="kkmp-w"><img class="kkmp-page" alt="صفحة المذكرة"><canvas class="kkmp-bg"></canvas><canvas class="kkmp-draw"></canvas><div id="kkmp-load">جارٍ تحميل المذكرة…</div></div></div>'
+'<div id="kkmp-tb">'
+COLS.map(function(c,i){return'<button class="kb-c'+(i===0?' on':'')+'" data-c="'+c+'" style="background:'+c+'" aria-label="لون"></button>'}).join('')
+'<button data-w="3" class="on" aria-label="قلم">✏️</button><button data-w="8" aria-label="ماركر">🖍️</button><button data-er="1" aria-label="ممحاة">🧽</button>'
+'<button id="kkmp-u" aria-label="تراجع">↶</button><button id="kkmp-cl" aria-label="مسح الكل">🗑️</button>'
+'<button id="kkmp-bgb" class="wide">▦ '+WBG[0]+'</button></div>';
document.body.appendChild(o);
OV={base:base,tk:0,pg:1,n:0,d:2,pages:{},col:COLS[0],w:3,er:0,bg:0};
var cs=o.querySelector('.kkmp-draw'),cur=null;
cs.style.touchAction='none';
cs.onpointerdown=function(e){cs.setPointerCapture(e.pointerId);var r=cs.getBoundingClientRect();cur={c:OV.col,w:OV.er?22:OV.w,e:OV.er,p:[[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]]};strokes().push(cur);seg(cs.getContext('2d'),cur,r.width,r.height)};
cs.onpointermove=function(e){if(!cur)return;var r=cs.getBoundingClientRect();cur.p.push([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]);var n=cur.p.length;seg(cs.getContext('2d'),{c:cur.c,w:cur.w,e:cur.e,p:cur.p.slice(Math.max(0,n-2))},r.width,r.height)};
cs.onpointerup=cs.onpointercancel=function(){cur=null};
function mark(sel,btn){o.querySelectorAll(sel).forEach(function(b){b.classList.toggle('on',b===btn)})}
o.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){OV.col=b.dataset.c;OV.er=0;mark('[data-c]',b);mark('[data-w]',null);mark('[data-er]',null);o.querySelector('[data-w="3"]').classList.add('on')}});
o.querySelectorAll('[data-w]').forEach(function(b){b.onclick=function(){OV.w=+b.dataset.w;OV.er=0;mark('[data-w]',b);mark('[data-er]',null)}});
o.querySelector('[data-er]').onclick=function(e){OV.er=1;mark('[data-er]',e.target);mark('[data-w]',null)};
document.getElementById('kkmp-u').onclick=function(){strokes().pop();render()};
document.getElementById('kkmp-cl').onclick=function(){OV.pages[OV.pg]=[];render()};
document.getElementById('kkmp-bgb').onclick=function(){OV.bg=(OV.bg+1)%WBG.length;document.getElementById('kkmp-bgb').textContent='▦ '+WBG[OV.bg];render()};
document.getElementById('kkmp-x').onclick=close;
document.getElementById('kkmp-prv').onclick=function(){showPage(OV.pg-1)};
document.getElementById('kkmp-nxt').onclick=function(){showPage(OV.pg+1)};
window.addEventListener('resize',onRs);
withManifest(function(){
var m=MAN[base];
if(!m){document.getElementById('kkmp-load').textContent='نسخة الكتابة غير متاحة لهذه المذكرة بعد — جرّب المعاينة أو التحميل.';return}
OV.n=m.n;OV.d=m.d;showPage(1);
});
}
function onRs(){if(OV)render()}
function close(){var o=document.getElementById('kkmp-ov');if(o)o.remove();document.body.style.overflow='';window.removeEventListener('resize',onRs);OV=null}
function withManifest(cb){
if(MAN)return cb();
fetch('pages/manifest.json').then(function(r){return r.json()}).then(function(j){MAN=j;cb()}).catch(function(){
document.getElementById('kkmp-load').textContent='تعذّر تحميل فهرس المذكرات.'});
}
/* زر القلم على كل مذكرة في الصفحة */
function inject(){
document.querySelectorAll('.b .r').forEach(function(r){
if(r.querySelector('.kkmp-pen'))return;
var a=r.querySelector('a.v');if(!a)return;
var b=document.createElement('button');b.className='kkmp-pen';b.textContent='✏️ اكتب عليها';
var card=r.closest('.b');var tt=card?((card.querySelector('b')||{}).textContent||'المذكرة'):'المذكرة';
b.onclick=function(){open(a.getAttribute('href'),tt)};
r.appendChild(b);
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();