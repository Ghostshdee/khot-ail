'use strict';

const FARM_TEXT={
  // Батлагдсан бичвэр.
  quests:{
    d1:['Өвлийн нөөцөө бүрдүүл','Сүүгээ зар · 20 өвс · ₮300,000'],
    d2:['Сааль арвижуул','30 литр сүү саагаарай.'],
    d3:['Өвс бэлтгэ','Захаас 10 боодол өвс аваарай.'],
    d4:['Захад нэр гарга','₮150,000-ийн сүү зараарай.'],
    d5:['Гурав дахь үнээ','Хашаандаа гурав дахь үнээгээ авчираарай.'],
    d6:['Сүүн далай','100 литр сүү саагаарай.'],
    d7:['Дөрөв дэх үнээ','Дөрөв дэх үнээгээ аваарай.'],
    d8:['Хашаагаа томсго','Хашаагаа 6 үнээ багтахаар томсгоорой.'],
    d9:['Өвөлжөөний нөөц','40 боодол өвстэй болоорой.'],
    d10:['Гарамгай саальчин','300 литр сүү саагаарай.'],
    d11:['Анхны худалдан авалт','Захын «Барилга» хэсгээс нэг юм аваарай.'],
    d12:['Айл нэмэгдлээ','Шинэ гэр аваад байрлуулаарай.'],
    d13:['Бог малын хот','Хонь ямаандаа хот бариарай.'],
    d14:['Анхны хонь','5 хоньтой болоорой.'],
    d15:['Ямаа маллая','5 ямаатай болоорой.'],
    d16:['Ноолуурын борлуулалт','Ноолуураа зах дээр зараарай.'],
    d18:['Хот дүүрлээ','20 бог малтай болоорой.'],
    d19:['Хоёр дахь хот','Хоёр дахь хотоо бариарай.'],
    d20:['Өвөөгийн хуучин сүрэг','Нийт 40 толгой малтай болоорой.'],
    d17:['Анхны төл','Анхны хурга, ишгээ хүлээж аваарай.']
  },
  dailyTasks:{title:'Өнөөдрийн ажил',gift:'Эмээгийн бэлэг',tomorrow:'Маргааш шинэ ажил ирнэ',
    dd1:['Өглөөний сааль','10 литр сүү саагаарай.'],
    dd2:['Наймааны цаг','20 литр сүү зараарай.'],
    dd3:['Малаа тэжээ','Малаа 10 удаа тэжээгээрэй.'],
    dd4:['Өвс татах','Захаас 5 боодол өвс аваарай.'],
    dd5:['Ноос хураалт','Хонь ямаагаа 3 удаа хураагаарай.'],
    dd6:['Ноосны наймаа','Ноосоо зах дээр зараарай.'],
    dd7:['Ноолуурын наймаа','Ноолуураа зах дээр зараарай.']},
  quotes:{d20:'Өвөө: «Миний залуу насны сүрэг шиг боллоо!»'},
  people:{ovoo:['Ө','Өвөө'],emee:['Э','Эмээ']},
  board:'Өвөө эмээгийн даалгавар',claim:'Шагнал авах',
  upcoming:'Шинэ даалгавар удахгүй',now:'Одооноос эхлэн',
  reward:'Шагнал: ',hay:' өвс',xp:' оноо',
  save:'Ахицаа хадгалах',count:'Хэдэн хүн тоглож байгааг нэргүйгээр тоолдог.',played:'Тоглосон: ',hour:' ц ',minute:' мин',
  progress:{title:'Миний ахиц',close:'Хаах',days:' өдөр',streak:' өдөр дараалан',rows:['Тоглосон хугацаа','Түвшин','Үхэр','Хонь','Ямаа','Гэр','Хот','Дуусгасан даалгавар','Өдөр тутмын ажил','Өглөөний цай']},
  newUnlock:'Шинэ: ',nextUnlock:'Дараагийн нээлт: ',level:'-р түвшин — ',
  soon:' (удахгүй)',later:'Удахгүй: адуу, тэмээ, модон байшин',
  shop:{market:'Зах',buildings:'Барилга',buy:'Авах',locked:'🔒 ',level:'-р түвшин',money:'Мөнгө хүрэхгүй',limit:'Дээд тоонд хүрсэн',stage:'Эхлээд гэр, хашаагаа байрлуулаарай.',gers:'Хот нэмэхэд шинэ гэр хэрэгтэй',bought:' авлаа. Байрлуулаад «Болсон» дээр дараарай.',names:{dish:'Антен',solar:'Нарны панель',gerSmall:'Бага гэр',bike:'Мотоцикл',gerBig:'Том гэр',shed:'Модон саравч',well:'Худаг',fold:'Бог малын хот'}},
  herd:{
    wool:{row:'Ноос зарах',per:'1 кг = ',product:' кг ноос'},
    cashmere:{row:'Ноолуур зарах',per:'1 г = ',product:' г ноолуур'},
    sheep:{row:'Хонь авах',button:'Хонь · ',name:' хонь'},
    goat:{row:'Ямаа авах',button:'Ямаа · ',name:' ямаа'},
    hay:{row:'Өвс авах',button:'50 өвс · ',arrived:'50 өвс авлаа.'},
    sell:'Зарах · ',sold:' зарлаа. +',all:' · Бүгдийг зарна',flock:'Бог мал ',noFold:'Эхлээд хот бариарай',full:'Хот дүүрсэн байна',arrived:['Шинэ',' хотонд ирлээ.'],
    harvest:' хураалаа: ',fed:' мал тэжээлээ',noHay:'Өвс дууслаа. Захаас өвс аваарай.',eating:'Хонь ямаа идэж байна…',
    repaired:'Бог малын хадгалалтыг нөөцөлж засав.'
  },
  gift:{title:'Өвөө эмээгийн бэлэг: +',hay:' өвс'},
  start:'Өвөө эмээ хашаа барихад тань тусаллаа: +',
  away:{title:'Эмээ таныг байхгүй үед малаа бэлчээрлүүлж ',earned:' оллоо ('},
  daily:{title:'Эмээгийн өглөөний цай: ',big:'Эмээгийн 7 хоногийн том бэлэг! ',hay:' өвс',day:'-р өдөр'},
  breed:{
    young:' · Төл: ',name:{sheep:'хурга',goat:'ишиг',cow:'тугал'},born:' төрлөө!',
    one:{sheep:'Хурга төрлөө!',goat:'Ишиг төрлөө!',cow:'Тугал төрлөө!'},
    grewOne:{sheep:'Хурга том хонь болов.',goat:'Ишиг том ямаа болов.',cow:'Тугал том үнээ болов.'},
    grew:{sheep:' хурга том хонь болов.',goat:' ишиг том ямаа болов.',cow:' тугал том үнээ болов.'},
    repaired:'Төлийн хадгалалтыг нөөцөлж засав.'
  },
  unlocks:{
    basics:'Үхэр, сүү, өвс, барих',quests:'Өвөө эмээгийн даалгавар',
    dish:'Дэлгүүр: антен',daily:'Өдөр тутмын даалгавар, өглөөний цай',
    solar:'Нарны панель',fold:'Бог малын хот, хонь',gerSmall:'Бага гэр',
    goat:'Ямаа',bike:'Мотоцикл',gerBig:'Том гэр',hayBulk:'50 өвс',
    shed:'Модон саравч',fold2:'2 дахь хот',fold3:'3 дахь хот',future:'Адуу, тэмээ, модон байшин'
  }
};

