'use strict';
// Яриа, сум, гэр барих тоглоомыг эхний ээлжийн дараа ачаална.

const INTRO_TEXT={
  "T30": "Хэн болж тоглох вэ?",
  "boy": "Хүү",
  "girl": "Охин",
  "playerName": "Таны нэр",
  "grandpaName": "Өвөөгийн нэр",
  "grandpaAge": "Өвөөгийн нас",
  "grandmaName": "Эмээгийн нэр",
  "grandmaAge": "Эмээгийн нас",
  "begin": "Эхлэх",
  "optional": "Хоосон үлдээж болно.",
  "longName": "Нэрээ 20 хүртэл тэмдэгтээр бичээрэй.",
  "invalidAge": "Насыг 40–110 хооронд бүхэл тоогоор бичээрэй.",
  "T31": {"text":"Ажил, гэр, ажил, гэр… Би ингээд л насаа барах юм уу?"},
  "T32": {"text":"{эмээ} · залгаж байна…"},
  "T33": {"text":"Миний {хүү} сайн уу? Өвөө чинь хөл нь өвдөөд, энэ {улирал} малаа арай гэж харж байна…"},
  "T34": {"text":"Эмээ, би очоод туслая. Малчин болно!"},
  "chat": "Ангийнхан",
  "T35": {"text":"Малчин?! Хотын хүүхэд чинь нэг өвөл ч давахгүй ээ 😂"},
  "T36": {"text":"Харж л байгаарай!"},
  "grandmaToken": "{эмээ}",
  "grandpa": "Өвөө",
  "grandma": "Эмээ",
  "grandpaSuffix": "өвөө",
  "grandmaSuffix": "эмээ",
  "years": "{age} настай",
  "family": "Миний гэр бүл",
  "T1": {
    "who": "ovoo",
    "large": true,
    "text": "Ирэв үү, {хүү} минь! Энд гэрээ бариарай."
  },
  "T2": {
    "who": "ovoo",
    "text": "Гэрээ барих газраа товшоод «Болсон»-ыг дараарай."
  },
  "T3": {
    "who": "ovoo",
    "text": "Сайхан гэр боллоо! Одоо хашаагаа барья."
  },
  "T4": {
    "who": "emee",
    "large": true,
    "text": "Энэ хоёр үнээ бидний бэлэг. Сайн арчлаарай."
  },
  "T5": {
    "who": "emee",
    "text": "Үнээ өлсөж байна. «Тэжээх»-ийг дараарай."
  },
  "T6": {
    "who": "emee",
    "text": "Сайн байна. Сүү нь бэлэн болтол түр хүлээе."
  },
  "T7": {
    "who": "emee",
    "text": "Саах цаг боллоо! «Саах»-ыг дараарай."
  },
  "T8": {
    "who": "emee",
    "text": "Сүүгээ зах руу аваачаад зараарай."
  },
  "T9": {
    "who": "emee",
    "large": true,
    "text": "Анхны орлогоо оллоо, {хүү} минь!"
  },
  "T10": {
    "who": "ovoo",
    "text": "Одоо даалгавраа хараарай. Бид хажууд чинь байна."
  },
  "T11": {
    "who": "ovoo",
    "text": "Гэрээ хамтдаа барья. Эхлээд юуг тавих вэ?"
  },
  "P1": [
    "Модон шал",
    "Гэрийн суурь — газрын хүйтэн, чийгээс хамгаалж, гэрийг тэгш барина"
  ],
  "P2": [
    "Хаалга",
    "Гэрийн үүд, өмнө зүг рүү харна; хана хаалганд уягдаж эхэлнэ"
  ],
  "P3": [
    "Хана",
    "Гэрийн хүрээ — таван ханаа зөрүүлж холбоно; буруу холбовол «нохойн ам» гарч гэрийн хэмжээс алдагдана"
  ],
  "P4": [
    "Тооно, багана",
    "Гэрийн оройн дугуй цонх — хоёр баганатайгаа баглаж хамт өргөнө"
  ],
  "P5": [
    "Унь",
    "Нэг үзүүрээ тоонод хатгаж, нөгөө үзүүрээ сагалдаргаар ханын толгойд бэхэлнэ"
  ],
  "P6": [
    "Туурга",
    "Ханыг ороох эсгий — баруун, хойд, зүүн гурван туурга"
  ],
  "P7": [
    "Эсгий дээвэр",
    "Унины дээгүүр тавих гурван эсгий — баруун, хойд, зүүн"
  ],
  "P8": [
    "Цагаан бүрээс",
    "Эсгийн гадуур нөмрөх цагаан даавуу"
  ],
  "P9": [
    "Бүслүүр",
    "Дээд, дунд, доод гурван олс — гэрийг тойруулан татаж чангална"
  ],
  "P10": [
    "Гал голомт",
    "Гэрийн зүрх — зуухаа тавьж гал ноцооно, гэрээс утаа баагина"
  ],
  "S1": {
    "text": "Зөв! Модон шалаа тавилаа — гэрийн суурь бэлэн."
  },
  "S2": {
    "text": "Хаалгаа өмнө зүг рүү харуулж босголоо."
  },
  "S3": {
    "text": "Таван ханаа зөрүүлж холбоод дундуур нь олсоор баглалаа."
  },
  "S4": {
    "text": "Тооноо баганатайгаа баглаж өргөлөө."
  },
  "S5": {
    "text": "Униа тоонод хатгаж, сагалдаргаар нь хананд бэхэллээ."
  },
  "S6": {
    "text": "Гурван туургаа хананд тогтоолоо."
  },
  "S7": {
    "text": "Гурван эсгий дээврээ тавилаа."
  },
  "S8": {
    "text": "Цагаан бүрээсээ нөмрүүллээ."
  },
  "S9": {
    "text": "Дээд, дунд, доод бүслүүрээ татаж чангаллаа."
  },
  "S10": {
    "text": "Гал голомтоо асаалаа — гэрээс утаа баагиж байна!"
  },
  "W1": {
    "text": "Эхлээд шалаа тавина — гэр тэгш суурин дээр босно."
  },
  "W2": {
    "text": "Эхлээд хаалгаа босгоно — хана түүнд уягдана."
  },
  "W3": {
    "text": "Эхлээд ханаа зөрүүлж холбоно — буруу холбовол «нохойн ам» гарч, гэрийн хэмжээс алдагдана."
  },
  "W4": {
    "text": "Эхлээд тооно, баганаа өргөнө — унь тоонод хатгагдана."
  },
  "W5": {
    "text": "Эхлээд униа хатгаж, сагалдаргаар нь бэхэлнэ."
  },
  "W6": {
    "text": "Эхлээд туургаа хананд тогтооно."
  },
  "W7": {
    "text": "Эхлээд эсгий дээврээ тавина."
  },
  "W8": {
    "text": "Эхлээд цагаан бүрээсээ нөмрүүлнэ."
  },
  "W9": {
    "text": "Эхлээд бүслүүрээ татаж гэрээ чангална."
  },
  "W10": {
    "text": "Эхлээд гал голомтоо асаана."
  },
  "skip": "Алгасах",
  "next": "Цааш",
  "info": "Тайлбар",
  "counter": "{нэр} {n}/{N}",
  "nameToken": "{нэр}",
  "blessing": "Гэрийн ерөөл",
  "verses": [
    "Зээ, Сарын сайныг саатан хүлээж\nӨдрийн сайныг өнжин хүлээж\nӨнөөдрийн өдрийг өлзийтэй сайн өдөр гэж\nӨндөр дэнж дээр\nӨргөө гэрээ барьж байна.",
    "Зээ, Хорол эрдэнэ тоонотой\nНоров эрдэнэ уньтай\nХаш эрдэнэ ханатай\nНацаг эрдэнэ баганатай\nБадмаанямбуу хаалгатай\nБат ган тулгатай юм байна.",
    "Зээ, Урт цагаан туургатай\nУран тагнай хаяавчтай\nДалай цагаан дээвэртэй\nДархан ширмэл үүдтэй\nДөрвөөр ширмэл бүслүүртэй\nАр өвөр тийшээ зөрөгдсөн\n12 оосортой\nХойшоо урагшаа зөрөгдсөн\n24 оосортой\nБөмбий цагаан өргөө байна."
  ],
  "childToken": "{хүү}",
  "seasonToken": "{улирал}",
  "son": "хүү",
  "daughter": "охин",
  "ovoo": "Ө",
  "emee": "Э",
  "winter": "өвөл",
  "spring": "хавар",
  "summer": "зун",
  "autumn": "намар"
};
// Зөвхөн идэвхтэй эхлэл энэ жагсаалтын зургийг ачаална.
const INTRO_ART = Object.fromEntries([
  'portrait-ovoo-talk', 'portrait-ovoo-happy',
  'portrait-emee-talk', 'portrait-emee-happy',
  'figure-ovoo', 'figure-emee', 'figure-ovoo-yerool',
  'ger-stage-1', 'ger-stage-2', 'ger-stage-3',
  'ger-stage-4', 'ger-stage-5', 'ger-stage-6',
  'ger-stage-7', 'ger-stage-8', 'ger-stage-9'
].map(name => [name, 'assets/v6/' + name + '.webp']));

