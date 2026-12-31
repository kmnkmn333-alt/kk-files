/* kk-symbols-final 2026-12-21 — عماني فقط
   جذر عربي معتمد: مجذور تحت شرطة يسار، علامة V يمينه، دليل صغير فوق يمين العلامة،
   الشرطة متصلة بأعلى ذراع العلامة قطعة واحدة، اللون يرث (أحمر في الإجابة الحمراء).
   أس فوق شمال الأساس (بسط/مقام/تحت جذر)، سالب يمين العربي، π يسار والعدد يمينها
   والسالب يمين قبل العدد/π، درجة ° وراديان فوق شمال، كسر مكدس، شبكة مربعات للرسم الإحداثي. */
(function(){
if(window.__kkSymFinal)return;window.__kkSymFinal=1;
var css=document.createElement('style');css.id='kk-symbols-final';
css.textContent=[
/* الجذر الموحد */
'.kkroot{display:inline-block!important;position:relative!important;direction:rtl!important;unicode-bidi:isolate!important;',
'line-height:1.15!important;vertical-align:baseline!important;white-space:nowrap!important;color:inherit!important;',
'padding:.34em .60em 0 0!important;margin:0 .10em!important;font-weight:inherit!important}',
'.kkroot::before{content:""!important;position:absolute!important;left:0!important;right:.52em!important;top:0!important;',
'height:.078em!important;background:currentColor!important}',
'.kkroot>.kknum{display:inline-block!important;line-height:1.15!important;padding:0 .05em!important;color:inherit!important}',
'.kkroot>.kksurd{position:absolute!important;right:.16em!important;top:0!important;width:.44em!important;height:1.30em!important;',
'background:currentColor!important;color:inherit!important;',
'-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 260\' preserveAspectRatio=\'none\'%3E%3Cpolyline points=\'5,12 38,250 95,16\' fill=\'none\' stroke=\'black\' stroke-width=\'15\' stroke-linejoin=\'miter\' stroke-linecap=\'butt\'/%3E%3C/svg%3E") center/100% 100% no-repeat!important;',
'mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 260\' preserveAspectRatio=\'none\'%3E%3Cpolyline points=\'5,12 38,250 95,16\' fill=\'none\' stroke=\'black\' stroke-width=\'15\' stroke-linejoin=\'miter\' stroke-linecap=\'butt\'/%3E%3C/svg%3E") center/100% 100% no-repeat!important}',
'.kkroot>.kkix{position:absolute!important;right:-.02em!important;top:-.04em!important;font-size:.52em!important;',
'line-height:1!important;font-style:normal!important;color:inherit!important}',
/* أس فوق شمال الأساس دائمًا */
'.mx-pw{display:inline-flex!important;direction:rtl!important;unicode-bidi:isolate!important;align-items:baseline!important;white-space:nowrap!important;color:inherit!important}',
'.mx-pw>sup,.mx-pw>.mx-sup{font-size:.74em!important;line-height:0!important;position:relative!important;top:-.52em!important;',
'margin:0!important;margin-inline-start:-.10em!important;color:inherit!important}',
'sup.mx-sup,sup.kk-ex,sup.ex,sup.np{font-size:.74em!important;line-height:0!important;position:relative!important;top:-.52em!important;color:inherit!important}',
/* π يسار والعدد يمينها والسالب يمين */
'.kk-pi,.kkpi2{display:inline-block!important;direction:ltr!important;unicode-bidi:isolate!important;white-space:nowrap!important;color:inherit!important}',
/* درجة فوق شمال */
'.kk-dg{display:inline-flex!important;direction:rtl!important;align-items:flex-start!important;line-height:1!important;vertical-align:middle!important;white-space:nowrap!important;unicode-bidi:isolate!important;color:inherit!important}',
'.kk-dg>.kk-ds{font-size:.62em!important;line-height:1!important;margin-right:.05em!important;color:inherit!important}',
'.dgw{display:inline-flex!important;direction:rtl!important;align-items:flex-start!important;white-space:nowrap!important;color:inherit!important}',
'.dgw>sup.dgs{font-size:.62em!important;line-height:1!important;position:relative!important;top:-.15em!important;color:inherit!important}',
/* راديان فوق شمال */
'.dl{vertical-align:.48em!important;margin-inline-start:.08em!important;background-color:currentColor!important;color:inherit!important}',
/* كسر مكدس */
'.kkfr{display:inline-flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:center!important;',
'vertical-align:middle!important;line-height:1.15!important;margin:0 .16em!important;direction:rtl!important;unicode-bidi:isolate!important;white-space:nowrap!important;color:inherit!important}',
'.kkfr>span{display:block!important;padding:0 .26em!important;text-align:center!important;font-size:.92em!important;line-height:1.15!important;color:inherit!important}',
'.kkfr>.kkn{border-bottom:2px solid currentColor!important;padding-bottom:1px!important}',
'.kkfr>.kkd{padding-top:1px!important}',
'.kkfr .kkfr{font-size:.78em!important}',
/* سالب يمين العربي */
'.mx-h{display:none!important}',
'.mx-fr sup,.kkfr sup,.kc-fr sup{font-size:.62em!important;top:-.34em!important}',
'.mx-fr,.kc-fr,.nf{display:inline-flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:center!important;vertical-align:middle!important;line-height:1.15!important;margin:0 .16em!important;direction:rtl!important;unicode-bidi:isolate!important;white-space:nowrap!important;color:inherit!important}',
'.mx-fr>span,.kc-fr>span,.nf>span{display:block!important;padding:0 .26em!important;text-align:center!important;line-height:1.15!important;color:inherit!important}',
'.mx-fr>span:first-child,.kc-fr>span:first-child,.nf>span:first-child{border-bottom:2px solid currentColor!important;padding-bottom:1px!important}',
'.dl{display:inline-block!important;width:.46em!important;height:.66em!important;vertical-align:.48em!important;margin-inline-start:.08em!important;background-color:currentColor!important;color:inherit!important;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 10 12\'%3E%3Cpath d=\'M8.6 1.3C6 .7 2.4 1.4 2 3.4 1.7 5 5.2 4.6 8.4 5.6 9 6.7 5 8.2 .9 9.6\' fill=\'none\' stroke=\'%23000\' stroke-width=\'1.9\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E") center/contain no-repeat!important;mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 10 12\'%3E%3Cpath d=\'M8.6 1.3C6 .7 2.4 1.4 2 3.4 1.7 5 5.2 4.6 8.4 5.6 9 6.7 5 8.2 .9 9.6\' fill=\'none\' stroke=\'%23000\' stroke-width=\'1.9\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E") center/contain no-repeat!important}',
'.kk-neg{display:inline-block!important;direction:ltr!important;unicode-bidi:isolate!important;white-space:nowrap!important;color:inherit!important}'
].join('');
(document.head||document.documentElement).appendChild(css);
var SKIP='#kkcalc,#kkdock,[id^=kd],[class*=kd-],[class*=kkcalc],[contenteditable=true],.cert,[class*=seal],[class*=logo],[data-kk-no-fix]';
var counts={root:0,rawRoot:0,exp:0,pi:0,deg:0,frac:0,neg:0,grid:0};
window.__kkSymCounts=counts;
function mkRoot(numHTML,ix){
var s=document.createElement('span');s.className='kkroot';
if(ix){var i=document.createElement('span');i.className='kkix';i.textContent=ix;s.appendChild(i);}
var n=document.createElement('span');n.className='kknum';n.innerHTML=numHTML;s.appendChild(n);
var d=document.createElement('span');d.className='kksurd';d.setAttribute('aria-hidden','true');s.appendChild(d);
return s;
}
function txt(el){return el?el.textContent.trim():''}
function convertRoots(root){
root.querySelectorAll('.mx-rad,.radp,.kk-rad,.kkr,.kc-rt').forEach(function(el){
if(el.closest(SKIP)||el.classList.contains('kkroot'))return;
var ix='',num=null;
if(el.classList.contains('mx-rad')){ix=txt(el.querySelector('.mx-ix'));num=el.querySelector('.mx-rb');}
else if(el.classList.contains('radp')){ix=txt(el.querySelector('.ix'));num=el.querySelector('.rt');}
else if(el.classList.contains('kk-rad')){ix=txt(el.querySelector('.kk-ix'));num=el.querySelector('.kk-v');}
else if(el.classList.contains('kkr')){ix=txt(el.querySelector('.ix'));num=el.querySelector('.num');}
else if(el.classList.contains('kc-rt')){
var kids=[].slice.call(el.children).filter(function(c){return c.tagName.toLowerCase()!=='svg'});
if(kids.length){var w=document.createElement('span');kids.forEach(function(k){w.appendChild(k.cloneNode(true))});num=w;}
}
if(!num||!txt(num))return;
el.replaceWith(mkRoot(num.innerHTML,ix));counts.root++;
});
// ar6: معامل + جذر (sg/xb/ri3)
root.querySelectorAll('.ar6').forEach(function(el){
if(el.closest(SKIP))return;
var xb=el.querySelector('.xb');if(!xb)return;
var ix=txt(el.querySelector('.ri3'));
var coeff=[].slice.call(el.childNodes).filter(function(c){
return !(c.nodeType===1&&(c.classList.contains('sgw')||c.classList.contains('sg')||c.classList.contains('xb')||c.classList.contains('ri3')));});
var frag=document.createDocumentFragment();
coeff.forEach(function(c){frag.appendChild(c.cloneNode(true))});
frag.appendChild(mkRoot(xb.innerHTML,ix));
el.replaceWith(frag);counts.root++;
});
}
var AR='٠١٢٣٤٥٦٧٨٩';
function arNum(s){return parseInt(s.split('').map(function(c){return AR.indexOf(c)}).join(''),10)}
function fracEl(n,d){
var e=document.createElement('span');e.className='kkfr';e.setAttribute('aria-label',n+' على '+d);
var a=document.createElement('span');a.className='kkn';a.textContent=n;
var b=document.createElement('span');b.className='kkd';b.textContent=d;
e.appendChild(a);e.appendChild(b);return e;
}
function textNodes(root,test){
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[],t;
while(t=w.nextNode()){var p=t.parentElement;if(!p)continue;
if(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','OPTION','INPUT','CODE','PRE'].indexOf(p.tagName)>=0)continue;
if(p.closest('svg')||p.closest(SKIP))continue;
if(test(t.nodeValue,p))L.push(t);}
return L;
}
function buildFrom(v,re,make){
var frag=document.createDocumentFragment(),last=0,m,changed=false;re.lastIndex=0;
while((m=re.exec(v))){var el=make(m);if(!el)continue;
if(m.index>last)frag.appendChild(document.createTextNode(v.slice(last,m.index)));
frag.appendChild(el);last=m.index+m[0].length;changed=true;}
if(!changed)return null;
if(last<v.length)frag.appendChild(document.createTextNode(v.slice(last)));
return frag;
}
function convertText(root){
// جذور خام √∛∜ و ³√
textNodes(root,function(v,p){return /[√∛∜]/.test(v)&&!p.closest('.kkroot,.mx-rad,.radp,.kk-rad,.kkr,.kc-rt,.ar6')}).forEach(function(n){
if(!n.parentNode)return;
var frag=buildFrom(n.nodeValue,/([∛∜]|[³⁴]?√)\s*(\([^()]{1,40}\)|[٠-٩]+(?:٫[٠-٩]+)?|[أ-ي])/g,function(m){
var ix=m[1]==='∛'||m[1]==='³√'?'٣':(m[1]==='∜'||m[1]==='⁴√'?'٤':'');
counts.rawRoot++;return mkRoot(m[2].replace(/&/g,'&amp;').replace(/</g,'&lt;'),ix);});
if(frag)n.replaceWith(frag);
});
// π: سالب/عدد/π بأي ترتيب نصي -> بصريًا π يسار، العدد يمينها، السالب يمين الكل
textNodes(root,function(v,p){return v.indexOf('π')>=0&&!p.closest('.kk-pi,.kkpi2')}).forEach(function(n){
if(!n.parentNode)return;
var frag=buildFrom(n.nodeValue,/([−-])?\s*([٠-٩]+(?:٫[٠-٩]+)?)?\s*π|π\s*([٠-٩]+(?:٫[٠-٩]+)?)/g,function(m){
var num=m[2]||m[3]||'',neg=m[1]?'−':'';
var s=document.createElement('span');s.className='kkpi2';
s.textContent='π'+num+neg;counts.pi++;return s;});
if(frag)n.replaceWith(frag);
});
// درجة معكوسة °عدد أو عدد°
textNodes(root,function(v,p){return v.indexOf('°')>=0&&!p.closest('.kk-dg,.dgw')}).forEach(function(n){
if(!n.parentNode)return;
var frag=buildFrom(n.nodeValue,/°\s*([٠-٩]+(?:٫[٠-٩]+)?)|([٠-٩]+(?:٫[٠-٩]+)?)°/g,function(m){
var s=document.createElement('span');s.className='kk-dg';
s.innerHTML='<span class="kk-dv">'+(m[1]||m[2])+'</span><span class="kk-ds">°</span>';
counts.deg++;return s;});
if(frag)n.replaceWith(frag);
});
// سالب بعد العدد في موضع إشارة (بعد = أو قوس أو فاصلة) -> يمين العدد
textNodes(root,function(v){return /(^|[=(:,،|±×÷<>≤≥])\s*[٠-٩]+[−-]/.test(v)}).forEach(function(n){
if(!n.parentNode)return;
var v=n.nodeValue.replace(/(^|[=(:,،|±×÷<>≤≥])(\s*)([٠-٩]+(?:٫[٠-٩]+)?)[−-](?=\s|\)|,|،|$)/g,'$1$2−$3');
if(v!==n.nodeValue){n.nodeValue=v;counts.neg++;}
});
// كسر مائل موسّع -> مكدس (بلا تواريخ/سنوات/بدائل كلامية)
textNodes(root,function(v,p){return v.indexOf('/')>=0&&!p.closest('.kkfr,.mx-fr,.kc-fr,.nf,.fr')}).forEach(function(n){
if(!n.parentNode)return;
var TOK='(\\([^()]{1,24}\\)|[٠-٩]+(?:٫[٠-٩]+)?|π|[أ-ي])';
var re=new RegExp('(?<![٠-٩\\/أ-ي])'+TOK+'\\s*\\/\\s*'+TOK+'(?![٠-٩\\/أ-ي])','g');
var frag=buildFrom(n.nodeValue,re,function(m){
var a=m[1],b=m[2];
if(/^[٠-٩]+$/.test(a)&&/^[٠-٩]+$/.test(b)){
var na=arNum(a),nb=arNum(b);
if(na>=1000||nb>=1000)return null;// سنة/تاريخ
if(na>=20&&na<=29&&nb>=20&&nb<=29)return null;// تاريخ ٢٥/٢٦
}
counts.frac++;return fracEl(a,b);});
if(frag)n.replaceWith(frag);
});
}
function fixExponents(root){
root.querySelectorAll('sup.mx-sup,sup.kk-ex,sup.ex,sup.np').forEach(function(s){
if(s.closest(SKIP)||s.closest('.mx-pw')||s.closest('svg'))return;
if(!s.textContent.trim())return;
var prev=s.previousSibling,base=null;
if(prev&&prev.nodeType===3&&prev.nodeValue.trim()){
var m=prev.nodeValue.match(/(سم|كم|م|د|[٠-٩]+(?:٫[٠-٩]+)?|[أ-يa-zA-Z]|\)|\])\s*$/);
if(m){base=document.createTextNode(m[1]);prev.nodeValue=prev.nodeValue.slice(0,prev.nodeValue.lastIndexOf(m[1]));}
}else if(prev&&prev.nodeType===1&&!prev.classList.contains('mx-h'))base=prev;
if(!base)return;
var pw=document.createElement('span');pw.className='mx-pw';
s.replaceWith(pw);pw.appendChild(base);
var h=document.createElement('span');h.className='mx-h';h.textContent='^';h.style.display='none';pw.appendChild(h);
pw.appendChild(s);counts.exp++;
});
}
function fixGrids(root){
root.querySelectorAll('svg.kfig:not([data-kk-grid])').forEach(function(svg){
svg.setAttribute('data-kk-grid','1');
var texts=[].slice.call(svg.querySelectorAll('text'));
var labels=texts.map(function(t){return{v:t.textContent.trim(),x:parseFloat(t.getAttribute('x')),y:parseFloat(t.getAttribute('y'))}})
.filter(function(o){return /^[٠-٩−-]+$/.test(o.v)&&isFinite(o.x)&&isFinite(o.y)});
if(labels.length<6)return;
// تجميع حسب y (تسميات المحور السيني) وحسب x (الصادي)
function clusters(key){var map={};labels.forEach(function(o){var k=Math.round(o[key]/4)*4;(map[k]=map[k]||[]).push(o)});
return Object.values(map).filter(function(g){return g.length>=3}).sort(function(a,b){return b.length-a.length})[0]||[]}
var xg=clusters('y'),yg=clusters('x');
if(xg.length<3||yg.length<3)return;
if(svg.querySelector('pattern')||svg.querySelectorAll('line').length>10)return;
var vb=(svg.getAttribute('viewBox')||'0 0 240 180').split(/\s+/).map(Number);
var NS='http://www.w3.org/2000/svg',g=document.createElementNS(NS,'g');
g.setAttribute('stroke','#b9d2dc');g.setAttribute('stroke-width','0.7');g.setAttribute('class','kk-grid');
function line(x1,y1,x2,y2){var l=document.createElementNS(NS,'line');
l.setAttribute('x1',x1);l.setAttribute('y1',y1);l.setAttribute('x2',x2);l.setAttribute('y2',y2);g.appendChild(l)}
xg.forEach(function(o){line(o.x,vb[1]+4,o.x,vb[1]+vb[3]-4)});
yg.forEach(function(o){line(vb[0]+4,o.y,vb[0]+vb[2]-4,o.y)});
var first=svg.querySelector('rect')?svg.querySelector('rect').nextSibling:svg.firstChild;
svg.insertBefore(g,first);counts.grid++;
});
}
var busy=false;
function run(){
if(busy||!document.body)return;busy=true;
try{convertRoots(document);convertText(document);fixExponents(document);fixGrids(document);}
catch(e){}finally{busy=false;}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setTimeout(run,300);setTimeout(run,1200);
var timer=null;
new MutationObserver(function(){if(busy)return;clearTimeout(timer);timer=setTimeout(run,250)})
.observe(document.documentElement,{childList:true,subtree:true});
})();