const FARM={
quests:[
{id:'d1',who:null,kind:'steps',target:3,reward:{money:0,hay:0,xp:0}},
{id:'d2',who:'emee',kind:'milked',target:30,reward:{money:90000,hay:1,xp:15}},
{id:'d3',who:'ovoo',kind:'hayBought',target:10,reward:{money:120000,hay:0,xp:20}},
{id:'d4',who:'emee',kind:'soldMoney',target:150000,reward:{money:150000,hay:1,xp:25}},
{id:'d5',who:'ovoo',kind:'cows',target:3,reward:{money:450000,hay:2,xp:40}},
{id:'d6',who:'emee',kind:'milked',target:100,reward:{money:240000,hay:1,xp:40}},
{id:'d7',who:'ovoo',kind:'cows',target:4,reward:{money:450000,hay:2,xp:50}},
{id:'d8',who:'ovoo',kind:'capacity',target:6,reward:{money:600000,hay:0,xp:50}},
{id:'d9',who:'ovoo',kind:'hay',target:40,reward:{money:300000,hay:0,xp:50}},
{id:'d10',who:'emee',kind:'milked',target:300,reward:{money:1500000,hay:3,xp:60}},
{id:'d11',who:'emee',kind:'bought',target:1,reward:{money:300000,hay:0,xp:20}},
{id:'d12',who:'ovoo',kind:'gers',target:3,reward:{money:900000,hay:3,xp:60}},
{id:'d13',who:'ovoo',kind:'folds',target:1,reward:{money:600000,hay:3,xp:5}},
{id:'d14',who:'ovoo',kind:'sheep',target:5,reward:{money:900000,hay:0,xp:6}},
{id:'d15',who:'ovoo',kind:'goat',target:5,reward:{money:900000,hay:0,xp:6}},
{id:'d16',who:'emee',kind:'soldCashmere',target:1,reward:{money:450000,hay:0,xp:5}},
{id:'d18',who:'ovoo',kind:'flock',target:20,reward:{money:1500000,hay:5,xp:10}},
{id:'d19',who:'ovoo',kind:'folds',target:2,reward:{money:1500000,hay:0,xp:10}},
{id:'d20',who:'ovoo',kind:'animals',target:40,reward:{money:3000000,hay:10,xp:20}},
{id:'d17',who:'emee',kind:'born',target:1,reward:{money:300000,hay:2,xp:40}}
],
unlocks:[
{level:1,ids:['basics'],soon:false},
{level:2,ids:['quests'],soon:false},
{level:3,ids:['dish','daily'],soon:false},
{level:4,ids:['solar'],soon:false},
{level:5,ids:['fold'],soon:false},
{level:6,ids:['gerSmall'],soon:false},
{level:7,ids:['goat'],soon:false},
{level:8,ids:['bike'],soon:false},
{level:10,ids:['gerBig','hayBulk'],soon:false},
{level:12,ids:['shed'],soon:false},
{level:14,ids:['fold2'],soon:false},
{level:18,ids:['fold3'],soon:false},
{level:20,ids:['future'],soon:true}
],
tasks:[['emee',10,60000,2],['emee',20,90000,3],['ovoo',10,60000,2],['ovoo',5,90000,3],['ovoo',3,120000,3],['emee',1,120000,3],['emee',1,150000,4]].map(([who,target,money,xp],i)=>({id:'dd'+(i+1),who,target,reward:{money,hay:0,xp}})),
activeGap:60000,
// Нэг удаагийн туршилтын бэлэг.
gift:{key:'khot-ail-v7-gift',money:10000000,hay:20,level:7},
// Хашаа байрлуулах бэлэг.
start:{money:850000},
daily:{key:'khot-ail-v7-daily',zone:'Asia/Ulaanbaatar',unit:100000,cap:7,hay:2,bigMoney:1000000,bigHay:10},
// Эзгүйн орлого.
away:{key:'khot-ail-v7-away',min:300000,max:28800000,cycle:900000,save:30000,milk:3},
// Төллөлтийн хугацаа.
breed:{interval:604800000,grow:2592000000,min:2},
shop:[{type:'dish',level:3,price:350000},{type:'solar',level:4,price:1200000},{type:'fold',level:5,price:800000},{type:'gerSmall',level:6,price:3500000},{type:'bike',level:8,price:4000000},{type:'gerBig',level:10,price:7500000},{type:'shed',level:12,price:6000000}],
// Хотын багтаамж, мөчлөг.
herd:{perFold:20,cycle:60000,foldLevels:[5,14,18],sheep:{level:5,price:490000,yield:2,product:'wool'},goat:{level:7,price:320000,yield:30,product:'cashmere'},prices:{wool:2500,cashmere:135},hayBulk:{level:10,amount:50,price:750000}}
};

const FARM_ART={
ovoo:'assets/v6/portrait-ovoo-talk.webp',
emee:'assets/v6/portrait-emee-talk.webp'
};

const Quests=(()=>{
const KEY='khot-ail-v8-quests';
// Дутуу тоолуур тэг.
const added=['bought','soldCashmere'],zero={bought:0,soldCashmere:0};
const fields=['fed','milked','soldL','soldMoney','hayBought','cowsBought',...added];
const number=n=>Number.isSafeInteger(n)&&n>=0;
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const missing=(o,k)=>added.includes(k)&&!(k in o);
const fresh=()=>({version:1,chain:0,start:{},counts:{fed:0,milked:0,soldL:0,soldMoney:0,hayBought:0,cowsBought:0,bought:0,soldCashmere:0},claimed:[],playMs:0});
function valid(q){
if(!object(q)||q.version!==1||!number(q.chain)||q.chain>Math.max(27,FARM.quests.length)||!number(q.playMs))return false;
if(!object(q.counts)||!fields.every(k=>number(q.counts[k])||missing(q.counts,k))||!object(q.start))return false;
if(q.chain===0?Object.keys(q.start).length!==0:!fields.every(k=>(number(q.start[k])||missing(q.start,k))&&(q.start[k]??0)<=(q.counts[k]??0)))return false;
const ids=[...FARM.quests,...['d21','d22','d23','d24','d25','d26','d27'].slice(FARM.quests.length-20).map(id=>({id}))].slice(1,q.chain).map(d=>d.id);
return Array.isArray(q.claimed)&&q.claimed.length===ids.length&&ids.every((id,i)=>q.claimed[i]===id);
}
const copy=q=>{const n={...q,start:q.chain?{...zero,...q.start}:{},counts:{...zero,...q.counts},claimed:[...q.claimed]};if(DayTasks.valid(q.daily))n.daily={...q.daily,ids:[...q.daily.ids],counts:{...q.daily.counts},done:[...q.daily.done]};else delete n.daily;return n;};
function parse(raw){try{const q=JSON.parse(raw);return valid(q)?copy(q):fresh();}catch{return fresh();}}
function current(q,state,progress){
if(q.chain===0&&state.celebrated){q.chain=1;q.start={...q.counts};}
const def=FARM.quests[q.chain];
if(!def)return {def:null,value:0,target:0,done:false};
const value=def.kind==='steps'?state.steps.filter(Boolean).length:
def.kind==='cows'?state.cows.length:
def.kind==='capacity'?state.capacity:
def.kind==='hay'?state.hay:
def.kind==='gers'?state.layout.filter(i=>i.type==='gerSmall'||i.type==='gerBig').length:
def.kind==='folds'?Herd.placed(state).length:
def.kind==='flock'?Herd.count(state,'flock')+Breed.young(state,'flock'):
['sheep','goat'].includes(def.kind)?Herd.count(state,def.kind):
def.kind==='born'?Breed.born(state):
def.kind==='animals'?state.cows.length+Herd.count(state)+Breed.young(state):((typeof Farm8==='undefined'?undefined:Farm8.value(def,state))??Math.max(0,(q.counts[def.kind]??0)-(q.start[def.kind]??0)));
return {def,value,target:def.target,done:value>=def.target};
}
function observe(q,before,after,action){
const next=copy(q);
current(next,before);
const add=(key,n)=>{if(number(n))next.counts[key]=Math.min(Number.MAX_SAFE_INTEGER,(next.counts[key]??0)+n);};
if(action==='feed')add('fed',after.cows.filter((c,i)=>before.cows[i]&&c.fedAt!==null&&c.fedAt!==before.cows[i].fedAt).length);
if(action==='milk')add('milked',after.milk-before.milk);
if(action==='sell'){add('soldL',before.milk-after.milk);add('soldMoney',after.money-before.money);}
if(action==='cashmere')add('soldCashmere',Herd.stock(before,'cashmere')-Herd.stock(after,'cashmere'));
if(action==='hay'||action==='hayTen')add('hayBought',after.hay-before.hay);
if(action==='cow')add('cowsBought',after.cows.length-before.cows.length);
if(action==='buyBuilding'&&after.money<before.money)add('bought',after.storage.length-before.storage.length);
current(next,after);
return next;
}
function claim(q,state,progress){
const next=copy(q),active=current(next,state,progress);
if(!active.def||active.def.id==='d1'||!active.done||next.claimed.includes(active.def.id))return {q:next,reward:null};
next.claimed.push(active.def.id);next.chain++;next.start={...next.counts};
return {q:next,reward:{...active.def.reward}};
}
function time(q,elapsed,visible){
return {...q,playMs:Math.min(Number.MAX_SAFE_INTEGER,q.playMs+(visible&&number(elapsed)&&elapsed<=FARM.activeGap?elapsed:0))};
}
return {KEY,fresh,valid,parse,observe,current,claim,time,reset:fresh,load(storage){const raw=storage.getItem(KEY);return parse(raw===null?storage.getItem('khot-ail-v7-quests'):raw);}};
})();

