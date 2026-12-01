
const firstPageAudio = new Audio('audio/scroll.wav');
const voiceChar1 = new Audio('audio/hyhyhyhy.wav');
const voiceChar2 = new Audio('audio/scroll.wav');

[firstPageAudio, voiceChar1, voiceChar2].forEach(audio => {
  audio.preload = 'auto';
  audio.load();
});

const button = document.querySelector('.btn-dyt');
const overlay = document.querySelector('.screen-overlay');
const page1 = document.getElementById('page-1');
const page2 = document.getElementById('page-2');

const firstTextEl = document.getElementById('first-dialog-text')
                 || document.getElementById('typewriter-text')
                 || document.querySelector('#page-1 p');

const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');

if (startBtn) {
  startBtn.addEventListener('click', () => {
    startScreen.style.opacity = '0';
    setTimeout(() => {
      startScreen.style.display = 'none';
    }, 800);

    firstPageAudio.currentTime = 0;
    firstPageAudio.play().catch(err => console.error("Ошибка файла аудио:", err));

    startFirstPageDialog();
  });
}

let firstTextTyped = false;
let firstAudioPlayed = false;

function startFirstPageDialog() {
  if (firstTextTyped || !firstTextEl) return;
  firstTextTyped = true;

  const fullText = firstTextEl.getAttribute('data-text') || firstTextEl.textContent.trim();
  if (!fullText) return;

  let index = 0;
  firstTextEl.textContent = '';
  firstTextEl.style.opacity = '1';

  firstPageAudio.currentTime = 0;
  firstPageAudio.play().then(() => {
    firstAudioPlayed = true;
  }).catch(() => {});

  const interval = setInterval(() => {
    firstTextEl.textContent += fullText[index];
    index++;
    if (index >= fullText.length) {
      clearInterval(interval);
    }
  }, 90);
}

document.addEventListener('click', () => {
  if (!firstAudioPlayed) {
    firstPageAudio.currentTime = 0;
    firstPageAudio.play().then(() => {
      firstAudioPlayed = true;
    }).catch(() => {});
  }
}, { once: true });

const phrases = [
  "Нажми меня!",
  "Ой, щекотно!",
  "Тыкай еще!",
  "Ты меня не рассмешил!",
  "С днем рождения!!!"
];

let clickCount = 0;

if (button) {
  button.addEventListener('click', () => {
    clickCount++;

    if (clickCount < 5) {
      button.textContent = phrases[clickCount];
    } else if (clickCount === 5) {
      button.textContent = "Выключение...";
      button.style.pointerEvents = 'none';
      firstPageAudio.pause();

      if (overlay) overlay.classList.add('active');

      setTimeout(() => {
        if (page1) page1.style.display = 'none';
        if (page2) page2.style.display = 'flex';
      }, 1800);

      setTimeout(() => {
        if (overlay) overlay.classList.remove('active');
        startPageTwoScene();
      }, 2500);
    }
  });
}

function startPageTwoScene() {
  const items = document.querySelectorAll('#page-2 .anim-item, #page-2 .decor-item');
  items.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add('show-element');
    }, index * 200);
  });

  setTimeout(() => {
    const text1 = document.getElementById('congrats-text');
    const char1Closed = document.getElementById('char1-closed');
    const char1Open = document.getElementById('char1-open');

    typeTextWithTalking(text1, char1Closed, char1Open, voiceChar1, () => {
      setTimeout(() => {
        const text2 = document.getElementById('congrats-text2');
        const char2Closed = document.getElementById('char2-closed');
        const char2Open = document.getElementById('char2-open');

        typeTextWithTalking(text2, char2Closed, char2Open, voiceChar2);
      }, 400);
    });
  }, 1200);
}

function typeTextWithTalking(textEl, closedImg, openImg, audioObj, onComplete) {
  if (!textEl) return;
  const fullText = textEl.getAttribute('data-text');
  if (!fullText) return;

  let index = 0;
  let mouthOpen = false;
  textEl.textContent = '';

  if (audioObj) {
    audioObj.currentTime = 0;
    audioObj.play().catch(err => console.log("Ошибка звука:", err));
  }

  const interval = setInterval(() => {
    textEl.textContent += fullText[index];

    if (fullText[index] !== ' ' && index % 3 === 0 && closedImg && openImg) {
      mouthOpen = !mouthOpen;
      closedImg.style.display = mouthOpen ? 'none' : 'block';
      openImg.style.display = mouthOpen ? 'block' : 'none';
    }

    const container = document.querySelector('.texts-container');
    if (container) container.scrollTop = container.scrollHeight;

    index++;

    if (index >= fullText.length) {
      clearInterval(interval);
      if (closedImg && openImg) {
        closedImg.style.display = 'block';
        openImg.style.display = 'none';
      }
      if (audioObj) {
        audioObj.pause();
      }
      if (onComplete) onComplete();
    }
  }, 9);
}