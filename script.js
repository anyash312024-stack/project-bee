const starsContainer = document.getElementById('stars');
const numberOfStars = 100;

for (let i = 0; i < numberOfStars; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  const size = Math.random() * 2 + 1;
  star.style.width = size + 'px';
  star.style.height = size + 'px';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 3 + 's';
  starsContainer.appendChild(star);
}

// Typewriter effect (landing)
const typewriterText = "Aapke liye kuch banaya hai. 💛";
const typewriterElement = document.getElementById('typewriter');
let charIndex = 0;

function typeWriter() {
  if (charIndex < typewriterText.length) {
    typewriterElement.textContent += typewriterText.charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, 80);
  }
}
setTimeout(typeWriter, 1500);

// Background music
const bgMusic = document.getElementById('bg-music');
const muteBtn = document.getElementById('mute-btn');
const normalVolume = 0.25;
bgMusic.volume = normalVolume;
let musicStarted = false;
let isMuted = false;

muteBtn.addEventListener('click', function() {
  isMuted = !isMuted;
  bgMusic.muted = isMuted;
  muteBtn.textContent = isMuted ? '🔇' : '🔊';
});

// Chat notification (mid-story reminder)
function showChatNotification() {
  const notif = document.getElementById('chat-notification');
  notif.classList.add('show');
  setTimeout(function() {
    notif.classList.remove('show');
  }, 2000);
}

// Fireflies (final chapter only, created once)
let firefliesCreated = false;
function createFireflies(chapter) {
  if (firefliesCreated) return;
  firefliesCreated = true;
  const container = chapter.querySelector('#fireflies');
  const count = 12;
  for (let i = 0; i < count; i++) {
    const f = document.createElement('div');
    f.classList.add('firefly');
    f.style.left = Math.random() * 100 + '%';
    f.style.top = Math.random() * 100 + '%';
    f.style.animationDuration = (7 + Math.random() * 4) + 's';
    f.style.animationDelay = (Math.random() * 4) + 's';
    container.appendChild(f);
  }
}

// Confession pause sequence (dark screen + soft music + one line)
function runPauseSequence() {
  const pauseText = document.getElementById('pause-text');
  const pauseBtn = document.getElementById('pause-continue');
  pauseText.textContent = '';
  pauseBtn.classList.remove('show');

  bgMusic.volume = 0.08;

  const fullText = "Iske baad jo bhi aap padhengi...\nwoh meri sabse sachchi baat hogi.";
  let idx = 0;

  function typePauseText() {
    if (idx < fullText.length) {
      pauseText.textContent += fullText.charAt(idx);
      idx++;
      setTimeout(typePauseText, 70);
    } else {
      setTimeout(function() {
        pauseBtn.classList.add('show');
      }, 800);
    }
  }

  setTimeout(function() {
    bgMusic.volume = isMuted ? 0 : normalVolume;
    typePauseText();
  }, 2000);
}

// Chapter navigation system
const chapters = document.querySelectorAll('.chapter');
let currentChapter = 0;

function revealStoryLines(chapter) {
  const lines = chapter.querySelectorAll('.story-line');
  const button = chapter.querySelector('.next-btn');

  lines.forEach(function(line) { line.classList.remove('visible'); });
  if (button) button.classList.remove('show');

  lines.forEach(function(line, i) {
    setTimeout(function() {
      line.classList.add('visible');
    }, 800 + i * 1400);
  });

  if (button) {
    const totalDelay = 800 + lines.length * 1400;
    setTimeout(function() {
      button.classList.add('show');
    }, totalDelay);
  }

  if (chapter.id === 'chapter-6') {
    const closingLine = document.getElementById('closing-line');
    const replayBtn = document.getElementById('replay-btn');
    closingLine.classList.remove('visible');
    replayBtn.classList.remove('visible');

    const linesDelay = 800 + lines.length * 1400;

    setTimeout(function() {
      closingLine.classList.add('visible');
    }, linesDelay + 2000);

    setTimeout(function() {
      replayBtn.classList.add('visible');
    }, linesDelay + 4000);
  }
}

function showChapter(index) {
  chapters.forEach(function(chapter, i) {
    if (i === index) {
      chapter.classList.add('active');

      if (chapter.id === 'chapter-pause') {
        runPauseSequence();
      } else {
        revealStoryLines(chapter);
      }

      if (chapter.id === 'chapter-2') {
        setTimeout(showChatNotification, 2500);
      }

      if (chapter.id === 'chapter-6') {
        createFireflies(chapter);
      }
    } else {
      chapter.classList.remove('active');
    }
  });
}

const nextButtons = document.querySelectorAll('.next-btn');

nextButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    if (!musicStarted) {
      bgMusic.play().catch(function() {});
      musicStarted = true;
    }
    if (currentChapter < chapters.length - 1) {
      currentChapter++;
      showChapter(currentChapter);
    }
  });
});

const replayButton = document.getElementById('replay-btn');
replayButton.addEventListener('click', function() {
  currentChapter = 0;
  showChapter(currentChapter);
});