/* kk-dl: real download + print for PDF links.
   Android Chrome ignores <a download> for application/pdf and opens the viewer instead.
   This fetches the file and saves it through a blob URL (same origin, no CORS), and adds
   a print button next to every download link. */
(function(){
if(window.__kkdl)return;
window.__kkdl = 1;
function nameOf(a){
var n = a.getAttribute('download');
if(n)return n;
var u = a.href.split('#')[0].split('?')[0];
return decodeURIComponent(u.substring(u.lastIndexOf('/')+ 1))|| 'file.pdf';
}
function isPdf(a){
return /\.pdf($|[?#])/i.test(a.href)|| /pdf/i.test(nameOf(a));
}
function save(a){
var url = a.href,name = nameOf(a);
fetch(url,{credentials:'same-origin'})
.then(function(r){
if(!r.ok)throw new Error('http ' + r.status);
return r.blob();
})
.then(function(b){
var u = URL.createObjectURL(b);
var t = document.createElement('a');
t.href = u;t.download = name;t.rel = 'noopener';
t.style.cssText = 'position:fixed;left:-9999px;top:0';
document.body.appendChild(t);
t.click();
setTimeout(function(){URL.revokeObjectURL(u);if(t.parentNode)t.parentNode.removeChild(t);},6000);
})
.catch(function(){window.open(url,'_blank','noopener');});
}
function printPdf(a){
var url = a.href;
var android = /Android/i.test(navigator.userAgent);
var f = document.createElement('iframe');
f.setAttribute('aria-hidden','true');
f.style.cssText = 'position:fixed;width:0;height:0;border:0;opacity:0;left:-9999px;top:0';
var done = false;
function fallback(){
if(done)return;
done = true;
window.open(url,'_blank','noopener');
}
f.onload = function(){
if(android){fallback();return;}
try{
f.contentWindow.focus();
f.contentWindow.print();
done = true;
}catch(e){fallback();}
};
f.onerror = fallback;
f.src = url;
document.body.appendChild(f);
setTimeout(function(){if(f.parentNode)f.parentNode.removeChild(f);},90000);
}
function decorate(a){
if(a.getAttribute('data-kdl'))return;
a.setAttribute('data-kdl','1');
if(!/^(https?:)?\/\//.test(a.getAttribute('href')|| '')&&(a.getAttribute('href')|| '').indexOf('/library/view.html')=== 0)return;
a.addEventListener('click',function(ev){
ev.preventDefault();
save(a);
});
if(!isPdf(a))return;
var p = document.createElement('a');
p.href = '#';
p.className = a.className;
p.style.cssText = a.style.cssText;
p.setAttribute('role','button');
p.setAttribute('data-kkprint','1');
p.textContent = '🖨 طباعة';
p.addEventListener('click',function(ev){
ev.preventDefault();
printPdf(a);
});
if(a.parentNode)a.parentNode.insertBefore(p,a.nextSibling);
}
function scan(root){
var list =(root || document).querySelectorAll('a[download]');
for(var i = 0;i < list.length;i++)decorate(list[i]);
}
function start(){
scan(document);
try{
new MutationObserver(function(muts){
for(var i = 0;i < muts.length;i++){
var added = muts[i].addedNodes;
for(var j = 0;j < added.length;j++){
var n = added[j];
if(n.nodeType !== 1)continue;
if(n.tagName === 'A' && n.hasAttribute('download'))decorate(n);
else if(n.querySelectorAll)scan(n);
}
}
}).observe(document.body,{childList:true,subtree:true});
}catch(e){}
}
if(document.readyState === 'loading')document.addEventListener('DOMContentLoaded',start);
else start();
})();