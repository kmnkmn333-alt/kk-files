/* ===== الترميز الرياضي المشرقي كما في كتاب الوزارة: الجذر بالشكل العربي المعكوس، الإشارة السالبة على يمين العدد، الأس فوق يسار الأساس، الكسور بسط فوق مقام ===== */
(function(){
const st=document.createElement('style');
st.textContent=`
.pn{direction:ltr;display:inline-block}.mx-sup.rd{font-size:.85em;vertical-align:.45em;line-height:0;margin-inline-start:1px}@media screen and (max-width:600px){.sm-lh{flex-wrap:wrap!important;row-gap:6px}.sm-lt{flex:1 1 calc(100% - 56px)!important;min-width:0}.sm-qrw{margin-right:auto!important;margin-left:0!important}}.radp{position:relative;display:inline-block;line-height:1;direction:ltr;margin-right:.6em;vertical-align:baseline}.radp .rt{display:inline-block;line-height:1;padding:.12em .30em 0 .05em;border-top:.08em solid currentColor}.radp svg{position:absolute;right:-.34em;top:0;width:.34em;height:.9em;max-width:none;overflow:visible}.radp .ix{position:absolute;font-size:.58em;right:-.50em;top:-.42em;z-index:2;line-height:1}.mx-rad{display:inline-flex;direction:rtl;align-items:flex-end;vertical-align:baseline;line-height:1.15;margin:0 .1em}
.mx-sg{display:inline-block;transform:scaleX(-1);font-size:1.18em;line-height:1;margin-left:-.05em;font-weight:400}
.mx-rb{border-top:.075em solid currentColor;padding:.08em .22em 0 .06em;display:inline-block;direction:rtl}
.mx-ix{font-size:.62em;align-self:flex-start;margin-left:-.1em;margin-right:.05em;line-height:1}
.mx-mn{display:inline-flex;direction:ltr;align-items:center;white-space:nowrap;vertical-align:middle}.mx-mn .mx-fr{margin:0 0 0 .15em}.mx-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.25;margin:0 .15em;direction:rtl}
.mx-fr>span:first-child{padding:0 .2em .02em;border-bottom:.075em solid currentColor}
.mx-fr>span:last-child{padding:.02em .2em 0}
.mx-h{font-size:0;position:absolute;width:0;overflow:hidden}
.kk-prop{display:inline-block;transform:scaleX(-1)}.nw{white-space:nowrap;direction:rtl;}.nw.nwr{direction:inherit;}.kpc{direction:rtl;white-space:nowrap;display:inline-block}
span.mx-pw{direction:rtl;unicode-bidi:isolate;display:inline-block;white-space:nowrap}.mx-pw.mx-pa{direction:rtl;unicode-bidi:isolate;display:inline-block}.mx-sb{font-size:.72em;line-height:0;vertical-align:sub;font-weight:800}sup.mx-sup{font-size:.8em;line-height:0;vertical-align:super;margin:0 .04em}.mx-rad{margin:0 .2em;line-height:1.2;align-items:stretch}.mx-rb{padding:.26em .25em 0 .1em;border-top-width:.08em;line-height:1.2}.mx-sg{font-size:1.55em;line-height:.85;margin-left:-.12em;align-self:flex-end;position:relative;top:.06em}.mx-sup{font-size:.95em!important;line-height:0!important;vertical-align:baseline!important;position:relative;top:-.35em;margin:0 .1em!important;font-weight:800!important;font-family:Tahoma,Arial,sans-serif!important}.mx-rb{padding-top:.5em!important}/*kk-exp*/
/*kk-naskh: خط النسخ المعتمد للأرقام والنص الرياضي — وزن معتدل 600 وحجم أكبر سنة، دون تغيير التنسيق*/
@font-face{font-family:'Noto Naskh Arabic';src:url(/fonts/naskh-sb.woff2) format('woff2');font-weight:600;font-display:swap}
@font-face{font-family:'Tajawal';src:url(/fonts/naskh-sb.woff2) format('woff2');font-weight:100 900;unicode-range:U+0660-0669,U+066B,U+066C;size-adjust:124%}
@font-face{font-family:'Tahoma';src:url(/fonts/naskh-sb.woff2) format('woff2');font-weight:100 900;unicode-range:U+0660-0669,U+066B,U+066C;size-adjust:124%}
@font-face{font-family:'Arial';src:url(/fonts/naskh-sb.woff2) format('woff2');font-weight:100 900;unicode-range:U+0660-0669,U+066B,U+066C;size-adjust:124%}
.sm-qt,.sm-o,.qt,.opt,.ans,.why,.ix-fb{font-family:'Noto Naskh Arabic',Tajawal,Tahoma,sans-serif!important;font-weight:600!important}
.sm-qt{font-size:22px!important;line-height:1.8!important}
.sm-o{font-size:20.5px!important;line-height:1.65!important}
.mx-fr,.mx-rad,.mx-mn,.limx,.nf,.kc-fr{font-family:'Noto Naskh Arabic',Tajawal,Tahoma,sans-serif!important;font-weight:600!important;font-size:1.18em}
.mx-fr .mx-fr,.mx-rad .mx-fr,.mx-fr .mx-rad{font-size:1em}
sup.mx-sup,.mx-sup{font-family:'Noto Naskh Arabic',Tahoma,sans-serif!important;font-weight:600!important}
.mx-rad .rsv path{stroke-width:1.45!important}
.qt{font-size:21px!important;line-height:1.8!important}
.ans,.why{font-size:20px!important;line-height:1.75!important}
.ix-fb{font-size:17px!important}
@media(max-width:600px){.opt{font-size:23px!important;line-height:1.6!important}}
@media print{.sm-qt,.qt{font-size:15pt!important}.sm-o,.opt,.ans,.why{font-size:14pt!important}}
.klim{display:inline-flex!important;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.08;margin:0 .14em;direction:rtl;unicode-bidi:isolate}.klim .klw{display:block;font-size:1.3em;line-height:1.1;white-space:nowrap}.klim .kls{display:block;font-size:.85em!important;line-height:1.15;white-space:nowrap}
`;document.head.appendChild(st);
const D='٠-٩',NUM='['+D+']+(?:٫['+D+']+)?',ATOM='(?:\\((?:[^()]|\\([^()]*\\)){1,60}\\)|'+NUM+'|[أ-ي]|[a-zA-Z]|π)';
const reRad=new RegExp('([³⁴]√|[∛∜]|√)(\uE000?)('+ATOM+')(\uE001?)','g');
const rePow=new RegExp('('+NUM+'|[أ-يa-zA-Z]|\\))\\^(\\(−?[^()]{1,8}\\)|−?'+NUM+'|[أ-يa-z])','g');
const FN='(?:−?['+D+']+[أ-ي]?|−?[أ-ي]|؟)';const reFr=new RegExp('(?<![٠-٩٫/؟أ-يa-z])('+FN+')/('+FN+')(?![٠-٩/؟أ-يa-z])','g');
/*kk-slash*/const ON='(?:\\((?:[^()]|\\([^()]*\\)){1,60}\\)|−?['+D+']+(?:٫['+D+']+)?[أ-ي]?|−?[أ-ي]|؟|□)';const EXS='(?:\\^(?:\\([^()]{1,8}\\)|−?[٠-٩]+|[أ-ي]))?';const reFr2=new RegExp('(?<![٠-٩٫/؟أ-يa-z|}{^])(?<!\\^[\uE000\uE001]?\\()(?<!\\^[\uE000\uE001]?\\(−)('+ON+EXS+')/('+ON+EXS+')(?![٠-٩٫/؟أ-يa-z{|□])','g');
const slashPre=h=>h.replace(reFr2,(m,a,b,off,str)=>{const L=/^−?[أ-ي]$/;if(L.test(a)&&L.test(b)&&!/[=+−×÷]\s*[\u2067\u200f]?\s*$/.test(str.slice(Math.max(0,off-6),off)))return m;const u=s=>s.replace(/^\(((?:[^()]|\([^()]*\))+)\)$/,'$1');return '{'+u(a)+'|'+u(b)+'}'});
const reNeg=new RegExp('(^|[\\s(،:؛\uE000])−('+NUM+')(?![٠-٩])','g');
const x=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const TR='(?:جتا|جا|ظتا|ظا|قتا|قا)';const Lt='[أبجدسصعنمكلفقرطثحزه]\u0640?(?![أ-ي])',NU='[٠-٩]+(?:٫[٠-٩]+)?';
const reRun=new RegExp('(?:\\{[^{}]*\\}|[√∛∜]?(?:'+NU+'|\\([^()]*\\)|(?:π|(?<![أ-ي])'+TR+'(?![أ-ي])|(?<![أ-ي])'+Lt+'))(?:\\^−?(?:'+NU+'|(?:π|(?<![أ-ي])'+TR+'(?![أ-ي])|(?<![أ-ي])'+Lt+')))?|[()+−×÷=<>≤≥∝≠≈/])(?:[ ]?(?:\\{[^{}]*\\}|[√∛∜]?(?:'+NU+'|\\([^()]*\\)|(?:π|(?<![أ-ي])'+TR+'(?![أ-ي])|(?<![أ-ي])'+Lt+'))(?:\\^−?(?:'+NU+'|(?:π|(?<![أ-ي])'+TR+'(?![أ-ي])|(?<![أ-ي])'+Lt+')))?|[()+−×÷=<>≤≥∝≠≈/]))+','g');
const nwrap=h=>h.replace(reRun,m=>/[=+−×÷<>≤≥^/]/.test(m)&&m.length>2?'\uE000'+m+'\uE001':m);
function conv(s,ltr){
let h=x(s).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
h=h.replace(/([٠-٩أ-يa-zA-Z)])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(m,b,e)=>b+'^'+e.replace(/./g,c=>'٠١٢٣٤٥٦٧٨٩'['⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)]));/*kk-prop*/
/*kk-rtl2*/
h=h.replace(/\u2067([^\u2069]*)\u2069/g,m=>'\uE000'+m+'\uE001');
h=h;const LIM=[];h=h.replace(/نهـ*ا\s+س\s*←\s*(−?(?:[٠-٩]+|∞|[أ-ي]))/g,(m,a)=>'\uE020'+(LIM.push(a)-1)+'\uE021');h=h.replace(/³√/g,'∛').replace(/⁴√/g,'∜');h=slashPre(h);h=nwrap(h);
h=h.replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(m0,n,d)=>`<span class="mx-fr"><span>${n}<span class="mx-h">/</span></span><span>${d}</span></span>`);
h=h.replace(/([٠-٩أ-يa-zA-Z])(\uE001?)\^(\uE000?)\(<span class="mx-fr"><span>([^<]*)<span class="mx-h">\/<\/span><\/span><span>([^<]*)<\/span><\/span>\)/g,(m,b,c1,o,n,d)=>`<span class="mx-pw${/^[\u0621-\u064a]$/.test(b)?' mx-pa':''}">${b}<span class="mx-h">^</span><sup class="mx-sup mx-fe"><span class="mx-fr"><span>${n}</span><span>${d}</span></span></sup></span>`+c1+o);/*kk-fe*/
const kkRad=(ix,a)=>{const n=a.length,W=58+31*n;return '<svg viewBox="0 0 '+W+' 100" style="height:1.61em;width:auto;vertical-align:-.36em;margin:0 .18em;overflow:visible" aria-label="جذر">'+'<path d="M5 16 L'+(W-48)+' 16 L'+(W-30)+' 90 L'+(W-14)+' 38 L'+(W-2)+' 56" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>'+(ix?'<text x="'+(W-4)+'" y="44" font-size="34" font-weight="600" text-anchor="middle" fill="currentColor" style="font-family:inherit">'+ix.replace(/[٠-٩]/g,c=>'&#'+c.charCodeAt(0)+';')+'</text>':'')+'<text x="'+((W-43)/2)+'" y="78" font-size="62" font-weight="600" text-anchor="middle" fill="currentColor" style="font-family:inherit">'+a.replace(/[٠-٩]/g,c=>'&#'+c.charCodeAt(0)+';')+'</text></svg>'};h=h.replace(reRad,(m,r,s0,a,e0)=>{const ix=(r==='∛'||r==='³√')?'٣':(r==='∜'||r==='⁴√')?'٤':'';a=a.replace(/^\((.*)\)$/,'$1');a=a.replace(/[\u200e\u200f\u2066-\u2069]/g,'');const R=/^[٠-٩]+$/.test(a)||/^[أ-ي]$/.test(a)?kkRad(ix,a):`<span class="radp">${ix?'<span class="ix">'+ix+'</span>':''}<span class="rt">${a}</span><svg viewBox="0 0 60 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 L23 150 L43 45 L58 81" fill="none" stroke="currentColor" stroke-width="11" stroke-linejoin="round" stroke-linecap="butt"/></svg></span>`;return s0&&e0?R:s0?R+s0:R+e0});
h=h.replace(/\)\uE001\^(−?[٠-٩]+)/g,')^$1\uE001');
h=h.replace(/([٠-٩أ-يa-zA-Z)])(\uE001?)\^(\uE000?)\(([^()]{1,8})\)(\uE001?)/g,(m,b,c1,o,e,c2)=>{return `<span class="mx-pw${/^[\u0621-\u064a]$/.test(b)?' mx-pa':''}">${b}<span class="mx-h">^</span>`+'<sup class="mx-sup">'+e+'</sup></span>'+c1+((o&&c2)?'':(o+c2))});/*kk-pexp*/
h=h.replace(rePow,(m,b,e)=>`<span class="mx-pw${/^[\u0621-\u064a]$/.test(b)?' mx-pa':''}">${b}<span class="mx-h">^</span><sup class="mx-sup">${e}</sup></span>`);
h=h.replace(/_(\([^{()]{1,4}\)|[٠-٩]+|[أ-ي])/g,'<sub class="mx-sb">$1</sub>');
h=h.replace(reFr,(m,n,d)=>`<span class="mx-fr"><span>${n}<span class="mx-h">/</span></span><span>${d}</span></span>`);
h=h.replace(/(?<![٠-٩٫\/])(−?[٠-٩]+)([ \u00a0]?)(<span class="mx-fr"><span>[^<]*<span class="mx-h">\/<\/span><\/span><span>[^<]*<\/span><\/span>)/g,(m0,w,sp,f)=>`<span class="mx-mn">${w}${f}</span>`);
if(!ltr)h=h.replace(/([٠-٩]+(?:٫[٠-٩]+)?)π/g,'<span class="pq"><span class="pn">$1</span><span class="pp">π</span></span>');
/*kk-rtl*/
h=h.split(/(<[^>]*>)/).map(p=>p[0]==='<'?p:p.replace(/([٠-٩]+(?:٫[٠-٩]+)?)٪/g,'<span class="kpc">$1٪</span>')).join('');/*kk-bidi*/
h=h.replace(/\uE000([\s\S]*?)\uE001/g,(m,c)=>{if(/[أ-ي]{2}/.test(c.replace(/<[^>]*>/g,'').replace(/(?<![أ-ي])(?:جتا|جا|ظتا|ظا|قتا|قا|جـ)(?![أ-ي])/g,'')))return '\uE002'+c+'\uE001';return '\uE000'+c.split(/(<[^>]*>)/).map(p=>p[0]==='<'?p:p.replace(/[\u2066\u2067\u2069]/g,'').replace(/([()+−×÷=≤≥∝≠≈→°])/g,'$1').replace(/(?<![أ-ي\u0640])([أ-ي])(?![أ-ي])/g,'$1').replace(/([٠-٩]+(?:[٫,][٠-٩]+)?)(<sup[^>]*>[\s\S]*?<\/sup>)?/g,'$1$2')).join('')+'\uE001'});
h=h.split(/(<[^>]*>)/).map(p=>p[0]==='<'?p:p.replace(/[Σ∑]/g,m=>'<span class="ksg">'+m+'</span>')).join('');
h=h.split(/(<[^>]*>)/).map(p=>p[0]==='<'?p:p.replace(/نهـ*ا\s+س\s*←\s*(−?(?:[٠-٩]+|∞|[أ-ي]))/g,'<span class="klim"><span class="klw">نهــــا</span><span class="kls">س ← $1</span></span>').replace(/\((س|ص|−?[٠-٩]+)\s*،\s*(س|ص|−?[٠-٩]+)\)/g,(m,a,b)=>{const n=v=>v[0]==='−'?'<span style="display:inline-block;direction:ltr;unicode-bidi:isolate">'+v.slice(1)+'−</span>':v;return '<span style="display:inline-block;direction:rtl;unicode-bidi:isolate">('+n(a)+'، '+n(b)+')</span>'}).replace(/(^|[\s(،:=+×÷\uE000])−(<span class="mx-fr">)/g,'$1<span style="display:inline-block;direction:ltr;unicode-bidi:isolate">$2−</span>').replace(/(^|[\s(،:=+×÷\uE000])−([٠-٩]+(?:[٫,][٠-٩]+)?|∞|[سصع])(?![٠-٩])/g,'$1<span style="display:inline-block;direction:ltr;unicode-bidi:isolate">$2−</span>')).join('');h=h.replace(/\uE020([0-9]+)\uE021/g,(m,i)=>'<span class="klim"><span class="klw">نهــــا</span><span class="kls">س ← '+LIM[+i]+'</span></span>');return h.replace(/\uE000/g,'<span class="nw">').replace(/\uE002/g,'<span class="nw nwr">').replace(/\uE001/g,'</span>').replace(/∝/g,'<span class="kk-prop">∝</span>')}
const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','NOSCRIPT','CODE','PRE','SELECT']);
const test=/π|Σ|∑|[\u2067√∛∜³⁴{]|[⁰¹²³⁴⁵⁶⁷⁸⁹]|∝|[٠-٩]٪|∝|[٠-٩] ?[=+×÷]|[=+×÷] ?[٠-٩]|\^|[٠-٩]+\/[٠-٩]|\)\/|\/\(|؟\/|\/؟|□\/|\/□|[٠-٩]\/[أ-ي]|[=+−×÷] ?[أ-ي]\/[أ-ي]|−|[0-9]|[٠-٩]π|[٠-٩]٫[٠-٩]/;
const PRE=/\(\s*−?[٠-٩]+(?:٫[٠-٩]+)?\s*[،,]\s*−?[٠-٩]+(?:٫[٠-٩]+)?\s*\)/g;
const wrapPairs=s=>s.replace(PRE,(m,off)=>{const b=s.slice(0,off);const o=(b.match(/\u2067/g)||[]).length,c=(b.match(/\u2069/g)||[]).length;return o>c?m:'\u2067'+m+'\u2069'});/*kk-pair*/
function walk(root){
if(!root||root.nodeType!==1&&root.nodeType!==11)return;
const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){const p=n.parentNode;if(!p||p.nodeType!==1)return 2;if(SKIP.has(p.tagName)||p.closest('.radp,.mx-rad,.mx-fr,.mx-sup,.mx-h,.nw,svg,.nofx,#out,.kpi,.ksg'))return 2;return(test.test(n.nodeValue)||new RegExp(PRE.source).test(n.nodeValue))?1:2}});
const L=[];let n;while(n=w.nextNode())L.push(n);
for(const t of L){
const p=t.parentNode;const ltr=!!p.closest('[dir=ltr],[style*="direction:ltr"],[style*="direction: ltr"]');
const s=ltr?t.nodeValue:wrapPairs(t.nodeValue);const h=conv(s,ltr);const plain=x(s);
if(h===plain)continue;
const sp=document.createElement('span');sp.className='mx';sp.innerHTML=h;t.replaceWith(sp)}
/* أرقام محاور SVG: العدد ثم الإشارة */
if(root.querySelectorAll)root.querySelectorAll('svg text').forEach(t=>{if(t.dataset.mx)return;const v=t.textContent;if(/^−[٠-٩]+(?:٫[٠-٩]+)?$/.test(v)){t.textContent=v.slice(1)+'−'}t.dataset.mx=1})}
const fixSup=root=>{if(!root.querySelectorAll)return;root.querySelectorAll('sup.mx-sup,sup.kk-ex').forEach(s=>{if(s.closest('.mx-pw,svg'))return;let p=s.previousSibling;if(!p)return;const w=document.createElement('span');w.className='mx-pw';if(p.nodeType===3){const m=p.nodeValue.match(/([٠-٩]+(?:[٫,][٠-٩]+)?(?:جتا|جا|ظتا|ظا|[أ-ي])?|جتا|جا|ظتا|ظا|[أ-يa-zA-Z]|\))$/);if(!m)return;p.nodeValue=p.nodeValue.slice(0,-m[1].length);w.textContent=m[1]}else if(p.nodeType===1&&!(p.classList&&p.classList.contains('mx-h'))){w.appendChild(p)}else return;s.parentNode.insertBefore(w,s);w.appendChild(s)})};/*kk-exp-left*/
const fit=()=>{try{document.querySelectorAll('#app .nw').forEach(e=>{if(e.dataset.rx)return;const r=e.getBoundingClientRect();if(r.width&&(r.left<0||r.right>innerWidth+1)){e.style.whiteSpace='normal';e.dataset.rx='1'}})}catch(_){}document.querySelectorAll('.opt,.sm-ans .nw,.chip,.sm-o>span,.sm-ans').forEach(b=>{if(b.dataset.fit==='1'&&b.clientWidth)return;if(!b.clientWidth)return;b.style.setProperty('transition','none','important');let fs=parseFloat(getComputedStyle(b).fontSize);let n=0;while(b.scrollWidth>b.clientWidth+1&&fs>9&&n++<40){fs-=1;b.style.setProperty('font-size',fs+'px','important')}b.dataset.fit='1'})};
let busy=false;
const run=()=>{if(busy)return;busy=true;try{walk(document.body);fixSup(document.body);fit()}finally{busy=false}};
let tm=0;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(run,30)}).observe(document.body,{childList:true,subtree:true,characterData:false});
window.MXrun=run;
})();