function farmReward(before,oldProgress,reward){
let next={...before,money:before.money+reward.money,hay:before.hay+reward.hay,steps:[...before.steps]},p=oldProgress;
const levels=[];
Rules.evaluate(next);
let xp=reward.xp+Progress.xpFor('step',next.steps.filter((done,i)=>done&&!before.steps[i]).length);
while(xp>0){
const applied=Progress.apply(p,xp);p=applied.progress;levels.push(...applied.levels);
const steps=[...next.steps];
next={...next,money:next.money+applied.reward.money,hay:next.hay+applied.reward.hay,steps:[...steps]};
Rules.evaluate(next);
xp=Progress.xpFor('step',next.steps.filter((done,i)=>done&&!steps[i]).length);
}
return {state:next,progress:p,levels};
}
// Туршилтын бэлэг.
function farmGift(s,p){const g=FARM.gift;return farmReward({...s,money:s.money+g.money,hay:s.hay+g.hay},p,{money:0,hay:0,xp:Math.max(0,Progress.floorXp(g.level)-p.xp)});}
// Өдрийн бэлэг.
const Daily=(()=>{
  const D=FARM.daily,shape=/^\d{4}-\d{2}-\d{2}$/;
  let formatter=null;
  function dayOf(ms){
    if(!Number.isFinite(ms))return '';
    try{formatter=formatter||new Intl.DateTimeFormat('en-CA',{timeZone:D.zone,year:'numeric',month:'2-digit',day:'2-digit'});const p=Object.fromEntries(formatter.formatToParts(new Date(ms)).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day;}
    catch{return new Date(ms+8*3600000).toISOString().slice(0,10);}
  }
  const dayMs=day=>Date.parse(day+'T00:00:00Z');
  const valid=d=>Boolean(d)&&typeof d==='object'&&!Array.isArray(d)&&d.version===1&&typeof d.day==='string'&&shape.test(d.day)&&Number.isFinite(dayMs(d.day))&&new Date(dayMs(d.day)).toISOString().slice(0,10)===d.day&&Number.isSafeInteger(d.streak)&&d.streak>=1;
  function parse(raw){try{const d=JSON.parse(raw);return valid(d)?{version:1,day:d.day,streak:d.streak}:null;}catch{return null;}}
  function gift(streak){
    const big=streak%7===0;
    return {money:D.unit*Math.min(streak,D.cap)+(big?D.bigMoney:0),hay:D.hay+(big?D.bigHay:0),big};
  }
  // Бэлэг сонгох.
  function next(saved,now){
    const today=dayOf(now);
    if(!shape.test(today))return null;
    if(saved&&(today<=saved.day))return null;
    const streak=saved&&dayMs(saved.day)+86400000===dayMs(today)?saved.streak+1:1;
    if(!Number.isSafeInteger(streak))return null;
    return {record:{version:1,day:today,streak},reward:gift(streak)};
  }
  return {dayOf,valid,parse,gift,next};
})();
// Өдрийн ажлын сонголт, тоолуур, нэг удаагийн шагнал.
const DayTasks=(()=>{
const defs=FARM.tasks,byId=id=>defs.find(d=>d.id===id),whole=n=>Number.isSafeInteger(n)&&n>=0;
function valid(d){return !!d&&(d.completed===undefined||whole(d.completed))&&typeof d.day==='string'&&Daily.valid({version:1,day:d.day,streak:1})&&Array.isArray(d.ids)&&d.ids.length===3&&new Set(d.ids).size===3&&d.ids.every(byId)&&d.counts&&d.ids.every(id=>whole(d.counts[id]))&&Array.isArray(d.done)&&new Set(d.done).size===d.done.length&&d.done.every(id=>d.ids.includes(id)&&d.counts[id]>=byId(id).target)&&typeof d.gift==='boolean'&&(!d.gift||d.done.length===3);}
function fresh(day,s){const pool=defs.filter((d,i)=>i<4||i===4&&Herd.count(s)>0||i===5&&Herd.count(s,'sheep')>0||i===6&&Herd.count(s,'goat')>0),n=Date.parse(day+'T00:00:00Z')/86400000,ids=Array.from({length:3},(_,i)=>pool[((n+i)%pool.length+pool.length)%pool.length].id);return {day,ids,counts:Object.fromEntries(ids.map(id=>[id,0])),done:[],gift:false};}
function next(saved,s,now,event){
const day=Daily.dayOf(now);if(!Daily.valid({version:1,day,streak:1}))return null;
const d=valid(saved)&&day<=saved.day?{...saved,counts:{...saved.counts},done:[...saved.done]}:{...fresh(day,s),completed:valid(saved)?saved.completed||0:0},rewards=[];
if(day<d.day)return {daily:d,rewards};
if(event){const [b,a,k]=event,stock=(s,k)=>Herd.stock(s,k),fed=k==='feed'&&a.cows.some((c,i)=>b.cows[i]&&c.fedAt!==null&&c.fedAt!==b.cows[i].fedAt)||k==='tend'&&Herd.KINDS.some(k=>Herd.list(a,k).some((c,i)=>c.fedAt!==null&&c.fedAt!==Herd.list(b,k)[i]?.fedAt)),harvest=k==='tend'&&(stock(a,'wool')>stock(b,'wool')||stock(a,'cashmere')>stock(b,'cashmere'));
const values={dd1:k==='milk'?a.milk-b.milk:0,dd2:k==='sell'?b.milk-a.milk:0,dd3:fed?1:0,dd4:['hay','hayTen'].includes(k)?a.hay-b.hay:0,dd5:harvest?1:0,dd6:k==='wool'?stock(b,k)-stock(a,k):0,dd7:k==='cashmere'?stock(b,k)-stock(a,k):0};
for(const id of d.ids)if(whole(values[id]))d.counts[id]=Math.min(byId(id).target,d.counts[id]+values[id]);}
for(const id of d.ids)if(!d.done.includes(id)&&d.counts[id]>=byId(id).target){d.done.push(id);rewards.push([id,byId(id).reward]);}
if(d.done.length===3&&!d.gift){d.gift=true;d.completed=Math.min(Number.MAX_SAFE_INTEGER,(d.completed||0)+1);rewards.push(['gift',{money:100000,hay:2,xp:0}]);}
return {daily:d,rewards};
}
return {valid,fresh,next,byId};
})();
// Анхны бэлэг.
const startBonus=(from,to)=>from!=='gifted'&&to==='gifted'?FARM.start.money:0;
function farmCommit(before,next,action,xp,message){
const a=farmReward(next,progress,{money:0,hay:0,xp});state=a.state;progress=a.progress;pendingLevels.push(...a.levels);
farmUI.observe(before,state,action);save();update();toast(message);
}

// Хонь эхнээс, ямаа сүүлээс.
const Herd=(()=>{
const H=FARM.herd,P=H.perFold,KINDS=['sheep','goat'],whole=n=>Number.isSafeInteger(n)&&n>=0,obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const validFlock=f=>obj(f)&&KINDS.every(k=>f[k]===undefined||Array.isArray(f[k])&&f[k].every(a=>obj(a)&&(a.fedAt===null||whole(a.fedAt))));
const list=(s,k)=>validFlock(s.flock)&&s.flock[k]||[],count=(s,k)=>KINDS.includes(k)?list(s,k).length:list(s,'sheep').length+list(s,'goat').length,stock=(s,k)=>whole(s[k])?s[k]:0;
const placed=s=>s.layout.filter(i=>i.type==='fold'),capacity=s=>placed(s).length*P,status=(a,now)=>a.fedAt===null?'hungry':now-a.fedAt>=H.cycle?'ready':'waiting';
const copy=s=>({...s.flock,sheep:[...list(s,'sheep')],goat:[...list(s,'goat')]});
const done=(s,next,reason,extra)=>!reason&&Rules.valid(next)?{state:next,changed:true,reason:'',...extra}:{state:s,changed:false,reason:reason||'invalid'};
const why=(s,level,k)=>H.prices[k]?stock(s,k)?'':'empty':k==='hay'?level<H.hayBulk.level?'level':s.money<H.hayBulk.price?'money':'':level<H[k].level?'level':!placed(s).length?'noFold':count(s)+Breed.young(s,'flock')>=capacity(s)?'full':s.money<H[k].price?'money':'';
function arrange(s){
const folds=placed(s),cap=folds.length*P,groups=folds.map(fold=>({fold,animals:[]})),sheep=Math.min(count(s,'sheep'),cap),goat=Math.min(count(s,'goat'),cap-sheep);
for(let i=0;i<sheep;i++)groups[i/P|0].animals.push({kind:'sheep',index:i,slot:i%P});
for(let i=0,g=cap-1;i<goat;i++,g--)groups[g/P|0].animals.push({kind:'goat',index:i,slot:g%P});
return groups;
}
// Өвсний дөрөвний нэгээр тооцно.
function tend(s,id,now){
const group=arrange(s).find(g=>g.fold.id===id),r={state:s,changed:false,harvested:{sheep:0,goat:0},fed:0,left:0},h=r.harvested,flock=copy(s),hungry=[];let q=s.hay*4;
if(!group)return r;
for(const {kind:k,index:i} of group.animals){const a=flock[k][i],st=status(a,now);if(st==='ready'){flock[k][i]={...a,fedAt:null};h[k]++;}if(st!=='waiting')hungry.push([k,i]);}
r.fed=Math.min(hungry.length,Math.floor(q*5/2));r.left=hungry.length-r.fed;q-=Math.ceil(2*r.fed/5);
for(const [k,i] of hungry.slice(0,r.fed))flock[k][i]={...flock[k][i],fedAt:now};
const next={...s,flock,hay:q/4,wool:stock(s,'wool')+h.sheep*H.sheep.yield,cashmere:stock(s,'cashmere')+h.goat*H.goat.yield};
return h.sheep+h.goat+r.fed?{...r,...done(s,next,'')}:r;
}
function trade(s,level,k){
const reason=why(s,level,k),n=stock(s,k),p=H.prices[k],b=H.hayBulk,flock=copy(s);if(!reason&&H[k]?.yield)flock[k]=[...flock[k],{fedAt:null}];
return done(s,p?{...s,[k]:0,money:s.money+n*p}:k==='hay'?{...s,money:s.money-b.price,hay:s.hay+b.amount}:{...s,money:s.money-(reason?0:H[k].price),flock},reason,{amount:n,money:n*p});
}
return {KINDS,list,count,stock,placed,capacity,status,arrange,tend,why,trade,
broken:s=>[['flock',validFlock],['wool',whole],['cashmere',whole]].filter(([k,ok])=>Object.hasOwn(s,k)&&!ok(s[k])).map(([k])=>k),
foldReason(s,level){const n=Layout.total(s,'fold');return n>=H.foldLevels.filter(l=>level>=l).length?{reason:'level',level:H.foldLevels[n]}:{reason:n>=s.layout.filter(i=>i.type.startsWith('ger')).length-1?'gers':''};}
};
})();

// Төллөлт.
const Breed=(()=>{
const B=FARM.breed,KINDS=['sheep','goat','cow'],whole=n=>Number.isSafeInteger(n)&&n>=0,obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const youngOk=y=>obj(y)&&KINDS.every(k=>y[k]===undefined||Array.isArray(y[k])&&y[k].every(a=>obj(a)&&whole(a.bornAt)));
const breedOk=b=>obj(b)&&KINDS.every(k=>b[k]===undefined||obj(b[k])&&whole(b[k].at));
const list=(s,k)=>youngOk(s.young)&&s.young[k]||[],born=s=>whole(s.born)?s.born:0;
const young=(s,k)=>(k==='flock'?['sheep','goat']:k?[k]:KINDS).reduce((n,x)=>n+list(s,x).length,0);
const adults=(s,k)=>k==='cow'?s.cows.length:Herd.count(s,k);
const room=(s,k)=>k==='cow'?s.cows.length+young(s,'cow')<s.capacity:Herd.placed(s).length>0&&Herd.count(s)+young(s,'flock')<Herd.capacity(s);
const broken=s=>[['young',youngOk],['breed',breedOk],['born',whole]].filter(([k,ok])=>Object.hasOwn(s,k)&&!ok(s[k])).map(([k])=>k);
function grow(w,k){
if(k==='cow'){if(w.cows.length>=w.capacity)return false;w.cows=[...w.cows,{fedAt:null}];return true;}
w.flock={...w.flock,sheep:[...Herd.list(w,'sheep')],goat:[...Herd.list(w,'goat')]};w.flock[k].push({fedAt:null});return true;
}
// Хугацаа нөхөхгүй.
function tick(s,now){
const r={state:s,changed:false,born:{},grew:{}};
if(!Number.isFinite(now)||!s||s.stage!=='gifted'||broken(s).length||Herd.broken(s).includes('flock'))return r;
const w={...s,young:{sheep:[...list(s,'sheep')],goat:[...list(s,'goat')],cow:[...list(s,'cow')]},breed:{...(breedOk(s.breed)?s.breed:{})}};
let total=born(s),dirty=false;
for(const k of KINDS){
w.young[k]=w.young[k].filter(y=>{if(now-y.bornAt<B.grow||!grow(w,k))return true;r.grew[k]=(r.grew[k]||0)+1;dirty=true;return false;});
if(adults(w,k)<B.min)continue;
const b=w.breed[k];
if(!b){w.breed[k]={at:now};dirty=true;continue;}
if(now<b.at||now-b.at<B.interval||!room(w,k))continue;
w.young[k]=[...w.young[k],{bornAt:now}];w.breed[k]={at:now};total++;r.born[k]=(r.born[k]||0)+1;dirty=true;
}
const next={...w,born:total};
return dirty&&Rules.valid(next)?{...r,state:next,changed:true}:{...r,born:{},grew:{}};
}
// Дараагийн мөч.
function due(s,now){
if(!s||s.stage!=='gifted'||broken(s).length)return Infinity;
const times=[];
for(const k of KINDS){const b=breedOk(s.breed)&&s.breed[k];if(b&&adults(s,k)>=B.min)times.push(b.at+B.interval);for(const y of list(s,k))times.push(y.bornAt+B.grow);}
return Math.min(Infinity,...times.filter(t=>t>now));
}
// Төлийн сул байр.
function arrange(s){
const P=FARM.herd.perFold,folds=Herd.placed(s),cap=folds.length*P,groups=folds.map(fold=>({fold,animals:[]}));
const sa=Math.min(Herd.count(s,'sheep'),cap),ga=Math.min(Herd.count(s,'goat'),cap-sa),ys=Math.min(list(s,'sheep').length,cap-sa-ga),yg=Math.min(list(s,'goat').length,cap-sa-ga-ys);
for(let i=0;i<ys;i++)groups[(sa+i)/P|0].animals.push({kind:'sheep',index:i,slot:(sa+i)%P});
for(let i=0;i<yg;i++){const n=cap-1-ga-i;groups[n/P|0].animals.push({kind:'goat',index:i,slot:n%P});}
return groups;
}
return {KINDS,young,born,list,broken,tick,due,foldYoung:(s,id)=>arrange(s).find(g=>g.fold.id===id)?.animals||[]};
})();

// Эзгүйн бэлчээр.
const Away=(()=>{
const A=FARM.away,H=FARM.herd,safe=n=>Number.isSafeInteger(n)&&n>=0;
const valid=r=>Boolean(r)&&typeof r==='object'&&!Array.isArray(r)&&r.version===1&&safe(r.seenAt);
function parse(raw){try{const r=JSON.parse(raw);return valid(r)?{version:1,seenAt:r.seenAt}:null;}catch{return null;}}
function earn(s,awayMs,now){
const none={cycles:0,money:0};
if(!Number.isFinite(awayMs)||awayMs<A.min)return none;
const cycles=Math.floor(Math.min(awayMs,A.max)/A.cycle),cap=Herd.capacity(s),sheep=Math.min(Herd.count(s,'sheep'),cap),goat=Math.min(Herd.count(s,'goat'),cap-sheep);
const milk=PRICES.milk+(Rules.milkBonusActive(now)?PRICES.milkBonus:0);
const money=cycles*(s.cows.length*A.milk*milk+sheep*H.sheep.yield*H.prices.wool+goat*H.goat.yield*H.prices.cashmere);
return safe(money)?{cycles,money}:none;
}
// Цаг буцвал олгохгүй.
function claim(s,seenAt,now){
if(!safe(seenAt)||!Number.isFinite(now)||now-seenAt<A.min)return null;
const ms=Math.min(now-seenAt,A.max),r=earn(s,ms,now);
return r.money>0?{...r,ms:Math.floor(ms/60000)*60000}:null;
}
return {valid,parse,earn,claim};
})();

// Зураггүй үед кодын дүрс.
const HerdArt=(()=>{
const files={'sheep-idle':'assets/v7/sheep-idle.webp','sheep-eat':'assets/v7/sheep-eat.webp','goat-idle':'assets/v7/goat-idle.webp','goat-eat':'assets/v7/goat-eat.webp','fold-5-back':'assets/v7/fold-5-back.webp','fold-5-front':'assets/v7/fold-5-front.webp','fold-5-back-nosnow':'assets/v7/fold-5-back-nosnow.webp','fold-5-front-nosnow':'assets/v7/fold-5-front-nosnow.webp','icons-v7':'assets/v7/icons-v7.webp'},icons=[],cells=['wool','cashmere','sheep','goat','fold'];
function sync(){
if(progress.level<5&&!Layout.total(state,'fold')&&!Herd.count(state)&&!Breed.young(state,'flock'))return;
for(const name of Object.keys(files))if(!name.startsWith('fold-')||name.endsWith('-nosnow')===(seasonKey!=='winter')){
const im=artwork[name];if(!im||im.src)continue;
const loaded=im.onload;im.onload=()=>{loaded?.();for(const [c,k] of icons)paint(c,k);};im.src=files[name];
}
}
function cell(g,k,x,y,w,h){const im=artwork['icons-v7'],i=cells.indexOf(k);if(i<0||!imageReady(im)||im.failed)return false;g.drawImage(im,i*128,0,128,128,x,y,w,h);return true;}
function paint(c,k){const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);if(!cell(g,k,0,0,c.width,c.height)){g.save();g.scale(c.width/40,c.height/40);if(k==='wool'||k==='cashmere')puffs(g,20,20,[[-5,2,5],[0,-3,6],[5,2,5]],k==='wool'?['#b9b2a4','#fbf9f4']:['#a8875d','#ead2a8']);else animal(g,k==='goat'?'goat':'sheep',0,false,18,32,true);g.restore();}}
const o=(g,x,y,rx,ry,c)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.3);g.fillStyle=c;g.fill();};
const puffs=(g,x,y,list,cols)=>{for(const [r,c] of [[1.3,cols[0]],[0,cols[1]]])for(const [dx,dy,rx,ry=rx] of list)o(g,x+dx,y+dy,rx+r,ry+r,c);};
function animal(g,kind,i,eat,x,y,fallback=false){
const name=kind+(eat?'-eat':'-idle'),s=SPRITES[name],im=artwork[name];
if(!fallback&&s&&imageReady(im)&&!im.failed){g.save();g.translate(x,y);if(seed(i,kind==='sheep'?731:739)%2)g.scale(-1,1);g.drawImage(im,s.x,s.y,s.w,s.h,-s.ax+24*(s.fw-s.fd),-s.ay+12*(s.fw+s.fd),s.w,s.h);g.restore();return;}
const sheep=kind==='sheep',[edge,body,head=body]=sheep?['#b9b2a4','#f8f5ef',['#2b2523','#6e4a31'][i%2]]:[['#5e3c22','#8a5a35'],['#171412','#34302d'],['#b5a891','#efe9dd']][i%3],hy=y-(eat?9:21);
g.fillStyle=sheep?head:'#2e2622';for(const d of [-10,-5,4,9])g.fillRect(x+d,y-12,2.5,12);
puffs(g,x,y,sheep?[[-9,-18,8],[0,-22,9],[9,-18,8],[0,-14,9]]:[[0,-19,14,8]],[edge,body]);
sheep||(g.fillStyle='#6d6258',g.fillRect(x+12,hy-12,2,7));
o(g,x+17,hy,5,7,head);
}
return {animal,sync,
icon(c,k='fold'){icons.push([c,k]);paint(c,k);},
badge(g,p){g.beginPath();g.roundRect(-15,-14,30,28,8);g.fillStyle='#fff6d9';g.fill();g.strokeStyle='#ae966e';g.lineWidth=1;g.stroke();if(!cell(g,p,-12,-12,24,24))puffs(g,0,0,[[-5,2,5],[0,-3,6],[5,2,5]],{wool:['#b9b2a4','#fbf9f4'],cashmere:['#a8875d','#ead2a8'],hay:['#a8792a','#e5bf5c']}[p]);}
};
})();

