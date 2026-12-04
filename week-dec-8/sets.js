const firstWords = [
{w:'goods',t:'สินค้า',em:'🛒',chunks:['goods'],tip:'goods ลงท้ายด้วย s หมายถึงสินค้า',s:'The shop sells goods.',st:'ร้านค้าขายสินค้า'},
{w:'service',t:'การบริการ',em:'🛎️',chunks:['ser','vice'],tip:'ser + vice ลงท้ายด้วย ice',s:'The restaurant has good service.',st:'ร้านอาหารมีการบริการที่ดี'},
{w:'essential',t:'จำเป็น / สำคัญ',em:'⭐',chunks:['es','sen','tial'],tip:'es + sen + tial มี s สองตัว ฟังเสียงเต็มประกอบ',s:'Water is essential for life.',st:'น้ำจำเป็นต่อชีวิต'},
{w:'like',t:'ชอบ (รูปพื้นฐาน)',em:'👍',chunks:['like'],tip:'like → liked → liked เติม d หลัง e',s:'I like apples.',st:'ฉันชอบแอปเปิล'},
{w:'liked',t:'ชอบ (ช่อง 2 และ 3)',em:'👍',chunks:['liked'],tip:'like → liked → liked ช่อง 2 และ 3 เขียนเหมือนกัน',s:'I liked the story.',st:'ฉันชอบเรื่องนั้น'},
{w:'open',t:'เปิด (รูปพื้นฐาน)',em:'🚪',chunks:['o','pen'],tip:'open → opened → opened',s:'Please open the door.',st:'กรุณาเปิดประตู'},
{w:'opened',t:'เปิด (ช่อง 2 และ 3)',em:'🚪',chunks:['o','pened'],tip:'open → opened → opened เติม ed',s:'She opened the door.',st:'เธอเปิดประตูแล้ว'},
{w:'cry',t:'ร้องไห้ (รูปพื้นฐาน)',em:'💧',chunks:['cry'],tip:'cry → cried → cried เปลี่ยน y เป็น i แล้วเติม ed',s:'The baby may cry.',st:'ทารกอาจร้องไห้'},
{w:'cried',t:'ร้องไห้ (ช่อง 2 และ 3)',em:'💧',chunks:['cried'],tip:'cry → cried → cried เปลี่ยน y เป็น i แล้วเติม ed',s:'The baby cried last night.',st:'เมื่อคืนทารกร้องไห้'}
];
const secondWords = [
{w:'rubber',t:'ยาง',em:'🧽',chunks:['rub','ber'],tip:'rub + ber มี b สองตัวติดกัน',s:'This ball is made of rubber.',st:'ลูกบอลนี้ทำจากยาง'},
{w:'cotton',t:'ผ้าฝ้าย / สำลี',em:'🧶',chunks:['cot','ton'],tip:'cot + ton มี t สองตัวติดกัน',s:'This shirt is made of cotton.',st:'เสื้อตัวนี้ทำจากผ้าฝ้าย'},
{w:'animal skin',t:'หนังสัตว์',em:'🧥',chunks:['an','i','mal','skin'],tip:'animal + skin เป็นสองคำ ในเกมไม่ต้องกดเว้นวรรค',s:'The drum is covered with animal skin.',st:'กลองหุ้มด้วยหนังสัตว์'},
{w:'chew',t:'เคี้ยว',em:'🍎',chunks:['chew'],tip:'chew ขึ้นต้นด้วย ch ลงท้ายด้วย ew',s:'Chew your food slowly.',st:'เคี้ยวอาหารช้าๆ'},
{w:'germ',t:'เชื้อโรค',em:'🦠',chunks:['germ'],tip:'germ ขึ้นต้นด้วย g',s:'Wash your hands to remove germs.',st:'ล้างมือเพื่อกำจัดเชื้อโรค'},
{w:'disease',t:'โรค / โรคภัยไข้เจ็บ',em:'🌡️',chunks:['dis','ease'],tip:'dis + ease ฟังเสียงคำเต็มประกอบ',s:'Clean water helps prevent disease.',st:'น้ำสะอาดช่วยป้องกันโรค'}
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
  document.getElementById('set-description').textContent=({all:'รวมทั้งสัปดาห์',first:'อังคาร 8 ธ.ค.',second:'พุธ 9 ธ.ค.'})[key]+' · '+vocabularyList.length+' คำและรูปกริยา';
  initGame();
}