const INTRO_UI = `<style>
.intro {
  margin:8px 6px;
  height:80px;
  max-height:96px;
  pointer-events:none
}

.intro button {
  display:flex;
  align-items:center;
  gap:8px;
  width:100%;
  height:100%;
  min-height:48px;
  border:0;
  background:none;
  text-align:left;
  opacity:1
}

.intro-avatar {
  position:relative;
  width:64px;
  height:64px;
  flex:0 0 64px;
  border:2px solid #c78944;
  border-radius:50%;
  overflow:hidden
}

.intro-avatar img {
  position:absolute;
  width:100%;
  height:100%;
  object-fit:contain
}

.intro-bubble {
  padding:10px;
  border:2px solid #c78944;
  border-radius:12px;
  background:#fff2d6;
  font-size:13px;
  line-height:1.35
}

.intro.large {
  position:fixed;
  inset:0;
  z-index:6;
  height:auto;
  max-height:none;
  margin:0;
  background:#30231b85;
  pointer-events:auto
}

.hud-top:has(.intro.large:not([hidden])) {
  z-index:6
}

.intro:not(.large) button {
  pointer-events:none
}

.intro.large .intro-avatar {
  position:absolute;
  bottom:5%;
  left:2%;
  width:51%;
  height:56%;
  border:0;
  border-radius:0;
  background:none
}

.intro.large .intro-bubble {
  position:absolute;
  top:14%;
  right:5%;
  width:66%;
  font-size:19px;
  padding:18px
}

.intro-arrow {
  position:fixed;
  width:28px;
  height:28px;
  z-index:5;
  pointer-events:none;
  color:#ffd42a;
  font:bold 32px/28px Arial
}

.intro-arrow span {
  display:block;
  animation:intro-point .9s ease-in-out infinite alternate
}

@keyframes intro-point {
  to {
    transform:translateY(-3px)
  }
}

@media(prefers-reduced-motion:reduce) {
  .intro-arrow span,.intro,.intro * {
    animation:none!important;
    transition:none!important
  }
}

.intro-building .hud-top>:not(#intro),.intro-building .hud-bottom {
  visibility:hidden
}

.intro-building #canvas {
  pointer-events:none
}

.intro-building #intro {
  position:fixed;
  top:8px;
  left:8px;
  right:8px;
  margin:0
}

.ger-ui {
  position:fixed;
  inset:0;
  z-index:4;
  pointer-events:none
}

.ger-ui button,.ger-pop button {
  min-height:48px;
  min-width:48px;
  border:2px solid #b47b38;
  border-radius:10px;
  background:#fff2d6
}

.ger-cards {
  position:absolute;
  bottom:max(8px,env(safe-area-inset-bottom));
  left:8px;
  right:8px;
  pointer-events:auto
}

.ger-options {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:6px
}

.ger-card {
  display:grid;
  grid-template-columns:1fr 48px
}

.ger-card>button:first-child {
  font-size:12px;
  padding:4px 0
}

.ger-part {
  display:block;
  width:72px;
  height:72px;
  margin:auto;
  background-size:1000%
}

.correct {
  outline:3px solid #e9be30
}

.wrong {
  border-color:#c62828!important;
  animation:ger-shake .22s
}

.ger-place {
  position:absolute;
  pointer-events:auto;
  background:none!important;
  border-color:transparent!important
}

.ger-place span {
  position:absolute;
  bottom:0;
  left:0;
  right:0;
  background:#fff2d6;
  font-size:12px
}

.flash-a {
  outline:2px solid #efbc35
}

.flash-b {
  outline:3px solid #c78944
}

.ger-pop {
  position:fixed;
  inset:0;
  z-index:7;
  display:grid;
  place-items:center;
  padding:12px;
  background:#30231b85
}

.ger-paper {
  width:min(100%,400px);
  padding:14px;
  text-align:center
}

.ger-paper h2 {
  font-size:18px
}

.ger-paper p {
  font-size:14px;
  line-height:1.4
}

.bless .ger-paper {
  height:min(590px,calc(100dvh - 24px));
  display:flex;
  flex-direction:column
}

.bless p {
  white-space:pre-line;
  font-size:clamp(12px,3.5vw,16px)
}

#introBlessFigure {
  height:0;
  min-height:100px;
  flex:1;
  object-fit:contain
}

.ger-actions {
  display:flex;
  justify-content:center;
  gap:8px
}

@keyframes ger-shake {
  50% {
    transform:translateX(4px)
  }
}

@media(prefers-reduced-motion:reduce) {
  .ger-ui * {
    animation:none!important
  }
}
</style>
<div id="intro" class="intro" role="status" aria-live="polite" hidden>
  <button id="introNext">
    <span class="intro-person">
    <span class="intro-avatar" aria-hidden="true">
      <span id="introInitial"></span>
      ${Object.keys(INTRO_ART).map(name => '<img id="intro-' + name + '" alt="" hidden>').join('')}
    </span>
    <small id="introName"></small>
    </span>
    <span class="intro-bubble" id="introText"></span>
  </button>
</div>
<span id="introArrow" class="intro-arrow" aria-hidden="true" hidden><span>↓</span></span>
<div id="introBuild" class="ger-ui" hidden>
  <button id="introPlace" class="ger-place"><span id="introCount"></span></button>
  <div class="ger-cards">
    <div class="ger-options">
      ${[0, 1, 2].map(index => `
        <div class="ger-card">
          <button id="introCard${index}"></button>
          <button id="introInfo${index}">ⓘ</button>
        </div>
      `).join('')}
    </div>
    <button id="introSkip"></button>
  </div>
</div>
<div id="introPopup" class="ger-pop" role="dialog" aria-modal="true" aria-labelledby="introTitle" hidden>
  <div class="ger-paper intro-bubble">
    <span id="introPart" class="ger-part"></span>
    <h2 id="introTitle"></h2>
    <p id="introDescription"></p>
    <div id="introPraise">
      <img id="introHappy" width="56" height="56" alt="">
      <p id="introSuccess"></p>
    </div>
    <img id="introBlessFigure" alt="" hidden>
    <div class="ger-actions">
      <button id="introPopupNext"></button>
      <button id="introBlessSkip" hidden></button>
    </div>
  </div>
</div>`;

