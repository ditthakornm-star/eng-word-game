const mondayWords = [
{w:'go',t:'ไป (รูปพื้นฐาน)',em:'🚗',chunks:['go'],tip:'go → went → gone',s:'I go to school.',st:'ฉันไปโรงเรียน'},
{w:'went',t:'ไป (ช่อง 2)',em:'🚗',chunks:['went'],tip:'go → went → gone',s:'I went to school yesterday.',st:'เมื่อวานฉันไปโรงเรียน'},
{w:'gone',t:'ไป (ช่อง 3)',em:'🚗',chunks:['gone'],tip:'go → went → gone ลงท้ายด้วย e',s:'She has gone home.',st:'เธอกลับบ้านไปแล้ว'},
{w:'come',t:'มา (ช่อง 1 และ 3)',em:'🏠',chunks:['come'],tip:'come → came → come ช่อง 1 และ 3 เหมือนกัน',s:'Please come here.',st:'กรุณามาที่นี่'},
{w:'came',t:'มา (ช่อง 2)',em:'🏠',chunks:['came'],tip:'come → came → come',s:'He came home early.',st:'เขากลับบ้านเร็ว'},
{w:'put',t:'วาง',em:'📦',chunks:['put'],tip:'put → put → put สะกดเหมือนกันทั้งสามช่อง',s:'Put the book on the desk.',st:'วางหนังสือบนโต๊ะ'},
{w:'rocking horse',t:'ม้าโยก',em:'🎠',chunks:['rock','ing','horse'],tip:'rock + ing + horse ในเกมไม่ต้องกดเว้นวรรค',s:'The child plays on a rocking horse.',st:'เด็กเล่นม้าโยก'},
{w:'flower pot',t:'กระถางดอกไม้',em:'🪴',chunks:['flow','er','pot'],tip:'flower + pot เป็นสองคำ',s:'This flower pot is red.',st:'กระถางดอกไม้นี้สีแดง'},
{w:'plate',t:'จาน',em:'🍽️',chunks:['plate'],tip:'plate ลงท้ายด้วย e',s:'The plate is clean.',st:'จานสะอาด'},
{w:'swing',t:'แกว่ง',em:'🛝',chunks:['swing'],tip:'swing ขึ้นต้นด้วย sw ลงท้ายด้วย ing',s:'I swing my arms.',st:'ฉันแกว่งแขน'},
{w:'rope',t:'เชือก',em:'🪢',chunks:['rope'],tip:'rope ลงท้ายด้วย e',s:'The rope is long.',st:'เชือกยาว'}
];
const tuesdayWords = [
{w:'sack race',t:'การวิ่งกระสอบ',em:'🏁',chunks:['sack','race'],tip:'sack + race เป็นสองคำ',s:'We have a sack race today.',st:'วันนี้พวกเราแข่งวิ่งกระสอบ'},
{w:'truth',t:'ความจริง',em:'💡',chunks:['truth'],tip:'truth ลงท้ายด้วย th',s:'Please tell the truth.',st:'กรุณาพูดความจริง'},
{w:'steal',t:'ขโมย',em:'🔒',chunks:['steal'],tip:'steal มี ea ตรงกลาง',s:'Do not steal.',st:'อย่าขโมย'},
{w:'cheat',t:'โกง',em:'📝',chunks:['cheat'],tip:'cheat ขึ้นต้นด้วย ch และมี ea',s:'Do not cheat in a game.',st:'อย่าโกงในเกม'},
{w:'speak',t:'พูด (รูปพื้นฐาน)',em:'💬',chunks:['speak'],tip:'speak → spoke → spoken',s:'I speak English.',st:'ฉันพูดภาษาอังกฤษ'},
{w:'spoke',t:'พูด (ช่อง 2)',em:'💬',chunks:['spoke'],tip:'speak → spoke → spoken',s:'She spoke to me yesterday.',st:'เมื่อวานเธอพูดกับฉัน'},
{w:'spoken',t:'พูด (ช่อง 3)',em:'💬',chunks:['spo','ken'],tip:'spo + ken; speak → spoke → spoken',s:'We have spoken to the teacher.',st:'พวกเราได้พูดกับครูแล้ว'},
{w:'wear',t:'สวมใส่ (รูปพื้นฐาน)',em:'👕',chunks:['wear'],tip:'wear → wore → worn',s:'I wear a blue shirt.',st:'ฉันสวมเสื้อสีฟ้า'},
{w:'wore',t:'สวมใส่ (ช่อง 2)',em:'👕',chunks:['wore'],tip:'wear → wore → worn',s:'He wore a hat yesterday.',st:'เมื่อวานเขาสวมหมวก'},
{w:'worn',t:'สวมใส่ (ช่อง 3)',em:'👕',chunks:['worn'],tip:'wear → wore → worn ลงท้ายด้วย n',s:'I have worn this shirt before.',st:'ฉันเคยสวมเสื้อตัวนี้มาก่อน'},
{w:'read',t:'อ่าน',em:'📖',chunks:['read'],tip:'read → read → read สะกดเหมือนกัน ปัจจุบันอ่าน รีด ส่วนช่อง 2 และ 3 อ่าน เรด',s:'I read a book every day.',st:'ฉันอ่านหนังสือทุกวัน'}
];
var wordSets = {all:mondayWords.concat(tuesdayWords),monday:mondayWords,tuesday:tuesdayWords};
var selectedSet = 'all';
vocabularyList = wordSets.all.slice();
function selectWordSet(key) {
  if (!wordSets[key] || key === selectedSet) return;
  if ((completedCount > 0 || userInput.length > 0) && !confirm('เปลี่ยนชุดคำศัพท์และเริ่มคะแนนใหม่ไหม?')) return;
  selectedSet = key;
  vocabularyList = wordSets[key].slice();
  window.speechSynthesis?.cancel();
  window.currentUiAudio?.pause();
  ['study-word-modal','success-modal','game-over-modal','how-to-modal'].forEach(id=>document.getElementById(id).style.display='none');
  document.querySelectorAll('[data-word-set]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.wordSet===key)));
  document.getElementById('set-description').textContent = ({all:'รวมทั้งสัปดาห์',monday:'วันจันทร์ 9 พ.ย.',tuesday:'วันอังคาร 10 พ.ย.'})[key]+' · '+vocabularyList.length+' คำและรูปกริยา';
  initGame();
}
