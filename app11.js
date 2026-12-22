'use strict';
(()=>{
document.addEventListener('pointerdown',()=>{let s=document.createElement('script');s.src='aya11.js';document.head.appendChild(s)},{once:true});
// 11.11: өдөр шөнө, цаг агаар, амьд нээлт. Удаан сүлжээнд татахгүй; ачаалагдахгүй бол тоглоом хэвээр ажиллана.
if(document.getElementById('scene')&&!(navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType))){const s=document.createElement('script');s.src='gerel11.js';document.head.appendChild(s);}
const mode=window.matchMedia('(display-mode: standalone)');
const installed=()=>mode.matches||navigator.standalone;
const sw=navigator.serviceWorker;
async function prepare(){
 const net=navigator.connection;
 if(!sw||!installed()||net?.saveData||/2g/.test(net?.effectiveType))return;
 const reg=await sw.ready;
 if(reg.scope===new URL('./',location.href).href)reg.active?.postMessage('levels');
}
if(sw){
 window.addEventListener('load',async()=>{
  try{await sw.register('./sw.js',{scope:'./'});await prepare();}catch{}
 },{once:true});
 window.addEventListener('online',prepare);
 mode.addEventListener?.('change',prepare);
}
const panel=document.getElementById('menuPanel');
if(!panel||installed())return;
const entry=document.createElement('button');
entry.type='button';
entry.id='installGame';
entry.className='reset';
entry.style.marginBottom='5px';
entry.textContent='📲 Утсандаа суулгах';
entry.setAttribute('aria-haspopup','dialog');
panel.insertBefore(entry,panel.firstChild);
const box=document.createElement('dialog');
box.id='installHelp';
box.setAttribute('aria-labelledby','installTitle');
box.innerHTML=`<div class="dialog-top"><h2 id="installTitle">Утсандаа суулгах</h2>
<button class="close" aria-label="Хаах">×</button></div>
<p><b>1. Эхлээд ахицаа хадгалаарай.</b><br>
<a href="save.html" class="shop-button secondary" style="display:inline-flex;align-items:center;margin:6px 0">Ахицаа хадгалах</a> → «Хуулах».<br>
Айфонд ахиц автоматаар шилжихгүй.</p>
<p><b>2. Тоглоомоо суулгаарай.</b><br>
Айфон дээр Сафаригаар нээгээд «Хуваалцах» (Share) → «Нүүр дэлгэцэнд нэмэх» (Add to Home Screen) гэдгийг сонгоорой.<br>
Андройд дээр Хромын ⋮ цэснээс «Суулгах» (Install app) эсвэл «Нүүр дэлгэцэнд нэмэх» (Add to Home screen) гэдгийг сонгоорой.</p>
<button class="shop-button" id="installNow" hidden>Суулгах</button>
<p><b>3. Шинэ дүрсээ дараарай.</b><br>
Цэснээс «Ахицаа хадгалах» руу орж, кодоо буулгаад «Сэргээх» товчийг дараарай.</p>`;
document.body.appendChild(box);
const direct=box.querySelector('#installNow');
let prompt;
entry.onclick=()=>{
 panel.hidden=true;
 const menu=document.getElementById('menuButton');
 menu.setAttribute('aria-expanded','false');
 menu.focus();
 box.showModal();
};
box.querySelector('.close').onclick=()=>box.close();
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault();
 prompt=event;
 direct.hidden=false;
});
direct.onclick=async()=>{
 const event=prompt;
 prompt=null;
 direct.hidden=true;
 try{await event.prompt();}catch{}
};
function hide(){
 entry.hidden=true;
 entry.style.display='none';
 if(box.open)box.close();
}
window.addEventListener('appinstalled',hide);
mode.addEventListener?.('change',()=>{if(installed())hide();});
})();