const INTRO_SETUP = `<style>
.intro-person{display:flex;flex-direction:column;align-items:center;flex:0 0 64px;width:64px}
#introName{width:100%;font-size:11px;line-height:16px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.intro.large .intro-person{position:absolute;bottom:5%;left:2%;width:51%;height:56%}
.intro.large .intro-avatar{position:relative;bottom:auto;left:auto;width:100%;height:calc(100% - 22px);flex:1}
.intro.large #introName{font-size:14px;line-height:22px;color:#fff2d6;text-shadow:0 1px 3px #30231b}
.intro-setup{position:fixed;inset:0;z-index:9;pointer-events:auto;background:#fff0d3;color:#683717;overflow:auto;overscroll-behavior:contain;padding:20px 16px max(16px,env(safe-area-inset-bottom));height:100dvh;height:var(--intro-height,100dvh);top:var(--intro-top,0px);box-sizing:border-box}
.intro-setup[hidden],.intro-setup [hidden]{display:none!important}
.intro-setup *{box-sizing:border-box}
.intro-setup h2{font-size:26px;line-height:1.2;margin:12px 0 18px}
.intro-choice,.intro-form{width:min(100%,420px);margin:auto}
.intro-choice{min-height:100%;display:flex;flex-direction:column;justify-content:center;text-align:center}
.intro-people{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0 28px}
.intro-setup button{min-height:48px;border:2px solid #da9d50;border-radius:14px;background:#ffe5b9;color:#683717;font:inherit;font-weight:700;padding:12px;cursor:pointer;touch-action:manipulation}
.intro-setup button:focus-visible,.intro-setup input:focus-visible{outline:3px solid #356b68;outline-offset:3px}
.intro-people button{display:flex;flex-direction:column;align-items:center;justify-content:end;gap:12px;min-height:280px;font-size:22px;box-shadow:0 3px 0 #995d31}
.intro-people img{width:100%;height:220px;object-fit:contain}
.intro-form{padding-bottom:32px;scroll-margin:16px}
.intro-form p{font-size:14px;margin:0 0 20px}
.intro-field{display:block;font-size:15px;margin-bottom:14px}
.intro-field input{display:block;width:100%;min-height:48px;font:inherit;font-size:16px;color:#483224;background:#fffdf7;border:1px solid #b47b38;border-radius:8px;padding:12px;margin-top:6px;scroll-margin:12px}
.intro-field input[aria-invalid="true"]{border:2px solid #a74432}
.intro-form>button{width:100%;background:#356b68;color:#fffdf7;border-color:#285452}
#introFormError{color:#9b3223;min-height:20px;line-height:1.4}
.intro-comic{width:min(100%,560px);margin:auto;min-height:100%;display:flex;flex-direction:column;justify-content:center;gap:12px}
.comic-scene{position:relative;container-type:inline-size;aspect-ratio:3/4;width:100%;border-radius:16px;overflow:hidden;isolation:isolate;outline:2px solid #403643;outline-offset:-2px;background:#182641;color:#342c37;font-family:"Segoe UI",sans-serif}
.comic-scene[data-panel="1"]{background:linear-gradient(#b27855,#f2d2a2)}
.comic-scene[data-panel="2"]{background:linear-gradient(#b694b6,#f7d995)}
#introComicArt{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:1}
.comic-layer{margin:0;position:absolute;z-index:3;overflow-wrap:anywhere;font-weight:600}
.comic-bubble{border:1.5px solid #403643;background:#fffdf7;border-radius:40%;display:flex;align-items:center;justify-content:center;text-align:center;padding:3% 6%;line-height:1.25}
.comic-thought{left:5%;top:4.58%;width:90%;height:24.79%;font-size:5.14cqw}
.comic-thought:after{content:'';position:absolute;left:60%;top:calc(100% + 6px);width:5cqw;height:4cqw;background:#fffdf7;border:1px solid #403643;border-radius:50%;box-shadow:3cqw 5cqw 0 -1cqw #fffdf7,5cqw 9cqw 0 -1.5cqw #fffdf7}
.comic-grandma{left:10.83%;top:3.96%;width:84.72%;height:30.83%;font-size:4.44cqw}
.comic-grandma:after{content:'';position:absolute;left:20%;top:96%;width:6cqw;height:9cqw;background:#fffdf7;clip-path:polygon(0 0,100% 0,0 100%)}
.comic-answer{left:46.67%;top:83.13%;width:49.17%;height:14.9%;font-size:4.03cqw;border-radius:18px;padding:2% 3%;background:#fff0cd}
.comic-phone{position:absolute;z-index:0;border:5px solid #403643;border-radius:15px;background:#f9efdd}
.comic-call-phone{left:13.33%;top:46.56%;width:26.25%;height:39.58%}
.comic-chat-phone{left:35%;top:48.44%;width:31.53%;height:39.58%}
.comic-call{left:15.28%;top:48.96%;width:22.22%;height:34.38%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;font-size:3.2cqw;line-height:1.45;padding:2%}
.comic-call:after{content:'☎';display:grid;place-items:center;width:7cqw;height:7cqw;border-radius:50%;background:#709879;color:white;font-size:4cqw;margin-top:5cqw}
.comic-chat{left:36.53%;top:50.31%;width:28.61%;height:36.98%;font-size:3.61cqw;line-height:1.18}
.comic-chat strong{display:block;text-align:center;border-bottom:1px solid #d4c1a8;padding-bottom:4%;margin-bottom:5%}
.comic-chat p{margin:0;padding:5%;background:#fffdf6;border:1px solid #e1d7ca;border-radius:8px 8px 8px 2px}
.comic-chat p+p{margin-top:6%;margin-left:6%;background:#dce8cf;border-radius:8px 8px 2px 8px;font-weight:700}
.comic-actions{display:flex;gap:10px;align-items:center}
.comic-actions button{flex:1}
.comic-actions button:last-child{background:#356b68;color:#fffdf7;border-color:#285452}
#introComicCount{font-size:14px;min-width:38px;text-align:center}
@media(min-height:700px){.intro-setup{padding-top:28px}}
@media(prefers-reduced-motion:reduce){.intro-setup *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style>
<section id="introSetup" class="intro-setup" role="dialog" aria-modal="true" aria-labelledby="introSetupTitle" hidden>
 <div id="introChoice" class="intro-choice">
  <h2 id="introSetupTitle" tabindex="-1"></h2>
  <div class="intro-people">
   <button id="introBoy"><img id="intro-boy-art" width="115" height="256" alt=""><span id="introBoyLabel"></span></button>
   <button id="introGirl"><img id="intro-girl-art" width="115" height="256" alt=""><span id="introGirlLabel"></span></button>
  </div>
 </div>
 <form id="introForm" class="intro-form" novalidate hidden>
  <h2 id="introFormTitle" tabindex="-1"></h2><p id="introOptional"></p>
  ${['playerName','grandpaName','grandpaAge','grandmaName','grandmaAge'].map(key => `<label class="intro-field"><span id="introLabel-${key}"></span><input id="introField-${key}" ${key.endsWith('Age') ? 'inputmode="numeric"' : 'maxlength="20" autocomplete="off"'} aria-describedby="introFormError"></label>`).join('')}
  <p id="introFormError" role="status" aria-live="polite"></p><button id="introBegin" type="submit"></button>
 </form>
 <div id="introComic" class="intro-comic" hidden>
  <div id="introComicScene" class="comic-scene" role="group" aria-label="" tabindex="-1">
   <img id="introComicArt" width="720" height="960" alt="" hidden>
   <p id="introThought" class="comic-layer comic-bubble comic-thought"></p>
   <p id="introGrandma" class="comic-layer comic-bubble comic-grandma"></p>
   <p id="introAnswer" class="comic-layer comic-bubble comic-answer"></p>
   <div id="introCallPhone" class="comic-phone comic-call-phone" aria-hidden="true"></div>
   <div id="introCall" class="comic-layer comic-call"></div>
   <div id="introChatPhone" class="comic-phone comic-chat-phone" aria-hidden="true"></div>
   <div id="introChat" class="comic-layer comic-chat"><strong id="introChatTitle"></strong><p id="introIncoming"></p><p id="introReply"></p></div>
  </div>
  <div class="comic-actions"><button id="introComicSkip"></button><span id="introComicCount" aria-live="polite"></span><button id="introComicNext"></button></div>
 </div>
</section>`;

