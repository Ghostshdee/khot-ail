'use strict';
// Гэрэл, цаг агаар, амьд нээлт (11.11, ах). app11.js ачаална; зөвхөн харагдац — дүрэм, үнэ, хадгалалтад хүрэхгүй.
// Тоглоомын нэг хоног = 10 минут. Нээх бүрд үүр цайж эхэлнэ. Алдаа гарвал өөрөө унтарч, тоглоом хуучин хэвээр ажиллана.
(()=>{
const KEY='khotAilGerel',scene=document.getElementById('scene'),base=document.getElementById('canvas'),panel=document.getElementById('menuPanel');
if(!scene||!base||!panel||window.khotAilGerel)return;
const still=matchMedia('(prefers-reduced-motion: reduce)'),ONCE=4.6,DAY=600,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
let on=true;try{on=localStorage.getItem(KEY)!=='0';}catch{}
const css=document.createElement('style');
css.textContent=`#gerelMap,#gerelFx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;touch-action:none}#gerelMap{mix-blend-mode:multiply}
#gerelToggle{display:block;width:100%;min-height:48px;margin:0 0 5px;padding:8px 12px;font-size:13px;border:1px solid #da9d50;border-radius:7px;background:#ffe5b9;color:#683717}
#introSetupTitle,#introFormTitle{outline:none}
#gerelSky{position:fixed;inset:0;z-index:-1;overflow:hidden;background:linear-gradient(var(--s1),var(--s2) 46%,var(--s3) 60%)}
#introSetup:not(:has(#introComic[hidden])) #gerelSky{display:none}
#gerelSky svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:58%}
#gerelSky i{position:absolute;display:block}
#gerelSky .sun{left:50%;top:9%;width:92px;height:92px;margin-left:-46px;border-radius:50%;background:#fff6cf;box-shadow:0 0 44px 20px #ffe9a4,0 0 130px 70px #ffdf8e88}
#gerelSky .cloud{width:120px;height:26px;border-radius:26px;background:#ffffffb8;box-shadow:26px -14px 0 4px #ffffffb8,58px -8px 0 0 #ffffffb8}
#gerelSky .c1{top:9%;left:-34%}#gerelSky .c2{top:20%;left:-52%;scale:.66;opacity:.8}
#gerelSky .p{background-repeat:no-repeat;background-size:100% 100%}
#gerelSky .ger{width:176px;height:137px;left:50%;margin-left:-150px;bottom:2.5%;background-image:url(assets/v5/ger.webp)}
#gerelSky .cow{width:104px;height:72px;left:50%;margin-left:52px;bottom:3.5%;background-image:url(assets/v5/cow.webp);transform-origin:50% 100%}
#gerelSky .puff{width:20px;height:20px;border-radius:50%;background:#fff;opacity:0;left:50%;margin-left:-58px;bottom:calc(2.5% + 128px)}
#gerelSky .fall{left:var(--x);top:-14px;width:var(--w);height:var(--w);border-radius:50%;background:#fff;opacity:.9}
#gerelSky .leaf{border-radius:80% 0;background:#e2962f}
#gerelLogo{width:max-content;max-width:100%;margin:0 auto 14px;padding:9px 40px 11px;border:4px solid #ffcf73;border-radius:40% 40% 20px 20px;background:linear-gradient(#d9442b,#a91e1c);box-shadow:0 4px 0 #883f24,inset 0 3px #fff0b5,0 14px 30px #40201040;color:#ffe9bd;font:bold 38px/1.15 Georgia,serif;text-shadow:0 2px 0 #6d1512}
#introSetup .intro-choice h2{color:#4a2a12;text-shadow:0 1px 0 #fff8,0 0 14px #fff9}
#introSetup .intro-people button{background:#fff3d8ee;box-shadow:0 4px 0 #995d31,0 16px 30px #40201038}
#introSetup .intro-form{padding:18px 16px 26px;border-radius:20px;background:#fff3d8f2;box-shadow:0 16px 40px #40201040}
@media(max-height:620px){#gerelLogo{font-size:27px;margin-bottom:4px;padding:5px 30px 7px}#gerelSky .ger,#gerelSky .cow,#gerelSky .puff{display:none}}
@media(prefers-reduced-motion:no-preference){
#introSetup #gerelSky .sun{animation:g-sun 3.6s cubic-bezier(.2,.7,.2,1) both!important}
#introSetup #gerelSky .cloud{animation:g-cloud 64s linear infinite!important}#introSetup #gerelSky .c2{animation-duration:92s!important;animation-delay:-38s!important}#introSetup #gerelSky .c1{animation-delay:-22s!important}
#introSetup #gerelSky .cow{animation:g-breath 3.2s ease-in-out infinite!important}
#introSetup #gerelSky .puff{animation:g-puff 4.5s ease-out infinite!important;animation-delay:var(--d)!important}
#introSetup #gerelSky .fall{animation:g-fall var(--t) linear infinite!important;animation-delay:var(--d)!important}
#introSetup #gerelLogo{animation:g-drop .9s cubic-bezier(.3,1.5,.5,1) both!important}
#introSetup .intro-people button{animation:g-pop .7s cubic-bezier(.3,1.45,.5,1) .25s both!important;transition:transform .35s cubic-bezier(.3,1.6,.5,1)!important}
#introSetup .intro-people button+button{animation-delay:.38s!important}
#introSetup .intro-people button img{animation:g-breath 3.4s ease-in-out infinite!important;transform-origin:50% 100%}#introSetup .intro-people button+button img{animation-delay:-1.5s!important}
#introSetup .intro-people button:active{scale:.96}}
@keyframes g-sun{from{transform:translateY(38vh);opacity:.2}}@keyframes g-cloud{to{transform:translateX(200vw)}}@keyframes g-breath{50%{transform:scale(1.012,1.026)}}
@keyframes g-puff{0%{opacity:0;transform:translateY(0) scale(.5)}18%{opacity:.75}100%{opacity:0;transform:translate(22px,-92px) scale(2.3)}}
@keyframes g-fall{to{transform:translate(var(--dx),105vh) rotate(500deg)}}@keyframes g-drop{from{transform:translateY(-140px) scale(.9);opacity:0}}@keyframes g-pop{from{transform:translateY(46px) scale(.86);opacity:0}}`;
document.head.appendChild(css);

/* Тохиргооны товч */
const btn=document.createElement('button');btn.id='gerelToggle';btn.type='button';panel.insertBefore(btn,panel.firstChild);
function label(){btn.setAttribute('aria-pressed',String(on));btn.textContent=on?'🌗 Өдөр шөнө: асаалттай':'☀️ Өдөр шөнө: унтраалттай';}
btn.onclick=()=>{on=!on;try{localStorage.setItem(KEY,on?'1':'0');}catch{}label();paint(true);};label();

/* Анхны нээлт: «Хэн болж тоглох вэ?» дэлгэцийн ард улирлын тал нутаг, нар мандалт */
const LOOK={winter:['#8fc4f2','#ffe3c0','#fff1da','#a9c3e6','#c9dcf3','#f3f8ff'],spring:['#7fbfe8','#ffe6bd','#fff0d0','#8fa7a5','#a9b583','#bfc48b'],summer:['#58b1ee','#ffeab5','#fff3d2','#6f9f95','#85bb6b','#a5d078'],autumn:['#86b8d8','#ffdca4','#ffecc6','#a08f9c','#cf9f58','#e6be72']};
function curtain(){
 const box=document.getElementById('introSetup'),choice=document.getElementById('introChoice');
 if(!box||!choice||document.getElementById('gerelSky'))return Boolean(box);
 const L=LOOK[seasonKey]||LOOK.winter,sky=document.createElement('div'),logo=document.createElement('div'),fall=seasonKey==='winter'?26:seasonKey==='autumn'?14:0;
 sky.id='gerelSky';sky.setAttribute('aria-hidden','true');['--s1','--s2','--s3'].forEach((k,i)=>sky.style.setProperty(k,L[i]));
 let drops='';for(let i=0;i<fall;i++){const r=n=>((i*n+7)%100)/100;drops+=`<i class="fall${seasonKey==='autumn'?' leaf':''}" style="--x:${(r(37)*112-8).toFixed(0)}%;--w:${(seasonKey==='autumn'?9:4)+r(53)*5|0}px;--t:${(7+r(29)*7).toFixed(1)}s;--d:-${(r(61)*14).toFixed(1)}s;--dx:${(r(43)*90-20).toFixed(0)}px"></i>`;}
 sky.innerHTML=`<i class="sun"></i><i class="cloud c1"></i><i class="cloud c2"></i><svg viewBox="0 0 400 450" preserveAspectRatio="none"><path fill="${L[3]}" d="M0 150 40 96 74 128 118 62 160 120 196 88 240 138 290 70 334 122 368 92 400 128V450H0Z"/><path fill="${L[4]}" d="M0 206C60 160 120 178 178 196S300 158 400 190V450H0Z"/><path fill="${L[5]}" d="M0 290C90 244 170 262 236 280S340 262 400 276V450H0Z"/></svg><i class="p ger"></i><i class="puff" style="--d:0s"></i><i class="puff" style="--d:1.5s"></i><i class="puff" style="--d:3s"></i><i class="p cow"></i>${drops}`;
 logo.id='gerelLogo';logo.setAttribute('aria-hidden','true');logo.textContent='Хот айл';
 box.insertBefore(sky,box.firstChild);choice.insertBefore(logo,choice.firstChild);return true;
}

/* Гэрлийн зураглал: [секунд, улаан, ногоон, хөх, дэнлүү] */
const KEYS=[[0,255,250,238,0],[40,255,255,255,0],[310,255,255,255,0],[355,255,226,172,.2],[398,232,160,146,.7],[432,134,124,176,1],[452,92,106,160,1],[530,92,106,160,1],[560,150,136,178,.9],[582,246,194,172,.35],[600,255,250,238,0]];
const OPEN=[[0,86,102,170,1],[1.1,104,112,176,1],[2.3,230,164,158,.7],[3.5,255,226,188,.15],[ONCE,255,250,238,0]];
const lerp=(K,t)=>{let i=1;while(i<K.length-1&&K[i][0]<t)i++;const a=K[i-1],b=K[i],k=ease(cl((t-a[0])/(b[0]-a[0])));return a.map((v,n)=>n?mix(v,b[n],k):t);};
const map=document.createElement('canvas'),fx=document.createElement('canvas');map.id='gerelMap';fx.id='gerelFx';for(const c of [map,fx])c.setAttribute('aria-hidden','true');base.after(map,fx);
const m=map.getContext('2d'),f=fx.getContext('2d'),Q=.4;
const spot=(n,stops)=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),r=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);stops.forEach(([o,s])=>r.addColorStop(o,s));g.fillStyle=r;g.fillRect(0,0,n,n);return c;};
const LAMP=spot(128,[[0,'rgba(255,240,208,1)'],[.3,'rgba(255,222,166,.82)'],[.62,'rgba(255,190,120,.34)'],[1,'rgba(255,160,90,0)']]),GLOW=spot(64,[[0,'rgba(255,236,170,.95)'],[.3,'rgba(255,196,96,.5)'],[1,'rgba(255,160,60,0)']]),CLOUD=spot(128,[[0,'rgba(70,90,140,.30)'],[.6,'rgba(70,90,140,.20)'],[1,'rgba(70,90,140,0)']]),FLAKE=spot(16,[[0,'#fff'],[.42,'#fff'],[.62,'rgba(120,152,205,.45)'],[1,'rgba(120,152,205,0)']]);
// Барилга бүрийн гэрэлтэх цэг: [x, y, өргөн, өндөр] зургийнхаа хувиар
const GER=[[.5,.80,.15,.30],[.53,.15,.24,.10]],LIT={gerBig:GER,gerSmall:GER,woodHouse:[[.175,.59,.07,.09],[.44,.73,.08,.09]]};
let start=performance.now(),forced=null,kind=null,last=0,wait=0,bits=[],view0=null,slow=0,dead=false,zoom=null;