const Shop={
offer(state,progress,type){
const item=FARM.shop.find(i=>i.type===type);
let reason=!item?'unknown':state.stage!=='gifted'?'stage':progress.level<item.level?'level':Layout.total(state,type)>=Layout.LIMITS[type]?'limit':'',level=item?.level;
if(!reason&&type==='fold')({reason,level=level}=Herd.foldReason(state,progress.level));
if(!reason&&state.money<item.price)reason='money';
return {item,reason,level};
},
buy(state,progress,type){
const {item,reason}=Shop.offer(state,progress,type);
if(reason||!Rules.valid(state))return {state,changed:false,reason:reason||'invalid'};
const next={...state,money:state.money-item.price,storage:[...state.storage,type]};
return Rules.valid(next)?{state:next,changed:true,reason:''}:{state,changed:false,reason:'invalid'};
}
};

function farmUnlockText(level){
const names=row=>row.ids.map(id=>FARM_TEXT.unlocks[id]+((Array.isArray(row.soon)?row.soon.includes(id):row.soon)?FARM_TEXT.soon:'')).join(' · ');
const unlocked=FARM.unlocks.find(row=>row.level===level);
const next=FARM.unlocks.find(row=>row.level>level);
return [unlocked?FARM_TEXT.newUnlock+names(unlocked):'',next?FARM_TEXT.nextUnlock+next.level+FARM_TEXT.level+names(next):FARM_TEXT.later].filter(Boolean).join('\n');
}

