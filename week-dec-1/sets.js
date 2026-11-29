const firstWords = [
{w:'salt',t:'เกลือ',em:'🧂',chunks:['salt'],tip:'salt ลงท้ายด้วย lt',s:'Add a little salt.',st:'เติมเกลือเล็กน้อย'},
{w:'breakfast',t:'อาหารเช้า',em:'🍳',chunks:['break','fast'],tip:'break + fast แบ่งเป็นก้อนช่วยสะกด ฟังเสียงคำเต็มประกอบ',s:'I eat breakfast every morning.',st:'ฉันกินอาหารเช้าทุกเช้า'},
{w:'snack',t:'อาหารว่าง / ขนมขบเคี้ยว',em:'🍪',chunks:['snack'],tip:'snack ลงท้ายด้วย ck',s:'I eat a snack after school.',st:'ฉันกินอาหารว่างหลังเลิกเรียน'},
{w:'decision-making',t:'การตัดสินใจ',em:'🤔',chunks:['de','ci','sion','mak','ing'],tip:'decision + making มีขีดกลาง ในเกมสะกดโดยไม่ต้องกดขีดกลาง',s:'Decision-making can take time.',st:'การตัดสินใจอาจต้องใช้เวลา'},
{w:'democracy',t:'ประชาธิปไตย',em:'🗳️',chunks:['de','moc','ra','cy'],tip:'de + moc + ra + cy ฟังเสียงคำเต็มประกอบ',s:'People vote in a democracy.',st:'ประชาชนลงคะแนนในระบอบประชาธิปไตย'},
{w:'economy',t:'เศรษฐกิจ',em:'💰',chunks:['e','con','o','my'],tip:'แบ่งจำ e + con + o + my',s:'The economy affects many people.',st:'เศรษฐกิจมีผลต่อผู้คนมากมาย'},
{w:'swim',t:'ว่ายน้ำ (รูปพื้นฐาน)',em:'🏊',chunks:['swim'],tip:'swim → swam → swum',s:'I swim in the pool.',st:'ฉันว่ายน้ำในสระ'},
{w:'swam',t:'ว่ายน้ำ (ช่อง 2)',em:'🏊',chunks:['swam'],tip:'swim → swam → swum',s:'She swam yesterday.',st:'เมื่อวานเธอว่ายน้ำ'},
{w:'swum',t:'ว่ายน้ำ (ช่อง 3)',em:'🏊',chunks:['swum'],tip:'swim → swam → swum',s:'He has swum in the pool.',st:'เขาเคยว่ายน้ำในสระ'},
{w:'tell',t:'บอก (รูปพื้นฐาน)',em:'💬',chunks:['tell'],tip:'tell → told → told',s:'Please tell me a story.',st:'กรุณาเล่านิทานให้ฉันฟัง'},
{w:'told',t:'บอก (ช่อง 2 และ 3)',em:'💬',chunks:['told'],tip:'tell → told → told ช่อง 2 และ 3 เหมือนกัน',s:'She told me a story.',st:'เธอเล่านิทานให้ฉันฟัง'}
];
const secondWords = [
{w:'play',t:'เล่น (รูปพื้นฐาน)',em:'⚽',chunks:['play'],tip:'play → played → played',s:'We play football.',st:'พวกเราเล่นฟุตบอล'},
{w:'played',t:'เล่น (ช่อง 2 และ 3)',em:'⚽',chunks:['played'],tip:'play → played → played เติม ed และออกเสียงท้ายเป็น ด',s:'We played yesterday.',st:'เมื่อวานพวกเราเล่นกัน'},
{w:'glass',t:'แก้ว / กระจก',em:'🥛',chunks:['glass'],tip:'glass มี s สองตัว',s:'The glass is clean.',st:'แก้วสะอาด'},
{w:'leather',t:'หนังสัตว์ / หนังฟอก',em:'🧥',chunks:['leath','er'],tip:'leath + er มี ea และ th',s:'This bag is made of leather.',st:'กระเป๋าใบนี้ทำจากหนัง'},
{w:'silk',t:'ผ้าไหม',em:'🧣',chunks:['silk'],tip:'silk ลงท้ายด้วย lk',s:'This scarf is made of silk.',st:'ผ้าพันคอผืนนี้ทำจากผ้าไหม'},
{w:'avoid',t:'หลีกเลี่ยง',em:'🚫',chunks:['a','void'],tip:'a + void มี oi',s:'Avoid touching the hot pan.',st:'หลีกเลี่ยงการจับกระทะร้อน'},
{w:'regular',t:'ปกติ / เป็นประจำ',em:'📅',chunks:['reg','u','lar'],tip:'reg + u + lar ฟังเสียงคำเต็มประกอบ',s:'Regular exercise is healthy.',st:'การออกกำลังกายเป็นประจำดีต่อสุขภาพ'},
{w:'energy',t:'พลังงาน',em:'⚡',chunks:['en','er','gy'],tip:'en + er + gy ลงท้ายด้วย gy',s:'Food gives us energy.',st:'อาหารให้พลังงานแก่เรา'}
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
  document.getElementById('set-description').textContent=({all:'รวมทั้งสัปดาห์',first:'อังคาร 1 ธ.ค.',second:'พุธ 2 ธ.ค.'})[key]+' · '+vocabularyList.length+' คำและรูปกริยา';
  initGame();
}
