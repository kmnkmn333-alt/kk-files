/* Oman notation: literal "X^Y" in page text -> small raised Arabic exponent on the left of the base (RTL). textContent is unchanged (the "^" and parens stay inside zero-size spans). Also ASCII minus before Arabic-Indic digit -> U+2212. Idempotent. */
(function(){
if(window.__kkHat)return;window.__kkHat=1;
var st=document.createElement('style');st.textContent='.kk-h0{display:inline-block;width:0;height:0;overflow:hidden;font-size:0;line-height:0;vertical-align:baseline}sup.kk-ex{unicode-bidi:isolate;direction:rtl;font-size:.86em;font-weight:400;position:relative;top:-.5em;line-height:0;vertical-align:baseline}';(document.head||document.documentElement).appendChild(st);
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,TITLE:1,OPTION:1,INPUT:1};
var NOT='#kkcalc,#kkdock,[id^=kd],[class*=kd-],[class*=kkcalc],[contenteditable=true],.kk-h0,sup.kk-ex';
var B='(\\([^()]*\\)|[−\\-]?[٠-٩٫]+|[ء-ي]\\u0640?)';
var E='(\\([^()]*\\)|[−\\-]?[٠-٩٫]+|[ء-ي\\u0640]+)';
var RE=new RegExp(B+'?\\^'+E,'g');
var MI=/(^|[\s=(،,:؛])-(?=[٠-٩])/g;
function h0(t){var s=document.createElement('span');s.className='kk-h0';s.textContent=t;return s}
function nextText(n){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);w.currentNode=n;var x;while(x=w.nextNode()){if(/\S/.test(x.nodeValue.replace(/[\u200e\u200f\u2066-\u2069]/g,'')))return x}return null}
function fix(root){try{
 if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];
 while(n=w.nextNode()){var p=n.parentNode;if(!p||SKIP[p.nodeName])continue;var t=n.nodeValue;if(!t)continue;
  if(t.indexOf('^')<0&&!/-[٠-٩]/.test(t))continue;
  if(p.closest&&p.closest(NOT))continue;L.push(n)}
 L.forEach(function(n){var p=n.parentNode;if(!p)return;var t=n.nodeValue;
  var svg=p.closest&&p.closest('svg');
  if(/-[٠-٩]/.test(t)&&!/\{[^}]*\|/.test(t)&&!(p.closest&&p.closest('button,label,option,[role=button],[class*=opt],[class*=choice],[class*=ans],[onclick]'))){var t2=t.replace(MI,'$1\u2212');if(t2!==t){n.nodeValue=t2;t=t2}}
  if(svg||t.indexOf('^')<0)return;
  var mt=/^([\s\S]*?)\^([\u200e\u200f\u2066-\u2069\s]*)$/.exec(t);
  if(mt&&!new RegExp(RE.source).test(t)){var nx=nextText(n);
   if(nx){var q=/^([\u200e\u200f\u2066-\u2069\s]*)([٠-٩ء-ي\u0640]+)/.exec(nx.nodeValue);
    if(q){var fr=document.createDocumentFragment();if(mt[1])fr.appendChild(document.createTextNode(mt[1]));fr.appendChild(h0('^'));if(mt[2])fr.appendChild(document.createTextNode(mt[2]));p.replaceChild(fr,n);
     var np=nx.parentNode,sp2=document.createElement('sup');sp2.className='kk-ex';sp2.textContent=q[2];var rest=document.createDocumentFragment();if(q[1])rest.appendChild(document.createTextNode(q[1]));rest.appendChild(sp2);if(nx.nodeValue.length>q[0].length)rest.appendChild(document.createTextNode(nx.nodeValue.slice(q[0].length)));np.replaceChild(rest,nx);return}}}
  RE.lastIndex=0;
  var out=document.createDocumentFragment(),i=0,m;RE.lastIndex=0;var any=false;
  while(m=RE.exec(t)){any=true;if(m.index>i)out.appendChild(document.createTextNode(t.slice(i,m.index)));
   if(m[1])out.appendChild(document.createTextNode(m[1]));out.appendChild(h0('^'));
   var e=m[2],sp=document.createElement('sup');sp.className='kk-ex';
   if(e.charAt(0)==='('){sp.appendChild(h0('('));sp.appendChild(document.createTextNode(e.slice(1,-1)));sp.appendChild(h0(')'))}
   else sp.textContent=e;
   out.appendChild(sp);i=m.index+m[0].length}
  if(!any)return;
  if(i<t.length)out.appendChild(document.createTextNode(t.slice(i)));p.replaceChild(out,n)});
}catch(x){}}
var pend=0;function sch(){if(pend)return;pend=1;(window.requestAnimationFrame||setTimeout)(function(){pend=0;fix(document.body)})}
function go(){fix(document.body);try{new MutationObserver(sch).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
window.KKHAT=fix;
})();
