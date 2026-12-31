(function(){
 var fixedSel='#kk-fb,#kkfb-btn,#kkcalc,#kk-pen,#kk-fs,#kk-wa,#kkfb-box,.kk-fab';
 function isFixed(e){var n=e;while(n&&n!==document.body){if(getComputedStyle(n).position==='fixed')return true;n=n.parentElement}return false}
 var els=[].slice.call(document.querySelectorAll('a,button,[onclick],[role=button],input,label,summary'));
 var covered=[],dead=[],seen={};
 for(var i=0;i<els.length;i++){var e=els[i];
  if(e.closest(fixedSel))continue;
  var href=e.getAttribute('href');
  if(e.tagName==='A'&&(href==='#'||href===''||href==='javascript:void(0)')&&!e.getAttribute('onclick')&&!e.getAttribute('data-kk-fixed'))dead.push((e.textContent||'').trim().slice(0,24));
  e.scrollIntoView({block:'center'});
  var r=e.getBoundingClientRect(); if(r.width<4||r.height<4)continue;
  var t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2); if(!t)continue;
  var ok=(t===e)||e.contains(t)||(t.closest&&t.closest('a,button,summary,[role=button]')===e);
  if(t.contains(e))continue;
  if(!ok){var id=((e.id||e.className||e.textContent||'')+'').trim().slice(0,22);var by=((t.id||t.className||t.tagName)+'').slice(0,24);var k=id+'<-'+by;if(!seen[k]){seen[k]=1;covered.push(id+'<-'+by+(isFixed(t)?'[FIXED]':''))}}
 }
 window.scrollTo(0,0);
 return {n:els.length,covered:covered.slice(0,8),cn:covered.length,dead:dead.slice(0,6),dn:dead.length};
})()
