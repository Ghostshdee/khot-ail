'use strict';
// «Бэлчээр» ая (11.9, ах). index.html анхны товшилтын дараа л ачаална — анхны ачаалалд ордоггүй.
// Анхдагчаар асаалттай; Data Saver эсвэл 2G сүлжээнд унтраалттай. Сонголт энэ төхөөрөмжид хадгалагдана.
// mp3-ийг ая асаалттай үед л татна; Web Audio-оор 64 секундээр тасралтгүй давтана.
(()=>{
const KEY='khotAilAya',SRC='assets/aya/belcheer.mp3',LOOP=64,VOL=.55,panel=document.getElementById('menuPanel');
if(!panel||window.khotAilAya)return;
let pref=null;try{pref=localStorage.getItem(KEY);}catch{}
const net=navigator.connection,slow=!!net&&(net.saveData===true||/2g/.test(net.effectiveType||''));
let on=pref?pref==='1':!slow,ctx=null,gain=null,buf=null,src=null,loading=false,retry=false,track=null;
const btn=document.createElement('button'),css=document.createElement('style');
btn.id='ayaToggle';btn.type='button';
css.textContent='#ayaToggle{display:block;width:100%;min-height:48px;margin:0 0 5px;padding:8px 12px;font-size:13px;border:1px solid #da9d50;border-radius:7px;background:#ffe5b9;color:#683717}';
document.head.appendChild(css);panel.insertBefore(btn,panel.firstChild);
function label(){
 btn.setAttribute('aria-pressed',String(on&&!retry));
 btn.textContent=retry?'🎵 Хөгжим: дахин оролдох':on?'🎵 Хөгжим: асаалттай':'🔇 Хөгжим: унтраалттай';
}
function audio(){
 if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C();gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination);}
 return ctx;
}
// mp3-ийн эхэнд кодлогчийн чимээгүй хэсэг үлдэж болно — жинхэнэ эхлэлийг олж давталтыг тасралтгүй болгоно.
function first(b){const d=b.getChannelData(0),n=Math.min(d.length,b.sampleRate);for(let i=0;i<n;i++)if(Math.abs(d[i])>1e-4)return i/b.sampleRate;return 0;}
function play(){
 if(!on||!buf||src||!ctx)return;
 const s=ctx.createBufferSource(),a=Math.min(first(buf),Math.max(0,buf.duration-LOOP)),t=ctx.currentTime;
 s.buffer=buf;s.loop=true;s.loopStart=a;s.loopEnd=Math.min(buf.duration,a+LOOP);s.connect(gain);s.start(t+.05,a);src=s;
 // Тоглуулсан аяа л хадгална. Дахин татахгүй.
 if(track){keep(track);track=null;}
 gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(gain.gain.value,t);gain.gain.linearRampToValueAtTime(VOL,t+2.5);
}
async function keep(data){
 try{
  const reg=await navigator.serviceWorker.ready;
  if(reg.scope===new URL('./',location.href).href)reg.active?.postMessage({track:data},[data]);
 }catch{}
}
function stop(){
 if(!src)return;
 const s=src,t=ctx.currentTime;src=null;
 gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(gain.gain.value,t);gain.gain.linearRampToValueAtTime(0,t+.6);
 try{s.stop(t+.7);}catch{}
 setTimeout(()=>{if(!on&&ctx)ctx.suspend().catch(()=>{});},900);   // унтраалттай үед утасны батарей хэмнэнэ
}
async function start(){
 if(!on||!audio())return;
 if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 if(buf){play();return;}
 if(loading)return;
 loading=true;
 try{
  const r=await fetch(SRC);if(!r.ok)throw Error(String(r.status));
  const data=await r.arrayBuffer();
  if(navigator.serviceWorker)track=data.slice(0);
  buf=await new Promise((ok,no)=>ctx.decodeAudioData(data,ok,no));
  retry=false;label();
 }
 catch{track=null;loading=false;retry=on;label();return;}
 loading=false;play();
}
btn.addEventListener('click',()=>{on=retry||!on;retry=false;try{localStorage.setItem(KEY,on?'1':'0');}catch{}label();if(on)start();else stop();});
// iOS дээр дуу зөвхөн товшилтын дотор асна — хаалттай бол дараагийн товшилтоор сэргээнэ.
const wake=e=>{if(on&&!document.hidden&&e.target!==btn)start();};
for(const name of ['pointerdown','touchend','keydown'])window.addEventListener(name,wake,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else if(on)ctx.resume().catch(()=>{});});
window.khotAilAya={get on(){return on;},get state(){return ctx?ctx.state:'none';},get playing(){return !!src;},get loop(){return src?[src.loopStart,src.loopEnd]:null;}};
label();start();
})();