function relativeName(person, key) {
  const name = person[key]?.name;
  return typeof name === 'string' && name.trim() ? name.trim() + ' ' + INTRO_TEXT[key + 'Suffix'] : INTRO_TEXT[key];
}

function familyValues(values) {
  const result = {};
  for (const key of ['playerName', 'grandpaName', 'grandpaAge', 'grandmaName', 'grandmaAge']) {
    const value = String(values[key] ?? '').trim();
    if (key.endsWith('Age')) {
      if (value && (!/^\d+$/.test(value) || +value < 40 || +value > 110)) return {key, error:INTRO_TEXT.invalidAge};
      result[key] = value ? +value : null;
    } else {
      if (Array.from(value).length > 20) return {key, error:INTRO_TEXT.longName};
      result[key] = value;
    }
  }
  return {name:result.playerName, grandpa:{name:result.grandpaName, age:result.grandpaAge}, grandma:{name:result.grandmaName, age:result.grandmaAge}};
}

function cacheFamily() {
  const members = [INTRO_TEXT.playerName + ': ' + (intro.name || INTRO_TEXT[intro.child])];
  for (const key of ['grandpa', 'grandma']) {
    const age = intro[key]?.age;
    members.push(relativeName(intro, key) + (Number.isInteger(age) ? ' · ' + INTRO_TEXT.years.replace('{age}', age) : ''));
  }
  intro.family = [INTRO_TEXT.family, members.join('\n')];
  fm();
}

function chooseIntroChild(child) {
  if (intro.setup !== 'choice') return;
  intro.child = child;
  intro.setup = 'form';
  saveIntro();
  refreshIntro();
  introElement('FormTitle').focus();
}

function submitIntroFamily() {
  if (intro.setup !== 'form') return;
  const values = {};
  for (const key of ['playerName', 'grandpaName', 'grandpaAge', 'grandmaName', 'grandmaAge']) {
    const field = $('introField-' + key);
    values[key] = field.value;
    field.setAttribute('aria-invalid', 'false');
  }
  const family = familyValues(values);
  setIntroText('FormError', family.error || '');
  if (family.error) {
    const field = $('introField-' + family.key);
    field.setAttribute('aria-invalid', 'true');
    field.focus();
    field.scrollIntoView?.({block:'nearest'});
    return;
  }
  Object.assign(intro, family, {setup:'comic', panel:0});
  cacheFamily();
  document.activeElement?.blur?.();
  saveIntro();
  refreshIntro();
}

function releaseComic() {
  comicPage = -1;
  if (!introUIInserted) return;
  const image = introElement('ComicArt');
  image.onload = image.onerror = null;
  image.removeAttribute('src');
  image.hidden = true;
}

