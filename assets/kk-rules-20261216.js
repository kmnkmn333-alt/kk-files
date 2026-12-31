/*kk-rules-20261216: سيجما/تكامل معكوسة، باي شمال الرقم — بلا تغيير أي حرف أو رقم*/
(function(){
function run(){
if(!document.body)return;
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],t;
while(t=w.nextNode()){var p=t.parentElement;if(!p)continue;
if(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','OPTION','INPUT'].includes(p.tagName))continue;
if(p.closest('svg,.ksg,.kk-int,.kk-pi,.mx-h'))continue;
if(/[Σ∑∫π]/.test(t.nodeValue))nodes.push(t);}
nodes.forEach(function(node){
if(!node.parentNode)return;
var v=node.nodeValue,frag=document.createDocumentFragment(),last=0,changed=false;
var re=/([Σ∑∫])|([٠-٩]+(?:[٫,][٠-٩]+)?)\s?π|π\s?([٠-٩]+(?:[٫,][٠-٩]+)?)/g,m;
while(m=re.exec(v)){
var el=document.createElement('span');
if(m[1]){el.className=(m[1]==='∫')?'kk-int':'ksg';el.textContent=m[1];}
else{el.className='kk-pi';el.textContent='π'+(m[2]||m[3]);}
if(m.index>last)frag.appendChild(document.createTextNode(v.slice(last,m.index)));
frag.appendChild(el);last=m.index+m[0].length;changed=true;
}
if(!changed)return;
if(last<v.length)frag.appendChild(document.createTextNode(v.slice(last)));
node.replaceWith(frag);
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var timer=null;
new MutationObserver(function(){clearTimeout(timer);timer=setTimeout(run,200)})
.observe(document.documentElement,{childList:true,subtree:true});
})();
/*kk-symbols-20261218: مج س=Σس، نقطة عشرية=٫، كسر مائل/½=مكدس، بلا تواريخ/وحدات*/
(function(){
var AR='٠١٢٣٤٥٦٧٨٩';
function num(s){return parseInt(s.split('').map(function(c){return AR.indexOf(c)}).join(''),10)}
function frac(n,d){var e=document.createElement('span');e.className='kkfr';e.setAttribute('aria-label',n+' على '+d);
var a=document.createElement('span');a.className='kkn';a.textContent=n;
var b=document.createElement('span');b.className='kkd';b.textContent=d;e.appendChild(a);e.appendChild(b);return e}
function run(){
if(!document.body)return;
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],t;
while(t=w.nextNode()){var p=t.parentElement;if(!p)continue;
if(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','OPTION','INPUT','CODE','PRE'].includes(p.tagName))continue;
if(p.closest('svg,.kkfr,.kfr,.mx-fr,.kc-fr,.nf,.mx-h,[data-kk-no-fix]'))continue;
if(/(?<![أ-ي\u064B-\u065F\u0670])مج(?:ـــ?|\s*س(?![أ-ي\u064B-\u065F\u0670]))|[٠-٩][.,][٠-٩]|[½¼¾]|[٠-٩]\s?\/\s?[٠-٩]/.test(t.nodeValue))nodes.push(t);}
nodes.forEach(function(node){
if(!node.parentNode)return;
var v=node.nodeValue.replace(/([٠-٩])[.,]([٠-٩])/g,'$1٫$2');
var frag=document.createDocumentFragment(),last=0,changed=(v!==node.nodeValue),m;
var re=/((?<![أ-ي\u064B-\u065F\u0670])مجـــ?|(?<![أ-ي\u064B-\u065F\u0670])مج\s*س(?![أ-ي\u064B-\u065F\u0670]))|([½¼¾])|(?<![٠-٩\/])([٠-٩]+)\s?\/\s?([٠-٩]+)(?![٠-٩\/])/g;
while(m=re.exec(v)){
var el=null;
if(m[1]){el=document.createElement('span');var sg=document.createElement('span');sg.className='ksg';sg.textContent='Σ';el.appendChild(sg);el.appendChild(document.createTextNode(/س/.test(m[1])?'س':''));}
else if(m[2]){el=frac(m[2]==='½'?'١':m[2]==='¼'?'١':'٣',m[2]==='½'?'٢':'٤');}
else{
var n=num(m[3]),d=num(m[4]),ctx=v.slice(Math.max(0,m.index-40),m.index+m[0].length+40);
if(n>=1000||d>=1000)continue;
if(n>=20&&n<=29&&d>=20&&d<=29&&/٢٠٢|العام|المصادر|أوراق الوزارة/.test(ctx))continue;
el=frac(m[3],m[4]);
}
if(m.index>last)frag.appendChild(document.createTextNode(v.slice(last,m.index)));
frag.appendChild(el);last=m.index+m[0].length;changed=true;
}
if(!changed)return;
if(last<v.length)frag.appendChild(document.createTextNode(v.slice(last)));
node.replaceWith(frag);
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var timer=null;
new MutationObserver(function(){clearTimeout(timer);timer=setTimeout(run,250)})
.observe(document.documentElement,{childList:true,subtree:true});
})();
/*kk-generalize-20261219: درجة ° شمال الرقم كالأس (وإلغاء حيلة ٥)، جذر خام=قطعة واحدة معكوسة ودليل التكعيبي في الشق، سالب واحد يمين الرقم، نقطة آخر الجملة لازقة، عدد كسري صحيحه شمال الكسر، أس ^ فوق شمال الأساس، ⅓⅔⅛ مكدسة. بلا لمس آلة حاسبة/أختام/مدخلات/SVG.*/
(function(){
var SKIP='#kkcalc,#kkdock,[id^=kd],[class*=kd-],[class*=kkcalc],[contenteditable=true],.cert,[class*=seal],[class*=logo],[data-kk-no-fix]';
var RADSVG='<svg class="rsv" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M100 56 L84 48 L54 100 L0 0" fill="none" stroke="currentColor" stroke-width="2.6" vector-effect="non-scaling-stroke" stroke-linejoin="miter" stroke-linecap="butt"/></svg>';
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function fracEl(n,d){var e=document.createElement('span');e.className='kkfr';e.setAttribute('aria-label',n+' على '+d);
var a=document.createElement('span');a.className='kkn';a.textContent=n;
var b=document.createElement('span');b.className='kkd';b.textContent=d;e.appendChild(a);e.appendChild(b);return e}
function textNodes(test){
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),L=[],t;
while(t=w.nextNode()){var p=t.parentElement;if(!p)continue;
if(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','OPTION','INPUT','CODE','PRE'].includes(p.tagName))continue;
if(p.closest('svg')||p.closest(SKIP))continue;
if(test(t.nodeValue,p))L.push(t);}
return L;}
function replaceWith(node,build){
var frag=build(node.nodeValue);if(!frag)return;node.replaceWith(frag);}
function buildFrom(v,re,make){
var frag=document.createDocumentFragment(),last=0,m,changed=false;re.lastIndex=0;
while(m=re.exec(v)){var el=make(m);if(!el)continue;
if(m.index>last)frag.appendChild(document.createTextNode(v.slice(last,m.index)));
frag.appendChild(el);last=m.index+m[0].length;changed=true;}
if(!changed)return null;
if(last<v.length)frag.appendChild(document.createTextNode(v.slice(last)));
return frag;}
var busy=false;
function run(){
if(busy||!document.body)return;busy=true;
try{
// حيلة الدرجة القديمة: ٥ صغيرة مرفوعة -> ° حقيقية
document.querySelectorAll('.kk-deg').forEach(function(s){
if(s.textContent.trim()==='٥'&&!s.closest(SKIP))s.textContent='°';});
// نقطة آخر الجملة لازقة + سالب شرطة/مكرر/منفصل
textNodes(function(v){return /[٠-٩أ-ي°)\]]\s+\.(?![٠-٩.])|(?<![\w-])-[٠-٩]|−−/.test(v)}).forEach(function(n){
if(!n.parentNode)return;
var v=n.nodeValue
.replace(/([٠-٩أ-ي°)\]])[ \u00a0]+\.(?![٠-٩.])/g,'$1.')
.replace(/(?<![\w-])-([٠-٩])/g,'−$1')
.replace(/−−([٠-٩])/g,'−$1');
if(v!==n.nodeValue)n.nodeValue=v;});
textNodes(function(v){return /^\s+\.(?![٠-٩.])/.test(v)}).forEach(function(n){
if(!n.parentNode)return;var pv=n.previousSibling;
if(pv&&/[٠-٩أ-ي°)]\s*$/.test(pv.textContent||''))n.nodeValue=n.nodeValue.replace(/^\s+/,'');});
textNodes(function(v){return /(^|[=(:,،|±×÷<>≤≥])\s*−\s+[٠-٩]/.test(v)}).forEach(function(n){
if(!n.parentNode)return;
var v=n.nodeValue.replace(/(^|[=(:,،|±×÷<>≤≥])\s*−\s+([٠-٩])/g,'$1−$2');
if(v!==n.nodeValue)n.nodeValue=v;});
// درجة: رقم° -> kk-dg (° شمال الرقم مرفوعة كالأس)
textNodes(function(v,p){return /[٠-٩]°/.test(v)&&!p.closest('.kk-dg,.kk-deg')}).forEach(function(n){
if(!n.parentNode)return;
replaceWith(n,function(v){return buildFrom(v,/([٠-٩]+(?:٫[٠-٩]+)?)°/g,function(m){
var s=document.createElement('span');s.className='kk-dg';
s.innerHTML='<span class="kk-dv">'+esc(m[1])+'</span><span class="kk-ds">°</span>';return s;});});});
// جذر خام √∛∜ + ما تحته -> mx-rad قطعة واحدة
textNodes(function(v,p){return /[√∛∜]/.test(v)&&!p.closest('.mx-rad,.ar6,.sg,.sgw,.radp,.nr,.kc-rt')}).forEach(function(n){
if(!n.parentNode)return;
replaceWith(n,function(v){return buildFrom(v,/([∛∜√])\s*(\([^()]{1,12}\)|[٠-٩]+(?:٫[٠-٩]+)?|[أ-ي])/g,function(m){
var ix=m[1]==='∛'?'٣':m[1]==='∜'?'٤':'';
var s=document.createElement('span');s.className='mx-rad';
s.innerHTML=(ix?'<span class="mx-ix">'+ix+'</span>':'')+RADSVG+'<span class="mx-rb">'+esc(m[2])+'</span>';
return s;});});});
// أس ^ : أساس^أس -> فوق شمال الأساس (سالب الأس يمين رقمه)
textNodes(function(v,p){return /[أ-ي٠-٩)\]]\^/.test(v)&&!p.closest('.mx-pw,.mx-h')}).forEach(function(n){
if(!n.parentNode)return;
replaceWith(n,function(v){return buildFrom(v,/([أ-ي٠-٩)\]])\^([−-]?[٠-٩]+|[أ-ي])/g,function(m){
var pw=document.createElement('span');pw.className='mx-pw';
pw.appendChild(document.createTextNode(m[1]));
var h=document.createElement('span');h.className='mx-h';h.textContent='^';pw.appendChild(h);
var sup=document.createElement('sup');sup.className='mx-sup';
sup.textContent=/^[−-]/.test(m[2])?m[2].slice(1)+'−':m[2];pw.appendChild(sup);return pw;});});});
// كسور غليف ⅓⅔⅛ مكدسة
textNodes(function(v){return /[⅓⅔⅛]/.test(v)}).forEach(function(n){
if(!n.parentNode)return;
replaceWith(n,function(v){return buildFrom(v,/([⅓⅔⅛])/g,function(m){
return fracEl(m[1]==='⅔'?'٢':'١',m[1]==='⅛'?'٨':'٣');});});});
// عدد كسري: صحيح قبل كسر رقمي -> mx-mn (الصحيح شمال الكسر على مستوى الشريط)
document.querySelectorAll('.mx-fr,.kkfr,.fr,.nf,.kc-fr').forEach(function(fr){
if(fr.closest('.mx-mn')||fr.closest(SKIP)||fr.closest('svg'))return;
if(fr.parentElement&&fr.parentElement.closest('.mx-fr,.kkfr,.fr,.nf,.kc-fr,sup'))return;
if(/[أ-ي]/.test(fr.textContent))return;
var p=fr.previousSibling;if(!p||p.nodeType!==3)return;
var m=/([٠-٩]+)[ \u00a0]?$/.exec(p.nodeValue);if(!m)return;
var before=p.nodeValue.slice(0,m.index);
if(/[٠-٩٫\/×÷+\-−=<>]$/.test(before))return;
var w=document.createElement('span');w.className='mx-mn';
p.nodeValue=before;fr.parentNode.insertBefore(w,fr);
w.appendChild(document.createTextNode(m[1]));w.appendChild(fr);});
}finally{busy=false;}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var timer=null;
new MutationObserver(function(){if(busy)return;clearTimeout(timer);timer=setTimeout(run,250);})
.observe(document.documentElement,{childList:true,subtree:true});
})();
/*kk-visual-20261219: عدد كسري عبر غلاف nw، نق قطعة واحدة والأس فوق شمالها، كسر {بسط|مقام} ظاهر=مكدس (لا مجموعة بصفة)، درجة تسمية الودجت تنتقل لقيمتها، «هما» لا تنفصل عن معادلتها*/
(function(){
var SKIP='#kkcalc,#kkdock,[id^=kd],[class*=kd-],[class*=kkcalc],[contenteditable=true],.cert,[class*=seal],[class*=logo],[data-kk-no-fix]';
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function supify(s){return esc(s).replace(/([أ-ي٠-٩)\]])\^([−-]?[٠-٩]+|[أ-ي])/g,function(m,b,e){
return b+'<sup class="mx-sup">'+(/^[−-]/.test(e)?e.slice(1)+'−':e)+'</sup>';});}
var busy=false;
function run(){
if(busy||!document.body)return;busy=true;
try{
// درجة الودجت: «المحيطية°» + ٣٥ -> «المحيطية» + ٣٥°
document.querySelectorAll('.grpbox').forEach(function(g){
if(g.closest(SKIP))return;
var b=g.querySelector('b'),v=g.querySelector('.bign');if(!b||!v)return;
if(/°\s*$/.test(b.textContent)){b.textContent=b.textContent.replace(/\s*°\s*$/,'');g.dataset.kkDeg='1';}
if(/زاوية/.test(b.textContent))g.dataset.kkDeg='1';
if(g.dataset.kkDeg&&/[٠-٩]\s*$/.test(v.textContent))v.textContent=v.textContent.replace(/\s*$/,'')+'°';});
// نق^٢: النون تلتحم بالقاف داخل mx-pw فيبقى الأس فوق شمال «نق» كلها
document.querySelectorAll('.mx-pw').forEach(function(pw){
if(pw.closest(SKIP)||pw.closest('svg'))return;
var first=pw.firstChild;
if(!first||first.nodeType!==3||first.nodeValue.trim()!=='ق')return;
if(!pw.querySelector('sup'))return;
var p=pw.previousSibling;
if(p&&p.nodeType===3){
var m=/(^|[^أ-يً-ٰٟ])ن$/.exec(p.nodeValue);if(!m)return;
p.nodeValue=p.nodeValue.slice(0,p.nodeValue.length-1);first.nodeValue='نق';
}else if(p&&p.nodeType===1&&p.textContent.trim()==='ن'&&!p.querySelector('*')){
p.remove();first.nodeValue='نق';}});
// كسر ظاهر بأقواس معقوفة {بسط|مقام} -> مكدس
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],t;
while(t=w.nextNode()){var par=t.parentElement;if(!par)continue;
if(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','OPTION','INPUT','CODE','PRE'].includes(par.tagName))continue;
if(par.closest('svg,.mx-fr,.kkfr,.kfr,.kc-fr,.nf')||par.closest(SKIP))continue;
if(/\{[^{}|]{1,70}\|[^{}|]{1,70}\}/.test(t.nodeValue))nodes.push(t);}
nodes.forEach(function(node){
if(!node.parentNode)return;
var v=node.nodeValue,frag=document.createDocumentFragment(),last=0,changed=false,m;
var re=/\{([^{}|]{1,70})\|([^{}|]{1,70})\}/g;
while(m=re.exec(v)){
var A=m[1].trim(),B=m[2].trim();
if(!A||!B||/[<≤≥>]/.test(B))continue;
if(/^[أ-ي]$/.test(A)&&/[أ-ي]{2,}/.test(B)&&!/^[أ-ي]$/.test(B))continue;
var el=document.createElement('span');el.className='kkfr';
el.setAttribute('aria-label',A+' على '+B);
el.innerHTML='<span class="kkn">'+supify(A)+'</span><span class="kkd">'+supify(B)+'</span>';
if(m.index>last)frag.appendChild(document.createTextNode(v.slice(last,m.index)));
frag.appendChild(el);last=m.index+m[0].length;changed=true;}
if(!changed)return;
if(last<v.length)frag.appendChild(document.createTextNode(v.slice(last)));
node.replaceWith(frag);});
// عدد كسري صحيحه قبل غلاف الكسر (nw) لا قبل الكسر نفسه
document.querySelectorAll('.mx-fr,.kkfr,.fr,.nf,.kc-fr').forEach(function(fr){
if(fr.closest('.mx-mn')||fr.closest(SKIP)||fr.closest('svg'))return;
if(fr.parentElement&&fr.parentElement.closest('.mx-fr,.kkfr,.fr,.nf,.kc-fr,sup'))return;
if(/[أ-ي]/.test(fr.textContent))return;
var node=fr;
while(node.parentElement&&['SPAN','B','STRONG','EM','I'].includes(node.parentElement.tagName)
&&node.parentElement.childNodes.length===1&&!node.parentElement.closest('.mx-mn'))
node=node.parentElement;
if(node===fr)return;
var p=node.previousSibling;if(!p||p.nodeType!==3)return;
var m=/([٠-٩]+)[ \u00a0]?$/.exec(p.nodeValue);if(!m)return;
var before=p.nodeValue.slice(0,m.index);
if(/[٠-٩٫\/×÷+\-−=<>]$/.test(before))return;
var wrap=document.createElement('span');wrap.className='mx-mn';
p.nodeValue=before;node.parentNode.insertBefore(wrap,node);
wrap.appendChild(document.createTextNode(m[1]));wrap.appendChild(node);});
// «هما س = كسر» لا تنكسر بين هما والمعادلة
document.querySelectorAll('.nw').forEach(function(nw){
if(nw.closest(SKIP)||nw.parentElement&&nw.parentElement.classList.contains('kk-huma'))return;
if(!nw.querySelector('.mx-fr,.kkfr'))return;
var p=nw.previousSibling;if(!p||p.nodeType!==3)return;
var m=/(هما|هي|هو)[ \u00a0]$/.exec(p.nodeValue);if(!m)return;
p.nodeValue=p.nodeValue.slice(0,m.index);
var wrap=document.createElement('span');wrap.className='nw kk-huma';
nw.parentNode.insertBefore(wrap,nw);
wrap.appendChild(document.createTextNode(m[1]+' '));wrap.appendChild(nw);});
}finally{busy=false;}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var timer=null;
new MutationObserver(function(){if(busy)return;clearTimeout(timer);timer=setTimeout(run,250);})
.observe(document.documentElement,{childList:true,subtree:true});
})();
/* ===== توحيد شكل الجذر على المرجع المعتمد: √N و ∛N و ³√N ===== */
(function(){
if(window.__kkRadFix)return;window.__kkRadFix=1;
var RE=/([\u221B\u221C]|\u00B3?\u221A)\s*(\([^()]{1,24}\)|[\u0660-\u0669]+(?:[\u066B.][\u0660-\u0669]+)?)/g;
function wrap(node){
var t=node.nodeValue;if(!t||t.indexOf('\u221A')<0)return false;
RE.lastIndex=0;if(!RE.test(t))return false;RE.lastIndex=0;
var frag=document.createDocumentFragment(),last=0,m;
while((m=RE.exec(t))){
if(m.index>last)frag.appendChild(document.createTextNode(t.slice(last,m.index)));
var sign=m[1],num=m[2],el=document.createElement('span');
el.className='kk-rad';
if(sign!=='\u221A'){
var ix=document.createElement('i');ix.className='kk-ix';
ix.textContent=(sign==='\u221B')?'\u0663':(sign==='\u221C'?'\u0664':'\u0663');
el.appendChild(ix);
}
var v=document.createElement('span');v.className='kk-v';v.textContent=num;
el.appendChild(v);frag.appendChild(el);last=m.index+m[0].length;
}
if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));
node.parentNode.replaceChild(frag,node);return true;
}
function run(root){
if(!root)return;
var skip={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,CODE:1,PRE:1};
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
if(!n.nodeValue||n.nodeValue.indexOf('\u221A')<0)return NodeFilter.FILTER_REJECT;
var p=n.parentNode;if(!p)return NodeFilter.FILTER_REJECT;
if(skip[p.nodeName])return NodeFilter.FILTER_REJECT;
if(p.closest&&p.closest('.kk-rad,script,style,textarea,pre,code,.mx-rad'))return NodeFilter.FILTER_REJECT;
return NodeFilter.FILTER_ACCEPT;
}},false);
var nodes=[],n;while((n=w.nextNode()))nodes.push(n);
nodes.forEach(wrap);
}
function go(){try{run(document.body)}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
var t=null;
new MutationObserver(function(){clearTimeout(t);t=setTimeout(go,200)}).observe(document.documentElement,{childList:true,subtree:true});
})();
/* ==== kk-rad-final 2026-12-21: تحويل الجذور النصية إلى الشكل المعتمد ==== */
(function(){
if(window.__kkRadAuto)return;window.__kkRadAuto=1;
var SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,OPTION:1};
function mk(text,ltr,idx){
var s=document.createElement('span');s.className='kkr'+(ltr?' ltr':'');
if(idx){var i=document.createElement('span');i.className='ix';i.textContent=idx;s.appendChild(i);}
var n=document.createElement('span');n.className='num';n.textContent=text;s.appendChild(n);
var d=document.createElement('span');d.className='surd';s.appendChild(d);
return s;
}
function convert(node){
var p=node.parentNode;if(!p||SKIP[p.nodeName])return;
if(p.closest && p.closest('.kkr,.mx-rad,.radp,.kk-rad,.mtroot,math'))return;
var v=node.nodeValue;if(v.indexOf('\u221A')<0 && v.indexOf('\u221B')<0)return;
var re=/([\u221A\u221B])\s*(\([^()]{1,60}\)|[0-9\u0660-\u0669]+(?:[.\u066B][0-9\u0660-\u0669]+)?)/g;
var m,last=0,frag=null;
while((m=re.exec(v))){
if(!frag)frag=document.createDocumentFragment();
if(m.index>last)frag.appendChild(document.createTextNode(v.slice(last,m.index)));
var rad=m[2],ltr=/[0-9]/.test(rad)&&!/[\u0660-\u0669]/.test(rad);
frag.appendChild(mk(rad,ltr,m[1]==='\u221B'?'\u0663':null));
last=re.lastIndex;
}
if(frag){if(last<v.length)frag.appendChild(document.createTextNode(v.slice(last)));p.replaceChild(frag,node);}
}
function scan(root){
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false),n,list=[];
while((n=w.nextNode()))list.push(n);
for(var i=0;i<list.length;i++){try{convert(list[i]);}catch(e){}}
}
function boot(){
scan(document.body);
try{new MutationObserver(function(muts){
muts.forEach(function(m){
if(!m.addedNodes)return;
m.addedNodes.forEach(function(x){if(x.nodeType===1)scan(x);else if(x.nodeType===3)convert(x);});
});
}).observe(document.body,{childList:true,subtree:true});}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();