/* Oman rule: in number+ط expressions, ط is on the LEFT and the number on the RIGHT. Wraps (number)ط in an RTL isolate so the number sits right; textContent unchanged. Idempotent. */
(function(){
if(window.__kkPi)return;window.__kkPi=1;
var RE=/([٠-٩0-9]+(?:[٫.][٠-٩0-9]+)?)π/g,TEST=/[٠-٩0-9]π/;
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,TITLE:1,OPTION:1,INPUT:1};
var NOT='#kkcalc,#kkdock,[id^=kd],[class*=kd-],[class*=kkcalc],[contenteditable=true],.kk-pi';
function fix(root){try{
if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,L=[];
while(n=w.nextNode()){var p=n.parentNode;if(!p||SKIP[p.nodeName])continue;if(!TEST.test(n.nodeValue))continue;if(/\{[^{}]*\|[^{}]*\}/.test(n.nodeValue))continue;if(p.closest&&p.closest(NOT))continue;L.push(n)}
L.forEach(function(n){var p=n.parentNode;if(!p)return;var t=n.nodeValue,svg=p.closest&&p.closest('svg'),out=document.createDocumentFragment(),i=0,m;RE.lastIndex=0;
while(m=RE.exec(t)){if(m.index>i)out.appendChild(document.createTextNode(t.slice(i,m.index)));
if(svg){var ts=document.createElementNS('http://www.w3.org/2000/svg','tspan');ts.setAttribute('direction','rtl');ts.setAttribute('unicode-bidi','isolate');ts.setAttribute('class','kk-pi');ts.appendChild(document.createTextNode('\u2067'+'\u2066'+m[1]+'\u2069'+'ط'+'\u2069'));out.appendChild(ts)}
else{var o=document.createElement('span');o.className='kk-pi';o.style.cssText='unicode-bidi:isolate;direction:rtl;white-space:nowrap';var a=document.createElement('span');a.style.cssText='unicode-bidi:isolate;direction:ltr';a.textContent=m[1];o.appendChild(a);o.appendChild(document.createTextNode('ط'));out.appendChild(o)}
i=m.index+m[0].length}
if(i<t.length)out.appendChild(document.createTextNode(t.slice(i)));p.replaceChild(out,n)})
}catch(x){}}
var pend=0;function sch(){if(pend)return;pend=1;(window.requestAnimationFrame||setTimeout)(function(){pend=0;fix(document.body)})}
function go(){fix(document.body);try{new MutationObserver(sch).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
window.KKPI=fix;
})();