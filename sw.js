// build-sw.cjs үүсгэв. Гараар бүү зас.
'use strict';
(function worker(groups,version,songHash){
 const prefix='khot-ail-',name=prefix+version,base=self.registration.scope;
 const paths=new Set();
 for(const [dir,ext,list] of groups)
  for(const item of list.split(' '))paths.add(dir+item+ext);
 const song='assets/aya/belcheer.mp3';
 const open=()=>caches.open(name);
 const prior=url=>url+'?previous';
 async function store(cache,url,response){
  await cache.put(url,response);
  await cache.delete(prior(url));
 }
 const limited=()=>{
  const n=self.navigator.connection;
  return n?.saveData||/2g/.test(n?.effectiveType);
 };
 self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()){
   if(!key.startsWith(prefix)||key===name)continue;
   // Шинэ хувилбарыг анх нээхэд сүлжээгүй байвал өмнөх хуулбарыг ашиглана.
   const old=await caches.open(key),cache=await open();
   for(const req of await old.keys()){
    const url=req.url.split('?')[0];
    if(!url.startsWith(base)||!paths.has(url.slice(base.length)))continue;
    const r=await old.match(req);
    if(r)await cache.put(prior(url),r);
   }
   await caches.delete(key);
  }
  await self.clients.claim();
 })()));
 // Хаягийн нэмэлт утгууд зөвхөн тоглоомын тохиргоонд нөлөөлнө.
 self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(base)||req.headers.has('Range'))return;
  const file=req.url.slice(base.length).split('?')[0]||'index.html';
  if(!paths.has(file))return;
  const url=base+file;
  const result=(async()=>{
   const cache=await open().catch(()=>null);
   const hit=await cache?.match(url).catch(()=>null);
   if(hit)return {response:hit};
   let response;
   try{response=await fetch(req);}
   catch(error){
    const fallback=await cache?.match(prior(url));
    if(fallback)return {response:fallback};
    throw error;
   }
   if(cache&&file!==song&&response.status===200&&!response.redirected)
    return {response,write:store(cache,url,response.clone()).catch(()=>{})};
   return {response};
  })();
  event.respondWith(result.then(r=>r.response));
  event.waitUntil(result.then(r=>r.write,()=>{}));
 });
 let busy;
 async function fill(){
  const cache=await open();
  const files=[...paths].filter(f=>f!==song);
  async function next(){
   while(files.length&&!limited()){
    const url=base+files.shift();
    if(await cache.match(url))continue;
    try{
     const r=await fetch(url,{cache:'no-cache'});
     if(r.status===200&&!r.redirected)await store(cache,url,r);
    }catch{return;}
   }
  }
  await Promise.all([next(),next(),next()]);
 }
 async function music(data){
  const hash=await crypto.subtle.digest('SHA-256',data);
  if(Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')!==songHash)return;
  const cache=await open();
  if(!await cache.match(base+song))await store(cache,base+song,new Response(data,{headers:{'Content-Type':'audio/mpeg'}}));
 }
 self.addEventListener('message',event=>{
  if(!event.source?.url.startsWith(base))return;
  if(event.data==='levels'&&!limited()){
   if(!busy)busy=fill().finally(()=>{busy=null;});
   event.waitUntil(busy);
  }else if(event.data?.track instanceof ArrayBuffer)event.waitUntil(music(event.data.track));
 });
})([["",".js","app11 argal11 aya11 camel8 cold11 farm farm8 ger12 gerel11 hen9 house8 intro order10 pig9 pot10 race8 rack10 sar12 stove11"],["assets/aya/",".mp3","belcheer"],["assets/",".webp","icons"],["assets/v10/",".webp","aaruul-drying aaruul-rack-2-nosnow aaruul-rack-2 dairy-pot-2-nosnow dairy-pot-2 icons-v10 tarag-jar"],["assets/v11/",".webp","argal-pile-full-nosnow argal-pile-full argal-pile-low-nosnow argal-pile-low firewood-full-nosnow firewood-full firewood-low-nosnow firewood-low ger-felt ger-smoke-1 ger-smoke-2 ger-smoke-3 icons-v11 livestock-shed-nosnow livestock-shed"],["assets/v12/",".webp","emee huu ohin ovoo yerool"],["assets/v5/",".webp","autumn-1 autumn-2 bike bird-fly-1 bird-fly-2 bird-ground-1 bird-ground-2 cow dish dog-lie dog-sit ger grass pen-4-back-nosnow pen-4-back pen-4-front-nosnow pen-4-front pen-6-back-nosnow pen-6-back pen-6-front-nosnow pen-6-front rock-nosnow rock shed-nosnow shed snow-1 snow-2 snow-3 snowdrift solar-nosnow solar spring-1 spring-2 summer-1 summer-2 well-nosnow well"],["assets/v6/",".webp","comic-1 comic-2 comic-3 figure-emee figure-huu figure-ohin figure-ovoo-yerool figure-ovoo ger-stage-1 ger-stage-2 ger-stage-3 ger-stage-4 ger-stage-5 ger-stage-6 ger-stage-7 ger-stage-8 ger-stage-9 parts portrait-emee-happy portrait-emee-talk portrait-ovoo-happy portrait-ovoo-talk"],["assets/v7/",".webp","fold-5-back-nosnow fold-5-back fold-5-front-nosnow fold-5-front goat-eat goat-idle icons-v7 sheep-eat sheep-idle"],["assets/v8/",".webp","camel-brown-eat camel-brown-idle camelpen-5-back-nosnow camelpen-5-back camelpen-5-front-nosnow camelpen-5-front horse-bay-eat horse-bay-idle horse-grey-eat horse-grey-idle house-wood-nosnow house-wood icons-v8 icons-v8b khukhuur-ready khukhuur saddle-cheap saddle-fine saddle-parts zel-5-back-nosnow zel-5-back zel-5-front-nosnow zel-5-front"],["assets/v9/",".webp","chick-yellow-idle coop-3-nosnow coop-3 hen-brown-idle hen-brown-peck icons-v9 pig-pink-eat pig-pink-idle pigpen-4-back-nosnow pigpen-4-back pigpen-4-front-nosnow pigpen-4-front"],["icons/",".png","apple game-192 game-512 maskable"],["",".html","index save"],["",".webmanifest","manifest"],["",".jpg","og"]],"4c822af8e58f18fc1ae4","7b29585733f8a57b93566245ba469780bac7a87fb7b4530d594e6dec5688c174");
