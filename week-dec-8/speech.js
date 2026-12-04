// ไฟล์เสียงอังกฤษในเว็บ เพื่อให้เล่นได้แม้ระบบอ่านของอุปกรณ์ไม่พร้อม
(function () {
  var browserSpeak = safeSpeak;
  var request = 0;
  window.stopEnglishAudio = function () {
    request++;
    if (window.englishAudio) {
      window.englishAudio.pause();
      window.englishAudio.currentTime = 0;
    }
    window.speechSynthesis?.cancel();
  };
  safeSpeak = function (text, lang, rate) {
    if (!soundEnabled) return;
    stopEnglishAudio();
    var src = window.speechFiles && window.speechFiles[text];
    if (!src) { browserSpeak(text, lang, rate); return; }
    var token = request;
    var audio = new Audio(src);
    window.englishAudio = audio;
    audio.preload = 'auto';
    audio.play().catch(function () {
      if (token !== request || !soundEnabled) return;
      document.getElementById('status-message').innerText = 'แตะปุ่มลำโพงอีกครั้งเพื่อฟังคำศัพท์';
      browserSpeak(text, lang, rate);
    });
  };
  document.addEventListener('click', function (event) {
    var button = event.target.closest('button');
    if (!button) return;
    var handler = button.getAttribute('onclick') || '';
    if (/playWordAudio|playSentenceAudio/.test(handler)) {
      soundEnabled = true;
      var toggle = document.getElementById('sound-toggle');
      toggle.textContent = '🔊 เสียงเปิด';
      toggle.setAttribute('aria-pressed', 'true');
      window.currentUiAudio?.pause();
    }
    if (/skipCurrentWord|goToNextWord|selectWordSet|restartGame/.test(handler)) stopEnglishAudio();
  }, true);
})();
