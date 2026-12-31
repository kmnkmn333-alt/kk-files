/*kk-expfix: exponent above-left of base, Arabic MathType*/
(function(){
var UNI={'⁰':'٠','¹':'١','²':'٢','³':'٣','⁴':'٤','⁵':'٥','⁶':'٦','⁷':'٧','⁸':'٨','⁹':'٩','⁻':'−','⁺':'+'};
function conv(s){return s.split('').map(function(c){return UNI[c]||c}).join('')}
function mkPw(baseNode,expText){
var pw=document.createElement('span');pw.className='mx-pw';
if(baseNode)pw.appendChild(baseNode);
var h=document.createElement('span');h.className='mx-h';h.textContent='^';pw.appendChild(h);
var sup=document.createElement('sup');sup.className='mx-sup';sup.textContent=expText;pw.appendChild(sup);
return pw;
}
function baseTail(textNode){
var v=textNode.nodeValue;
var m=v.match(/(سم|كم|م|د|[٠-٩]+(?:[٫,][٠-٩]+)?|[أ-يa-zA-Z]|\)|\])\s*$/);
if(!m)return null;
var base=m[1],idx=v.lastIndexOf(base);
textNode.nodeValue=v.slice(0,idx);
return document.createTextNode(base);
}
function wrapSup(s){
if(s.parentElement&&s.parentElement.tagName==='SUP'){s.replaceWith(document.createTextNode(s.textContent));return;}
if(s.closest('.mx-pw'))return;
var exp=s.textContent;
var prev=s.previousSibling,base=null;
if(prev&&prev.nodeType===3&&prev.nodeValue.trim())base=baseTail(prev);
else if(prev&&prev.nodeType===1&&!(prev.classList&&prev.classList.contains('mx-h')))base=prev;
if(!base){
// base may be previous sibling of parent (e.g. <span>١٠</span><span><sup>٢</sup></span>)
var p=s.parentElement;
if(p&&p.childNodes.length===1&&p.previousSibling){
var pp=p.previousSibling;
if(pp&&pp.nodeType===3&&pp.nodeValue.trim())base=baseTail(pp);
else if(pp&&pp.nodeType===1&&!(pp.classList&&pp.classList.contains('mx-h')))base=pp;
if(base){var pw=mkPw(base,exp);p.replaceWith(pw);return;}
}
s.className='mx-sup';return;
}
var pw=mkPw(base,exp);s.replaceWith(pw);
}
function fixText(root){
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[],t;
while(t=w.nextNode()){
var p=t.parentElement;if(!p)continue;
if(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA'].includes(p.tagName))continue;
if(p.closest('.mx-sup,.mx-h,.nofx'))continue;
if(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]|e\^x|[٠-٩أ-ي]\^/.test(t.nodeValue))nodes.push(t);
}
nodes.forEach(function(node){
if(!node.parentNode)return;
var v=node.nodeValue;
if(node.parentElement&&node.parentElement.closest('svg')){
var re2=/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/g,m2,last2=0,frag2=document.createDocumentFragment();
while(m2=re2.exec(v)){
if(m2.index>last2)frag2.appendChild(document.createTextNode(v.slice(last2,m2.index)));
var ts=document.createElementNS('http://www.w3.org/2000/svg','tspan');
ts.setAttribute('baseline-shift','super');ts.setAttribute('font-size','80%');
ts.textContent=conv(m2[1]);frag2.appendChild(ts);
last2=m2.index+m2[0].length;
}
if(last2<v.length)frag2.appendChild(document.createTextNode(v.slice(last2)));
node.replaceWith(frag2);return;
}
// calculator key e^x -> e with raised x (key label as printed)
if(v.indexOf('e^x')>=0){
var frag=document.createDocumentFragment(),parts=v.split('e^x');
parts.forEach(function(part,i){
if(part)frag.appendChild(document.createTextNode(part));
if(i<parts.length-1){var b=document.createElement('span');b.setAttribute('dir','ltr');b.style.unicodeBidi='isolate';
b.innerHTML='e<sup style="font-size:.75em;line-height:0;vertical-align:super">x</sup>';frag.appendChild(b);}
});
node.replaceWith(frag);return;
}
if(v.indexOf('^')>=0&&/[٠-٩أ-ي]\^/.test(v)){
var reC=/(سم|كم|[٠-٩]+(?:[٫,][٠-٩]+)?|[أ-ي])\^(?:\(([^()]{1,8})\)|(−?[٠-٩]+|[أ-ي]))/g,mC,lastC=0,fragC=document.createDocumentFragment(),chC=false;
while(mC=reC.exec(v)){
if(mC.index>lastC)fragC.appendChild(document.createTextNode(v.slice(lastC,mC.index)));
fragC.appendChild(mkPw(document.createTextNode(mC[1]),mC[2]||mC[3]));
lastC=mC.index+mC[0].length;chC=true;
}
if(chC){if(v.slice(lastC))fragC.appendChild(document.createTextNode(v.slice(lastC)));node.replaceWith(fragC);return;}
}
var re=/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/g,m,last=0,frag=document.createDocumentFragment(),changed=false;
while(m=re.exec(v)){
var before=v.slice(last,m.index);
var bm=before.match(/(سم|كم|م|د|[٠-٩]+(?:[٫,][٠-٩]+)?|[أ-يa-zA-Z]|\)|\])\s*$/);
if(bm){
var base=bm[1],idx=before.lastIndexOf(base);
if(before.slice(0,idx))frag.appendChild(document.createTextNode(before.slice(0,idx)));
frag.appendChild(mkPw(document.createTextNode(base),conv(m[1])));
}else if(before.trim()===''&&frag.childNodes.length===0){
// base in previous sibling: handled after insertion via marker
var marker=document.createElement('span');marker.className='kk-exp-marker';marker.dataset.exp=conv(m[1]);
frag.appendChild(marker);
}else{
if(before)frag.appendChild(document.createTextNode(before));
var sup=document.createElement('sup');sup.className='mx-sup';sup.textContent=conv(m[1]);frag.appendChild(sup);
}
last=m.index+m[0].length;changed=true;
}
if(!changed)return;
if(v.slice(last))frag.appendChild(document.createTextNode(v.slice(last)));
node.replaceWith(frag);
});
// markers: wrap previous sibling as base
root.querySelectorAll('.kk-exp-marker').forEach(function(marker){
var prev=marker.previousSibling,base=null;
if(prev&&prev.nodeType===3&&prev.nodeValue.trim())base=baseTail(prev);
else if(prev&&prev.nodeType===1)base=prev;
if(base)marker.replaceWith(mkPw(base,marker.dataset.exp));
else{var sup=document.createElement('sup');sup.className='mx-sup';sup.textContent=marker.dataset.exp;marker.replaceWith(sup);}
});
}
function sciTerms(){
document.querySelectorAll('.mx-pw').forEach(function(pw){
if(pw.closest('.kk-sci-term'))return;
var sup=pw.querySelector(':scope > sup');if(!sup)return;
var base=[...pw.childNodes].filter(function(n){return n!==sup&&!(n.nodeType===1&&n.classList&&n.classList.contains('mx-h'));}).map(function(n){return n.textContent;}).join('').trim();
if(base!=='١٠')return;
pw.classList.add('kk-sci');
var prev=pw.previousSibling,coeff=null;
if(prev&&prev.nodeType===3){
var m=prev.nodeValue.match(/([٠-٩]+(?:[٫,][٠-٩]+)?)\s*×\s*$/);
if(m){coeff=m[1];prev.nodeValue=prev.nodeValue.slice(0,m.index);}
else if(/^\s*×\s*$/.test(prev.nodeValue)&&prev.previousSibling&&prev.previousSibling.nodeType===1){
var ct=prev.previousSibling.textContent.trim();
if(/^[٠-٩]+(?:[٫,][٠-٩]+)?$/.test(ct)){coeff=ct;prev.previousSibling.remove();prev.nodeValue='';}
}
}
if(!coeff)return;
var term=document.createElement('span');term.className='kk-sci-term';
var c=document.createElement('span');c.textContent=coeff;
var x=document.createElement('span');x.textContent='×';
pw.parentNode.insertBefore(term,pw);
term.appendChild(c);term.appendChild(x);term.appendChild(pw);
});
}
var busy=false;
function run(){
if(busy||!document.body)return;busy=true;
try{
// repair pw with no base (engine race): pull preceding base in, drop duplicate hidden carets
document.querySelectorAll('.mx-pw').forEach(function(pw){
var sup=pw.querySelector(':scope > sup');if(!sup)return;
var hasBase=[...pw.childNodes].some(function(n){return n!==sup&&!(n.nodeType===1&&n.classList&&n.classList.contains('mx-h'))&&n.textContent.trim();});
if(hasBase)return;
var prev=pw.previousSibling,base=null;
if(prev&&prev.nodeType===3&&prev.nodeValue.trim())base=baseTail(prev);
else if(prev&&prev.nodeType===1&&!(prev.classList&&prev.classList.contains('mx-h')))base=prev;
if(base)pw.insertBefore(base,pw.firstChild);
var hs=pw.querySelectorAll(':scope > .mx-h');
hs.forEach(function(h,i){if(i>0)h.remove();});
});
document.querySelectorAll('sup.kk-ex,sup.mx-sup,sup.ex,sup.np,sup[class="mx−sup"]').forEach(wrapSup);
fixText(document.body);
sciTerms();
}finally{busy=false;}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setTimeout(run,60);setTimeout(run,350);
var timer=null;
new MutationObserver(function(){if(busy)return;clearTimeout(timer);timer=setTimeout(run,120);})
.observe(document.documentElement,{childList:true,subtree:true});
})();