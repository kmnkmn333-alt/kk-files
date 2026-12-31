(function(){
if(window.__kkNav)return;window.__kkNav=1;
function nudge(el){
  var tries=0;
  function pass(){
    tries++;
    var r=el.getBoundingClientRect(),moved=false;
    document.querySelectorAll('body *').forEach(function(e){
      if(e===el||moved)return;
      var cs=getComputedStyle(e);
      if(cs.position!=='fixed'||cs.display==='none'||+cs.zIndex<9000)return;
      var q=e.getBoundingClientRect();
      if(q.width<16||q.height<16||q.top>140)return;
      var hit=!(q.right<r.left-2||q.left>r.right+2||q.bottom<r.top-2||q.top>r.bottom+2);
      if(hit){var nl=Math.round(q.right)+6;if(nl<innerWidth-120){el.style.left=nl+'px';moved=true}}
    });
    if(moved&&tries<5)setTimeout(pass,60);
  }
  setTimeout(pass,600);setTimeout(pass,1600);
}
function ready(f){var n=0;function t(){try{if(document.body)f()}catch(x){}if(++n<25)setTimeout(t,400)}setTimeout(t,200);document.addEventListener('DOMContentLoaded',function(){try{f()}catch(x){}})}
function seg(){var m=location.pathname.match(/^\/([^\/]+)\//);return m?m[1]:''}
function fallback(){
  var s=seg();
  if(/^grade\d+[a-z]*$/.test(s)||s==='gradebook'||s==='g12b_s2')return '/'+s+'/';
  if(s==='krasa'||s==='library'||s==='summaries'||s==='book-text'||s==='exams'||s==='exam'||s==='glossary'||s==='honor'||s==='remedial'||s==='classroom')return '/'+s+'/';
  return '/home/';
}
function pill(txt,href,left,top){
  var a=document.createElement('a');
  a.href=href;a.setAttribute('dir','rtl');a.innerHTML=txt;
  a.style.cssText='position:fixed;left:'+left+'px;top:'+top+'px;z-index:9989;background:#f2b72a;color:#06222e!important;font:800 15px Tajawal,Tahoma,Arial,sans-serif;padding:8px 14px;border-radius:999px;text-decoration:none;box-shadow:0 2px 8px #0006;line-height:1.2;direction:rtl;white-space:nowrap';
  return a;
}
ready(function(){
  var body=document.body||document.documentElement;
  var s=seg();
  // 1) زرار «المواد» — صفحات الصفوف ٥–١٠ فقط
  var gm=location.pathname.match(/^\/grade(\d+)\/$/);
  if(gm&&['5','6','7','8','9','10'].indexOf(gm[1])>=0&&!document.getElementById('kkSubjectBtn')){
    var b=pill('🧩 المواد','/'+s+'/subjects/',64,46);
    b.id='kkSubjectBtn';b.setAttribute('aria-label','المواد');
    b.style.cssText+=';background:#06222e!important;color:#f2b72a!important;border:2px solid #f2b72a';
    body.appendChild(b);
    nudge(b);
  }
  // 2) زرار «رجوع» — كل الصفحات اللي مفيهاش زرار رجوع
  if(document.getElementById('kkback'))return;
  var nb=document.querySelector('[data-k="back"]');
  if(nb){var q=nb.getBoundingClientRect();if(q.width>4&&q.height>4&&getComputedStyle(nb).display!=='none')return}
  if(location.pathname==='/'||location.pathname==='/home/'||location.pathname==='/index.html')return;
  var a=document.createElement('a');
  a.id='kkback';a.href=fallback();a.setAttribute('dir','rtl');a.setAttribute('aria-label','رجوع');
  a.innerHTML='<span style="font-size:17px;line-height:1">↩</span><span>رجوع</span>';
  a.style.cssText='position:fixed;left:8px;right:auto;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9989;display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;background:#06222ee6;color:#f0b429;border:2px solid #f0b429;font:800 15px/1 Tajawal,Tahoma,Arial,sans-serif;text-decoration:none;box-shadow:0 4px 14px #0006;opacity:.94;touch-action:manipulation;-webkit-tap-highlight-color:transparent';
  a.addEventListener('click',function(ev){
    if(window.history&&history.length>1){ev.preventDefault();history.back();return}
  });
  body.appendChild(a);
  var st=document.createElement('style');
  st.textContent='@media print{#kkback,#kkSubjectBtn{display:none!important}}';
  document.head.appendChild(st);
  // 3) لو فيه شريط سفلي ثابت، ارفع الزرار فوقه
  function lift(){
    if(!a.parentNode)return;
    var r=a.getBoundingClientRect(),clash=null;
    document.querySelectorAll('body *').forEach(function(e){
      if(e===a||clash)return;
      var cs=getComputedStyle(e);
      if(cs.position!=='fixed'||cs.display==='none')return;
      var q=e.getBoundingClientRect();
      if(q.width<20||q.height<16)return;
      if(q.bottom<innerHeight-140)return;
      if(q.left>r.right+4||q.right<r.left-4)return;
      if(q.top<r.bottom-2)clash=q;
    });
    if(clash){var h=Math.round(innerHeight-clash.top)+8;a.style.bottom='calc('+h+'px + env(safe-area-inset-bottom,0px))'}
  }
  setTimeout(lift,700);setTimeout(lift,1800);
});
})();