function advanceComic(skip = false) {
  if (intro.setup !== 'comic') return;
  if (!skip && intro.panel < 2) intro.panel++;
  else {
    delete intro.setup;
    delete intro.panel;
    intro.comic = true;
    releaseComic();
  }
  saveIntro();
  refreshIntro();
  if (!intro.setup) $('introNext').focus();
}

function fitIntroViewport() {
  const viewport = window.visualViewport;
  if (!viewport || !introUIInserted) return;
  const root = introElement('Setup');
  root.style.setProperty('--intro-height', viewport.height + 'px');
  root.style.setProperty('--intro-top', viewport.offsetTop + 'px');
}

function renderIntroSetup() {
  const stage = intro.active && intro.setup;
  const root = introElement('Setup');
  root.hidden = !stage;
  if (!stage) return false;
  $('intro').hidden = $('introArrow').hidden = true;
  root.setAttribute('aria-labelledby', stage === 'choice' ? 'introSetupTitle' : stage === 'form' ? 'introFormTitle' : 'introComicCount');
  hideIntroElement('Choice', stage !== 'choice');
  hideIntroElement('Form', stage !== 'form');
  hideIntroElement('Comic', stage !== 'comic');
  fitIntroViewport();
  if (stage !== 'comic') return true;
  const page = Number.isInteger(intro.panel) && intro.panel >= 0 && intro.panel <= 2 ? intro.panel : 0;
  intro.panel = page;
  introElement('ComicScene').dataset.panel = page;
  setIntroText('ComicCount', (page + 1) + ' / 3');
  for (const [suffix, visible] of [['Thought',0],['Grandma',1],['Answer',1],['CallPhone',1],['Call',1],['ChatPhone',2],['Chat',2]]) hideIntroElement(suffix, page !== visible);
  setIntroText('Thought', introText('T31', intro, seasonKey));
  setIntroText('Grandma', introText('T33', intro, seasonKey));
  setIntroText('Answer', introText('T34', intro, seasonKey));
  setIntroText('Call', introText('T32', intro, seasonKey));
  if (comicPage !== page) {
    comicPage = page;
    const image = introElement('ComicArt');
    const sources = ['assets/v6/comic-1.webp','assets/v6/comic-2.webp','assets/v6/comic-3.webp'];
    image.hidden = true;
    image.onload = () => {image.hidden = comicPage !== page;};
    image.onerror = () => {image.hidden = true;};
    image.src = sources[page];
    introElement('ComicScene').focus();
  }
  return true;
}

function bindIntroSetup() {
  document.body.appendChild(introElement('Setup'));
  for (const [suffix, key] of [['SetupTitle','T30'],['BoyLabel','boy'],['GirlLabel','girl'],['FormTitle','family'],['Optional','optional'],['Begin','begin'],['ComicSkip','skip'],['ComicNext','next'],['ChatTitle','chat']]) setIntroText(suffix, INTRO_TEXT[key]);
  setIntroText('Incoming', introText('T35'));
  setIntroText('Reply', introText('T36'));
  for (const key of ['playerName','grandpaName','grandpaAge','grandmaName','grandmaAge']) {
    $('introLabel-' + key).textContent = INTRO_TEXT[key];
    const [member, field] = key === 'playerName' ? [null,'name'] : [key.startsWith('grandpa') ? 'grandpa' : 'grandma',key.endsWith('Age') ? 'age' : 'name'];
    $('introField-' + key).value = (member ? intro[member]?.[field] : intro.name) ?? '';
  }
  onIntroClick('Boy', () => chooseIntroChild('son'));
  onIntroClick('Girl', () => chooseIntroChild('daughter'));
  introElement('Form').addEventListener('submit', event => {event.preventDefault();guardIntro(submitIntroFamily);});
  onIntroClick('ComicNext', () => advanceComic());
  onIntroClick('ComicSkip', () => advanceComic(true));
  const root = introElement('Setup');
  root.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...root.querySelectorAll('button,input')].filter(element => element.getClientRects().length);
    const edge = controls[event.shiftKey ? 0 : controls.length - 1];
    if (!controls.includes(document.activeElement) || document.activeElement === edge) {event.preventDefault();controls[event.shiftKey ? controls.length - 1 : 0]?.focus();}
  });
  for (const type of ['resize','scroll']) window.visualViewport?.addEventListener(type, fitIntroViewport);
  if (intro.setup === 'choice') {
    $('intro-boy-art').fetchPriority = $('intro-girl-art').fetchPriority = 'high';
    $('intro-boy-art').src = 'assets/v6/figure-huu.webp';
    $('intro-girl-art').src = 'assets/v6/figure-ohin.webp';
    introElement('SetupTitle').focus();
  }
}

function disableIntro() {
  const ger = intro.ger;
  intro = {...Intro.fresh(), active:false};
  saveIntro();
  for (const id of ['intro', 'introArrow', 'introBuild', 'introPopup', 'introSetup']) {
    try {const element = $(id); if (element) element.hidden = true;} catch {}
  }
  try {
    cleanupIntroUI();
    requestDraw();
    if (ger && state.stage === 'empty') applyBuild(Build.confirm(state, buildMode, buildCenter()));
  } catch {}
}

function guardIntro(action) {
  try {return action();} catch {disableIntro();}
}

function refreshIntro() {
  guardIntro(() => renderIntro());
}

let introReady = false;
let introArtLoaded = false;
let introUIInserted = false;
let comicPage = -1;
// Эерэг дугаар нь амжилт, сөрөг дугаар нь урьдчилсан тайлбар.
let gerPopupPart = 0;
let gerBlessingPage = -1;
let gerPartSelected = false;
let gerWrongPart = 0;
let gerSavedView = null;

function introText(id, child = 'son', season = 'winter') {
  const person = typeof child === 'object' && child ? child : {child};
  return (INTRO_TEXT[id]?.text || '')
    .replaceAll(INTRO_TEXT.childToken, INTRO_TEXT[person.child] || INTRO_TEXT.son)
    .replaceAll(INTRO_TEXT.grandmaToken, relativeName(person, 'grandma'))
    .replaceAll(INTRO_TEXT.seasonToken, INTRO_TEXT[season] || INTRO_TEXT.winter);
}

function gerCards(step) {
  return [step, step % 10 + 1, (step + 1) % 10 + 1]
    .sort((left, right) => (left * 7 + step) % 11 - (right * 7 + step) % 11);
}

function introElement(suffix) {
  return $('intro' + suffix);
}

function setIntroText(suffix, text) {
  introElement(suffix).textContent = text;
}

function hideIntroElement(suffix, hidden) {
  introElement(suffix).hidden = hidden;
}

