/* =========================================================
   Afsheen & Unais
   Personalize the words in index.html.
   Gallery photos: replace each img src (and its alt text).
   Timeline: edit the dates and paragraphs in the story section.

   Music file: assest/music/ (plays only after a click).
   ========================================================= */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const loader = document.getElementById('loader');
  const welcome = document.getElementById('welcome');
  const openHeart = document.getElementById('openHeart');
  const site = document.getElementById('site');
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const envelope = document.getElementById('envelope');
  const sealBtn = document.getElementById('sealBtn');
  const sealHint = document.getElementById('sealHint');
  const letterPanel = document.getElementById('letterPanel');
  const question = document.getElementById('question');
  const answer = document.getElementById('answer');
  const musicBtn = document.getElementById('musicBtn');
  const toTop = document.getElementById('toTop');
  const progress = document.getElementById('scrollProgress');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  const lbCount = document.getElementById('lbCount');

  const frames = Array.from(document.querySelectorAll('.heart-frame'));
  let lbIndex = 0;
  let lbLastFocus = null;
  let siteOpened = false;
  let loaderDone = false;
  let sparkCount = 0;

  site.inert = true;

  /* -------------------------------------------------------
     Loader
     ------------------------------------------------------- */
  function finishLoader() {
    if (loaderDone) return;
    loaderDone = true;
    loader.classList.add('is-done');
    welcome.classList.add('is-ready');
    window.setTimeout(() => loader.remove(), reduced ? 0 : 750);
  }

  loader.addEventListener('click', finishLoader);
  window.setTimeout(finishLoader, reduced ? 280 : 2400);

  /* -------------------------------------------------------
     Floating hearts, flowers, and the cursor trail
     ------------------------------------------------------- */
  const ICONS = ['fa-heart', 'fa-heart', 'fa-heart', 'fa-spa', 'fa-star'];

  function spawnField(container, count, pale) {
    if (!container || reduced) return;
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      const icon = ICONS[i % ICONS.length];
      el.className = 'floater';
      el.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i>`;
      el.style.setProperty('--x', `${Math.random() * 100}%`);
      el.style.setProperty('--drift', `${Math.random() * 80 - 40}px`);
      el.style.setProperty('--dur', `${9 + Math.random() * 10}s`);
      el.style.setProperty('--delay', `${-Math.random() * 14}s`);
      el.style.setProperty('--size', `${12 + Math.random() * 16}px`);
      el.style.setProperty('--alpha', (0.35 + Math.random() * 0.45).toFixed(2));
      el.style.color = pale
        ? (icon === 'fa-star' ? '#f3e5ab' : 'rgba(255, 220, 230, 0.95)')
        : (icon === 'fa-star' ? '#d4af37' : '#e75480');
      container.appendChild(el);
    }
  }

  function decorateSections() {
    document.querySelectorAll('.section').forEach((section) => {
      const wrap = document.createElement('div');
      wrap.className = 'edge-decor';
      wrap.setAttribute('aria-hidden', 'true');
      ['fa-heart', 'fa-spa', 'fa-heart', 'fa-heart', 'fa-star'].forEach((icon, index) => {
        const el = document.createElement('i');
        el.className = `fa-solid ${icon} edge-float ef-${index + 1}`;
        wrap.appendChild(el);
      });
      section.prepend(wrap);
    });
  }

  const ambientCount = window.matchMedia('(max-width: 700px)').matches ? 8 : 14;
  spawnField(document.getElementById('welcomeField'), reduced ? 0 : 18, true);
  spawnField(document.getElementById('ambient'), ambientCount, false);
  spawnField(document.getElementById('questionField'), reduced ? 0 : 12, true);
  decorateSections();

  function burstAt(x, y, count, rising) {
    if (reduced) return;
    const colors = ['#e75480', '#a4133c', '#f8c8dc', '#d4af37', '#dcc6f5', '#fff8f5'];
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
      const dist = rising ? 10 + Math.random() * 18 : 80 + Math.random() * 190;
      el.className = rising ? 'spark rise' : 'spark';
      el.innerHTML = `<i class="fa-solid ${i % 5 === 0 ? 'fa-spa' : 'fa-heart'}" aria-hidden="true"></i>`;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.color = colors[i % colors.length];
      el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--dy', `${Math.sin(angle) * dist * (rising ? -1 : 1)}px`);
      el.style.setProperty('--rot', `${Math.random() * 80 - 40}deg`);
      el.style.setProperty('--size', `${rising ? 10 + Math.random() * 8 : 10 + Math.random() * 16}px`);
      el.style.setProperty('--delay', `${Math.random() * 0.08}s`);
      document.body.appendChild(el);
      window.setTimeout(() => el.remove(), 1400);
    }
  }

  if (finePointer && !reduced) {
    let lastMove = 0;
    window.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      if (document.body.classList.contains('menu-open')) return;
      const now = performance.now();
      if (now - lastMove < 70 || sparkCount > 16) return;
      lastMove = now;
      sparkCount += 1;
      burstAt(event.clientX, event.clientY, 1, true);
      window.setTimeout(() => { sparkCount -= 1; }, 900);
    }, { passive: true });
  }

  /* -------------------------------------------------------
     Open the story
     ------------------------------------------------------- */
  function openSite() {
    if (siteOpened) return;
    siteOpened = true;
    const rect = openHeart.getBoundingClientRect();
    burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 40, false);

    window.setTimeout(() => {
      document.body.classList.add('site-open');
      welcome.classList.add('is-leaving');
      welcome.setAttribute('aria-hidden', 'true');
      site.inert = false;
      window.scrollTo(0, 0);
    }, reduced ? 0 : 180);

    window.setTimeout(() => {
      welcome.classList.add('is-gone');
      document.body.classList.remove('is-locked');
      startReveals();
      watchSections();
    }, reduced ? 40 : 1100);
  }

  openHeart.addEventListener('click', () => {
    music.play();
    openSite();
  });

  /* -------------------------------------------------------
     Envelope
     ------------------------------------------------------- */
  function openLetter() {
    if (envelope.classList.contains('is-open')) return;
    envelope.classList.add('is-open');
    letterPanel.classList.add('is-open');
    sealHint.classList.add('is-hidden');
    sealBtn.setAttribute('aria-expanded', 'true');
    const rect = sealBtn.getBoundingClientRect();
    burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 22, false);
    window.setTimeout(() => {
      letterPanel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
    }, reduced ? 0 : 450);
  }

  sealBtn.addEventListener('click', openLetter);

  /* -------------------------------------------------------
     Navigation
     ------------------------------------------------------- */
  function setMenu(open) {
    nav.classList.toggle('menu-open', open);
    navLinks.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  navToggle.addEventListener('click', () => {
    setMenu(!nav.classList.contains('menu-open'));
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href');
      const target = id ? document.querySelector(id) : null;
      if (!target) return;
      event.preventDefault();
      setMenu(false);
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    });
  });

  function startReveals() {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-in'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    nodes.forEach((node) => observer.observe(node));
  }

  function watchSections() {
    const links = Array.from(navLinks.querySelectorAll('a'));
    const sections = links
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 });
    sections.forEach((section) => observer.observe(section));
  }

  /* -------------------------------------------------------
     Gallery lightbox
     ------------------------------------------------------- */
  frames.forEach((frame) => {
    const img = frame.querySelector('img');
    if (!img) return;
    img.addEventListener('error', () => {
      img.remove();
      frame.classList.add('is-fallback');
    });
  });

  function photoAt(index) {
    const frame = frames[index];
    const img = frame ? frame.querySelector('img') : null;
    if (!frame || !img) return null;
    const caption = frame.closest('figure').querySelector('figcaption').textContent.trim();
    return { src: img.currentSrc || img.src, alt: img.alt, caption };
  }

  function renderLightbox() {
    const available = frames.map((_, index) => photoAt(index)).map((item, index) => (item ? index : -1)).filter((index) => index >= 0);
    if (!available.length) return;
    if (!available.includes(lbIndex)) lbIndex = available[0];
    const photo = photoAt(lbIndex);
    lbImg.src = photo.src;
    lbImg.alt = photo.caption;
    lbCap.textContent = photo.caption;
    const position = available.indexOf(lbIndex) + 1;
    lbCount.textContent = `${position} / ${available.length}`;
  }

  function openLightbox(index) {
    if (!photoAt(index)) return;
    lbIndex = index;
    lbLastFocus = document.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    document.getElementById('lbClose').focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    window.setTimeout(() => {
      lightbox.hidden = true;
      lbImg.removeAttribute('src');
    }, reduced ? 0 : 280);
    if (lbLastFocus && typeof lbLastFocus.focus === 'function') lbLastFocus.focus();
  }

  function stepLightbox(direction) {
    const available = frames.map((_, index) => (photoAt(index) ? index : -1)).filter((index) => index >= 0);
    const current = available.indexOf(lbIndex);
    if (current < 0) return;
    lbIndex = available[(current + direction + available.length) % available.length];
    renderLightbox();
  }

  frames.forEach((frame, index) => {
    frame.addEventListener('click', () => openLightbox(index));
  });

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lbNext').addEventListener('click', () => stepLightbox(1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  let touchX = 0;
  lightbox.addEventListener('touchstart', (event) => {
    touchX = event.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (event) => {
    const delta = event.changedTouches[0].clientX - touchX;
    if (delta > 50) stepLightbox(-1);
    if (delta < -50) stepLightbox(1);
  }, { passive: true });

  /* -------------------------------------------------------
     The question
     ------------------------------------------------------- */
  function answerYes(event) {
    if (question.classList.contains('is-answered')) return;
    const rect = event.currentTarget.getBoundingClientRect();
    burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 56, false);
    question.classList.add('is-answered');
    window.setTimeout(() => answer.querySelector('.answer-text').focus(), reduced ? 0 : 400);
  }

  document.getElementById('yesBtn').addEventListener('click', answerYes);
  document.getElementById('ofCourseBtn').addEventListener('click', answerYes);

  /* -------------------------------------------------------
     Scroll progress + back to top
     ------------------------------------------------------- */
  function onScroll() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.width = `${Math.min(100, ratio * 100)}%`;
    toTop.classList.toggle('is-on', siteOpened && window.scrollY > 520);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!lightbox.hidden) closeLightbox();
      else setMenu(false);
    }
    if (lightbox.hidden) return;
    if (event.key === 'ArrowRight') stepLightbox(1);
    if (event.key === 'ArrowLeft') stepLightbox(-1);
  });

  /* -------------------------------------------------------
     Background music from assest/music
     Starts only after a click. Pause keeps the place in the song.
     ------------------------------------------------------- */
  const music = {
    audio: new Audio(encodeURI('assest/music/Tum Hi Ho Music Ringtone Arijit Singh Aashiqui 2 Romantic Ringtone 2026.mp3')),
    playing: false,
    wasPlaying: false,

    setButton(on) {
      musicBtn.classList.toggle('is-on', on);
      musicBtn.setAttribute('aria-pressed', String(on));
      musicBtn.setAttribute('aria-label', on ? 'Pause background music' : 'Play background music');
    },

    remember() {
      try {
        sessionStorage.setItem('afsheen-music-on', this.playing && !this.audio.paused ? '1' : '0');
        sessionStorage.setItem('afsheen-music-time', String(this.audio.currentTime || 0));
      } catch (err) { /* storage can be blocked */ }
    },

    play() {
      this.audio.loop = true;
      this.audio.volume = 0.75;
      try {
        const saved = Number(sessionStorage.getItem('afsheen-music-time'));
        if (saved > 0.35 && this.audio.currentTime < 0.25) this.audio.currentTime = saved;
      } catch (err) { /* start from the beginning */ }
      const started = this.audio.play();
      this.playing = true;
      this.setButton(true);
      if (started && typeof started.catch === 'function') {
        started.catch(() => {
          this.playing = false;
          this.setButton(false);
        });
      }
      this.remember();
    },

    stop() {
      this.audio.pause();
      this.playing = false;
      this.setButton(false);
      this.remember();
    },

    toggle() {
      if (this.playing && !this.audio.paused) this.stop();
      else this.play();
    }
  };

  musicBtn.addEventListener('click', () => music.toggle());

  music.audio.addEventListener('timeupdate', () => {
    if (music.playing && !music.audio.paused) music.remember();
  });

  window.addEventListener('pagehide', () => music.remember());

  document.querySelectorAll('a[href="next.html"]').forEach((link) => {
    link.addEventListener('click', () => {
      try {
        sessionStorage.setItem('afsheen-music-on', '1');
        sessionStorage.setItem('afsheen-music-time', String(music.audio.currentTime || 0));
      } catch (err) { /* the next page still starts the song */ }
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (music.playing && !music.audio.paused) {
        music.wasPlaying = true;
        music.stop();
      }
    } else if (music.wasPlaying) {
      music.wasPlaying = false;
      music.play();
    }
  });
});