function createShopUI(make,text,guarded){
const dialog=$('marketDialog'),original=Array.from(dialog.children),labels=FARM_TEXT.shop;
const tabs=make('div','farmTabs',dialog);tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label',labels.market);
const marketTab=make('button','farmMarketTab',tabs),buildTab=make('button','farmBuildTab',tabs);
const market=make('div','farmMarketPanel',dialog),buildings=make('div','farmBuildPanel',dialog);
market.setAttribute('role','tabpanel');buildings.setAttribute('role','tabpanel');
market.setAttribute('aria-labelledby',marketTab.id);buildings.setAttribute('aria-labelledby',buildTab.id);
for(const node of original)if(node.id!=='marketBalance'&&!node.classList.contains('dialog-top'))market.appendChild(node);
function select(build){
market.hidden=build;buildings.hidden=!build;
for(const [tab,on] of [[marketTab,!build],[buildTab,build]]){tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;}
}
for(const [tab,panel,label,on] of [[marketTab,market,labels.market,false],[buildTab,buildings,labels.buildings,true]]){
tab.type='button';tab.setAttribute('role','tab');tab.setAttribute('aria-controls',panel.id);text(tab,label);
tab.addEventListener('click',guarded(()=>{select(on);render();}));
tab.addEventListener('keydown',guarded(event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const build=event.key==='Home'?false:event.key==='End'?true:market.hidden===false;select(build);(build?buildTab:marketTab).focus();}}));
}
$('market').addEventListener('click',guarded(()=>select(false)));
const rows=FARM.shop.map(item=>{
const row=make('div','shop-'+item.type,buildings);row.className='farm-shop-row';
const icon=make('canvas','shop-art-'+item.type,row);icon.width=64;icon.height=64;icon.setAttribute('aria-hidden','true');
if(item.type==='fold')HerdArt.icon(icon);
const detail=make('div','shop-detail-'+item.type,row),name=make('strong','shop-name-'+item.type,detail),price=make('small','shop-price-'+item.type,detail),reason=make('small','shop-reason-'+item.type,detail);
text(name,labels.names[item.type]);text(price,money(item.price));reason.setAttribute('aria-live','polite');
const button=make('button','shop-buy-'+item.type,row);button.type='button';button.className='shop-button';text(button,labels.buy);button.setAttribute('aria-describedby',reason.id);
button.addEventListener('click',guarded(()=>{
const before=state,result=Shop.buy(state,progress,item.type);
if(!result.changed){render();return;}
state=result.state;farmUI.observe(before,state,'buyBuilding');save();
dialog.close();setMenu(false);buildMode=Build.take(state,Build.enter(state,buildCenter()),item.type,buildCenter());setStorage(false);update();toast(labels.names[item.type]+labels.bought);
}));
return {item,icon,reason,button};
});
const store=(type,name)=>{
const b=make('button','store-'+type,document.querySelector('.storage-grid')),c=make('canvas','store-'+name+'-art',b);b.type='button';b.className='storage-item';c.width=c.height=88;c.setAttribute('aria-hidden','true');
make('span','store-'+name+'-label',b);b.addEventListener('click',guarded(()=>{buildMode=Build.take(state,buildMode,type,buildCenter());setStorage(false);update();}));return [b,c];
};
const [big,bigIcon]=store('gerBig','big'),[fold,foldIcon]=store('fold','fold');HerdArt.icon(foldIcon);
const stores=['gerSmall','shed','well','solar','dish','bike','gerBig','fold'].map(type=>({type,button:$('store-'+type),label:$('store-'+type).querySelector('span')}));
function render(){
for(const {item,icon,reason,button} of rows){
const offer=Shop.offer(state,progress,item.type);button.disabled=Boolean(offer.reason);
text(reason,offer.reason==='level'?labels.locked+offer.level+labels.level:labels[offer.reason]||'');
const name=item.type.startsWith('ger')?'ger':art(item.type),im=artwork[name],s=SPRITES[name];
if(imageReady(im)&&s){const c=icon.getContext('2d'),scale=Math.min(60/s.w,60/s.h);c.clearRect(0,0,64,64);c.drawImage(im,s.x,s.y,s.w,s.h,(64-s.w*scale)/2,(64-s.h*scale)/2,s.w*scale,s.h*scale);}
}
for(const {type,button,label} of stores){const n=state.storage.filter(t=>t===type).length;button.hidden=!n;text(label,labels.names[type]+(n>1?' ×'+n:''));}
const source=rows.find(r=>r.item.type==='gerBig').icon,c=bigIcon.getContext('2d');c.clearRect(0,0,88,88);c.drawImage(source,0,0,88,88);
}
select(false);
return {render,reset:()=>select(false),hide(){select(false);tabs.hidden=true;buildings.hidden=true;big.hidden=true;fold.hidden=true;}};
}

function createHerdUI(make,text,guarded){
const t=FARM_TEXT.herd,H=FARM.herd,S=FARM_TEXT.shop,rows=['wool','cashmere','sheep','goat','hay'].map(key=>{
const row=make('div','herd-'+key,$('farmMarketPanel')),box=make('div','',row),name=make('strong','herd-name-'+key,box),info=make('small','herd-info-'+key,box),button=make('button','herd-buy-'+key,row);
row.className='shop-row';button.type='button';button.className='shop-button';button.setAttribute('aria-describedby',info.id);info.setAttribute('aria-live','polite');text(name,t[key].row);
if(key!=='hay'){box.className='herd-detail';const c=make('canvas','herd-art-'+key,box);c.width=c.height=40;c.className='herd-icon';c.setAttribute('aria-hidden','true');HerdArt.icon(c,key);}
button.addEventListener('click',guarded(()=>{
const r=Herd.trade(state,progress.level,key);
if(r.changed)farmCommit(state,r.state,key,0,t[key].arrived||(t[key].name?t.arrived.join(t[key].name):r.amount+t[key].product+t.sold+money(r.money)));else update();
}));
return {key,row,info,button};
});
return {hide(){for(const r of rows)r.row.hidden=true;},render(){
const level=progress.level,b=$('marketBalance'),extra=level>=H.sheep.level?['wool','cashmere'].map(k=>' · '+Herd.stock(state,k)+t[k].product).join(''):'';
if(!b.textContent.endsWith(extra))b.textContent+=extra;
for(const {key,info,button} of rows){
const p=H.prices[key],d=key==='hay'?H.hayBulk:H[key],r=Herd.why(state,level,key);
button.disabled=Boolean(r);text(button,(p?t.sell:t[key].button)+money(p?Herd.stock(state,key)*p:d.price));
text(info,r==='level'?S.locked+d.level+S.level:r==='money'?S.money:t[r]||(p?t[key].per+money(p)+t.all:d.yield?t.flock+Herd.count(state)+' / '+Herd.capacity(state)+(Breed.young(state,'flock')?FARM_TEXT.breed.young+Breed.young(state,'flock'):''):''));
}
}};
}