function onIntroClick(suffix, action) {
  introElement(suffix).addEventListener('click', () => guardIntro(action));
}

function introLine() {
  if (intro.active && intro.ger) return gerWrongPart ? 'W' + intro.ger.step : 'T11';
  const phase = Intro.phase(state, intro);
  if (phase === 'site') return intro.welcomed ? 'T2' : 'T1';
  if (phase === 'quest') return intro.quest ? 'T10' : 'T9';
  return {pen:'T3', gift:'T4', feed:'T5', wait:'T6', milk:'T7', market:'T8'}[phase];
}

// Сумыг товч, яриа, самбар, мэдэгдэлтэй давхцуулахгүй байрлуулна.
function pointIntro(target, host) {
  const arrow = $('introArrow');
  arrow.hidden = true;
  if (!target || target.hidden) return;
  if (arrow.parentElement !== host) host.appendChild(arrow);
  const rect = target.getBoundingClientRect();
  const limit = host === $('marketDialog') ? host.getBoundingClientRect() : {top:0, bottom:window.innerHeight};
  const width = window.innerWidth;
  if (!rect.width || !rect.height) return;
  const blockers = [$('hint'), $('intro'), $('buildDone'), $('buildCancel'), $('topHud').querySelector('header')];
  if ($('toast').classList.contains('show')) blockers.push($('toast'));
  const boxes = blockers.filter(element => element && element !== target && !element.hidden)
    .map(element => element.getBoundingClientRect());
  const left = Math.max(8, Math.min(width - 36, rect.left + rect.width / 2 - 14));
  for (const down of [true, false]) {
    for (let gap = 6; gap < 230; gap += 28) {
      const top = down ? rect.top - gap - 28 : rect.bottom + gap;
      if (top < Math.max(8, limit.top + 6) || top + 28 > Math.min(window.innerHeight - 8, limit.bottom - 6) ||
          boxes.some(box => left < box.right + 4 && left + 28 > box.left - 4 && top < box.bottom + 4 && top + 28 > box.top - 4)) continue;
      arrow.style.left = left + 'px';
      arrow.style.top = top + 'px';
      arrow.style.transform = down ? 'none' : 'rotate(180deg)';
      arrow.dataset.target = target.id;
      arrow.hidden = false;
      return;
    }
  }
}

// ── 12.1: гэр барих 3D (ger12.js). Хүү, охин сонгож, комикс уншиж байх хооронд ард татна.
// Бэлэн болоогүй, удаан сүлжээтэй, эсвэл 3D дэмждэггүй утсанд доорх 2D хувилбар хэвээр ажиллана.
let ger3DState = 0; // 0 — эхлээгүй, 1 — татаж байна, 2 — бэлэн, -1 — боломжгүй

function loadGer3D() {
  const net = navigator.connection;
  if (ger3DState || !intro.active || state.stage !== 'empty') return;
  ger3DState = -1;
  if (net?.saveData || /2g/.test(net?.effectiveType)) return;
  const script = document.createElement('script');
  script.src = 'ger12.js';
  script.fetchPriority = 'low';
  script.onload = () => {
    if (ger3DState !== 1) return; // хугацаа хэтэрч 2D эхэлсэн
    ger3DState = window.Ger3D?.supported() ? 2 : -1;
    refreshIntro();
  };
  script.onerror = () => {
    ger3DState = -1;
    refreshIntro();
  };
  ger3DState = 1;
  document.head.appendChild(script);
}

// Гэрээ барьж эхлэхэд 3D татагдаж дуусаагүй бол түр хүлээнэ; 8 секундээс удвал 2D-ээр эхэлнэ.
let ger3DDeadline = 0;

function waitGer3D() {
  if (!intro.ger || ger3DState !== 1) return false;
  if (!ger3DDeadline) {
    ger3DDeadline = Date.now() + 8000;
    setTimeout(refreshIntro, 8020);
  }
  if (Date.now() < ger3DDeadline) return true;
  ger3DState = -1;
  return false;
}

function showGerWait(on) {
  let box = $('gerWait');
  if (on && !box) {
    box = document.createElement('div');
    box.id = 'gerWait';
    box.setAttribute('role', 'status');
    box.textContent = 'Тал нутаг руу нүүж байна…';
    box.style.cssText = 'position:fixed;inset:0;z-index:59;display:grid;place-items:center;font:bold 18px Georgia,serif;color:#5a2f16;background:linear-gradient(#8fc6ee,#dcecf5 56%,#d9d8b4 57%,#b9c58a)';
    document.body.appendChild(box);
  } else if (!on && box) setTimeout(() => box.remove(), window.Ger3D?.live ? 600 : 0);
}

function openGer3D() {
  const ger = intro.ger;
  if (!ger || !intro.active || state.stage !== 'empty') return false;
  if (window.Ger3D?.live) return true;
  if (ger3DState !== 2) return false;
  buildMode = Build.move(state, Build.enter(state), ger.x, ger.y);
  if (ger.step === 10 && ger.piece) { // төгсгөлийн үеэр хуудас дахин нээгдсэн
    skipGerBuilding();
    return true;
  }
  Ger3D.open({
    season: seasonKey, child: intro.child, step: ger.step || 1, piece: ger.piece || 0,
    onProgress(step, piece) {
      if (!intro.ger) return;
      Object.assign(intro.ger, {step, piece});
      saveIntro();
    },
    onBuilt() {
      intro.blessed = true;
      saveIntro();
    },
    onClose(why) {
      if (why === 'fail') ger3DState = -1; // үлдсэнийг нь 2D-ээр үргэлжлүүлнэ
      else skipGerBuilding();
      updateGerBuilding();
    }
  });
  return true;
}

