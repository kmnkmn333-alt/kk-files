/* kk-vidbtn: fixed light "Videos" button on grade pages; opens the separate videos page. No video is embedded in grade pages. */
(function(){var U='https://khaled-math-videos.pages.dev/';
function add(){if(document.getElementById('kkVidBtn')||!document.body)return;var a=document.createElement('a');a.id='kkVidBtn';a.href=U;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','الفيديوهات');
a.style.cssText='position:fixed;right:8px;top:8px;z-index:9980;background:#c62828;color:#fff;border:2px solid #fff;border-radius:22px;padding:6px 11px;font:800 14px Tajawal,Tahoma,sans-serif;text-decoration:none;box-shadow:0 2px 8px #0005;direction:rtl;line-height:1.2';
a.innerHTML='🎬 الفيديوهات';document.body.appendChild(a)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add()})();