let farm8UI,farm8Queued=false;
function queueFarm8(){
if(farm8Queued||progress.level<19&&!state.horses?.length&&!state.camels?.length&&![...state.storage,...state.layout.map(i=>i.type)].some(t=>['horsePen','camelPen','khukhuur','woodHouse','pigPen','chickenCoop'].includes(t)))return;
farm8Queued=true;
try{const s=document.createElement('script');s.src='farm8.js';s.fetchPriority='low';s.onload=()=>{try{farm8UI=typeof Farm8==='undefined'?null:Farm8.create();farm8UI?.render();farmUI?.render();requestDraw();}catch{farm8UI=null;}};s.onerror=()=>{farm8UI=null;};document.head.appendChild(s);}catch{farm8UI=null;}
}
function createFarmUI(){
let q=(()=>{try{return Quests.load(localStorage);}catch{return Quests.fresh();}})();
let lastAction=null,visible=!document.hidden,stopped=false,lastStage=state.stage,dailyPending=!document.hidden,awayPending=!document.hidden,lastSeen=0,cardKey='',portraitWho='',shop,herd,herdTimer=null,herdDue=0,breedTimer=null,breedDue=0,toastFree=0,boxes=[];
// Шагналын дутуу зөрүүг ижил түгжээнд нэгтгэнэ.
let writing=false,epoch=0;
const transaction=fn=>{if(writing)return fn();const version=epoch,run=()=>{if(version!==epoch)return;writing=true;try{return fn();}finally{writing=false;}};return typeof navigator!=='undefined'&&navigator.locks?navigator.locks.request(Quests.KEY,run).catch(()=>{}):run();};
const paid=s=>Array.isArray(s.dailyPaid)&&s.dailyPaid.length===3&&s.dailyPaid.every(n=>Number.isSafeInteger(n)&&n>=0)?s.dailyPaid:[0,0,0];
function syncDaily(){if(state.stage!=='gifted')return;const a=paid(Saves.load(localStorage).state),b=paid(state);if(a[0]<=b[0])return;state={...state,money:state.money+a[0]-b[0],hay:state.hay+a[1]-b[1],dailyPaid:a};progress=Progress.apply(progress,a[2]-b[2]).progress;}
const originalSave=save,flush=()=>{syncDaily();originalSave();};save=()=>transaction(flush);
const remember=(own=false)=>transaction(()=>{try{if(!own){const latest=Quests.parse(localStorage.getItem(Quests.KEY));if(latest.daily)q.daily=latest.daily;if(latest.chain>q.chain){q.chain=latest.chain;q.start=latest.start;q.claimed=latest.claimed;for(const k of Object.keys(q.counts))q.counts[k]=Math.max(q.counts[k],latest.counts[k]);}}localStorage.setItem(Quests.KEY,JSON.stringify(q));return true;}catch{return false;}});
const text=(node,value)=>{value=String(value);if(node.textContent!==value)node.textContent=value;};
const make=(tag,id,parent)=>{const node=document.createElement(tag);node.id=id;parent.appendChild(node);return node;};
const style=make('style','farmStyle',document.head);
style.textContent=`
#farmCard{grid-column:1/-1;min-width:0;margin-top:4px;padding:10px;border:1px solid #c8a66c;border-radius:10px;background:#fff5de;color:#54371c;font-size:12px;line-height:1.4}
#farmCard[hidden],#farmClaim[hidden],#farmPortrait[hidden]{display:none}
#farmHeading{display:flex;align-items:center;gap:8px;margin-bottom:6px}
#farmFace{position:relative;flex:0 0 38px;width:38px;height:38px;border-radius:50%;background:#dfc599;text-align:center;line-height:38px;font-size:20px;font-weight:bold;overflow:hidden}
#farmPortrait{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#farmTitle{font-size:14px}#farmWho,#farmReward,#farmTiming{font-size:11px}
#farmProgress{display:flex;justify-content:space-between;gap:8px;margin-top:7px;font-variant-numeric:tabular-nums}
#farmTrack{height:5px;margin:4px 0 7px;border-radius:3px;background:#dfc599;overflow:hidden}#farmFill{height:100%;background:#557448}
#farmClaim{display:block;width:100%;min-height:48px;margin-top:8px;font:inherit;font-weight:bold}
#farmUnlock{white-space:pre-line;font-size:13px;line-height:1.5}#farmPlayed{display:block;padding:8px;font-size:12px}
#questSteps{max-height: min(46vh,360px);overflow-y:auto;overscroll-behavior:contain}
#farmDaily{grid-column:1/-1;min-width:0;padding:8px;color:#54371c;font-size:12px;overflow-wrap:anywhere}#farmDaily[hidden]{display:none}.daily-row{padding:7px 0;border-bottom:1px solid #d8c5a4}.daily-row small{display:block;font-size:11px}
#farmTabs{display:flex;gap:6px;margin:10px 0}#farmTabs button{flex:1;min-width:0;min-height:48px;border:1px solid #c8a66c;border-radius:10px;background:#fff5de;color:#54371c;font:inherit;font-weight:bold}
#farmTabs [aria-selected="true"]{background:#d8b77b}#farmMarketPanel[hidden],#farmBuildPanel[hidden],#farmTabs[hidden]{display:none}
.herd-detail{position:relative;padding-left:26px}.herd-icon{position:absolute;inset:0 auto auto 0;width:20px;height:20px}
.farm-shop-row{display:grid;grid-template-columns:48px minmax(0,1fr) auto;align-items:center;gap:7px;padding:10px 0;border-bottom:1px solid #d8c5a4}.farm-shop-row canvas{position:static;inset:auto;touch-action:manipulation;width:48px;height:48px;flex-shrink:0}.farm-shop-row strong,.farm-shop-row small{display:block;overflow-wrap:anywhere}.farm-shop-row small{font-size:11px;line-height:1.5}.farm-shop-row button{min-height:48px;min-width:58px;padding:8px}.farm-shop-row button:disabled{opacity:.5}
#progressDialog{padding:16px;max-height:90svh}#progressDialog h2{font-size:22px;margin:0}#progressRows{margin:8px 0 0;font-size:13px;font-variant-numeric:tabular-nums}#progressRows>div{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #d0a467}#progressRows dt{min-width:0;overflow-wrap:anywhere}#progressRows dd{margin:0;text-align:right;flex-shrink:0;font-weight:bold}#progress-house dt{flex:0 0 90px;overflow-wrap:normal}#progress-house dd{max-width:62%;flex-shrink:1}.menu-panel a{display:block;min-height:44px;padding:12px;color:inherit;text-decoration:none}.menu-panel small{display:block;max-width:220px;font-size:11px;line-height:1.4}
`;
const card=make('section','farmCard',$('questSteps'));card.hidden=true;card.setAttribute('aria-label',FARM_TEXT.board);
const heading=make('div','farmHeading',card),face=make('div','farmFace',heading);
const initial=make('span','farmInitial',face),portrait=make('img','farmPortrait',face);portrait.hidden=true;portrait.alt='';
const names=make('div','farmNames',heading),who=make('div','farmWho',names),title=make('b','farmTitle',names);
const body=make('div','farmBody',card),status=make('div','farmProgress',card);
const timing=make('span','farmTiming',status),value=make('span','farmValue',status);
const track=make('div','farmTrack',card),fill=make('div','farmFill',track);
track.setAttribute('role','progressbar');track.setAttribute('aria-label',FARM_TEXT.board);track.setAttribute('aria-valuemin','0');
const reward=make('div','farmReward',card),button=make('button','farmClaim',card);
button.className='shop-button';button.type='button';text(button,FARM_TEXT.claim);
const dailyBox=make('section','farmDaily',$('questSteps')),dailyTitle=make('b','farmDailyTitle',dailyBox),dailyRows=Array.from({length:3},(_,i)=>{const row=make('div','dailyRow'+i,dailyBox);row.className='daily-row';return [make('b','dailyName'+i,row),make('small','dailyBody'+i,row),make('small','dailyValue'+i,row)];}),dailyGift=make('div','dailyGift',dailyBox);
text(dailyTitle,FARM_TEXT.dailyTasks.title);dailyBox.hidden=true;
const unlock=make('p','farmUnlock',$('levelDialog')),played=make('span','farmPlayed',$('menuPanel'));
const progressButton=make('button','progressButton',$('menuPanel')),progressDialog=make('dialog','progressDialog',$('app')),progressTop=make('div','progressTop',progressDialog);
progressTop.className='dialog-top';progressButton.type='button';text(progressButton,FARM_TEXT.progress.title);if($('saveLink'))text($('saveLink'),FARM_TEXT.save);if($('countNote'))text($('countNote'),FARM_TEXT.count);progressButton.setAttribute('aria-controls',progressDialog.id);
const progressTitle=make('h2','progressTitle',progressTop),progressClose=make('button','progressClose',progressTop),progressRows=make('dl','progressRows',progressDialog);
text(progressTitle,FARM_TEXT.progress.title);progressDialog.setAttribute('aria-labelledby',progressTitle.id);progressClose.type='button';progressClose.className='close';text(progressClose,'×');progressClose.setAttribute('aria-label',FARM_TEXT.progress.close);
const progressValues=FARM_TEXT.progress.rows.map((label,i)=>{const row=make('div','progressRow'+i,progressRows);text(make('dt','progressLabel'+i,row),label);return make('dd','progressValue'+i,row);});
let progressHistory=false;
function progressRender(){
const t=FARM_TEXT,minutes=Math.floor(q.playMs/60000);let breakfast=null;try{breakfast=Daily.parse(localStorage.getItem(FARM.daily.key));}catch{}
const values=[Math.floor(minutes/60)+t.hour+minutes%60+t.minute,progress.level,state.cows.length+Breed.young(state,'cow'),...Herd.KINDS.map(k=>Herd.count(state,k)+Breed.young(state,k)),state.layout.filter(i=>i.type.startsWith('ger')).length,Herd.placed(state).length,q.chain,(q.daily?.completed||0)+t.progress.days,(breakfast?.streak||0)+t.progress.streak];
values.forEach((v,i)=>text(progressValues[i],v));try{farm8UI?.progress(progressRows,state,progress);}catch{farm8UI=null;}
}
function progressClosed(){if(progressHistory){progressHistory=false;history.back();}$('menuButton').focus();checkSuccess();}
progressButton.addEventListener('click',()=>{if(stopped)return;progressRender();openDialog(progressDialog.id);try{history.pushState({farmProgress:true},'');progressHistory=true;}catch{}progressClose.focus();});
progressClose.addEventListener('click',()=>progressDialog.close());progressDialog.addEventListener('close',progressClosed);
window.addEventListener('popstate',()=>{if(!progressDialog.open)return;progressHistory=false;progressDialog.close();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&progressDialog.open){event.preventDefault();progressDialog.close();}});
function rewardText(r){
return FARM_TEXT.reward+[r.money?'+'+money(r.money):'',r.hay?'+'+r.hay+FARM_TEXT.hay:'',r.xp?'+'+r.xp+FARM_TEXT.xp:''].filter(Boolean).join(' · ');
}
function dailyRender(){
dailyBox.hidden=intro.active||progress.level<3||!q.daily;if(dailyBox.hidden)return;
q.daily.ids.forEach((id,i)=>{const d=DayTasks.byId(id),t=FARM_TEXT.dailyTasks[id],row=dailyRows[i];text(row[0],(q.daily.done.includes(id)?'✓ ':'')+FARM_TEXT.people[d.who][1]+' · '+t[0]);text(row[1],t[1]);text(row[2],q.daily.counts[id]+' / '+d.target+' · '+rewardText(d.reward));});
text(dailyGift,FARM_TEXT.dailyTasks.gift+' · '+rewardText({money:100000,hay:2,xp:0})+(q.daily.gift?' ✓ · '+FARM_TEXT.dailyTasks.tomorrow:''));
}
function dailyWork(event){
if(progress.level<3||intro.active)return;
const now=Date.now(),run=()=>{try{if(stopped||progress.level<3||intro.active)return;
const saved=Quests.parse(localStorage.getItem(Quests.KEY)),r=DayTasks.next(saved.daily,event?event[0]:state,now,event);if(!r)return;
q.daily=r.daily;if(JSON.stringify(saved.daily)===JSON.stringify(r.daily)){dailyRender();return;}
if(r.rewards.length){save();if(!$('storage').hidden)return;state=Saves.load(localStorage).state;progress=Progress.parse(localStorage.getItem(Progress.KEY));const reward=r.rewards.reduce((a,[,r])=>({money:a.money+r.money,hay:a.hay+r.hay,xp:a.xp+r.xp}),{money:0,hay:0,xp:0});payout(reward,r.rewards.map(([id,r])=>(id==='gift'?FARM_TEXT.dailyTasks.gift:FARM_TEXT.dailyTasks[id][0])+' · '+rewardText(r)).join(' · '),0,true);}else remember(true);
dailyRender();
}catch{}};
transaction(run);
}
// Сүүлд харагдсан цаг.
function seen(now){try{localStorage.setItem(FARM.away.key,JSON.stringify({version:1,seenAt:now}));lastSeen=now;return true;}catch{return false;}}
function activity(){
const now=Date.now();
q=Quests.time(q,lastAction===null?0:now-lastAction,visible&&!document.hidden);
if(now-lastSeen>=FARM.away.save||now<lastSeen)seen(now);
lastAction=visible&&!document.hidden?now:null;
}
function render(){
if(stopped)return;
queueFarm8();rewards();breeding();if(!q.daily||Daily.dayOf(Date.now())>q.daily.day)dailyWork();dailyRender();
try{farm8UI?.render();}catch{farm8UI=null;}HerdArt.sync();shop?.render();herd?.render();scheduleHerd();scheduleBreed();
if(progressDialog.open)progressRender();
const chain=q.chain,active=Quests.current(q,state,progress);
if(chain!==q.chain)remember();
const def=active.def,hasQuest=def&&def.id!=='d1';
card.hidden=Boolean(intro.active||def?.id==='d1');
if(state.celebrated){
text($('questTitle'),def?FARM_TEXT.quests[def.id][0]:FARM_TEXT.upcoming);
text($('questCount'),def?Math.min(active.value,active.target)+' / '+active.target:'');
}
const key=JSON.stringify([def?.id,active.value,active.done]);
if(key!==cardKey){
cardKey=key;
if(hasQuest){
const person=FARM_TEXT.people[def.who];text(initial,person[0]);text(who,person[1]);
text(title,FARM_TEXT.quests[def.id][0]);text(body,FARM_TEXT.quests[def.id][1]);
text(timing,Object.hasOwn(q.counts,def.kind)?FARM_TEXT.now:'');
text(value,Math.min(active.value,active.target)+' / '+active.target);
fill.style.width=Math.min(100,active.value/active.target*100)+'%';
track.setAttribute('aria-valuenow',Math.min(active.value,active.target));track.setAttribute('aria-valuemax',active.target);
text(reward,rewardText(def.reward));
}else{text(title,FARM_TEXT.upcoming);text(body,FARM_TEXT.upcoming);text(who,'');text(initial,'');text(timing,'');text(value,'');text(reward,'');}
heading.hidden=!hasQuest;track.hidden=!hasQuest;status.hidden=!hasQuest;
button.hidden=!hasQuest||!active.done;button.disabled=button.hidden;
}
if(hasQuest&&!card.hidden&&!$('questSteps').hidden&&portraitWho!==def.who){
portraitWho=def.who;portrait.hidden=true;
portrait.onload=()=>{if(!stopped)portrait.hidden=false;};portrait.onerror=()=>{portrait.hidden=true;};
portrait.src=FARM_ART[def.who];
}
if(hasQuest&&portraitWho!==def.who)portrait.hidden=true;
const minutes=Math.floor(q.playMs/60000),hours=Math.floor(minutes/60);
text(played,FARM_TEXT.played+(hours?hours+FARM_TEXT.hour:'')+minutes%60+FARM_TEXT.minute);
text(unlock,farmUnlockText(progress.level));
}
function hide(){
stopped=true;card.hidden=true;dailyBox.hidden=true;unlock.hidden=true;played.hidden=true;style.disabled=true;
progressButton.hidden=true;if(progressDialog.open)progressDialog.close();
shop?.hide();herd?.hide();farm8UI?.hide();clearTimeout(herdTimer);clearTimeout(breedTimer);
applySeason();text($('questCount'),state.steps.filter(Boolean).length+'/3');requestDraw();
}
const guarded=fn=>(...args)=>{if(stopped)return;try{return fn(...args);}catch{hide();}};
const safe=fn=>(...args)=>{if(stopped)return false;try{return fn(...args);}catch{farmFail();return false;}};
shop=createShopUI(make,text,guarded);herd=createHerdUI(make,text,guarded);
button.addEventListener('click',guarded(()=>transaction(()=>{
activity();const durable=remember();if(durable){save();if(!$('storage').hidden)return;state=Saves.load(localStorage).state;progress=Progress.parse(localStorage.getItem(Progress.KEY));q=Quests.parse(localStorage.getItem(Quests.KEY));}const result=Quests.claim(q,state,progress);q=result.q;
if(!result.reward){remember();render();return;}
const def=FARM.quests[q.chain-1],quote=FARM_TEXT.quotes[def.id];
payout(result.reward,(quote?quote+' · ':'')+rewardText(result.reward),0,Boolean(durable),true);update();
})));
const H=FARM.herd,herdOf=id=>Herd.arrange(state).find(g=>g.fold.id===id)?.animals||[],stateOf=(a,now)=>Herd.status(Herd.list(state,a.kind)[a.index],now);
function drawFold(commands,item,alpha,ghost){
const {x,y}=item,{w,h}=Layout.CATALOG.fold,now=Date.now(),run=fn=>()=>{ctx.save();ctx.globalAlpha=alpha;try{fn();}catch{farmFail();}ctx.restore();};
const back='fold-5-back'+(seasonKey==='winter'?'':'-nosnow'),front=back.replace('back','front'),ready=[back,front].every(n=>imageReady(artwork[n])&&!artwork[n].failed);
commands.push({id:item.id+'-back',u:x,rank:0,depth:x+y,draw:run(()=>{if(ready)sprite(back,x,y,w,h);else{fence([x,y],[x+w,y]);fence([x,y],[x,y+h]);}})});
if(!ghost)for(const a of herdOf(item.id)){const i=(a.slot*7+12)%20,u=x+.6+i%5*.95,v=y+.6+(i/5|0)*.93,eat=stateOf(a,now)!=='hungry';commands.push({id:item.id+a.kind+a.index,u,rank:2,depth:u+v,draw:run(()=>{const s=Camera.project(u,v);HerdArt.animal(ctx,a.kind,a.index,eat,s.x,s.y);})});}
if(!ghost)for(const a of Breed.foldYoung(state,item.id)){const i=(a.slot*7+12)%20,u=x+.6+i%5*.95,v=y+.6+(i/5|0)*.93;commands.push({id:item.id+'y'+a.kind+a.index,u,rank:2,depth:u+v,draw:run(()=>{const s=Camera.project(u,v);ctx.translate(s.x,s.y);ctx.scale(.6,.6);HerdArt.animal(ctx,a.kind,a.index,false,0,0);})});}
commands.push({id:item.id+'-front',u:x,rank:3,depth:x+y+w+h,draw:run(()=>{if(ready)sprite(front,x,y,w,h);else{fence([x+w,y],[x+w,y+h]);fence([x,y+h],[x+w,y+h]);}const t=Camera.project(x,y),l=Camera.project(x,y+h);buildBoxes.push({left:l.x,top:t.y-48,w:48*(w+h),h:24*(w+h)+48,item});})});
}
// Тугалын тогтмол байр.
const CALF=[[8,16],[-76,-18],[92,20],[-18,-30]];
function calfPose(item,j){
const n=state.cows.length,big=state.capacity===6,at={...state,layout:[item]};
if(n>2)return DrawOrder.cowPose({...at,cows:Array.from({length:n+j+1},()=>({fedAt:null}))},n+j);
const d=Camera.unproject(...CALF[j]);return {u:item.x+(big?3:2.5)+d.u,v:item.y+(big?2.5:2)+d.v};
}
function drawPen(commands,item,alpha,ghost){
if(ghost)return;
for(let j=0,count=Math.min(Breed.young(state,'cow'),state.capacity-state.cows.length);j<count;j++){const p=calfPose(item,j);commands.push({id:item.id+'-calf'+j,u:p.u,rank:2,depth:p.u+p.v+1.5,draw:()=>{shadow(p.u-.6,p.v-.3,1.2,.6);sprite('cow',p.u-1,p.v-.5,2,1,.6);}});}
}
function drawBadges(){
boxes=[];const now=Date.now(),z=view.scale;
for(const f of Herd.placed(state)){const st=herdOf(f.id).map(a=>a.kind+stateOf(a,now)).join(),p=st.includes('sheepready')?'wool':st.includes('goatready')?'cashmere':st.includes('hungry')?'hay':'',t=Camera.project(f.x,f.y),b={x:t.x,y:t.y-34-14/z,w:30/z,h:28/z,id:f.id,product:p};if(p){boxes.push(b);ctx.save();ctx.translate(b.x,b.y);ctx.scale(1/z,1/z);HerdArt.badge(ctx,p);ctx.restore();}}
}
function tapFold(p){
const now=Date.now(),t=FARM_TEXT.herd,hit=boxes.find(b=>Math.abs(p.x-b.x)<=b.w/2&&Math.abs(p.y-b.y)<=b.h/2)||buildBoxes.findLast(b=>b.item.type==='fold'&&p.x>=b.left&&p.y>=b.top&&p.x<b.left+b.w&&p.y<b.top+b.h)?.item;
if(!hit||!herdOf(hit.id).length)return false;
const r=Herd.tend(state,hit.id,now),h=r.harvested,kinds=Herd.KINDS.filter(k=>h[k]);
if(!r.changed)return toast(r.left?t.noHay:t.eating),true;
farmCommit(state,r.state,'tend',h.sheep+h.goat,[kinds.length?kinds.map(k=>h[k]+t[k].name).join(', ')+t.harvest+kinds.map(k=>'+'+h[k]*H[k].yield+t[H[k].product].product).join(', '):'',r.fed?r.fed+t.fed:'',r.left?t.noHay:''].filter(Boolean).join(' · '));
return true;
}
// Бэлэн мөч.
function scheduleHerd(){
const now=Date.now(),due=Math.min(...Herd.KINDS.flatMap(k=>Herd.list(state,k).map(a=>a.fedAt+H.cycle)).filter(t=>t>now));
if(due!==herdDue){clearTimeout(herdTimer);herdDue=due;herdTimer=due<Infinity&&setTimeout(guarded(()=>{herdDue=0;if(!document.hidden)update();}),due-now+50);}
}
// Төллөлтөө эхлээд хадгална.
function breeding(){
if(state.stage!=='gifted'||intro.active)return;
const r=Breed.tick(state,Date.now());
if(!r.changed)return;
state=r.state;save();
const t=FARM_TEXT.breed,K=Breed.KINDS,n=K.reduce((a,k)=>a+(r.born[k]||0),0);
const message=[n===1?t.one[K.find(k=>r.born[k])]:n?K.filter(k=>r.born[k]).map(k=>r.born[k]+' '+t.name[k]).join(', ')+t.born:'',...K.filter(k=>r.grew[k]).map(k=>r.grew[k]===1?t.grewOne[k]:r.grew[k]+t.grew[k])].filter(Boolean).join(' · ');
setTimeout(guarded(()=>{
update();if(!message)return;
let shown=false;try{shown=$('toast').classList.contains('show');}catch{}
const wait=Math.max(toastFree-Date.now(),shown?2600:0);
if(wait>0)setTimeout(guarded(()=>toast(message)),wait);else toast(message);
}),0);
}
function scheduleBreed(){
const now=Date.now(),due=Math.min(Breed.due(state,now),farm8UI?.due(state,now)??Infinity);
if(due!==breedDue){clearTimeout(breedTimer);breedDue=due;breedTimer=due<Infinity&&setTimeout(guarded(()=>{breedDue=0;if(!document.hidden)update();}),Math.min(due-now+50,2147483647));}
}
// Туршилтын бэлэг нэг удаа.
function testGift(){
if(state.stage!=='gifted'||!new URLSearchParams(location.search).has('gift'))return;
try{history.replaceState(null,'',location.pathname);}catch{}
try{if(localStorage.getItem(FARM.gift.key))return;localStorage.setItem(FARM.gift.key,'1');}catch{return;}
const a=farmGift(state,progress);state=a.state;progress=a.progress;pendingLevels.push(...a.levels);save();update();
toast(FARM_TEXT.gift.title+money(FARM.gift.money)+' · +'+FARM.gift.hay+FARM_TEXT.gift.hay);
}
// Анхны ба өдрийн бэлэг.
function payout(reward,message,delay,daily=false,instant=false){
const s=state,p=progress,a=farmReward(state,progress,{money:reward.money,hay:reward.hay||0,xp:reward.xp||0});
if(daily)a.state.dailyPaid=paid(s).map((n,i)=>n+[a.state.money-s.money,a.state.hay-s.hay,a.progress.xp-p.xp][i]);
state=a.state;progress=a.progress;save();
if(daily&&(!$('storage').hidden||!remember(true))){state=s;progress=p;q=Quests.parse(localStorage.getItem(Quests.KEY));originalSave();return;}
pendingLevels.push(...a.levels);toastFree=Math.max(toastFree,Date.now()+(delay||0)+2600);
if(instant){update();toast(message);}else setTimeout(guarded(()=>{update();if(!delay)toast(message);else setTimeout(guarded(()=>toast(message)),delay);}),0);
}
function rewards(){
try{
const from=lastStage;lastStage=state.stage;
const bonus=startBonus(from,state.stage);
if(bonus){dailyPending=false;payout({money:bonus},FARM_TEXT.start+money(bonus),2600);return;}
let paid=false;
if(dailyPending&&state.stage==='gifted'&&!intro.active){
dailyPending=false;
const raw=localStorage.getItem(FARM.daily.key),r=Daily.next(raw===null?null:Daily.parse(raw),Date.now());
if(r){
localStorage.setItem(FARM.daily.key,JSON.stringify(r.record));
const t=FARM_TEXT.daily,g=r.reward;paid=true;
payout(g,(g.big?t.big:t.title)+'+'+money(g.money)+' · +'+g.hay+t.hay+' ('+r.record.streak+t.day+')',0);
}
}
if(awayPending){awayPending=false;awayReturn(paid);}
}catch{}
}
// Цагаа хадгалсны дараа олгоно.
function awayReturn(after){
try{
const now=Date.now(),raw=localStorage.getItem(FARM.away.key),rec=raw===null?null:Away.parse(raw);
const r=rec&&state.stage==='gifted'&&!intro.active?Away.claim(state,rec.seenAt,now):null;
if(!seen(now)||!r||!Number.isSafeInteger(state.money+r.money))return;
const m=Math.floor(r.ms/60000),h=Math.floor(m/60),t=FARM_TEXT;
payout({money:r.money},t.away.title+money(r.money)+t.away.earned+((h?h+t.hour:'')+(m%60||!h?m%60+t.minute:'')).trim()+')',after?2600:0);
}catch{}
}
// Эвдэрсэн талбарыг нөөцөлнө.
function repairHerd(){
const bad=Herd.broken(state),broken=[...bad,...Breed.broken(state)];
if(!broken.length)return;
try{localStorage.setItem(Saves.KEY+'-broken-'+new Date().toISOString().replace(/[:.]/g,'-'),localStorage.getItem(Saves.KEY));}catch{loaded.canWrite=false;}
state={...state};for(const k of broken)delete state[k];save();toast(bad.length?FARM_TEXT.herd.repaired:FARM_TEXT.breed.repaired);
}
$('questToggle').addEventListener('click',guarded(render));
$('menuButton').addEventListener('click',guarded(render));
document.addEventListener('visibilitychange',guarded(()=>{visible=!document.hidden;lastAction=null;if(!visible)flush();remember();if(visible){dailyPending=true;awayPending=true;render();}else{awayPending=false;seen(Date.now());}}));
window.addEventListener('storage',guarded(e=>{if(e.key===Quests.KEY)transaction(()=>{q=Quests.parse(localStorage.getItem(Quests.KEY));state=Saves.load(localStorage).state;progress=Progress.parse(localStorage.getItem(Progress.KEY));update();});}));
for(const e of ['pagehide','beforeunload'])window.addEventListener(e,guarded(()=>{lastAction=null;flush();remember();seen(Date.now());}));
const api={
observe(before,after,action){if(stopped)return;activity();q=Quests.observe(q,before,after,action);remember();dailyWork([before,after,action]);},
render,
reset(){epoch++;lastStage=state.stage;seen(Date.now());q=Quests.reset();lastAction=null;cardKey='';clearTimeout(herdTimer);herdDue=0;clearTimeout(breedTimer);breedDue=0;shop.reset();applySeason();remember(true);render();},
hide,
work:fn=>transaction(fn),horse:safe((...args)=>farm8UI?.draw(...args)),fold:safe(drawFold),pen:safe(drawPen),badges:safe(drawBadges),tap:safe(p=>farm8UI?.tap(p)||tapFold(p))
};
try{repairHerd();testGift();render();remember();requestDraw();return api;}catch(error){hide();throw error;}
}

if(typeof document!=='undefined'&&!farmClosed){
try{farmUI=createFarmUI();}catch{
for(const id of ['farmCard','farmDaily','farmUnlock','farmPlayed','progressButton','progressDialog'])try{const node=$(id);if(node)node.hidden=true;}catch{}
try{const style=$('farmStyle');if(style)style.disabled=true;}catch{}
farmFail();
}
}