function renderIntro() {
  if (!introReady) return;
  if (renderIntroSetup()) return;
  const opened = openGer3D();
  const waiting = !opened && waitGer3D();
  showGerWait(waiting);
  if (opened || waiting) {
    for (const id of ['intro', 'introArrow', 'introBuild', 'introPopup']) $(id).hidden = true;
    if (waiting || window.Ger3D?.live) return;
  }
  loadIntroArtwork();
  renderGerBuilding();
  if (intro.active && (gerPopupPart || gerBlessingPage >= 0)) {
    $('intro').hidden = true;
    $('introArrow').hidden = true;
    return;
  }
  const dialogs = [...document.querySelectorAll('dialog')].filter(dialog => dialog.open);
  const market = $('marketDialog');
  const phase = Intro.phase(state, intro, market.open);
  if (phase === 'quest' && intro.quest && !$('questSteps').hidden && !dialogs.length) {
    intro.active = false;
    saveIntro();
  }
  const id = introLine();
  const root = $('intro');
  root.hidden = !id || dialogs.length > 0;
  const target = intro.active && (!dialogs.length || dialogs.length === 1 && market.open && phase === 'sell') ?
    {T2:'buildDone', T3:'buildDone', T5:'feedAll', T7:'milkAll', T8:market.open ? 'sell' : 'market', T10:'questToggle'}[id] : null;
  if (root.hidden) {
    pointIntro(target ? $(target) : null, market.open ? market : document.body);
    return;
  }
  const line = {who:'ovoo', ...INTRO_TEXT[id]};
  const imageKey = line.large ? 'figure-' + line.who : 'portrait-' + line.who + (id === 'T3' ? '-happy' : '-talk');
  root.classList.toggle('large', !!line.large);
  root.dataset.line = id;
  $('introNext').disabled = !line.large;
  $('introNext').ariaLabel = introText(id, intro, seasonKey);
  $('introText').textContent = introText(id, intro, seasonKey);
  $('introName').textContent = relativeName(intro, line.who === 'ovoo' ? 'grandpa' : 'grandma');
  for (const name of Object.keys(INTRO_ART)) {
    const image = $('intro-' + name);
    image.hidden = name !== imageKey || !image.complete || !image.naturalWidth;
  }
  const image = $('intro-' + imageKey);
  $('introInitial').textContent = INTRO_TEXT[line.who];
  $('introInitial').hidden = Boolean(image.complete && image.naturalWidth > 0);
  pointIntro(target ? $(target) : null, document.body);
}

function loadIntroArtwork() {
  if (introArtLoaded || !intro.active || firstPending || intro.setup) return;
  introArtLoaded = true;
  for (const [name, source] of Object.entries(INTRO_ART)) if (!name.startsWith('ger-stage')) loadIntroImage(name, source);
}

function loadIntroImage(name, source) {
  const image = $('intro-' + name);
  image.onload = image.onerror = refreshIntro;
  image.src = source;
}

// 2D шатны 9 зургийг зөвхөн 3D ажиллахгүй үед татна.
let gerStagesLoaded = false;
function loadGerStages() {
  if (gerStagesLoaded) return;
  gerStagesLoaded = true;
  for (const [name, source] of Object.entries(INTRO_ART)) if (name.startsWith('ger-stage')) loadIntroImage(name, source);
}

function advanceIntro() {
  guardIntro(() => {
    const id = introLine();
    if (id === 'T1') intro.welcomed = true;
    else if (id === 'T4') intro.gift = true;
    else if (id === 'T9') intro.quest = true;
    else return;
    saveIntro();
    refreshIntro();
  });
}

function initializeIntroUI() {
  if (intro.setup && !['choice','form','comic'].includes(intro.setup)) delete intro.setup;
  if (!introUIInserted) {
    $('topHud').insertAdjacentHTML('beforeend', INTRO_UI + INTRO_SETUP);
    introUIInserted = true;
    $('introNext').addEventListener('click', advanceIntro);
    bindIntroSetup();
    bindGerBuilding();
    $('questToggle').addEventListener('click', refreshIntro);
    window.addEventListener('resize', refreshIntro);
    document.addEventListener('scroll', refreshIntro, true);
  }
  introReady = true;
  loadIntroArtwork();
  if (intro.ger) guardIntro(loadGer3D);
  else setTimeout(() => guardIntro(loadGer3D), 1200);
  refreshIntro();
  if (intro.setup === 'choice') introElement('SetupTitle').focus();
  if (intro.setup === 'form') introElement('FormTitle').focus();
  saveIntro();
}

function resetIntroUI() {
  delete intro.setup;
  delete intro.panel;
  releaseComic();
  gerPopupPart = null;
  gerBlessingPage = -1;
  gerSavedView = null;
  setGerBuilding(false);
  introReady = false;
  if (introUIInserted) {
    introElement('Setup').hidden = true;
    $('intro').hidden = true;
    $('introArrow').hidden = true;
  }
}

function setGerBuilding(active) {
  document.body?.classList.toggle('intro-building', active);
}

function gerCounter(ger) {
  return INTRO_TEXT.counter.replace(INTRO_TEXT.nameToken, INTRO_TEXT['P' + ger.step][0])
    .replace('{n}', ger.piece || 0).replace('{N}', Intro.count(ger.step));
}

// Камерыг түр ойртуулна; дуусах, алгасах, алдаа гарахад өмнөх рүү буцаана.
function focusGerBuilding() {
  const ger = intro.ger;
  if (!ger || !size.width) return;
  gerSavedView ||= {...view};
  const scale = gerSavedView.scale * 1.5;
  const projected = Camera.project(ger.x + 3, ger.y + 3);
  view = {scale, ox:size.width / 2 - projected.x * scale, oy:size.height * .52 - (projected.y - 60) * scale};
  requestDraw();
}

function startGerBuilding() {
  let used = false;
  guardIntro(loadGer3D);
  guardIntro(() => {
    if (!introReady || !intro.active || state.stage !== 'empty' || !Build.valid(state, buildMode)) return;
    used = true;
    const selection = buildMode.selection;
    intro.ger = {x:selection.x, y:selection.y, step:1, piece:0};
    intro.welcomed = true;
    gerWrongPart = 0;
    gerPartSelected = false;
    focusGerBuilding();
    saveIntro();
    refreshIntro();
  });
  return used && intro.active;
}

function showGerPart(element, part) {
  element.style.backgroundImage = "url('assets/v6/parts.webp')";
  element.style.backgroundPosition = ((part - 1) * 100 / 9) + '% 50%';
}

function renderGerBuilding() {
  const ger = intro.active && state.stage === 'empty' ? intro.ger : null;
  setGerBuilding(!!ger);
  hideIntroElement('Build', !ger);
  if (ger) {
    loadGerStages();
    if (!gerSavedView) {
      ger.step = ger.step || 1;
      ger.piece = ger.piece || 0;
      buildMode = Build.move(state, Build.enter(state), ger.x, ger.y);
      gerPartSelected = ger.piece > 0;
      focusGerBuilding();
    }
    gerCards(ger.step).forEach((part, index) => {
      const button = introElement('Card' + index);
      button.dataset.part = part;
      button.classList.toggle('correct', !!gerWrongPart && part === ger.step);
      button.classList.toggle('wrong', gerWrongPart === part);
      button.textContent = INTRO_TEXT['P' + part][0];
      introElement('Info' + index).ariaLabel = INTRO_TEXT.info + ' ' + INTRO_TEXT['P' + part][0];
    });
    setIntroText('Count', introElement('Place').ariaLabel = gerCounter(ger));
    introElement('Place').disabled = !gerPartSelected || !!gerPopupPart;
    setIntroText('Skip', INTRO_TEXT.skip);
    const point = Camera.toScreen(view, Camera.project(ger.x + 3, ger.y + 3));
    const scale = view.scale;
    Object.assign(introElement('Place').style, {
      left:(point.x - 103 * scale) + 'px', top:(point.y - 180.822 * scale) + 'px',
      width:206 * scale + 'px', height:160 * scale + 'px'
    });
    if (ger.piece === Intro.count(ger.step) && !gerPopupPart) gerPopupPart = ger.step;
  }
  renderGerPopup();
}

