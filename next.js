'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = document.querySelectorAll('.when-card');
  const musicBtn = document.getElementById('musicBtn');

  function burst(x, y) {
    if (reduced) return;
    const colors = ['#e75480', '#a4133c', '#f8c8dc', '#d4af37'];
    for (let i = 0; i < 14; i += 1) {
      const heart = document.createElement('span');
      const angle = (Math.PI * 2 * i) / 14;
      const dist = 50 + Math.random() * 80;
      heart.className = 'spark';
      heart.innerHTML = '<i class="fa-solid fa-heart" aria-hidden="true"></i>';
      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      heart.style.color = colors[i % colors.length];
      heart.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      heart.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      heart.style.setProperty('--rot', `${Math.random() * 40 - 20}deg`);
      heart.style.setProperty('--size', `${10 + Math.random() * 10}px`);
      document.body.appendChild(heart);
      window.setTimeout(() => heart.remove(), 1300);
    }
  }

  cards.forEach((card) => {
    const button = card.querySelector('.when-toggle');
    button.addEventListener('click', () => {
      const willOpen = !card.classList.contains('is-open');
      cards.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.when-toggle').setAttribute('aria-expanded', 'false');
      });
      if (!willOpen) return;
      card.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      const rect = button.getBoundingClientRect();
      burst(rect.left + 28, rect.top + rect.height / 2);
    });
  });

  /* Same song as the first page. Starts when this page opens. */
  const audio = new Audio(encodeURI('assest/music/Tum Hi Ho Music Ringtone Arijit Singh Aashiqui 2 Romantic Ringtone 2026.mp3'));
  audio.loop = true;
  audio.volume = 0.75;
  audio.preload = 'auto';

  let playing = false;
  let wasPlaying = false;

  function setButton(on) {
    musicBtn.classList.toggle('is-on', on);
    musicBtn.setAttribute('aria-pressed', String(on));
    musicBtn.setAttribute('aria-label', on ? 'Pause background music' : 'Play background music');
  }

  function remember() {
    try {
      sessionStorage.setItem('afsheen-music-on', playing && !audio.paused ? '1' : '0');
      sessionStorage.setItem('afsheen-music-time', String(audio.currentTime || 0));
    } catch (err) { /* storage can be blocked */ }
  }

  function cue() {
    try {
      const saved = Number(sessionStorage.getItem('afsheen-music-time'));
      if (!(saved > 0.35)) return;
      const apply = () => {
        try { audio.currentTime = saved; } catch (err) { /* not ready yet */ }
      };
      if (audio.readyState >= 1) apply();
      else audio.addEventListener('loadedmetadata', apply, { once: true });
    } catch (err) { /* start from the beginning */ }
  }

  function play() {
    const started = audio.play();
    playing = true;
    setButton(true);
    if (started && typeof started.then === 'function') {
      started.then(() => remember()).catch(() => {
        playing = false;
        setButton(false);
      });
    }
    return started;
  }

  cue();

  const started = play();
  const armUnlock = () => {
    const unlock = (event) => {
      document.removeEventListener('pointerdown', unlock, true);
      if (event.target.closest && event.target.closest('#musicBtn')) return;
      play();
    };
    document.addEventListener('pointerdown', unlock, true);
  };

  if (started && typeof started.catch === 'function') {
    started.catch(armUnlock);
  }

  musicBtn.addEventListener('click', () => {
    if (playing && !audio.paused) {
      audio.pause();
      playing = false;
      setButton(false);
      remember();
    } else {
      play();
    }
  });

  audio.addEventListener('timeupdate', () => {
    if (playing && !audio.paused) remember();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (playing && !audio.paused) {
        wasPlaying = true;
        audio.pause();
        playing = false;
        setButton(false);
      }
    } else if (wasPlaying) {
      wasPlaying = false;
      play();
    }
  });
});
