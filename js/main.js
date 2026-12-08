/**
 * ALIKA AI — Core Interactive Engine (Lightweight Vanilla JS)
 * Handles stacked video states, reactive aura parallax, scroll warmth, OS-aware CTA,
 * bento spotlights, Simulation Command Deck, Release Notes, and Ctrl+K Palette.
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('calm-mode');

  // 0. Calm Mode Persistence (respects user toggle or Ctrl+K option)
  const calmStorageKey = 'alika_calm_mode';
  function setCalmMode(enabled) {
    document.documentElement.classList.toggle('calm-mode', Boolean(enabled));
    try { localStorage.setItem(calmStorageKey, enabled ? '1' : '0'); } catch {}
    const status = document.getElementById('paletteCalmStatus');
    if (status) status.textContent = enabled ? 'ON' : 'OFF';
    document.querySelectorAll('.character-layer-video.is-active').forEach((vid) => {
      if (enabled) vid.pause();
      else if (vid.getAttribute('src') && vid.paused) vid.play().catch(() => {});
    });
  }
  try {
    if (localStorage.getItem(calmStorageKey) === '1') setCalmMode(true);
  } catch {}

  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    lucide.createIcons();
  }

  // 2. Responsive Mobile Hamburger Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuOpenIcon = document.getElementById('menuOpenIcon');
  const menuCloseIcon = document.getElementById('menuCloseIcon');

  if (mobileMenuBtn && mobileMenu) {
    function toggleMobileMenu(force) {
      const hidden = mobileMenu.classList.contains('hidden');
      const open = typeof force === 'boolean' ? force : hidden;
      mobileMenu.classList.toggle('hidden', !open);
      mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (menuOpenIcon) menuOpenIcon.classList.toggle('hidden', open);
      if (menuCloseIcon) menuCloseIcon.classList.toggle('hidden', !open);
    }
    mobileMenuBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleMobileMenu(); });
    document.querySelectorAll('.mobile-nav-link').forEach((l) => l.addEventListener('click', () => toggleMobileMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) toggleMobileMenu(false); });
    document.addEventListener('click', (e) => {
      if (!mobileMenu.classList.contains('hidden') && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) toggleMobileMenu(false);
    });
  }

  // 3. Midnight-to-Dawn Scroll Gradient + Top Progress Line + Sticky Mobile Bar
  const heroCtaZone = document.getElementById('heroCtaZone');
  const mobileStickyBar = document.getElementById('mobileStickyBar');
  const stickyDismissBtn = document.getElementById('stickyBarDismissBtn');
  let stickyDismissed = false;

  if (stickyDismissBtn && mobileStickyBar) {
    stickyDismissBtn.addEventListener('click', () => {
      stickyDismissed = true;
      mobileStickyBar.classList.remove('visible');
    });
  }

  let scrollTicking = false;
  function updateScrollEffects() {
    scrollTicking = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    document.documentElement.style.setProperty('--scroll-progress', ratio.toFixed(4));
    // Shift Dawn amber warmth smoothly as user nears lower sections / download zone
    const warmth = Math.min(1, Math.max(0, (ratio - 0.18) / 0.72));
    document.documentElement.style.setProperty('--dawn-warmth', warmth.toFixed(4));

    if (mobileStickyBar && heroCtaZone && !stickyDismissed) {
      const r = heroCtaZone.getBoundingClientRect();
      mobileStickyBar.classList.toggle('visible', r.bottom < 0);
    }
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }, { passive: true });
  window.addEventListener('resize', updateScrollEffects, { passive: true });
  updateScrollEffects();

  if (heroCtaZone && mobileStickyBar && 'IntersectionObserver' in window) {
    const heroObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (stickyDismissed) return;
        const pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        mobileStickyBar.classList.toggle('visible', pastHero);
      });
    }, { threshold: 0.05 });
    heroObs.observe(heroCtaZone);
  }

  // 4. OS-Aware Hero Highlighting (Desktop -> Windows/MS Store first; Mobile -> For Android first)
  if (heroCtaZone) {
    const ua = navigator.userAgent || '';
    const isAndroidOrMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const androidCta = heroCtaZone.querySelector('[data-cta-platform="android"]');
    const storeCta = heroCtaZone.querySelector('[data-cta-platform="store"]');
    const winCta = heroCtaZone.querySelector('[data-cta-platform="windows"]');
    const osBadge = document.getElementById('heroOsDetectBadge');
    if (isAndroidOrMobile && androidCta) {
      androidCta.classList.add('ring-2', 'ring-emerald-400/70');
      heroCtaZone.prepend(androidCta);
      if (osBadge) osBadge.textContent = 'Mobile detected • Android APK highlighted';
    } else if (storeCta && winCta) {
      if (osBadge) osBadge.textContent = 'Desktop detected • Microsoft Store & Windows v1.0.4 ready';
    }
  }

  // 5. Living Stacked <video> Persona State Switcher + Reactive Aura + Cursor Parallax
  function hydrateVideo(vid) {
    if (!vid) return;
    vid.preload = 'auto';
    vid.muted = true;
    const lazySrc = vid.getAttribute('data-src');
    if (lazySrc && !vid.getAttribute('src')) {
      vid.setAttribute('src', lazySrc);
      vid.load();
    }
  }

  function playActiveVideo(vid, userTriggered = false) {
    if (!vid) return;
    hydrateVideo(vid);
    const isCalm = document.documentElement.classList.contains('calm-mode');
    if (isCalm || (!userTriggered && prefersReduced())) return;
    vid.autoplay = true;
    if (vid.paused) {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    if (vid.readyState < 2) {
      vid.addEventListener('canplay', () => {
        const stillBlocked = document.documentElement.classList.contains('calm-mode');
        if (vid.classList.contains('is-active') && !stillBlocked && vid.paused) {
          const p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      }, { once: true });
    }
  }

  function switchStackedVideoState(stageEl, nextState, userTriggered = false) {
    if (!stageEl || !nextState) return;
    stageEl.setAttribute('data-state', nextState);
    const videos = stageEl.querySelectorAll('.character-layer-video');
    videos.forEach((vid) => {
      const match = vid.getAttribute('data-video-state') === nextState;
      vid.classList.toggle('is-active', match);
      vid.classList.toggle('active', match);
      vid.setAttribute('data-active', match ? 'true' : 'false');
      if (match) {
        playActiveVideo(vid, userTriggered);
      } else if (!vid.paused) {
        vid.pause();
      }
    });
  }

  // Pause non-active background videos until selected to keep GPU decode lean
  document.querySelectorAll('.character-layer-video:not(.is-active):not(.active)').forEach((vid) => {
    if (!vid.paused) vid.pause();
  });

  const heroStage = document.getElementById('heroCharacterStage');
  if (heroStage) {
    const heroIdle = heroStage.querySelector('.character-layer-video[data-video-state="idle"]');
    playActiveVideo(heroIdle, false);
    const warmHeroStates = () => {
      if (navigator.connection && navigator.connection.saveData) return;
      heroStage.querySelectorAll('.character-layer-video').forEach(hydrateVideo);
    };
    if (heroIdle && heroIdle.readyState < 3) {
      heroIdle.addEventListener('canplay', warmHeroStates, { once: true });
    }
    setTimeout(warmHeroStates, 1200);
  }
  const heroStateTabs = document.querySelectorAll('.hero-state-tab');
  heroStateTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const s = tab.getAttribute('data-hero-state');
      heroStateTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      switchStackedVideoState(heroStage, s, true);
    });
  });

  // Subtle Hero Desktop Parallax Tilt (3deg-4deg, skipped in reduced-motion / Calm Mode)
  const heroParallax = document.getElementById('heroParallaxWrap');
  if (heroParallax && heroStage) {
    heroStage.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 1024 || prefersReduced()) return;
      const r = heroStage.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      heroParallax.style.setProperty('--tilt-y', `${(nx * 4).toFixed(2)}deg`);
      heroParallax.style.setProperty('--tilt-x', `${(-ny * 4).toFixed(2)}deg`);
    });
    heroStage.addEventListener('mouseleave', () => {
      heroParallax.style.setProperty('--tilt-x', '0deg');
      heroParallax.style.setProperty('--tilt-y', '0deg');
    });
  }

  // Interactive Lab 6-State Crossfade Video Controller
  const orbStateBtns = document.querySelectorAll('.orb-state-btn');
  const interactiveNeuralOrb = document.getElementById('interactiveNeuralOrb');
  const orbStateDescription = document.getElementById('orbStateDescription');
  const orbStateBadge = document.getElementById('orbStateBadge');

  const orbStateData = {
    idle: {
      badge: 'State: Idle (Simulation)',
      desc: 'Simulation: Dedicated idle loop (assets/idle.mp4). Natural resting posture with cool cyan breathing aura.',
      color: 'text-cyan-400'
    },
    listening: {
      badge: 'State: Listening (Simulation)',
      desc: 'Simulation: Active listening loop (assets/listening.mp4). Mint aura pulse indicates VAD mic capture.',
      color: 'text-emerald-400'
    },
    thinking: {
      badge: 'State: Thinking (Simulation)',
      desc: 'Simulation: Multimodal reasoning loop (assets/thinking.mp4). Orbiting amber arc shows Gemini Live inference.',
      color: 'text-amber-400'
    },
    speaking: {
      badge: 'State: Speaking (Simulation)',
      desc: 'Simulation: Synthesized speech loop (assets/speaking.mp4). Soft rose aura ripples with instant barge-in support.',
      color: 'text-rose-400'
    },
    seeing: {
      badge: 'State: Seeing (Simulation)',
      desc: 'Simulation: Screen perception loop (assets/seeing.mp4). Electric cyan scan beam reflects Alt+Q RAM capture.',
      color: 'text-cyan-300'
    },
    acting: {
      badge: 'State: Acting (Simulation)',
      desc: 'Simulation: Local desktop execution loop (assets/acting.mp4). Dispatches tools via loopback agent (:8765).',
      color: 'text-cyan-300'
    }
  };

  if (interactiveNeuralOrb && 'IntersectionObserver' in window) {
    const labObs = new IntersectionObserver((entries, obs) => {
      if (entries.some((e) => e.isIntersecting)) {
        interactiveNeuralOrb.querySelectorAll('.character-layer-video').forEach(hydrateVideo);
        playActiveVideo(interactiveNeuralOrb.querySelector('.character-layer-video.is-active, .character-layer-video.active'));
        obs.disconnect();
      }
    }, { rootMargin: '500px 0px' });
    labObs.observe(interactiveNeuralOrb);
  }

  orbStateBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetState = btn.getAttribute('data-target-state');
      if (!targetState || !orbStateData[targetState]) return;
      orbStateBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      switchStackedVideoState(interactiveNeuralOrb, targetState, true);
      if (orbStateBadge) {
        orbStateBadge.textContent = orbStateData[targetState].badge;
        orbStateBadge.className = `font-mono text-xs font-bold ${orbStateData[targetState].color}`;
      }
      if (orbStateDescription) orbStateDescription.textContent = orbStateData[targetState].desc;
    });
  });

  // 6. Bento Spotlight Cursor Glow (--mx / --my)
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768 || prefersReduced()) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
    });
  });

  // 7. One-Click SHA-256 Checksum Copy
  document.querySelectorAll('[data-copy-sha]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const hash = btn.getAttribute('data-copy-sha');
      if (!hash) return;
      try {
        await navigator.clipboard.writeText(hash);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = hash;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      const label = btn.querySelector('[data-copy-label]') || btn;
      const orig = label.textContent;
      label.textContent = 'Copied SHA-256!';
      setTimeout(() => { label.textContent = orig; }, 1800);
    });
  });

  // 8. "Try a Command" Interactive Prompt Deck (Strictly Simulation)
  const cmdChips = document.querySelectorAll('.cmd-chip[data-sim-cmd]');
  const simOutputTitle = document.getElementById('simOutputTitle');
  const simOutputSubtitle = document.getElementById('simOutputSubtitle');
  const simOutputBody = document.getElementById('simOutputBody');
  const simCustomForm = document.getElementById('simCustomForm');
  const simCustomInput = document.getElementById('simCustomInput');

  const simPresets = {
    automation: {
      title: 'Dynamic Notch • Local Agent Execution',
      subtitle: 'Simulation • Win32 FastAPI Loopback (:8765)',
      html: `
        <div class="p-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 flex items-center justify-between gap-3 mb-3">
          <div class="flex items-center gap-2 text-xs font-mono text-cyan-300">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>ALIKA NOTCH &bull; Executing 2 Windows Actions</span>
          </div>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300">Simulation</span>
        </div>
        <div class="space-y-2 text-xs font-mono">
          <div class="p-2.5 rounded-lg bg-black/50 border border-emerald-500/25 flex items-center justify-between">
            <span class="text-slate-200">1. set_screen_brightness(60%)</span>
            <span class="text-emerald-400 font-bold">Done</span>
          </div>
          <div class="p-2.5 rounded-lg bg-black/50 border border-emerald-500/25 flex items-center justify-between">
            <span class="text-slate-200">2. launch_application("Google Chrome")</span>
            <span class="text-emerald-400 font-bold">Done</span>
          </div>
          <p class="text-slate-300 font-sans text-xs pt-1">"Done! Display brightness 60% par set kar di gayi hai aur Chrome launch ho raha hai."</p>
        </div>`
    },
    debugging: {
      title: 'Alt+Q Screen Vision • Live Code Debugger',
      subtitle: 'Simulation • Volatile RAM Capture + Gemini Live',
      html: `
        <div class="p-3 rounded-xl bg-rose-950/30 border border-rose-500/30 font-mono text-[11px] mb-3 overflow-x-auto">
          <div class="text-slate-400 mb-1">server.ts &bull; Captured via Alt+Q</div>
          <div class="text-slate-300">18  const session = await connectGeminiLive();</div>
          <div class="bg-rose-500/20 text-rose-200 px-2 py-0.5 rounded border-l-2 border-rose-400">19  session.sendAudio(null); // TypeError: Cannot read properties of null (byteLength)</div>
        </div>
        <div class="p-3 rounded-xl bg-black/50 border border-cyan-500/25 text-xs text-slate-200 leading-relaxed">
          <strong class="text-cyan-300 block mb-1">ALIKA AI Explanation (Simulation):</strong>
          "Line 19 par audio chunk null pass ho raha hai kyunki mic stream initialize hone se pehle frame send hua. Pehle <code class='text-cyan-300'>if (!pcmBuffer) return;</code> guard add karein."
        </div>`
    },
    study: {
      title: 'Exam & Study Hub • Pomodoro + SSC Target Note',
      subtitle: 'Simulation • Dynamic Notch + Local SQLite Sync',
      html: `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
            <div class="text-amber-300 font-bold mb-1">Pomodoro Timer Active</div>
            <div class="text-2xl font-black text-white">20:00</div>
            <div class="text-[11px] text-slate-300 mt-1">Focus lock enabled in Dynamic Notch</div>
          </div>
          <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1.5">
            <div class="text-emerald-300 font-bold">Daily Target &amp; Scratchpad</div>
            <div class="text-slate-200">[ ] SSC CGL: Quantitative Aptitude (50 Qs)</div>
            <div class="text-slate-400 text-[11px]">Saved to local targets &amp; Notch Notes</div>
          </div>
        </div>`
    }
  };

  function runSimPreset(key) {
    const p = simPresets[key];
    if (!p || !simOutputBody) return;
    cmdChips.forEach((c) => c.classList.toggle('active', c.getAttribute('data-sim-cmd') === key));
    if (simOutputTitle) simOutputTitle.textContent = p.title;
    if (simOutputSubtitle) simOutputSubtitle.textContent = p.subtitle;
    simOutputBody.innerHTML = p.html;
  }

  cmdChips.forEach((chip) => {
    chip.addEventListener('click', () => runSimPreset(chip.getAttribute('data-sim-cmd')));
  });

  if (simCustomForm && simCustomInput && simOutputBody) {
    simCustomForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = simCustomInput.value.trim();
      if (!val) return;
      cmdChips.forEach((c) => c.classList.remove('active'));
      if (simOutputTitle) simOutputTitle.textContent = 'Interactive Command Preview';
      if (simOutputSubtitle) simOutputSubtitle.textContent = 'Simulation • Static Web Sandbox';
      simOutputBody.textContent = '';
      const qBox = document.createElement('div');
      qBox.className = 'p-2.5 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono text-cyan-300 mb-2';
      qBox.textContent = '> "' + val + '"';
      const replyBox = document.createElement('div');
      replyBox.className = 'p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-slate-100';
      const badge = document.createElement('span');
      badge.className = 'inline-block px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold mr-2';
      badge.textContent = 'Simulation';
      const txt = document.createTextNode('This is a simulation. Install ALIKA on Windows or Android to run real commands.');
      replyBox.appendChild(badge);
      replyBox.appendChild(txt);
      simOutputBody.appendChild(qBox);
      simOutputBody.appendChild(replyBox);
      simCustomInput.value = '';
    });
  }

  // 9. Image Lightbox Modal
  const lightboxModal = document.getElementById('imageLightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  if (lightboxModal && lightboxImg) {
    function openLightbox(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || 'Enlarged Image Preview';
      if (lightboxCaption) lightboxCaption.textContent = alt || 'ALIKA AI Desktop Interface Preview';
      lightboxModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lightboxModal.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => { lightboxImg.src = ''; }, 250);
    }
    document.querySelectorAll('.zoomable-img').forEach((img) => {
      img.addEventListener('click', () => openLightbox(img.getAttribute('data-full-src') || img.src || img.currentSrc, img.alt));
    });
    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (e) => { if (e.target === lightboxModal) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightboxModal.classList.contains('open')) closeLightbox(); });
  }

  // 10. Hero Card Tabs + Interrupt-Me + Vision Lens + Showcase Tabs + Notch + Screening Room + Architecture + Packet Path + FAQ
  const tabScreenshotBtn = document.getElementById('tabScreenshotBtn');
  const tabVideoBtn = document.getElementById('tabVideoBtn');
  const heroScreenshotView = document.getElementById('heroScreenshotView');
  const heroVideoView = document.getElementById('heroVideoView');
  const heroVideo = document.getElementById('heroVideo');

  if (tabScreenshotBtn && tabVideoBtn && heroScreenshotView && heroVideoView) {
    tabScreenshotBtn.addEventListener('click', () => {
      tabScreenshotBtn.classList.add('active');
      tabVideoBtn.classList.remove('active');
      heroScreenshotView.classList.remove('hidden');
      heroVideoView.classList.add('hidden');
      if (heroVideo && !heroVideo.paused) heroVideo.pause();
    });
    tabVideoBtn.addEventListener('click', () => {
      tabVideoBtn.classList.add('active');
      tabScreenshotBtn.classList.remove('active');
      heroVideoView.classList.remove('hidden');
      heroScreenshotView.classList.add('hidden');
      if (heroVideo) heroVideo.play().catch(() => {});
    });
  }

  // Interrupt-Me Voice Simulation
  const interruptActionBtn = document.getElementById('interruptActionBtn');
  const interruptChatContainer = document.getElementById('interruptChatContainer');
  const interruptStatusBadge = document.getElementById('interruptStatusBadge');
  let interruptDemoStep = 'initial';

  if (interruptActionBtn && interruptChatContainer && interruptStatusBadge) {
    interruptActionBtn.addEventListener('click', () => {
      const speechEl = document.getElementById('interruptAlikaSpeech');
      const waveEl = document.getElementById('interruptWaveform');
      if (interruptDemoStep === 'initial' && speechEl) {
        interruptDemoStep = 'speaking';
        interruptStatusBadge.textContent = 'Simulation: Alika Speaking';
        interruptStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30';
        speechEl.innerHTML = '<span class="text-white font-medium">"Zaroor! Aapke code me line 42 par ek asynchronous lock issue hai, jisme background worker thread main loop ko block kar raha hai aur connection timeout throw..."</span>';
        if (waveEl) waveEl.classList.remove('hidden');
        interruptActionBtn.innerHTML = '<i data-lucide="hand" class="w-4 h-4"></i><span>Interrupt Alika: "Ruko! Port 5432 batao"</span>';
        interruptActionBtn.className = 'w-full sm:w-auto px-6 py-3 rounded-xl interrupt-pulse-btn text-xs font-bold flex items-center justify-center gap-2';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      } else if (interruptDemoStep === 'speaking') {
        interruptDemoStep = 'interrupted';
        if (waveEl) waveEl.classList.add('hidden');
        interruptStatusBadge.textContent = 'Simulation: Barge-In Handled';
        interruptStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-mono bg-rose-500/10 text-rose-300 border border-rose-500/30';
        const b = document.createElement('div');
        b.className = 'chat-bubble-user text-xs sm:text-sm mt-3';
        b.innerHTML = '<strong class="text-cyan-300 block mb-1">User (Interrupted mid-speech):</strong> "Ruko! Database port 5432 ke baare me batao"';
        const r = document.createElement('div');
        r.className = 'chat-bubble-alika text-xs sm:text-sm mt-3 border border-emerald-500/30 bg-emerald-950/20';
        r.innerHTML = '<strong class="text-emerald-400 block mb-1">ALIKA AI (Simulation):</strong> "Bilkul! Port 5432 PostgreSQL server ka default port hai."';
        interruptChatContainer.appendChild(b);
        interruptChatContainer.appendChild(r);
        interruptActionBtn.innerHTML = '<i data-lucide="rotate-ccw" class="w-4 h-4"></i><span>Replay Interrupt Simulation</span>';
        interruptActionBtn.className = 'w-full sm:w-auto px-6 py-3 rounded-xl glow-btn text-xs font-bold flex items-center justify-center gap-2';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      } else {
        interruptDemoStep = 'initial';
        interruptChatContainer.innerHTML = `
          <div class="chat-bubble-user text-xs sm:text-sm"><strong class="text-cyan-300 block mb-1">User:</strong>"Alika, meri screen par yeh error code dekho aur samjhao kya dikkat hai."</div>
          <div id="interruptAlikaSpeech" class="chat-bubble-alika text-xs sm:text-sm mt-3"><strong class="text-amber-400 block mb-1">ALIKA AI (Ready):</strong><span class="text-slate-300">Press start to run the voice interruption simulation...</span></div>`;
        interruptStatusBadge.textContent = 'Simulation (No Mic Needed)';
        interruptStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-slate-400 border border-white/10';
        interruptActionBtn.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i><span>Start Conversation Demo</span>';
        interruptActionBtn.className = 'w-full sm:w-auto px-6 py-3 rounded-xl glow-btn text-xs font-bold flex items-center justify-center gap-2';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    });
  }

  function bindTabGroup(btnSel, panelSel, attr, activeExtra) {
    const btns = document.querySelectorAll(btnSel);
    const panels = document.querySelectorAll(panelSel);
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute(attr);
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        panels.forEach((p) => {
          const pVal = p.getAttribute(attr);
          p.classList.toggle('hidden', val !== 'all' && pVal !== val);
        });
        if (activeExtra) activeExtra(val);
      });
    });
  }
  bindTabGroup('.capability-tab-btn', '.capability-card-panel', 'data-domain');
  bindTabGroup('.notch-tab-btn', '.notch-panel', 'data-notch-view');
  bindTabGroup('.packet-path-tab-btn', '.packet-path-panel', 'data-packet-view');

  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-pill');
  const galleryItems = document.querySelectorAll('.gallery-grid-item');
  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      galleryFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      galleryItems.forEach((item) => {
        item.classList.toggle('hidden', filter !== 'all' && item.getAttribute('data-category') !== filter);
      });
    });
  });

  // Vision Lens Toggle
  const toggleVisionBtn = document.getElementById('toggleVisionOverlayBtn');
  const toggleRawBtn = document.getElementById('toggleRawScreenBtn');
  const visionBoxes = document.querySelectorAll('.vision-tag-box');
  const visionLabel = document.getElementById('visionStatusLabel');
  if (toggleVisionBtn && toggleRawBtn) {
    toggleVisionBtn.addEventListener('click', () => {
      toggleVisionBtn.classList.add('active'); toggleRawBtn.classList.remove('active');
      visionBoxes.forEach((b) => { b.style.opacity = '1'; });
      if (visionLabel) { visionLabel.textContent = 'Simulation: Active Perception Map (RAM Volatile)'; visionLabel.className = 'text-cyan-300 font-mono text-xs'; }
    });
    toggleRawBtn.addEventListener('click', () => {
      toggleRawBtn.classList.add('active'); toggleVisionBtn.classList.remove('active');
      visionBoxes.forEach((b) => { b.style.opacity = '0'; });
      if (visionLabel) { visionLabel.textContent = 'Mode: Raw Desktop Output (Zero Overlays)'; visionLabel.className = 'text-slate-400 font-mono text-xs'; }
    });
  }

  // On-Demand Gallery Video
  const loadGalleryBtn = document.getElementById('loadGalleryVideoBtn');
  const galleryPH = document.getElementById('galleryVideoPlaceholder');
  const galleryPlayer = document.getElementById('galleryVideoPlayer');
  if (loadGalleryBtn && galleryPH && galleryPlayer) {
    loadGalleryBtn.addEventListener('click', () => {
      galleryPH.classList.add('hidden');
      galleryPlayer.classList.remove('hidden');
      galleryPlayer.play().catch(() => {});
    });
  }

  // Interactive Architecture Node Explorer
  const archNodes = document.querySelectorAll('.arch-node-card');
  const archTitle = document.getElementById('archDetailTitle');
  const archBoundary = document.getElementById('archDetailBoundary');
  const archDesc = document.getElementById('archDetailDesc');
  const archSec = document.getElementById('archDetailSecurity');
  const archData = {
    user: { title: 'Actor: User Interaction (Voice & Vision)', boundary: 'Local Input Boundary', desc: 'Speech captures via local mic. Screen queries triggered on-demand via Alt+Q in volatile RAM.', security: 'Mic & Camera start OFF at launch.' },
    desktop: { title: 'ALIKA Desktop & Android Core', boundary: 'Local Device App', desc: 'Windows Store MSIX / NSIS Desktop app and Android Companion providing voice, notch, study tools, and local storage.', security: 'Stores BYOK secrets locally on device.' },
    orchestrator: { title: 'Session Orchestrator & Protocol Bridge', boundary: 'Local Session Dispatcher', desc: 'Coordinates bidirectional WebSocket streaming, barge-in handling, and tool routing.', security: 'Transient runtime state in volatile RAM.' },
    gemini: { title: 'Google Gemini Live API (Multimodal Engine)', boundary: 'Direct TLS 1.3 WebSocket', desc: 'Direct connection from device to Google Gemini Live for speech reasoning & vision responses.', security: 'Connects directly with user API key or optional ephemeral token.' },
    agent: { title: 'Windows Desktop Automation Agent (:8765)', boundary: 'Localhost Loopback Only', desc: 'FastAPI loopback service translating commands into native Win32/UIA system actions.', security: 'Bound strictly to 127.0.0.1. Zero external port exposure.' },
    memory: { title: 'Local SQLite Memory & System Doctor', boundary: 'On-Device Storage & Vitals', desc: 'Stores memories & study notes locally in alika_daily_memory.sqlite with 5-vital System Doctor checks.', security: 'Full history stays locally under user control.' }
  };
  archNodes.forEach((n) => {
    n.addEventListener('click', () => {
      const id = n.getAttribute('data-node');
      if (!archData[id]) return;
      archNodes.forEach((x) => x.classList.remove('active'));
      n.classList.add('active');
      if (archTitle) archTitle.textContent = archData[id].title;
      if (archBoundary) archBoundary.textContent = archData[id].boundary;
      if (archDesc) archDesc.textContent = archData[id].desc;
      if (archSec) archSec.textContent = archData[id].security;
    });
  });

  // Setup & Buyer FAQ Accordion
  document.querySelectorAll('.troubleshoot-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.troubleshoot-item');
      const content = item?.querySelector('.troubleshoot-content');
      if (!item || !content) return;
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      item.classList.toggle('open', !expanded);
      content.style.maxHeight = expanded ? null : `${content.scrollHeight}px`;
    });
  });

  // 11. v1.0.4 Release Notes Modal
  const releaseModal = document.getElementById('releaseNotesModal');
  const releaseClose = document.getElementById('releaseNotesCloseBtn');
  function openReleaseNotes() {
    if (!releaseModal) return;
    releaseModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeReleaseNotes() {
    if (!releaseModal) return;
    releaseModal.classList.add('hidden');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-open-release-notes]').forEach((el) => el.addEventListener('click', openReleaseNotes));
  document.querySelectorAll('[data-close-release-notes]').forEach((el) => el.addEventListener('click', closeReleaseNotes));
  if (releaseClose) releaseClose.addEventListener('click', closeReleaseNotes);
  if (releaseModal) releaseModal.addEventListener('click', (e) => { if (e.target === releaseModal) closeReleaseNotes(); });

  // 12. Ctrl+K / Cmd+K Quick-Jump Command Palette
  const paletteModal = document.getElementById('commandPaletteModal');
  const paletteInput = document.getElementById('commandPaletteInput');
  const paletteList = document.getElementById('commandPaletteList');
  const paletteClose = document.getElementById('commandPaletteCloseBtn');

  function openPalette() {
    if (!paletteModal) return;
    paletteModal.classList.remove('hidden');
    if (paletteInput) {
      paletteInput.value = '';
      filterPalette('');
      setTimeout(() => paletteInput.focus(), 30);
    }
  }
  function closePalette() {
    if (!paletteModal) return;
    paletteModal.classList.add('hidden');
  }
  function filterPalette(q) {
    if (!paletteList) return;
    const term = q.trim().toLowerCase();
    paletteList.querySelectorAll('.palette-item').forEach((item) => {
      const text = (item.textContent || '').toLowerCase();
      item.classList.toggle('hidden', Boolean(term) && !text.includes(term));
    });
  }

  document.querySelectorAll('[data-open-palette]').forEach((b) => b.addEventListener('click', openPalette));
  if (paletteClose) paletteClose.addEventListener('click', closePalette);
  if (paletteModal) paletteModal.addEventListener('click', (e) => { if (e.target === paletteModal) closePalette(); });
  if (paletteInput) paletteInput.addEventListener('input', () => filterPalette(paletteInput.value));

  if (paletteList) {
    paletteList.addEventListener('click', (e) => {
      const btn = e.target.closest('.palette-item');
      if (!btn) return;
      const action = btn.getAttribute('data-palette-action');
      const target = btn.getAttribute('data-palette-target');
      closePalette();
      if (action === 'jump' && target) {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
      } else if (action === 'url' && target) {
        window.open(target, '_blank', 'noopener,noreferrer');
      } else if (action === 'download' && target) {
        window.location.href = target;
      } else if (action === 'release-notes') {
        openReleaseNotes();
      } else if (action === 'toggle-calm') {
        setCalmMode(!document.documentElement.classList.contains('calm-mode'));
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (paletteModal && paletteModal.classList.contains('hidden')) openPalette();
      else closePalette();
    } else if (e.key === 'Escape') {
      if (paletteModal && !paletteModal.classList.contains('hidden')) closePalette();
      if (releaseModal && !releaseModal.classList.contains('hidden')) closeReleaseNotes();
    }
  });
});