/* Цаг агаар: 90 секунд тутам улирлаасаа шалтгаалж солигдоно; «хүйтний давалгаа»-ны өдөр цас ширүүн */
function weather(t){
 if(kind)return {k:kind,a:1};
 let wave=false;try{wave=seasonKey==='winter'&&typeof Cold11!=='undefined'&&Cold11.wave(Date.now(),seasonKey);}catch{}
 if(wave)return {k:'storm',a:1};
 const slot=Math.floor(t/90),n=(Math.imul(slot+3,2654435761)>>>16)%100,p=t%90,a=cl(p/7)*cl((90-p)/7);
 const k=slot<0?'':seasonKey==='winter'?(slot===0||n<58?'snow':''):seasonKey==='autumn'?(slot===0||n<62?'leaf':n<76?'rain':''):seasonKey==='spring'?(n<45||!slot?'wind':n<62?'rain':''):(n<26&&slot?'rain':'');
 return {k,a:k?a:0};
}
function sky(){   // {өнгө, дэнлүү, өдөр}
 const t=(performance.now()-start)/1000;let c;
 if(forced!==null)c=lerp(KEYS,forced);else if(!still.matches&&t<ONCE)c=lerp(OPEN,t);else c=lerp(KEYS,(t-ONCE)%DAY);
 if(forced===null&&t>=ONCE&&intro?.active)c=[0,255,255,255,0];   // зааварчилгааны үед өдөр хэвээр
 let [,r,g,b,l]=c;if(buildMode.active){r=mix(r,255,.62);g=mix(g,255,.62);b=mix(b,255,.62);}
 return {r,g,b,l,t:forced===null?t-ONCE:forced+90,day:cl((g-190)/60)};
}
function lamps(){
 const out=[];
 for(const b of buildBoxes){const L=LIT[b.item?.type];if(L)L.forEach((q,i)=>out.push({x:b.left+b.w*q[0],y:b.top+b.h*q[1],w:b.w*q[2],h:b.h*q[3],r:i&&L===GER?.45:1,door:!i&&L===GER,s:Math.min(1.1,b.w/206)}));}
 for(const i of state.layout)if(i.type==='pen'&&!(buildMode.selection?.id===i.id)){const d=Build.dimensions(state,'pen'),p=Camera.project(i.x+d.w,i.y+d.h);out.push({x:p.x,y:p.y-44,w:7,h:9,r:.8,s:.8,post:true});}
 return out;
}
function paint(force){
 if(dead||document.hidden&&!force)return;
 const w=size.width,h=size.height;if(!w||!h)return;
 if(!on){if(map.width>1)map.width=map.height=fx.width=fx.height=1;return;}
 const now=performance.now(),dt=Math.min(.1,(now-last)/1000||0);last=now;
 const s=sky(),wx=weather(s.t),mw=Math.ceil(w*Q),mh=Math.ceil(h*Q);if(map.width!==mw||map.height!==mh){map.width=mw;map.height=mh;}if(fx.width!==Math.round(w)||fx.height!==Math.round(h)){fx.width=Math.round(w);fx.height=Math.round(h);}
 // 1. Үржүүлэх давхарга: тэнгэрийн өнгө, үүлний сүүдэр, гэрлийн тойрог
 const dim=wx.k==='rain'?.16*wx.a:wx.k==='storm'?.07:0;m.globalCompositeOperation='source-over';m.fillStyle=`rgb(${s.r*(1-dim*1.2)|0},${s.g*(1-dim)|0},${s.b*(1-dim*.55)|0})`;m.fillRect(0,0,mw,mh);
 const S=view.scale,X=x=>x*S+view.ox,Y=y=>y*S+view.oy;
 if(s.day>0&&!still.matches){m.globalAlpha=s.day*(seasonKey==='winter'?.55:1);for(let i=0;i<5;i++){const L=3000,cx=((i*1130+s.t*26+(i%2)*370)%L+L)%L-1500,cy=230+(i*463)%1500,k=(360+(i*97)%240);m.drawImage(CLOUD,(X(cx)-k*S)*Q,(Y(cy)-k*.42*S)*Q,k*2*S*Q,k*.84*S*Q);}m.globalAlpha=1;}
 const L=s.l>.02?lamps():[]; for(const [i,p] of L.entries()){const fl=still.matches?1:.94+.06*Math.sin(now/170+i*2.1)*Math.sin(now/410+i),R=(p.post?250:330)*p.r*Math.max(.8,p.s)*S*fl,x=X(p.x),y=Y(p.y+(p.door?p.h*.6:p.post?-34:0));if(x<-R||x>w+R||y<-R||y>h+R)continue;m.globalAlpha=s.l*(p.r<1&&!p.post?.7:.96);m.drawImage(LAMP,(x-R)*Q,(y-R*.62)*Q,R*2*Q,R*1.24*Q);}
 // Дохионы дүрс (өвс, саах) шөнө ч тод
 m.globalAlpha=.94;m.fillStyle='#fff';for(const b of badgeBoxes){m.beginPath();m.roundRect((X(b.x-b.w/2)-1)*Q,(Y(b.y-b.h/2)-1)*Q,(b.w*S+2)*Q,(b.h*S+2)*Q,8*Q);m.fill();}m.globalAlpha=1;
 // 2. Энгийн давхарга: цонх хаалганы туяа, дэнлүү, цас бороо
 f.setTransform(1,0,0,1,0,0);f.clearRect(0,0,fx.width,fx.height);
 for(const p of L){const x=X(p.x),y=Y(p.y),pw=p.w*S,ph=p.h*S;if(x<-60||x>w+60||y<-60||y>h+60)continue;
  if(p.post){f.globalAlpha=cl(s.l*1.6);f.strokeStyle='#5b3517';f.lineWidth=Math.max(1.4,3.4*S);f.beginPath();f.moveTo(x,y+44*S);f.lineTo(x,y+4*S);f.stroke();f.fillStyle='#7a451c';f.fillRect(x-pw*.7,y-ph*.75,pw*1.4,ph*.25);f.fillStyle='#ffdf86';f.fillRect(x-pw/2,y-ph/2,pw,ph);}
  else if(p.door){f.globalAlpha=s.l*.5;const g=f.createLinearGradient(0,y-ph/2,0,y+ph/2);g.addColorStop(0,'#ffe9a0');g.addColorStop(1,'#ffb347');f.fillStyle=g;f.fillRect(x-pw*.42,y-ph*.44,pw*.84,ph*.9);}
  f.globalAlpha=s.l*(p.post?.9:.75);const k=Math.max(pw,ph)*(p.post?3.2:1.5);f.drawImage(GLOW,x-k,y-k,k*2,k*2);}
 if(!still.matches){
  if(s.l>.6&&(seasonKey==='summer'||seasonKey==='autumn'))for(const [i,p] of L.entries())if(p.door||p.post)for(let j=0;j<4;j++){const a=now/900+j*1.7+i,q=(16+j*6)*S;f.globalAlpha=.55+.35*Math.sin(now/130+j*2);f.fillStyle='#fff3bf';f.beginPath();f.arc(X(p.x)+Math.cos(a*1.3)*q,Y(p.y)-6*S+Math.sin(a*2.1)*q*.6,1.3,0,7);f.fill();}
  drops(wx,w,h,dt,s);
 }
 f.globalAlpha=1;
}
function drops(wx,w,h,dt,s){
 const N={snow:64,storm:130,leaf:20,rain:80,wind:16}[wx.k]||0,dx=view0?view.ox-view0.ox:0,dy=view0?view.oy-view0.oy:0;view0={ox:view.ox,oy:view.oy};
 if(!N||wx.a<=0){bits=[];return;}
 const k=Math.round(N*cl(w*h/300000,.6,2.2)*(slow>1?.5:1));if(bits.kind!==wx.k){bits=[];bits.kind=wx.k;}
 while(bits.length<k)bits.push({x:Math.random()*w,y:Math.random()*h,z:.5+Math.random()*.5,a:Math.random()*6.3,c:Math.random()});bits.length=k;
 const V={snow:[14,34],storm:[150,120],leaf:[34,30],rain:[-60,620],wind:[230,6]}[wx.k],t=performance.now()/1000;
 for(const b of bits){
  b.x+=V[0]*b.z*dt+dx*b.z;b.y+=V[1]*b.z*dt+dy*b.z;const x0=b.x=((b.x+30)%(w+60)+w+60)%(w+60)-30,y0=b.y=((b.y+30)%(h+60)+h+60)%(h+60)-30;
  if(wx.k==='snow'||wx.k==='storm'){const r=(wx.k==='storm'?5:6.2)*b.z,x=x0+Math.sin(t*1.1+b.a)*9*b.z;f.globalAlpha=wx.a*mix(.95,.8,s.l);f.drawImage(FLAKE,x-r,y0-r,r*2,r*2);}
  else if(wx.k==='rain'){f.globalAlpha=wx.a*.6*b.z;f.strokeStyle='#e6f1ff';f.lineWidth=1.3;f.beginPath();f.moveTo(x0,y0);f.lineTo(x0+1.6,y0-15*b.z);f.stroke();if(b.c<.3){const q=(t*1.6+b.a)%1;f.globalAlpha=wx.a*.4*(1-q);f.beginPath();f.ellipse(b.c*3.3*w,(b.a/6.3)*h,2+q*8,1+q*3.6,0,0,6.3);f.stroke();}}
  else if(wx.k==='leaf'){f.save();f.translate(x0+Math.sin(t*1.4+b.a)*14,y0+Math.cos(t*1.7+b.a)*7);f.rotate(t*1.1*b.z+b.a);f.scale(1,.55+.4*Math.sin(t*2.4+b.a));f.globalAlpha=wx.a*.95;f.fillStyle=b.c<.45?'#ffd34d':b.c<.75?'#c9481c':'#fff0a8';f.strokeStyle='#6b3a1477';f.lineWidth=.8;f.beginPath();f.ellipse(0,0,8.4*b.z,4.2*b.z,0,0,6.3);f.fill();f.stroke();f.restore();}
  else{const q=Math.sin(t*1.5+b.a);f.globalAlpha=wx.a*.34*cl(q);f.strokeStyle='#fffdf0';f.lineWidth=1.8;f.lineCap='round';f.beginPath();f.moveTo(x0-52*b.z,y0);f.quadraticCurveTo(x0,y0-10,x0+44*b.z,y0-2);if(b.c<.4)f.quadraticCurveTo(x0+62*b.z,y0-10,x0+48*b.z,y0-15);f.stroke();}
 }
}

