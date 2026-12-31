/* pdfcheck.js — بوابة عرض الملفات: بيفتح كل PDF من خلال العارض الحيّ ويتأكد إنه اتعرض فعلًا
   usage: node pdfcheck.js <baseViewUrl> <pdfUrl> [pdfUrl...]   exit 1 = فشل */
const http=require('http'),net=require('net'),crypto=require('crypto');
const httpGet=(p,m)=>new Promise((r,j)=>{const q=http.request({host:'127.0.0.1',port:9222,path:p,method:m||'GET'},x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>r(d))});q.on('error',j);q.end()});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function check(base,pdf){
 const url=base+(base.indexOf('?')>=0?'&':'?')+'f='+encodeURIComponent(pdf);
 const t=JSON.parse(await httpGet('/json/new?'+encodeURIComponent('about:blank'),'PUT'));
 const u=new URL(t.webSocketDebuggerUrl);const key=crypto.randomBytes(16).toString('base64');
 const s=net.connect(u.port,u.hostname,()=>{s.write('GET '+u.pathname+' HTTP/1.1\r\nHost: '+u.hostname+':'+u.port+'\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: '+key+'\r\nSec-WebSocket-Version: 13\r\n\r\n')});
 let buf=Buffer.alloc(0),ready=false;const wq=new Map();let id=0;
 function send(method,params){const mid=++id,d=Buffer.from(JSON.stringify({id:mid,method:method,params:params||{}}));const mask=crypto.randomBytes(4);let h;
  if(d.length<126){h=Buffer.alloc(6);h[1]=0x80|d.length;mask.copy(h,2);}else if(d.length<65536){h=Buffer.alloc(8);h[1]=0x80|126;h.writeUInt16BE(d.length,2);mask.copy(h,4);}else{h=Buffer.alloc(14);h[1]=0x80|127;h.writeBigUInt64BE(BigInt(d.length),2);mask.copy(h,10);}
  h[0]=0x81;const m=Buffer.alloc(d.length);for(let i=0;i<d.length;i++)m[i]=d[i]^mask[i%4];s.write(Buffer.concat([h,m]));return new Promise(r=>wq.set(mid,r));}
 s.on('data',c=>{buf=Buffer.concat([buf,c]);if(!ready){const i=buf.indexOf('\r\n\r\n');if(i<0)return;buf=buf.slice(i+4);ready=true;go();return;}
  while(buf.length>=2){const op=buf[0]&0x0f;let len=buf[1]&0x7f,off=2;if(len===126){if(buf.length<4)return;len=buf.readUInt16BE(2);off=4;}else if(len===127){if(buf.length<10)return;len=Number(buf.readBigUInt64BE(2));off=10;}
   if(buf.length<off+len)return;const pl=buf.slice(off,off+len);buf=buf.slice(off+len);
   if(op===1){try{const m=JSON.parse(pl.toString());if(m.id&&wq.has(m.id)){wq.get(m.id)(m);wq.delete(m.id);}}catch(e){}}}});
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});return r.result&&r.result.result?r.result.result.value:null};
 async function go(){
  await send('Page.enable');await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await send('Page.navigate',{url});await sleep(12000);
  const st=await ev("(function(){var p=document.getElementById('pages'),m=document.getElementById('msg');var imgs=[].slice.call(document.querySelectorAll('#pages img')).filter(function(i){return i.naturalWidth>0});return {children:p?p.children.length:-1,canvas:document.querySelectorAll('#pages canvas').length,imgOk:imgs.length,msg:(m&&m.offsetParent)?(m.textContent||'').trim().slice(0,80):''}})()").catch(()=>null);
  await httpGet('/json/close/'+t.id);
  return st;
 }
 return go();
}
(async()=>{
 const base=process.argv[2]; const pdfs=process.argv.slice(3);
 let fail=0,ok=0;
 for(const p of pdfs){
  let st=null;try{st=await check(base,p)}catch(e){st={err:e.message}}
  const good=st&&((st.canvas>0)||(st.imgOk>0))&&!st.msg;
  if(good)ok++; else {fail++;console.log('FAIL '+p+' '+JSON.stringify(st))}
  await sleep(200);
 }
 console.log('TOTAL '+(ok+fail)+' OK '+ok+' FAIL '+fail);
 setTimeout(()=>process.exit(fail?1:0),200);
})();
