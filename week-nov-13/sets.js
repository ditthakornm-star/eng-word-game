const firstWords = [
{w:'group',t:'รวมกลุ่ม / กลุ่ม',em:'👥',chunks:['group'],tip:'group มี ou อยู่ตรงกลาง',s:'We work as a group.',st:'พวกเราทำงานเป็นกลุ่ม'},
{w:'classify',t:'แยกประเภท / จัดหมวดหมู่',em:'🗂️',chunks:['clas','si','fy'],tip:'clas + si + fy มี s สองตัวติดกัน',s:'We classify the leaves.',st:'พวกเราแยกประเภทใบไม้'},
{w:'include',t:'รวมถึง / ประกอบด้วย',em:'🧩',chunks:['in','clude'],tip:'in + clude ลงท้ายด้วย e',s:'The box will include a toy.',st:'ในกล่องจะมีของเล่นรวมอยู่ด้วย'},
{w:'food',t:'อาหาร',em:'🍱',chunks:['food'],tip:'food มี oo ตรงกลาง',s:'We eat healthy food.',st:'พวกเรากินอาหารที่มีประโยชน์'},
{w:'nutrient',t:'สารอาหาร',em:'🥦',chunks:['nu','tri','ent'],tip:'แบ่งจำตัวสะกด nu + tri + ent แล้วฟังเสียงคำเต็ม',s:'A nutrient helps our body grow.',st:'สารอาหารช่วยให้ร่างกายเจริญเติบโต'},
{w:'properly',t:'อย่างเหมาะสม / อย่างสมควร',em:'🍽️',chunks:['prop','er','ly'],tip:'prop + er + ly ลงท้ายด้วย ly',s:'Please wash your hands properly.',st:'กรุณาล้างมือให้สะอาดอย่างถูกวิธี'},
{w:'kind',t:'ใจดี / เมตตา',em:'💝',chunks:['kind'],tip:'kind ลงท้ายด้วย ind',s:'She is kind to her friends.',st:'เธอใจดีกับเพื่อนๆ'},
{w:'responsible',t:'รับผิดชอบ / รู้จักหน้าที่',em:'🧹',chunks:['re','spon','si','ble'],tip:'แบ่งจำ re + spon + si + ble แล้วฟังเสียงคำเต็ม',s:'He is responsible for his work.',st:'เขารับผิดชอบงานของตัวเอง'}
];
const secondWords = [
{w:'blame',t:'กล่าวโทษ / กล่าวร้าย / โทษ',em:'☝️',chunks:['blame'],tip:'blame ขึ้นต้น bl ลงท้ายด้วย e',s:'Do not blame your friend.',st:'อย่ากล่าวโทษเพื่อน'},
{w:'bring',t:'นำมา / พามา',em:'🎁',chunks:['bring'],tip:'bring → brought → brought ช่อง 2 และ 3 สะกดเหมือนกัน',s:'Please bring your book.',st:'กรุณานำหนังสือมาด้วย'},
{w:'ride',t:'ขี่',em:'🚲',chunks:['ride'],tip:'ride → rode → ridden ช่อง 3 มี d สองตัว',s:'I ride my bicycle.',st:'ฉันขี่จักรยาน'},
{w:'drink',t:'ดื่ม',em:'🥤',chunks:['drink'],tip:'drink → drank → drunk ช่อง 1 2 3 เปลี่ยนสระ',s:'I drink water.',st:'ฉันดื่มน้ำ'},
{w:'carefully',t:'อย่างระมัดระวัง',em:'🔎',chunks:['care','ful','ly'],tip:'care + ful + ly รวมเป็น carefully มี l สองตัวติดกัน',s:'Look carefully at the picture.',st:'มองภาพอย่างระมัดระวัง'},
{w:'break',t:'แตก / หยุดพัก',em:'⏰',chunks:['break'],tip:'break มี ea ตรงกลาง อาจแปลว่าแตกหรือหยุดพักตามประโยค',s:'Let us take a break.',st:'พวกเรามาหยุดพักกันเถอะ'},
{w:'come from',t:'มาจาก',em:'🗺️',chunks:['come','from'],tip:'come + from เป็นสองคำ ในเกมไม่ต้องกดเว้นวรรค',s:'I come from Thailand.',st:'ฉันมาจากประเทศไทย'}
];
var wordSets={all:firstWords.concat(secondWords),first:firstWords,second:secondWords};
var selectedSet='all';
vocabularyList=wordSets.all.slice();
function selectWordSet(key) {
  if(!wordSets[key] || key===selectedSet)return;
  if((completedCount>0 || userInput.length>0) && !confirm('เปลี่ยนชุดคำศัพท์และเริ่มคะแนนใหม่ไหม?'))return;
  selectedSet=key; vocabularyList=wordSets[key].slice();
  window.stopEnglishAudio?.(); window.currentUiAudio?.pause();
  ['study-word-modal','success-modal','game-over-modal','how-to-modal'].forEach(id=>document.getElementById(id).style.display='none');
  document.querySelectorAll('[data-word-set]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.wordSet===key)));
  document.getElementById('set-description').textContent=({all:'รวมทั้งสัปดาห์',first:'ชุดที่ 1',second:'ชุดที่ 2'})[key]+' · '+vocabularyList.length+' คำ';
  initGame();
}
