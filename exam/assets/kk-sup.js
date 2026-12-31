/* Oman notation: every exponent = small, Arabic-Indic digits, left of base (RTL). Converts ²³... and Latin digits inside <sup>. Idempotent. */
(function(){
if(window.__kkSup)return;window.__kkSup=1;
var M={'⁰':'٠','¹':'١','²':'٢','³':'٣','⁴':'٤','⁵':'٥','⁶':'٦','⁷':'٧','⁸':'٨','⁹':'٩','⁻':'−','⁺':'+','\u00b2':'٢','\u00b3':'٣','\u00b9':'١'};
var RE=/[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹\u00b2\u00b3\u00b9]+/g,TEST=/[⁰¹²³⁴⁵⁶⁷⁸⁹\u00b2\u00b3\u00b9]/;
var st=document.createElement('style');st.textContent='span.mx-pw{direction:rtl;unicode-bidi:isolate;display:inline-block;white-space:nowrap}sup.kk-ex,.kk-ex{unicode-bidi:isolate;direction:rtl;font-size:.86em;font-weight:600;position:relative;top:-.5em;line-height:0;vertical-align:baseline}sup{unicode-bidi:isolate;direction:rtl}';(document.head||document.documentElement).appendChild(st);
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,TITLE:1,OPTION:1,INPUT:1,CODE:0};
var NOT='#kkcalc,#kkdock,[id^=kd],[class*=kd-],[class*=kkcalc],[contenteditable=true]';
function cv(s){return s.replace(/[⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹\u00b2\u00b3\u00b9]/g,function(c){return M[c]||c})}
function dg(s){return s.replace(/[0-9]/g,function(c){return String.fromCharCode(0x660+ +c)}).replace(/-/g,'−')}
function fix(root){
try{
if(!root||root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];
while(n=w.nextNode()){var p=n.parentNode;if(!p||SKIP[p.nodeName])continue;
var t=n.nodeValue;if(!t)continue;
if(p.nodeName==='SUP'||p.closest&&p.closest('sup')){if(/[0-9]/.test(t)&&!(p.closest&&p.closest(NOT)))L.push(n);continue}
if(TEST.test(t)&&!(p.closest&&p.closest(NOT)))L.push(n)}
L.forEach(function(n){var p=n.parentNode;if(!p)return;var t=n.nodeValue;
if(p.closest&&p.closest('sup')){n.nodeValue=dg(t);return}
var svg=p.closest&&p.closest('svg'),out=document.createDocumentFragment(),i=0,m;RE.lastIndex=0;
while(m=RE.exec(t)){if(m.index>i)out.appendChild(document.createTextNode(t.slice(i,m.index)));
var e;if(svg){e=document.createElementNS('http://www.w3.org/2000/svg','tspan');e.setAttribute('baseline-shift','super');e.setAttribute('font-size','88%');e.setAttribute('font-weight 700')}
else{e=document.createElement('sup');e.className='kk-ex'}
e.textContent=cv(m[0]);out.appendChild(e);i=m.index+m[0].length}
if(i<t.length)out.appendChild(document.createTextNode(t.slice(i)));p.replaceChild(out,n)});
}catch(x){}
}
function wrapSup(root){try{root.querySelectorAll('sup.kk-ex,sup.mx-sup').forEach(function(s){if(s.closest('.mx-pw,svg'))return;var p=s.previousSibling;if(!p)return;var w=document.createElement('span');w.className='mx-pw';if(p.nodeType===3){var m=p.nodeValue.match(/([٠-٩]+(?:[٫,][٠-٩]+)?(?:جتا|جا|ظتا|ظا|[أ-ي])?|جتا|جا|ظتا|ظا|[أ-يa-zA-Z]|\))$/);if(!m)return;p.nodeValue=p.nodeValue.slice(0,-m[1].length);w.textContent=m[1]}else if(p.nodeType===1&&!(p.classList&&p.classList.contains('mx-h'))){w.appendChild(p)}else return;s.parentNode.insertBefore(w,s);w.appendChild(s)})}catch(x){}}/*kk-exp-left*/
var pend=0;function sch(){if(pend)return;pend=1;(window.requestAnimationFrame||setTimeout)(function(){pend=0;fix(document.body);wrapSup(document.body)})}
function go(){fix(document.body);wrapSup(document.body);try{new MutationObserver(sch).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
window.KKSUP=fix;
})();