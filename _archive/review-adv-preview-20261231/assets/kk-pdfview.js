/* kk-pdfview: route every PDF link through the in-platform viewer (WebView-safe) */
(function(){
if(window.__kkPDFV)return;window.__kkPDFV=1;
var VIEW='/library/view.html';
var BUILD='20261224krasa';/* نسخة العارض: بتتغير مع كل تعديل عشان نسخة قديمة متخزنة على الموبايل ما تشتغلش */
var OWN={'khaled-math-exams.surge.sh':1};/* hosts that serve the viewer themselves */
function abs(h){try{return new URL(h,location.href).href}catch(e){return null}}
function label(a){
var n=a.parentNode,h=0;
while(n&&n.nodeType===1&&h<5){
var c=n.querySelector&&n.querySelector('b,h3,h4,.ttl,.title,.name,.cap');
if(c&&!c.contains(a)){var s=(c.textContent||'').replace(/\s+/g,' ').trim();if(s&&s.length<120)return s}
n=n.parentNode;h++;
}
var d=(a.getAttribute('download')||'').trim();if(d)return d.replace(/\.pdf$/i,'');
try{var u=new URL(a.href,location.href);return decodeURIComponent(u.pathname.split('/').pop()).replace(/\.pdf$/i,'')}catch(e){return ''}
}
function go(href,a){var u=abs(href);if(!u)return false;
if(/\/library\/view\.html/.test(u))return false;/* already the viewer: never wrap twice */
if(!/\.pdf($|[?#])/i.test(u))return false;
try{var kx=new URL(u);if(kx.host==='khaled-math-backup.pages.dev'&&kx.pathname.indexOf('/krasa/')===0)return false}catch(e){}
var base='';
try{var x=new URL(u);if(x.origin!==location.origin&&OWN[x.host])base=x.origin}catch(e){}
var im=(window.TH&&window.TH[u])||'';
location.href=base+VIEW+'?f='+encodeURIComponent(u)+'&t='+encodeURIComponent(label(a))+(im?('&i='+encodeURIComponent(im)):'')+'&v='+BUILD;return true}
document.addEventListener('click',function(e){
var n=e.target;while(n&&n.nodeType!==1)n=n.parentNode;if(!n)return;
var a=n.closest?n.closest('a'):null;if(!a)return;
if(a.hasAttribute('download'))return;
var href=a.getAttribute('href');if(!href)return;
if(go(href,a)){e.preventDefault();e.stopPropagation()}
},true);
document.addEventListener('auxclick',function(e){
if(e.button!==1)return;var n=e.target;while(n&&n.nodeType!==1)n=n.parentNode;if(!n)return;
var a=n.closest?n.closest('a'):null;if(!a||a.hasAttribute('download'))return;
var href=a.getAttribute('href');if(href&&go(href,a)){e.preventDefault();e.stopPropagation()}
},true);
})();