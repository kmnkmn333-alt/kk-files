(function(){
function hard(el,p){for(var k in p)el.style.setProperty(k,p[k],'important')}
function staticize(e){hard(e,{position:'static','transform':'none',top:'auto',left:'auto',right:'auto',bottom:'auto','z-index':'auto','float':'none'})}
function build(){
  if(document.getElementById('kkDemoTop'))return;
  var body=document.body;if(!body)return;
  var st=document.createElement('style');st.id='kkDemoStyle';
  st.textContent='html body{padding-top:0!important;padding-bottom:0!important}body::before,body::after{display:none!important;content:none!important}#kkcf{display:none!important}';
  document.head.appendChild(st);
  var top=document.createElement('div');top.id='kkDemoTop';
  top.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px 8px;background:#06222e;border-bottom:1px solid rgba(240,180,41,.45)';
  body.insertBefore(top,body.firstChild);
  ['platHome','platWa','kkVidBtn','kcpPill','kkcalc','kkSubjectBtn','kkDock'].forEach(function(id){
    var e=document.getElementById(id);if(!e)return;staticize(e);top.appendChild(e)});
  var bot=document.createElement('div');bot.id='kkDemoBottom';
  bot.style.cssText='display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:center;padding:18px 8px 26px;border-top:1px solid rgba(6,34,46,.15)';
  var fb=document.getElementById('kkfb-btn');
  if(fb){staticize(fb);hard(fb,{background:'transparent',color:'#06222e',border:'0','box-shadow':'none','border-radius':'0',padding:'4px 2px'});bot.appendChild(fb)}
  var back=document.getElementById('kkback');
  if(back){staticize(back);bot.appendChild(back)}
  body.appendChild(bot);
}
function sweep(){
  var moved=0;
  var bd=document.body;
  if(bd){
    var tp=document.getElementById('kkDemoTop');
    if(tp&&bd.firstElementChild!==tp)bd.insertBefore(tp,bd.firstElementChild);
    var bt=document.getElementById('kkDemoBottom');
    if(bt&&bt.nextElementSibling)bd.appendChild(bt);
  }
  document.querySelectorAll('body *').forEach(function(e){
    if(e.closest&&e.closest('#kkDemoTop,#kkDemoBottom'))return;
    if(e.classList&&e.classList.contains('kkcf'))return;
    var cs=getComputedStyle(e);
    if(cs.position!=='fixed'&&cs.position!=='sticky')return;
    if(cs.display==='none'||cs.visibility==='hidden')return;
    var r=e.getBoundingClientRect();if(r.width===0&&r.height===0)return;
    staticize(e);moved++;
  });
  window.__kkDemo={moved:moved};
}
function run(){try{build();sweep();guard();keepLast()}catch(x){}}
function keepLast(){
  var busy=false;
  try{new MutationObserver(function(){
    if(busy)return;
    var bt=document.getElementById('kkDemoBottom');
    if(!bt||!document.body)return;
    if(bt.nextElementSibling){busy=true;document.body.appendChild(bt);setTimeout(function(){busy=false},0)}
  }).observe(document.body,{childList:true})}catch(x){}
}
function guard(){
  ['platHome','platWa','kkVidBtn','kcpPill','kkcalc','kkDock','kkfb-btn','kkSubjectBtn','kkback'].forEach(function(id){
    var e=document.getElementById(id);
    if(!e||e.__kkG)return; e.__kkG=1;
    try{new MutationObserver(function(){var cs=getComputedStyle(e);if(cs.position==='fixed'||cs.position==='sticky'){staticize(e)}}).observe(e,{attributes:true,attributeFilter:['style','class']})}catch(x){}
  });
}
var ticks=0;
function tick(){try{run()}catch(x){} if(++ticks<30)setTimeout(tick,400)}
setTimeout(tick,300);
document.addEventListener('DOMContentLoaded',function(){try{run()}catch(x){}});
window.addEventListener('scroll',function(){try{sweep()}catch(x){}},{passive:true});
window.addEventListener('resize',function(){try{sweep()}catch(x){}},{passive:true})
})();