function renderGerPopup() {
  const popup = introElement('Popup');
  const blessing = gerBlessingPage >= 0;
  popup.hidden = !intro.active || !gerPopupPart && !blessing;
  if (popup.hidden) return;
  popup.classList.toggle('bless', blessing);
  hideIntroElement('Part', blessing);
  hideIntroElement('Praise', blessing || gerPopupPart < 1);
  hideIntroElement('BlessFigure', !blessing);
  hideIntroElement('BlessSkip', !blessing);
  setIntroText('BlessSkip', INTRO_TEXT.skip);
  setIntroText('PopupNext', INTRO_TEXT.next);
  if (blessing) {
    setIntroText('Title', INTRO_TEXT.blessing);
    setIntroText('Description', INTRO_TEXT.verses[gerBlessingPage]);
    if (!introElement('BlessFigure').src) introElement('BlessFigure').src = INTRO_ART['figure-ovoo-yerool'];
  } else {
    const part = Math.abs(gerPopupPart);
    const words = INTRO_TEXT['P' + part];
    showGerPart(introElement('Part'), part);
    setIntroText('Title', words[0]);
    setIntroText('Description', words[1]);
    setIntroText('Success', gerPopupPart > 0 ? introText('S' + part) : '');
    if (!introElement('Happy').src) introElement('Happy').src = INTRO_ART['portrait-ovoo-happy'];
  }
}

function chooseGerPart(part) {
  guardIntro(() => {
    const ger = intro.ger;
    if (!intro.active || !ger || gerPopupPart) return;
    if (part !== ger.step) {
      gerWrongPart = part;
      refreshIntro();
      return;
    }
    gerWrongPart = 0;
    gerPartSelected = true;
    if (Intro.count(ger.step) === 1) placeGerPiece();
    else refreshIntro();
  });
}

function placeGerPiece() {
  guardIntro(() => {
    const ger = intro.ger;
    if (!intro.active || !ger || !gerPartSelected || gerPopupPart || ger.piece >= Intro.count(ger.step)) return;
    ger.piece++;
    introElement('Place').classList.remove('flash-a', 'flash-b');
    introElement('Place').classList.add(ger.piece % 2 ? 'flash-a' : 'flash-b');
    if (ger.piece === Intro.count(ger.step)) {
      gerPopupPart = ger.step;
      if (ger.step === 10) {
        // Reload нь ерөөлийг давтахгүй: гэрийг батлахаас өмнө тэмдэглэнэ.
        intro.blessed = true;
        intro.ger = null;
        saveIntro();
        applyBuild(Build.confirm(state, buildMode, buildCenter()));
        if (state.stage !== 'ger') throw Error();
      }
    }
    updateGerBuilding();
  });
}

function restoreGerView() {
  if (gerSavedView) {
    view = gerSavedView;
    gerSavedView = null;
  }
}

function updateGerBuilding() {
  saveIntro();
  requestDraw();
  refreshIntro();
}

function advanceGerPopup() {
  guardIntro(() => {
    if (gerBlessingPage >= 0) gerBlessingPage = gerBlessingPage < 2 ? gerBlessingPage + 1 : -1;
    else {
      const part = gerPopupPart;
      gerPopupPart = 0;
      if (part > 0) {
        if (part === 10) {
          gerBlessingPage = 0;
          restoreGerView();
        } else Object.assign(intro.ger, {step:part + 1, piece:0});
        gerPartSelected = false;
        gerWrongPart = 0;
      }
    }
    updateGerBuilding();
  });
}

function skipGerBuilding() {
  guardIntro(() => {
    intro.ger = null;
    gerPopupPart = 0;
    gerBlessingPage = -1;
    restoreGerView();
    saveIntro();
    applyBuild(Build.confirm(state, buildMode, buildCenter()));
  });
}

function bindGerBuilding() {
  for (let index = 0; index < 3; index++) {
    onIntroClick('Card' + index, () => chooseGerPart(+introElement('Card' + index).dataset.part));
    onIntroClick('Info' + index, () => {
      gerPopupPart = -introElement('Card' + index).dataset.part;
      refreshIntro();
    });
  }
  for (const [suffix, action] of [
    ['Place', placeGerPiece], ['Skip', skipGerBuilding], ['PopupNext', advanceGerPopup],
    ['BlessSkip', () => {gerBlessingPage = -1; refreshIntro();}]
  ]) onIntroClick(suffix, action);
  introElement('BlessFigure').onerror = () => guardIntro(() => {
    introElement('BlessFigure').onerror = null;
    introElement('BlessFigure').src = INTRO_ART['figure-ovoo'];
  });
  for (const suffix of ['Build', 'Popup']) document.body.appendChild(introElement(suffix));
}

function drawGerStage(u, v, width, height) {
  try {
    const ger = intro.ger;
    const stage = ger.step - (ger.piece === Intro.count(ger.step) ? 0 : 1);
    const geometry = SPRITES.ger;
    const projected = Camera.project(u + width, v + height);
    const bounds = {left:projected.x - geometry.ax, top:projected.y - geometry.ay, w:geometry.w, h:geometry.h};
    const image = $('intro-ger-stage-' + Math.max(1, stage));
    if (stage && image && image.complete && image.naturalWidth) {
      ctx.drawImage(image, geometry.x, geometry.y, geometry.w, geometry.h, bounds.left, bounds.top, bounds.w, bounds.h);
    }
    return bounds;
  } catch {
    disableIntro();
    return sprite('ger', u, v, width, height);
  }
}

function cleanupIntroUI() {
  gerPopupPart = null;
  gerBlessingPage = -1;
  setGerBuilding(false);
  restoreGerView();
}

// Бүх тодорхойлолт амжилттай уншигдсэний дараа л ачаалагчид бүртгэнэ.
introUI = {
  get ready() {return introReady;},
  start: () => guardIntro(initializeIntroUI),
  render: refreshIntro,
  reset: () => guardIntro(resetIntroUI),
  startGer: startGerBuilding,
  drawGer: drawGerStage,
  cleanup: cleanupIntroUI
};
