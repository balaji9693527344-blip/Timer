// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Audio sample player
const audio = document.getElementById('sample-audio');
const playBtn = document.getElementById('play-btn');
const progress = document.getElementById('progress');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

const playIcon = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const pauseIcon = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor"/></svg>';

function formatTime(seconds) {
  if (!isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play().catch(() => {
      // Sample file may not exist yet — show a friendly state
      playBtn.innerHTML = playIcon;
      currentTimeEl.textContent = 'Sample coming soon';
    });
  } else {
    audio.pause();
  }
});

audio.addEventListener('play', () => {
  playBtn.innerHTML = pauseIcon;
  playBtn.classList.add('playing');
  playBtn.setAttribute('aria-label', 'Pause sample');
});

audio.addEventListener('pause', () => {
  playBtn.innerHTML = playIcon;
  playBtn.classList.remove('playing');
  playBtn.setAttribute('aria-label', 'Play sample');
});

audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
  const pct = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = `${pct || 0}%`;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

progress.addEventListener('click', (e) => {
  const rect = progress.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  if (isFinite(audio.duration)) {
    audio.currentTime = pct * audio.duration;
  }
});

// Newsletter form (placeholder — wire up to your email provider)
const form = document.getElementById('newsletter-form');
const msg = document.getElementById('form-msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!email) return;
  msg.textContent = `Thanks — we'll be in touch at ${email}.`;
  form.reset();
});

// Smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});
