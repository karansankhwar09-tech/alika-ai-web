/**
 * ALIKA AI — Core Interactive Engine (Lightweight Vanilla JS)
 * Single-decoder persona stage, 30fps Canvas 2D volumetric aura,
 * opt-in browser mic visualizer, Notch pill simulator, Ctrl+K palette.
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('calm-mode');

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  // 0. Calm Mode & Opt-in UI Sound Ticks (OFF by default)
  const calmStorageKey = 'alika_calm_mode';
  const soundStorageKey = 'alika_sound_ticks';
  let soundEnabled = false;
  let tickAudioCtx = null;

  function playUiTick(freq = 760) {
    if (!soundEnabled || prefersReduced()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!tickAudioCtx) tickAudioCtx = new AC();
      if (tickAudioCtx.state === 'suspended') tickAudioCtx.resume().catch(() => {});
      const osc = tickAudioCtx.createOscillator();
      const gain = tickAudioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, tickAudioCtx.currentTime);
      gain.gain.setValueAtTime(0.025, tickAudioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, tickAudioCtx.currentTime + 0.045);
      osc.connect(gain);
      gain.connect(tickAudioCtx.destination);
      osc.start();
      osc.stop(tickAudioCtx.currentTime + 0.05);
    } catch {}
  }

  function setSoundMode(enabled) {
    soundEnabled = Boolean(enabled);
    try { localStorage.setItem(soundStorageKey, soundEnabled ? '1' : '0'); } catch {}
    const status = document.getElementById('paletteSoundStatus');
    if (status) status.textContent = soundEnabled ? 'ON' : 'OFF';
  }

  let onCalmChange = null;
  function setCalmMode(enabled) {
    const on = Boolean(enabled);
    document.documentElement.classList.toggle('calm-mode', on);
    try { localStorage.setItem(calmStorageKey, on ? '1' : '0'); } catch {}
    const status = document.getElementById('paletteCalmStatus');
    if (status) status.textContent = on ? 'ON' : 'OFF';
    document.querySelectorAll('.persona-video').forEach((vid) => {
      if (on) vid.pause();
      else if (vid.getAttribute('src') && vid.dataset.inView !== '0' && vid.paused) {
        vid.play().catch(() => {});
      }
    });
    if (typeof onCalmChange === 'function') onCalmChange(on);
  }

  try {
    if (localStorage.getItem(calmStorageKey) === '1') setCalmMode(true);
    if (localStorage.getItem(soundStorageKey) === '1') setSoundMode(true);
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
    const ratio = clamp(window.scrollY / maxScroll, 0, 1);
    document.documentElement.style.setProperty('--scroll-progress', ratio.toFixed(4));
    const warmth = clamp((ratio - 0.18) / 0.72, 0, 1);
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

  // 4. OS-Aware Hero, Nav & Mobile Dock Highlighting + Share / Send to PC
  const navAndCta = document.getElementById('navAndroidCta');
  const ua = navigator.userAgent || '';
  const isAndroidOrMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  if (heroCtaZone) {
    const androidCta = heroCtaZone.querySelector('[data-cta-platform="android"]');
    const winCta = heroCtaZone.querySelector('[data-cta-platform="windows"]');
    const osBadge = document.getElementById('heroOsDetectBadge');
    if (isAndroidOrMobile && androidCta) {
      androidCta.classList.add('ring-2', 'ring-emerald-400/70');
      heroCtaZone.prepend(androidCta);
      if (osBadge) osBadge.textContent = 'Android device detected • APK v2.0.1 prioritized';
      if (navAndCta) navAndCta.classList.add('ring-1', 'ring-emerald-400/60');
    } else {
      if (winCta) winCta.classList.add('ring-1', 'ring-cyan-300/50');
      if (osBadge) osBadge.textContent = 'Windows environment • Microsoft Store & .exe v2.0.1';
    }
  }

  const shareToPcBtn = document.getElementById('shareToPcBtn');
  const shareToPcLabel = document.getElementById('shareToPcLabel');
  async function shareAlikaLink() {
    const shareUrl = 'https://alika-ai.vercel.app/';
    playUiTick(880);
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ALIKA AI — Voice & Vision Companion',
          text: 'Download ALIKA AI for Windows (Microsoft Store) or Android v2.0.1 APK:',
          url: shareUrl
        });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = shareUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (shareToPcLabel) {
      const orig = shareToPcLabel.textContent;
      shareToPcLabel.textContent = 'Link Copied for PC!';
      setTimeout(() => { shareToPcLabel.textContent = orig; }, 1900);
    }
  }
  if (shareToPcBtn) shareToPcBtn.addEventListener('click', shareAlikaLink);

  // 5. Single-Video Persona Stage + Volumetric Canvas 2D Aura (Hero & Lab)
  const STATE_ORDER = ['idle', 'listening', 'thinking', 'speaking', 'seeing', 'acting'];
  const STATE_ASSETS = {
    idle: 'assets/idle.mp4',
    listening: 'assets/listening.mp4',
    thinking: 'assets/thinking.mp4',
    speaking: 'assets/speaking.mp4',
    seeing: 'assets/seeing.mp4',
    acting: 'assets/acting.mp4'
  };
  const STATE_RGB = {
    idle: [34, 211, 238],
    listening: [52, 211, 153],
    thinking: [167, 139, 250],
    speaking: [56, 189, 248],
    seeing: [245, 158, 11],
    acting: [251, 113, 133]
  };
  const HERO_STATE_LABELS = {
    idle: 'Idle Loop • Ready',
    listening: 'Listening • Voice Stream',
    thinking: 'Thinking • Reasoning',
    speaking: 'Speaking • Live Reply',
    seeing: 'Seeing • Alt+Q Vision',
    acting: 'Acting • PC Loop (:8765)'
  };

  const heroOuterStage = document.getElementById('heroCharacterStage');
  const heroStage = document.getElementById('heroPersonaStage');
  const heroVideo = document.getElementById('hero-persona-video');
  const heroStateBtns = document.querySelectorAll('.hero-state-tab[data-hero-state]');
  const heroAuraPill = document.getElementById('heroAuraStatePill');
  const labStage = document.getElementById('interactiveNeuralOrb');
  const labVideo = document.getElementById('lab-persona-video');
  const orbStateBadge = document.getElementById('orbStateBadge');
  const orbStateDesc = document.getElementById('orbStateDescription');
  const orbStateBtns = document.querySelectorAll('.orb-state-btn');

  const orbStateData = {
    idle: { badge: 'State: Idle (Passive Baseline)', color: 'text-cyan-400', desc: 'Simulation: Dedicated idle loop (assets/idle.mp4). Calm daylight/midnight posture with soft cyan aura.' },
    listening: { badge: 'State: Listening (Audio Input)', color: 'text-emerald-400', desc: 'Simulation: Dedicated listening loop (assets/listening.mp4). Attentive expression tuned to voice input.' },
    thinking: { badge: 'State: Thinking (Reasoning Core)', color: 'text-cyan-300', desc: 'Simulation: Dedicated thinking loop (assets/thinking.mp4). Multi-step reasoning & tool synthesis state.' },
    speaking: { badge: 'State: Speaking (Barge-In Audio)', color: 'text-sky-400', desc: 'Simulation: Dedicated speaking loop (assets/speaking.mp4). Natural vocal expression during Gemini Live output.' },
    seeing: { badge: 'State: Seeing (Screen Vision)', color: 'text-amber-400', desc: 'Simulation: Dedicated seeing loop (assets/seeing.mp4). Active perception state when inspecting screens or cameras.' },
    acting: { badge: 'State: Acting (Win32 Agent)', color: 'text-rose-400', desc: 'Simulation: Dedicated acting loop (assets/acting.mp4). Focused execution posture for :8765 Windows automation.' }
  };

  let micAmplitude = 0;
  let heroUserSelected = false;
  const stageAudits = [];

  function switchPersonaStage(stageEl, vidEl, nextState, userTriggered = false) {
    if (!stageEl || !STATE_ASSETS[nextState]) return;
    stageEl.dataset.state = nextState;
    stageEl.setAttribute('aria-label', `ALIKA persona, state: ${nextState}`);
    if (stageEl === heroStage) {
      if (heroOuterStage) heroOuterStage.dataset.state = nextState;
      if (heroAuraPill) heroAuraPill.textContent = HERO_STATE_LABELS[nextState] || nextState;
      heroStateBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-hero-state') === nextState));
    }
    if (vidEl) {
      const targetSrc = STATE_ASSETS[nextState];
      if (vidEl.getAttribute('src') !== targetSrc) {
        vidEl.src = targetSrc;
        vidEl.load();
      }
      if (!document.documentElement.classList.contains('calm-mode') && (vidEl.dataset.inView !== '0' || userTriggered)) {
        vidEl.play().catch(() => {});
      }
    }
    if (userTriggered) playUiTick(780);
    stageAudits.forEach((ctrl) => {
      if (ctrl.stage === stageEl) ctrl.drawStatic();
    });
  }

  function setupVolumetricAura(stageEl, canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!stageEl || !canvas || !canvas.getContext) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const size = Math.min(256, Math.round(256 * dpr));
    canvas.width = size;
    canvas.height = size;

    const dots = Array.from({ length: 12 }, (_, i) => ({
      a: (Math.PI * 2 * i) / 12,
      r: 0.36 + (i % 3) * 0.045,
      s: 0.4 + (i % 4) * 0.18
    }));

    let rafId = 0;
    let lastDraw = 0;
    let inView = true;

    function drawFrame(now) {
      const st = stageEl.dataset.state || 'idle';
      const [r, g, b] = STATE_RGB[st] || STATE_RGB.idle;
      const cx = size * 0.5;
      const cy = size * 0.5;
      const t = (now || performance.now()) * 0.001;
      const amp = stageEl === labStage ? micAmplitude : 0;

      ctx.clearRect(0, 0, size, size);

      const halo = ctx.createRadialGradient(cx, cy, size * 0.16, cx, cy, size * 0.49);
      halo.addColorStop(0, `rgba(${r},${g},${b},${(0.18 + amp * 0.16).toFixed(3)})`);
      halo.addColorStop(0.68, `rgba(${r},${g},${b},${(0.1 + amp * 0.1).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, size, size);

      ctx.strokeStyle = `rgba(${r},${g},${b},${(0.32 + amp * 0.25).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.25, size * 0.008);
      for (let k = 0; k < 2; k += 1) {
        const rad = size * (0.41 + k * 0.04 + amp * 0.025);
        const start = t * (k === 0 ? 0.55 : -0.4) + k;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, start, start + Math.PI * 1.15);
        ctx.stroke();
      }

      if (!prefersReduced() && (!navigator.deviceMemory || navigator.deviceMemory > 2)) {
        ctx.fillStyle = `rgba(${r},${g},${b},0.55)`;
        for (let i = 0; i < dots.length; i += 1) {
          const d = dots[i];
          const ang = d.a + t * d.s;
          const dist = size * (d.r + Math.sin(t * 2 + i) * 0.015 + amp * 0.03);
          ctx.beginPath();
          ctx.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, size * 0.011, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function loop(now) {
      rafId = 0;
      if (!inView || document.hidden || prefersReduced() || (navigator.deviceMemory && navigator.deviceMemory <= 2)) {
        drawFrame(now);
        return;
      }
      if (now - lastDraw >= 33) {
        lastDraw = now;
        drawFrame(now);
      }
      rafId = requestAnimationFrame(loop);
    }

    function sync() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (!inView || document.hidden || prefersReduced() || (navigator.deviceMemory && navigator.deviceMemory <= 2)) {
        drawFrame(performance.now());
      } else {
        rafId = requestAnimationFrame(loop);
      }
    }

    const ctrl = {
      stage: stageEl,
      setVisible(v) { inView = v; sync(); },
      drawStatic() { sync(); }
    };
    stageAudits.push(ctrl);
    sync();
    return ctrl;
  }

  setupVolumetricAura(heroStage, 'heroAuraCanvas');
  setupVolumetricAura(labStage, 'labAuraCanvas');

  onCalmChange = () => stageAudits.forEach((c) => c.drawStatic());
  document.addEventListener('visibilitychange', () => stageAudits.forEach((c) => c.drawStatic()));

  // Observe both stages so only visible single <video> decodes frames
  if ('IntersectionObserver' in window) {
    const vidObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const stage = entry.target;
        const vid = stage.querySelector('.persona-video');
        if (vid) {
          vid.dataset.inView = entry.isIntersecting ? '1' : '0';
          if (entry.isIntersecting && !document.documentElement.classList.contains('calm-mode')) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        }
        stageAudits.forEach((ctrl) => {
          if (ctrl.stage === stage) ctrl.setVisible(entry.isIntersecting);
        });
      });
    }, { threshold: 0.1 });
    if (heroStage) vidObs.observe(heroStage);
    if (labStage) vidObs.observe(labStage);
  }

  // Hero state tabs & click-to-cycle
  heroStateBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const st = btn.getAttribute('data-hero-state');
      if (!st) return;
      heroUserSelected = true;
      switchPersonaStage(heroStage, heroVideo, st, true);
    });
  });

  if (heroStage && heroVideo) {
    heroStage.style.cursor = 'pointer';
    heroStage.addEventListener('click', () => {
      heroUserSelected = true;
      const idx = STATE_ORDER.indexOf(heroStage.dataset.state || 'idle');
      const next = STATE_ORDER[(idx + 1) % STATE_ORDER.length];
      switchPersonaStage(heroStage, heroVideo, next, true);
    });
  }

  // Chapter-synced subtle Hero aura shift when visible & not manually overridden
  if ('IntersectionObserver' in window && heroStage) {
    const chObs = new IntersectionObserver((entries) => {
      if (heroUserSelected || prefersReduced()) return;
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const st = en.target.id === 'vision' ? 'seeing' : en.target.id === 'showcase' ? 'acting' : 'idle';
        heroStage.dataset.state = st;
      });
    }, { threshold: 0.3 });
    ['hero', 'vision', 'showcase'].forEach((id) => {
      const s = document.getElementById(id);
      if (s) chObs.observe(s);
    });
  }

  // Desktop Hero 3D tilt (<= 6deg, fine pointer only)
  const heroTiltShell = heroStage ? heroStage.closest('.hero-tilt-shell') : null;
  if (heroTiltShell) {
    heroTiltShell.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 900 || prefersReduced()) return;
      const r = heroTiltShell.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      heroTiltShell.style.transform = `perspective(900px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 5).toFixed(2)}deg)`;
    });
    heroTiltShell.addEventListener('mouseleave', () => {
      heroTiltShell.style.transform = '';
    });
  }

  // Lab State Selector Buttons
  orbStateBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetState = btn.getAttribute('data-target-state');
      if (!targetState || !orbStateData[targetState]) return;
      orbStateBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      switchPersonaStage(labStage, labVideo, targetState, true);
      if (orbStateBadge) {
        orbStateBadge.textContent = orbStateData[targetState].badge;
        orbStateBadge.className = `font-mono text-xs font-bold ${orbStateData[targetState].color}`;
      }
      if (orbStateDesc) orbStateDesc.textContent = orbStateData[targetState].desc;
    });
  });

  // 5b. Simulated Mic Waveform Preview (No browser mic access — CSP microphone=() preserved)
  const micBtn = document.getElementById('micSimToggleBtn');
  const micBtnLabel = document.getElementById('micSimBtnLabel');
  const micStatus = document.getElementById('micSimStatus');
  const micBars = Array.from(document.querySelectorAll('#micMeterBars .mic-level-bar'));
  let micSimTimer = 0;
  let micSimPhase = 0;

  function stopMicSimulation(statusText = 'Simulation • Browser mic disabled by CSP') {
    if (micSimTimer) { clearInterval(micSimTimer); micSimTimer = 0; }
    micAmplitude = 0;
    micBars.forEach((b) => { b.style.height = '6px'; });
    if (micBtnLabel) micBtnLabel.textContent = 'Simulate Mic Wave (Preview)';
    if (micStatus) micStatus.textContent = statusText;
    if (micBtn) micBtn.setAttribute('aria-pressed', 'false');
  }

  if (micBtn) {
    micBtn.setAttribute('aria-pressed', 'false');
    micBtn.addEventListener('click', () => {
      if (micSimTimer) {
        stopMicSimulation();
        return;
      }
      if (prefersReduced()) {
        micBars.forEach((bar, idx) => { bar.style.height = `${8 + ((idx % 3) * 3)}px`; });
        if (micBtnLabel) micBtnLabel.textContent = 'Stop Mic Simulation';
        if (micStatus) micStatus.textContent = 'Simulation wave active (reduced motion)';
        micBtn.setAttribute('aria-pressed', 'true');
        micSimTimer = setInterval(() => {}, 1000);
        return;
      }
      if (micBtnLabel) micBtnLabel.textContent = 'Stop Mic Simulation';
      if (micStatus) micStatus.textContent = 'Simulation active • no microphone hardware accessed';
      micBtn.setAttribute('aria-pressed', 'true');
      micSimTimer = setInterval(() => {
        if (prefersReduced()) { stopMicSimulation(); return; }
        micSimPhase += 0.38;
        const env = 0.45 + 0.35 * Math.sin(micSimPhase * 0.7);
        micAmplitude = clamp(env, 0.15, 0.85);
        micBars.forEach((bar, idx) => {
          const wave = Math.abs(Math.sin(micSimPhase + idx * 0.85));
          bar.style.height = `${Math.round(5 + wave * env * 14)}px`;
        });
      }, 90);
    });
    window.addEventListener('pagehide', () => stopMicSimulation());
  }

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
      playUiTick(840);
      let copied = false;
      if (navigator.clipboard && document.hasFocus()) {
        try {
          await Promise.race([
            navigator.clipboard.writeText(hash).then(() => { copied = true; }),
            new Promise((_, rej) => setTimeout(rej, 150))
          ]);
        } catch {}
      }
      if (!copied) {
        const ta = document.createElement('textarea');
        ta.value = hash;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch {}
        ta.remove();
      }
      const label = btn.querySelector('[data-copy-label]') || btn;
      const orig = label.textContent;
      label.textContent = 'Copied SHA-256!';
      setTimeout(() => { label.textContent = orig; }, 1800);
    });
  });

  // 8. "Try a Command" Prompt Deck + Dynamic Notch Pill Simulator (Simulation Only)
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
          <span class="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300">Simulation</span>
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
          <p class="text-slate-300 font-sans text-xs pt-1">"Done! Display brightness has been set to 60% and Chrome is launching."</p>
        </div>`
    },
    debugging: {
      title: 'Alt+Q Screen Vision • Live Code Debugger',
      subtitle: 'Simulation • Volatile RAM Capture + Gemini Live',
      html: `
        <div class="p-3 rounded-xl bg-rose-950/30 border border-rose-500/30 font-mono text-xs mb-3 overflow-x-auto">
          <div class="text-slate-400 mb-1">server.ts &bull; Captured via Alt+Q</div>
          <div class="text-slate-300">18  const session = await connectGeminiLive();</div>
          <div class="bg-rose-500/20 text-rose-200 px-2 py-0.5 rounded border border-rose-400/50">19  session.sendAudio(null); // TypeError: Cannot read properties of null (byteLength)</div>
        </div>
        <div class="p-3 rounded-xl bg-black/50 border border-cyan-500/25 text-xs text-slate-200 leading-relaxed">
          <strong class="text-cyan-300 block mb-1">ALIKA AI Explanation (Simulation):</strong>
          "On line 19, a null audio chunk is passed because a frame fired before the mic stream finished initializing. Add a <code class='text-cyan-300'>if (!pcmBuffer) return;</code> guard first."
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
            <div class="text-xs text-slate-300 mt-1">Focus lock enabled in Dynamic Notch</div>
          </div>
          <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1.5">
            <div class="text-emerald-300 font-bold">Daily Target &amp; Scratchpad</div>
            <div class="text-slate-200">[ ] SSC CGL: Quantitative Aptitude (50 Qs)</div>
            <div class="text-slate-400 text-xs">Saved to local targets &amp; Notch Notes</div>
          </div>
        </div>`
    }
  };

  cmdChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-sim-cmd');
      const p = simPresets[key];
      if (!p || !simOutputBody) return;
      playUiTick(760);
      cmdChips.forEach((c) => c.classList.toggle('active', c === chip));
      if (simOutputTitle) simOutputTitle.textContent = p.title;
      if (simOutputSubtitle) simOutputSubtitle.textContent = p.subtitle;
      simOutputBody.innerHTML = p.html;
    });
  });

  if (simCustomForm && simCustomInput && simOutputBody) {
    simCustomForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = simCustomInput.value.trim();
      if (!val) return;
      playUiTick(740);
      cmdChips.forEach((c) => c.classList.remove('active'));
      if (simOutputTitle) simOutputTitle.textContent = 'Interactive Command Preview';
      if (simOutputSubtitle) simOutputSubtitle.textContent = 'Simulation • not connected to the app';
      simOutputBody.textContent = '';
      const qBox = document.createElement('div');
      qBox.className = 'p-2.5 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono text-cyan-300 mb-2';
      qBox.textContent = '> "' + val + '"';
      const replyBox = document.createElement('div');
      replyBox.className = 'p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-slate-100';
      const badge = document.createElement('span');
      badge.className = 'inline-block px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold mr-2';
      badge.textContent = 'Simulation';
      const txt = document.createTextNode('This is a simulation. Install ALIKA on Windows or Android to run real commands.');
      replyBox.appendChild(badge);
      replyBox.appendChild(txt);
      simOutputBody.appendChild(qBox);
      simOutputBody.appendChild(replyBox);
      simCustomInput.value = '';
    });
  }

  // Dynamic Notch Pill Switcher (Simulation)
  const notchSimBtns = document.querySelectorAll('[data-notch-sim]');
  const notchSimDisplay = document.getElementById('notchSimDisplay');
  const notchModes = {
    media: ['GSMTC Now Playing • Focus Synthwave Mix', 'Simulation • Playing'],
    vitals: ['System Doctor • CPU 14% · RAM 5.8/16 GB', 'Simulation • Healthy'],
    pomodoro: ['Study Focus • 24:18 Remaining · SSC Quant', 'Simulation • Timer'],
    scratchpad: ['Quick Note • Alt+Q Error Check Before Commit', 'Simulation • Pinned']
  };
  notchSimBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-notch-sim');
      const data = notchModes[mode];
      if (!data || !notchSimDisplay) return;
      playUiTick(810);
      notchSimBtns.forEach((b) => b.classList.toggle('active', b === btn));
      notchSimDisplay.textContent = '';
      const left = document.createElement('span');
      left.className = 'font-bold';
      left.textContent = data[0];
      const right = document.createElement('span');
      right.className = 'px-2 py-0.5 rounded-full bg-slate-900 text-cyan-300 text-xs';
      right.textContent = data[1];
      notchSimDisplay.appendChild(left);
      notchSimDisplay.appendChild(right);
    });
  });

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

  // 10. Hero Preview Tabs + Interrupt-Me + Tabs + Vision + Gallery + Architecture + FAQ
  const tabScreenshotBtn = document.getElementById('tabScreenshotBtn');
  const tabVideoBtn = document.getElementById('tabVideoBtn');
  const heroScreenshotView = document.getElementById('heroScreenshotView');
  const heroVideoView = document.getElementById('heroVideoView');
  const heroPreviewVideo = document.getElementById('heroVideo');

  if (tabScreenshotBtn && tabVideoBtn && heroScreenshotView && heroVideoView) {
    tabScreenshotBtn.addEventListener('click', () => {
      tabScreenshotBtn.classList.add('active');
      tabVideoBtn.classList.remove('active');
      heroScreenshotView.classList.remove('hidden');
      heroVideoView.classList.add('hidden');
      if (heroPreviewVideo && !heroPreviewVideo.paused) heroPreviewVideo.pause();
    });
    tabVideoBtn.addEventListener('click', () => {
      tabVideoBtn.classList.add('active');
      tabScreenshotBtn.classList.remove('active');
      heroVideoView.classList.remove('hidden');
      heroScreenshotView.classList.add('hidden');
      if (heroPreviewVideo) heroPreviewVideo.play().catch(() => {});
    });
  }

  const interruptActionBtn = document.getElementById('interruptActionBtn');
  const interruptChatContainer = document.getElementById('interruptChatContainer');
  const interruptStatusBadge = document.getElementById('interruptStatusBadge');
  let interruptDemoStep = 'initial';

  if (interruptActionBtn && interruptChatContainer && interruptStatusBadge) {
    interruptActionBtn.addEventListener('click', () => {
      const speechEl = document.getElementById('interruptAlikaSpeech');
      const waveEl = document.getElementById('interruptWaveform');
      playUiTick(740);
      if (interruptDemoStep === 'initial' && speechEl) {
        interruptDemoStep = 'speaking';
        interruptStatusBadge.textContent = 'Simulation: Alika Speaking';
        interruptStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30';
        speechEl.innerHTML = '<span class="text-white font-medium">"Sure! Line 42 in your code has an asynchronous lock issue where the background worker thread blocks the main loop and triggers a connection timeout..."</span>';
        if (waveEl) waveEl.classList.remove('hidden');
        interruptActionBtn.innerHTML = '<i data-lucide="hand" class="w-4 h-4"></i><span>Interrupt Alika: "Hold on! Tell me port 5432"</span>';
        interruptActionBtn.className = 'w-full sm:w-auto px-6 py-3 rounded-xl interrupt-pulse-btn text-xs font-bold flex items-center justify-center gap-2';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      } else if (interruptDemoStep === 'speaking') {
        interruptDemoStep = 'interrupted';
        if (waveEl) waveEl.classList.add('hidden');
        interruptStatusBadge.textContent = 'Simulation: Barge-In Handled';
        interruptStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-mono bg-rose-500/10 text-rose-300 border border-rose-500/30';
        const b = document.createElement('div');
        b.className = 'chat-bubble-user text-xs sm:text-sm mt-3';
        b.innerHTML = '<strong class="text-cyan-300 block mb-1">User (Interrupted mid-speech):</strong> "Hold on! What is database port 5432 used for?"';
        const r = document.createElement('div');
        r.className = 'chat-bubble-alika text-xs sm:text-sm mt-3 border border-emerald-500/30 bg-emerald-950/20';
        r.innerHTML = '<strong class="text-emerald-400 block mb-1">ALIKA AI (Simulation):</strong> "Port 5432 is the default PostgreSQL database server port."';
        interruptChatContainer.appendChild(b);
        interruptChatContainer.appendChild(r);
        interruptActionBtn.innerHTML = '<i data-lucide="rotate-ccw" class="w-4 h-4"></i><span>Replay Interrupt Simulation</span>';
        interruptActionBtn.className = 'w-full sm:w-auto px-6 py-3 rounded-xl glow-btn text-xs font-bold flex items-center justify-center gap-2';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      } else {
        interruptDemoStep = 'initial';
        interruptChatContainer.innerHTML = `
          <div class="chat-bubble-user text-xs sm:text-sm"><strong class="text-cyan-300 block mb-1">User:</strong>"Alika, inspect this error code on my screen and explain what is wrong."</div>
          <div id="interruptAlikaSpeech" class="chat-bubble-alika text-xs sm:text-sm mt-3"><strong class="text-amber-400 block mb-1">ALIKA AI (Ready):</strong><span class="text-slate-300">Press start to run the voice interruption simulation...</span></div>`;
        interruptStatusBadge.textContent = 'Simulation • not connected to the app';
        interruptStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/25';
        interruptActionBtn.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i><span>Start Conversation Demo</span>';
        interruptActionBtn.className = 'w-full sm:w-auto px-6 py-3 rounded-xl glow-btn text-xs font-bold flex items-center justify-center gap-2';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    });
  }

  function bindTabGroup(btnSel, panelSel, attr) {
    const btns = document.querySelectorAll(btnSel);
    const panels = document.querySelectorAll(panelSel);
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute(attr);
        playUiTick(780);
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        panels.forEach((p) => {
          const pVal = p.getAttribute(attr);
          p.classList.toggle('hidden', val !== 'all' && pVal !== val);
        });
      });
    });
  }
  bindTabGroup('.capability-tab-btn', '.capability-card-panel', 'data-domain');
  bindTabGroup('.notch-tab-btn', '.notch-panel', 'data-notch-view');
  bindTabGroup('.packet-path-tab-btn', '.packet-path-panel', 'data-packet-view');

  const fxPacketFlow = document.getElementById('fxPacketFlow');
  const fxPacketRouteText = document.getElementById('fxPacketRouteText');
  const packetFlowMeta = {
    local: 'LOCAL LOOP ONLY · secrets.json + SQLite stay on device · Zero developer server hop',
    external: 'DIRECT TLS 1.3 · Audio/Frames -> Google Gemini Live (Opt-in Pairing -> Cloudflare Worker)',
    never: 'STRICTLY BLOCKED · No BYOK key proxy, no background cam/mic, no third-party ad beacons',
  };
  document.querySelectorAll('.packet-path-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-packet-view') || 'local';
      if (fxPacketFlow) fxPacketFlow.dataset.mode = mode;
      if (fxPacketRouteText && packetFlowMeta[mode]) fxPacketRouteText.textContent = packetFlowMeta[mode];
    });
  });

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

  // 11. v2.0.0 Release Notes Modal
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
      } else if (action === 'toggle-sound') {
        setSoundMode(!soundEnabled);
        playUiTick(880);
      } else if (action === 'share-pc') {
        shareAlikaLink();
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

  // 13. Non-Blocking Skippable Boot Pill (1.2s, once per session)
  const bootPill = document.getElementById('bootIntroPill');
  const bootSkipBtn = document.getElementById('bootIntroSkipBtn');
  if (bootPill) {
    let seen = false;
    try { seen = sessionStorage.getItem('alika_boot_seen') === '1'; } catch {}
    if (!seen && !prefersReduced()) {
      bootPill.classList.add('is-visible');
      const hideBoot = () => {
        bootPill.classList.remove('is-visible');
        try { sessionStorage.setItem('alika_boot_seen', '1'); } catch {}
      };
      const timer = setTimeout(hideBoot, 1200);
      if (bootSkipBtn) bootSkipBtn.addEventListener('click', () => { clearTimeout(timer); hideBoot(); });
    }
  }

  // 14. Android Showcase Module Switcher & Keyboard Accessibility
  const androidTabsWrap = document.getElementById('androidModuleTabs');
  const androidImg = document.getElementById('androidShowcaseImg');
  const androidTitle = document.getElementById('androidModuleTitle');
  const androidBadge = document.getElementById('androidModuleBadge');
  const androidDesc = document.getElementById('androidModuleDesc');
  const androidBullets = document.getElementById('androidModuleBullets');
  const androidTruth = document.getElementById('androidModuleTruthNote');
  const androidLightboxBtn = document.getElementById('androidLightboxBtn');
  const androidTabBtns = Array.from(document.querySelectorAll('.android-tab-btn'));
  const androidSubBtns = Array.from(document.querySelectorAll('.android-subview-btn'));

  if (androidTabsWrap && androidImg) {
    const androidModules = {
      home: {
        src: 'assets/android/android-home.webp',
        alt: 'ALIKA AI Android Home Console showing voice status, quick docks, and wake button',
        title: 'Home Console & Quick Docks',
        badge: 'Home Module',
        desc: 'Primary command hub with live neural orb status, quick Study Hub / Memory / Tools docks, and single-tap ALIKA wake trigger.',
        bullets: [
          'Instant voice & chat launch from bottom command dock',
          'At-a-glance status bar: Offline / Local indicator & active model badge',
          'Direct cards for Break Nudge, Daily Targets, and Knowledge Vault',
        ],
        truth: 'Genuine POCO M6 Pro 5G capture (Android 15, API 35, 1080x2460)',
      },
      chat: {
        src: 'assets/android/android-chat.webp',
        alt: 'ALIKA AI Android Chat Workspace with prompt starters and quick mode pills',
        title: 'Clean Chat Workspace',
        badge: 'Chat Module',
        desc: 'Distraction-free conversation interface with categorized quick prompts and direct access to your Gemini API model.',
        bullets: [
          'Structured prompt starter cards for coding, study, and daily triage',
          'Inline model selector & voice-to-text microphone trigger',
          'Conversation history saved locally in on-device SQLite',
        ],
        truth: 'Blank idle chat state captured directly on Android (personal chats excluded)',
      },
      voice: {
        src: 'assets/android/android-voice.webp',
        alt: 'ALIKA AI Android Fullscreen Voice Assistant overlay in ready state',
        title: 'Fullscreen Voice Assistant',
        badge: 'Voice Module',
        desc: 'Dedicated hands-free voice overlay engineered for low-latency spoken Q&A, study recaps, and quick mobile commands.',
        bullets: [
          'Centered neural voice ring with tactile mute and end controls',
          'Works directly with your on-device Gemini BYOK configuration',
          'Clean idle/ready visual feedback without background clutter',
        ],
        truth: 'Ready state captured directly on POCO M6 Pro 5G (microphone idle)',
      },
      memory: {
        src: 'assets/android/android-memory.webp',
        alt: 'ALIKA AI Android Memory Manager with facts database and Knowledge Vault link',
        title: 'On-Device Memory & Vault',
        badge: 'Memory Module',
        desc: 'Inspect, search, and manage persistent facts ALIKA remembers about your goals, subjects, and preferences.',
        bullets: [
          'Categorized memory facts with search and one-tap deletion',
          'Integrated Knowledge Vault card view storing notes offline on device',
          'Defaults Offline / Local; optional QR pairing UI uses session tokens (live sync unverified)',
        ],
        truth: 'Genuine Memory & Vault screens captured with zero personal data leaked',
      },
      settings: {
        src: 'assets/android/android-settings-vitals.webp',
        alt: 'ALIKA AI Android Settings showing System Vitals, API connectivity, and sync status',
        title: 'Settings, Vitals & BYOK',
        badge: 'Settings Module',
        desc: 'Transparent control over Gemini API key storage, System Vitals diagnostics, and opt-in Companion Sync pairing UI.',
        bullets: [
          'Live System Vitals readout: storage, runtime health, and local status',
          'Bring Your Own Key (BYOK) Gemini setup — keys stay masked & local',
          'Optional Companion QR pairing UI (alika-cloud-backend); stays Offline / Local by default',
        ],
        truth: 'Settings Vitals & General screens captured with API key safely masked',
      },
      tools: {
        src: 'assets/android/android-study-hub.webp',
        alt: 'ALIKA AI Android Exam Study Hub and built-in productivity tools',
        title: 'Tools: Study Hub, Doctor & Manual',
        badge: 'Tools Module',
        desc: 'Built-in exam preparation, daily targets, System Doctor self-check, and interactive offline User Manual in one suite.',
        bullets: [
          'Exam Study Hub for flashcards, subject tracking, and revision goals',
          'System Doctor verifies storage, permissions, and model readiness',
          'Searchable in-app Manual covering every Android shortcut and dock',
        ],
        truth: 'Includes Study Hub, System Doctor, and User Manual genuine captures',
      },
    };

    const androidSubviews = {
      nudge: {
        mod: 'home',
        src: 'assets/android/android-nudge-docks.webp',
        alt: 'ALIKA AI Android Break Nudge and Quick Action Docks overlay',
        title: 'Quick Docks & Break Nudge',
        badge: 'Sub-View • Home',
        desc: 'Swipeable dock drawer and healthy study break reminders built directly into the Android home workspace.',
        bullets: [
          'Quick jump tiles for Study Hub, Daily Targets, and Voice Mode',
          'Configurable break nudges to balance long coding or revision blocks',
        ],
        truth: 'Genuine Break Nudge & Quick Docks capture on POCO M6 Pro 5G',
      },
      vault: {
        mod: 'memory',
        src: 'assets/android/android-vault.webp',
        alt: 'ALIKA AI Android Knowledge Vault storing organized study and reference notes',
        title: 'Knowledge Vault Notes',
        badge: 'Sub-View • Memory',
        desc: 'Structured personal knowledge vault for saving formulas, code snippets, and curated reference notes offline.',
        bullets: [
          'Clean card organization backed by local on-device SQLite',
          'Opt-in sync with Windows Desktop Vault after QR pairing',
        ],
        truth: 'Genuine Knowledge Vault capture on Android 15',
      },
      byok: {
        mod: 'settings',
        src: 'assets/android/android-settings-general.webp',
        alt: 'ALIKA AI Android General Settings showing BYOK API key management and preferences',
        title: 'General Preferences & BYOK',
        badge: 'Sub-View • Settings',
        desc: 'Configure model choice, voice behavior, notification preferences, and masked Gemini API credentials.',
        bullets: [
          'Zero middleware server: API calls go directly from device to Gemini',
          'Eye-reveal toggle remains hidden by default for credential safety',
        ],
        truth: 'Genuine General & BYOK Settings screen (credentials masked)',
      },
      study: {
        mod: 'tools',
        src: 'assets/android/android-study-hub.webp',
        alt: 'ALIKA AI Android Exam Study Hub interface with subjects and revision tools',
        title: 'Exam Study Hub & Targets',
        badge: 'Sub-View • Tools',
        desc: 'Dedicated academic companion for tracking subjects, daily targets, and active revision sessions on the go.',
        bullets: [
          'Subject progress cards with quick AI study prompt shortcuts',
          'Designed to complement Windows Desktop Focus mode sessions',
        ],
        truth: 'Genuine Exam Study Hub screen captured on POCO M6 Pro 5G',
      },
      doctor: {
        mod: 'tools',
        src: 'assets/android/android-doctor.webp',
        alt: 'ALIKA AI Android System Doctor diagnostic check results',
        title: 'Android System Doctor',
        badge: 'Sub-View • Tools',
        desc: 'One-tap diagnostic health scanner verifying local storage, API readiness, permissions, and companion sync status.',
        bullets: [
          'Clear pass/warning checks for offline troubleshooting',
          'Companion to the interactive in-app User Manual',
        ],
        truth: 'Genuine System Doctor screen captured on Android 15',
      },
    };

    const renderAndroidView = (data, activeMod, activeSub) => {
      androidTabBtns.forEach((btn) => {
        const isMatch = btn.getAttribute('data-android-mod') === activeMod;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
      androidSubBtns.forEach((btn) => {
        btn.classList.toggle('active', Boolean(activeSub) && btn.getAttribute('data-android-sub') === activeSub);
      });

      const applyCopy = () => {
        androidImg.src = data.src;
        androidImg.setAttribute('data-full-src', data.src);
        androidImg.alt = data.alt;
        if (androidTitle) androidTitle.textContent = data.title;
        if (androidBadge) androidBadge.textContent = data.badge;
        if (androidDesc) androidDesc.textContent = data.desc;
        if (androidTruth) androidTruth.textContent = data.truth;
        if (androidBullets) {
          androidBullets.textContent = '';
          data.bullets.forEach((text) => {
            const li = document.createElement('li');
            li.className = 'flex items-start gap-2';
            const dot = document.createElement('span');
            dot.className = 'text-emerald-400';
            dot.textContent = '•';
            const span = document.createElement('span');
            span.textContent = text;
            li.append(dot, span);
            androidBullets.appendChild(li);
          });
        }
      };

      if (prefersReduced()) {
        applyCopy();
      } else {
        androidImg.classList.add('is-swapping');
        setTimeout(() => {
          applyCopy();
          androidImg.classList.remove('is-swapping');
        }, 90);
      }
    };

    androidTabBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const mod = btn.getAttribute('data-android-mod');
        if (mod && androidModules[mod]) {
          renderAndroidView(androidModules[mod], mod, null);
          playUiTick(700);
        }
      });
      btn.addEventListener('keydown', (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % androidTabBtns.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + androidTabBtns.length) % androidTabBtns.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = androidTabBtns.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          const target = androidTabBtns[nextIdx];
          target.focus();
          const mod = target.getAttribute('data-android-mod');
          if (mod && androidModules[mod]) {
            renderAndroidView(androidModules[mod], mod, null);
            playUiTick(700);
          }
        }
      });
    });

    androidSubBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const sub = btn.getAttribute('data-android-sub');
        if (sub && androidSubviews[sub]) {
          renderAndroidView(androidSubviews[sub], androidSubviews[sub].mod, sub);
          playUiTick(760);
        }
      });
    });

    if (androidLightboxBtn) {
      androidLightboxBtn.addEventListener('click', () => {
        androidImg.click();
      });
    }
  }

  // 15. 2050 Dawn Chapters, Subtle Aperture Reveals, Chapter Rail & Install Console
  const chapterEls = Array.from(document.querySelectorAll('[data-fx-chapter]'));
  const railLinks = Array.from(document.querySelectorAll('#fxChapterRail .fx-rail-link'));
  const chapterAccentMap = {
    hero: '#22d3ee',
    labs: '#22d3ee',
    releases: '#38bdf8',
    android: '#34f5c5',
    ecosystem: '#2dd4bf',
    features: '#22d3ee',
    privacy: '#34f5c5',
    install: '#ffb454',
  };

  function setActiveChapter(ch) {
    if (!ch) return;
    document.documentElement.dataset.fxChapter = ch;
    document.documentElement.style.setProperty('--fx-chapter-accent', chapterAccentMap[ch] || '#22d3ee');
    railLinks.forEach((link) => {
      const match = link.getAttribute('data-fx-target') === ch;
      link.classList.toggle('is-active', match);
      if (match) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  if (chapterEls.length && 'IntersectionObserver' in window) {
    const chObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveChapter(entry.target.getAttribute('data-fx-chapter'));
        }
      });
    }, { rootMargin: '-30% 0px -48% 0px', threshold: 0.01 });
    chapterEls.forEach((el) => chObs.observe(el));
    setActiveChapter('hero');
  }

  const apertures = Array.from(document.querySelectorAll('.fx-aperture'));
  if (apertures.length) {
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      apertures.forEach((el) => el.classList.add('is-revealed'));
    } else {
      const apObs = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
      apertures.forEach((el) => apObs.observe(el));
    }
  }

  // Install Console Channel Switcher (All / Windows / Android)
  const consoleTabs = Array.from(document.querySelectorAll('.fx-console-tab[data-console-channel]'));
  const consolePanes = Array.from(document.querySelectorAll('.fx-console-pane[data-console-channel]'));
  if (consoleTabs.length && consolePanes.length) {
    const activateConsole = (ch) => {
      consoleTabs.forEach((t) => {
        const active = t.getAttribute('data-console-channel') === ch;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      consolePanes.forEach((p) => {
        const show = ch === 'all' || p.getAttribute('data-console-channel') === ch;
        p.classList.toggle('hidden', !show);
      });
    };
    consoleTabs.forEach((t) => {
      t.addEventListener('click', () => {
        activateConsole(t.getAttribute('data-console-channel') || 'all');
        playUiTick(780);
      });
    });
  }
});

// Gallery progressive disclosure (6 items initially + Show more)
document.addEventListener('DOMContentLoaded', () => {
  const showMoreBtn = document.getElementById('galleryShowMoreBtn');
  if (!showMoreBtn) return;
  const extras = Array.from(document.querySelectorAll('.gallery-extra'));
  let expanded = false;
  showMoreBtn.addEventListener('click', () => {
    expanded = !expanded;
    extras.forEach((el) => el.classList.toggle('hidden', !expanded));
    showMoreBtn.textContent = expanded ? 'Show less' : `Show more (${extras.length} more)`;
  });
  document.querySelectorAll('.gallery-filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      if (pill.getAttribute('data-filter') !== 'all') {
        extras.forEach((el) => el.classList.remove('hidden'));
        showMoreBtn.classList.add('hidden');
      } else {
        extras.forEach((el) => el.classList.toggle('hidden', !expanded));
        showMoreBtn.classList.remove('hidden');
      }
    });
  });
});
// ── Midnight to Dawn: Delegated Cursor Specular Spotlight & Scroll Choreography ──
document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCalm = () =>
    document.documentElement.classList.contains('calm-mode');
  const canHover = () =>
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const cardSelector = '.glass-card, .bento-tile, .bento-card, .signal-channel-card, .roadmap-col, .android-frame';
  const cards = Array.from(document.querySelectorAll(cardSelector));
  cards.forEach((el) => el.classList.add('alika-spotlight'));

  // Single delegated pointermove listener (auto-disabled on touch & Calm Mode)
  let activeSpotCard = null;
  document.addEventListener(
    'pointermove',
    (e) => {
      if (!canHover() || isCalm() || prefersReduced()) return;
      const card = e.target && e.target.closest ? e.target.closest('.alika-spotlight') : null;
      if (activeSpotCard && activeSpotCard !== card) {
        activeSpotCard.style.setProperty('--spot-opacity', '0');
      }
      activeSpotCard = card;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      card.style.setProperty('--spot-opacity', '1');
    },
    { passive: true }
  );

  // Clean IntersectionObserver scroll reveals (18px lift, 60ms sibling stagger, capped)
  if (prefersReduced() || isCalm() || typeof IntersectionObserver === 'undefined') return;
  const revealTargets = Array.from(
    document.querySelectorAll(
      'section:not(#hero) .bento-tile, section:not(#hero) .gallery-grid-item:not(.hidden), section:not(#hero) .signal-channel-card, section:not(#hero) .roadmap-col, section:not(#hero) .glass-card'
    )
  ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);

  if (!revealTargets.length) return;
  const siblingIndex = new Map();
  revealTargets.forEach((el) => {
    const parent = el.parentElement;
    const idx = siblingIndex.get(parent) || 0;
    siblingIndex.set(parent, idx + 1);
    el.style.setProperty('--reveal-delay', `${Math.min(idx * 60, 240)}ms`);
    el.classList.add('alika-reveal');
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
  revealTargets.forEach((el) => io.observe(el));
});