/* Тоглоомын зураг шинэчлэгдэх бүрд гэрэл түүнтэй хамт хөдөлнө */
const rawDraw=window.draw;
if(typeof rawDraw!=='function')return;
window.draw=function(){rawDraw();if(!dead)try{paint();}catch(e){off(e);}};
function off(e){dead=true;if(zoom){view=Camera.limit({scale:zoom.s,ox:zoom.w/2-zoom.c.x*zoom.s,oy:zoom.h/2-zoom.c.y*zoom.s},zoom.w,zoom.h);zoom=null;}requestDraw();map.remove();fx.remove();btn.remove();console.warn('gerel11',e?.message);}
let tick=0;
function loop(){
 if(dead)return;requestAnimationFrame(loop);if(document.hidden||!on&&map.width<2)return;
 try{
  if(!size.width||firstPending)return start=performance.now(),undefined;   // зураг ирсний дараа үүр цайна
  const now=performance.now(),t=(now-start)/1000,open=!still.matches&&t<ONCE&&forced===null;
  if(zoom&&open&&!pointers.size){const k=1-(1-cl(t/ONCE))**3,q=zoom.s*mix(.86,1,k);view=Camera.limit({scale:q,ox:zoom.w/2-zoom.c.x*q,oy:zoom.h/2-zoom.c.y*q},zoom.w,zoom.h);requestDraw();return;}zoom=null;
  if(document.getElementById('introSetup')?.hidden===false)return start=now,undefined;   // шинэ тоглогчид комиксын дараа үүр цайна
  const step=still.matches?1000:open||bits.length?33:110;if(now-wait<step)return;wait=now;paint();
  const cost=performance.now()-now;slow=mix(slow,cost>7?3:0,.05);if(slow>2.4&&++tick>240){tick=0;off({message:'удаан төхөөрөмж'});}
 }catch(e){off(e);}
}
// Нээлтийн зөөлөн ойртолт: тоглогч дэлгэцэд хүрмэгц зогсоно
(function ready(){if(dead)return;if(!size.width||firstPending)return void setTimeout(ready,60);start=performance.now();if(!still.matches&&on&&!intro?.active&&!pointers.size)zoom={s:view.scale,c:Camera.toWorld(view,{x:size.width/2,y:size.height/2}),w:size.width,h:size.height};requestAnimationFrame(loop);})();
document.addEventListener('pointerdown',()=>{if(zoom){zoom=null;}},{capture:true});
// intro.js дараа нь ачаалагддаг тул дэлгэц нь гармагц ард нь тал нутгийг тавина
if(!curtain()){const w=new MutationObserver(()=>{if(curtain())w.disconnect();});w.observe(document.body,{childList:true,subtree:true});setTimeout(()=>w.disconnect(),20000);}
window.khotAilGerel={at(sec){forced=sec;paint(true);},weather(k){kind=k;bits=[];},get on(){return on;},get dead(){return dead;},get lamp(){return sky().l;}};
})();
