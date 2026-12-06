(() => {
  'use strict';

  /* Artwork path shared with magnifying loupe and portrait viewers */
  const ART_SRC = './assets/portrait.jpg';
  const studyImg = document.getElementById('studyImg');
  const lightboxImg = document.getElementById('lightboxImg');
  const downloadPortrait = document.getElementById('downloadPortrait');
  studyImg.src = ART_SRC;
  lightboxImg.src = ART_SRC;
  downloadPortrait.href = ART_SRC;

  /* ---------------------------------------------------------------
     0. Real-Time Date & Clock (updates every second in local time)
     --------------------------------------------------------------- */
  const ROMAN_DAYS = [
    '', 'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x',
    'xi', 'xii', 'xiii', 'xiv', 'xv', 'xvi', 'xvii', 'xviii', 'xix', 'xx',
    'xxi', 'xxii', 'xxiii', 'xxiv', 'xxv', 'xxvi', 'xxvii', 'xxviii', 'xxix', 'xxx', 'xxxi'
  ];
  const SHORT_MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const FULL_MONTHS = [
    'january', 'february', 'march', 'april', 'may', 'june',
    'july', 'august', 'september', 'october', 'november', 'december'
  ];

  const liveHeaderDate = document.getElementById('liveHeaderDate');
  const liveHeaderClock = document.getElementById('liveHeaderClock');
  const liveStampMonthDay = document.getElementById('liveStampMonthDay');
  const liveStampYear = document.getElementById('liveStampYear');
  const liveLetterDate = document.getElementById('liveLetterDate');
  const liveFooterDate = document.getElementById('liveFooterDate');

  function updateLiveClock() {
    const now = new Date();
    const m = now.getMonth();
    const d = now.getDate();
    const y = now.getFullYear();

    const rawH = now.getHours();
    const ampm = rawH >= 12 ? 'pm' : 'am';
    const h12 = rawH % 12 || 12;
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    const shortDate = `${SHORT_MONTHS[m]} ${d}, ${y}`;
    const fullDate = `${FULL_MONTHS[m]} ${d}, ${y}`;
    const clockFull = `${h12}:${mm}:${ss} ${ampm}`;
    const clockShort = `${h12}:${mm} ${ampm}`;

    if (liveHeaderDate) liveHeaderDate.textContent = shortDate;
    if (liveHeaderClock) liveHeaderClock.textContent = clockFull;
    if (liveStampMonthDay) liveStampMonthDay.textContent = `${SHORT_MONTHS[m]} ${ROMAN_DAYS[d] || d}`;
    if (liveStampYear) liveStampYear.textContent = String(y);
    if (liveLetterDate) liveLetterDate.textContent = `${fullDate} · ${clockShort}`;
    if (liveFooterDate) liveFooterDate.textContent = `${fullDate} · ${clockShort}`;
  }
  updateLiveClock();
  setInterval(updateLiveClock, 1000);

  /* ---------------------------------------------------------------
     1. Gentle IntersectionObserver scroll reveals
     --------------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------------------------------------------------------
     2. Fullscreen Artwork Lightbox
     --------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightboxClose');
  const coverPlate = document.getElementById('coverPlate');
  const studyFullscreen = document.getElementById('studyFullscreen');

  function openLightbox() {
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  coverPlate.addEventListener('click', openLightbox);
  coverPlate.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(); }
  });
  studyFullscreen.addEventListener('click', openLightbox);
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });

  /* ---------------------------------------------------------------
     3. Interactive Wax-Sealed Envelope & Unfolding Stationery
     --------------------------------------------------------------- */
  const envelopeWrap = document.getElementById('envelopeWrap');
  const envelopeBtn = document.getElementById('envelopeBtn');
  const stationerySheet = document.getElementById('stationerySheet');
  const refoldBtn = document.getElementById('refoldBtn');
  const heroOpenLetter = document.getElementById('heroOpenLetter');
  let letterOpen = false;

  function openLetter() {
    if (letterOpen) return;
    letterOpen = true;
    envelopeWrap.classList.add('is-opening');
    setTimeout(() => {
      envelopeWrap.classList.add('is-hidden');
      stationerySheet.classList.add('is-open');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          stationerySheet.classList.add('is-shown');
        });
      });
    }, 420);
  }

  function refoldLetter() {
    if (!letterOpen) return;
    letterOpen = false;
    stationerySheet.classList.remove('is-shown');
    setTimeout(() => {
      stationerySheet.classList.remove('is-open');
      envelopeWrap.classList.remove('is-hidden');
      requestAnimationFrame(() => {
        envelopeWrap.classList.remove('is-opening');
      });
    }, 420);
  }

  envelopeBtn.addEventListener('click', openLetter);
  envelopeBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLetter(); }
  });
  refoldBtn.addEventListener('click', refoldLetter);

  heroOpenLetter.addEventListener('click', () => {
    document.getElementById('letter').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(openLetter, 480);
  });

  /* ---------------------------------------------------------------
     4. Studio Study: Smooth Pan/Zoom Crops + Brass Optical Loupe
     --------------------------------------------------------------- */
  const studyViewport = document.getElementById('studyViewport');
  const studyLoupe = document.getElementById('studyLoupe');
  const studyStatus = document.getElementById('studyStatus');
  const loupeToggle = document.getElementById('loupeToggle');
  const cropBtns = document.querySelectorAll('.study-btn');

  /* Verified center coordinates (cx, cy in 0..1) on the 905x1280 portrait */
  const CROPS = {
    full:   { label: '01 / 05 · full plate',        scale: 1.0,  cx: 0.50, cy: 0.50 },
    blade:  { label: '02 / 05 · blade inscription', scale: 2.8,  cx: 0.42, cy: 0.42 },
    gaze:   { label: '03 / 05 · the gaze',          scale: 2.4,  cx: 0.45, cy: 0.27 },
    sleeve: { label: '04 / 05 · canopy & sleeve',   scale: 2.2,  cx: 0.21, cy: 0.45 },
    mark:   { label: '05 / 05 · artist’s mark',     scale: 3.4,  cx: 0.08, cy: 0.94 }
  };

  let activeCrop = 'full';
  let loupeEnabled = true;
  const LOUPE_ZOOM = 2.6;

  /* Pre-assign artwork path to magnifying loupe */
  studyLoupe.style.backgroundImage = `url("${ART_SRC}")`;

  function syncLoupeBtn() {
    if (activeCrop !== 'full') {
      loupeToggle.setAttribute('aria-pressed', 'false');
      loupeToggle.textContent = 'full + loupe';
    } else {
      loupeToggle.setAttribute('aria-pressed', String(loupeEnabled));
      loupeToggle.textContent = loupeEnabled ? 'loupe: on' : 'loupe: off';
    }
  }

  function applyCrop(key) {
    const cfg = CROPS[key] || CROPS.full;
    activeCrop = key;
    const s = cfg.scale;

    /* Clamp pure translate percentage so edges never pull away from frame */
    let tx = 50 - cfg.cx * 100 * s;
    let ty = 50 - cfg.cy * 100 * s;
    const minT = 100 - 100 * s;
    tx = Math.min(0, Math.max(minT, tx));
    ty = Math.min(0, Math.max(minT, ty));

    studyImg.style.transform = `translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%) scale(${s})`;
    studyStatus.textContent = cfg.label;

    cropBtns.forEach((btn) => {
      btn.setAttribute('aria-selected', btn.dataset.crop === key ? 'true' : 'false');
    });

    /* Loupe works on Full Plate so coordinates stay intuitive */
    if (key !== 'full') {
      studyLoupe.classList.remove('is-active');
      studyViewport.classList.remove('loupe-ready');
    } else if (loupeEnabled) {
      studyViewport.classList.add('loupe-ready');
    }
    syncLoupeBtn();
  }

  cropBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyCrop(btn.dataset.crop));
  });

  loupeToggle.addEventListener('click', () => {
    if (activeCrop !== 'full') {
      loupeEnabled = true;
      applyCrop('full');
      return;
    }
    loupeEnabled = !loupeEnabled;
    studyViewport.classList.toggle('loupe-ready', loupeEnabled);
    if (!loupeEnabled) studyLoupe.classList.remove('is-active');
    syncLoupeBtn();
  });

  function moveLoupe(clientX, clientY) {
    if (!loupeEnabled || activeCrop !== 'full') return;
    const rect = studyViewport.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      studyLoupe.classList.remove('is-active');
      return;
    }
    const lw = studyLoupe.offsetWidth || 168;
    const bgW = rect.width * LOUPE_ZOOM;
    const bgH = rect.height * LOUPE_ZOOM;
    studyLoupe.style.left = `${x}px`;
    studyLoupe.style.top = `${y}px`;
    studyLoupe.style.backgroundSize = `${bgW}px ${bgH}px`;
    studyLoupe.style.backgroundPosition = `${-(x * LOUPE_ZOOM - lw / 2)}px ${-(y * LOUPE_ZOOM - lw / 2)}px`;
    studyLoupe.classList.add('is-active');
  }

  studyViewport.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' && !e.buttons) return;
    moveLoupe(e.clientX, e.clientY);
  });
  studyViewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' && activeCrop === 'full' && loupeEnabled) {
      moveLoupe(e.clientX, e.clientY);
    }
  });
  studyViewport.addEventListener('pointerleave', () => {
    studyLoupe.classList.remove('is-active');
  });

  /* ---------------------------------------------------------------
     5. Pigment Swatch Copy-to-Clipboard
     --------------------------------------------------------------- */
  document.querySelectorAll('.swatch').forEach((btn) => {
    const hexEl = btn.querySelector('.swatch__hex');
    const hex = btn.dataset.hex;
    let timer = null;

    btn.addEventListener('click', () => {
      const markCopied = () => {
        btn.classList.add('is-copied');
        hexEl.textContent = 'copied ✓';
        clearTimeout(timer);
        timer = setTimeout(() => {
          btn.classList.remove('is-copied');
          hexEl.textContent = hex;
        }, 1350);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).then(markCopied).catch(markCopied);
      } else {
        const ta = document.createElement('textarea');
        ta.value = hex;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);
        markCopied();
      }
    });
  });

  /* ---------------------------------------------------------------
     6. Side A Vinyl Player: Pure Vinyl Disc Presentation
        (Local File -> Hidden YouTube Engine -> Studio Clip w/ MIME-safe
         Blob Retry -> Gentle Offline Felt-Piano Loop)
     --------------------------------------------------------------- */
  const SILENT_WAV_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  const TRACKS = [
    {
      title: 'willow',
      meta: 'side a · 2020',
      durationText: '3:34',
      durationSec: 214,
      videoIds: ['qxrMpCMdYwk', '7EvwIw4gIyk', 'RsEZmictANA'],
      previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8f/46/cd/8f46cd5b-f5ca-6b2f-c3b7-13a3058fc459/mzaf_339249413412563208.plus.aac.p.m4a',
      ytMusicUrl: 'https://music.youtube.com/watch?v=qxrMpCMdYwk&si=z3MwbVONQ_SFLHKX&drli=1',
      labelBg: '#C8B692',
      labelInk: '#221914',
      localUrl: null,
      blobUrl: null,
      ytFailed: false,
      bpm: 78,
      tone: 'harp',
      chords: [
        [164.81, 246.94, 293.66, 392.00, 329.63, 246.94],
        [146.83, 220.00, 293.66, 369.99, 293.66, 220.00],
        [130.81, 196.00, 246.94, 329.63, 392.00, 246.94],
        [123.47, 185.00, 246.94, 293.66, 369.99, 246.94]
      ]
    },
    {
      title: 'Cleveland!',
      meta: 'side a · 2026',
      durationText: '3:26',
      durationSec: 206,
      videoIds: ['G-C9t4MLrbA', 'jfVVXYTZykw'],
      previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9e/26/20/9e2620c8-d644-5022-0d07-35dd635842a0/mzaf_10379100682369366297.plus.aac.p.m4a',
      ytMusicUrl: 'https://music.youtube.com/watch?v=G-C9t4MLrbA&si=-DBlU98cxkvlUf2d&drli=1',
      labelBg: '#DFCEAE',
      labelInk: '#221914',
      localUrl: null,
      blobUrl: null,
      ytFailed: false,
      bpm: 96,
      tone: 'bright',
      chords: [
        [196.00, 246.94, 293.66, 392.00, 440.00, 392.00],
        [185.00, 220.00, 293.66, 369.99, 440.00, 369.99],
        [164.81, 246.94, 293.66, 392.00, 493.88, 392.00],
        [130.81, 196.00, 246.94, 329.63, 329.63, 392.00]
      ]
    },
    {
      title: 'King of My Heart',
      meta: 'side a · 2017',
      durationText: '3:34',
      durationSec: 214,
      videoIds: ['5U7bF68xcRg', 'edMdYbbtBys'],
      previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/aa/8f/b3/aa8fb3e8-a650-2cd8-3c7f-c6cb8a9f120a/mzaf_9099117291445889903.plus.aac.p.m4a',
      ytMusicUrl: 'https://music.youtube.com/watch?v=5U7bF68xcRg&si=nSP6o1JLdPW4knVi&drli=1',
      labelBg: '#87827A',
      labelInk: '#F4ECE0',
      localUrl: null,
      blobUrl: null,
      ytFailed: false,
      bpm: 84,
      tone: 'velvet',
      chords: [
        [130.81, 196.00, 261.63, 329.63, 392.00, 329.63],
        [110.00, 164.81, 220.00, 261.63, 329.63, 261.63],
        [174.61, 220.00, 261.63, 329.63, 392.00, 329.63],
        [196.00, 246.94, 293.66, 329.63, 392.00, 293.63]
      ]
    },
    {
      title: 'All Too Well',
      meta: '10 min · 2021',
      durationText: '10:13',
      durationSec: 613,
      videoIds: ['7SqC7_f_-0M', 'sRxrwjOtIag'],
      previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a4/5b/33/a45b3365-0139-7e47-73c6-28a2c214bd62/mzaf_12675623427771170054.plus.aac.p.m4a',
      ytMusicUrl: 'https://music.youtube.com/watch?v=7SqC7_f_-0M&si=yVmPGJ7AmoNl7iQD&drli=1',
      labelBg: '#8E4D3E',
      labelInk: '#F6EEE0',
      localUrl: null,
      blobUrl: null,
      ytFailed: false,
      bpm: 66,
      tone: 'felt',
      chords: [
        [130.81, 196.00, 261.63, 329.63, 261.63, 196.00],
        [196.00, 246.94, 293.66, 392.00, 392.00, 246.94],
        [110.00, 164.81, 261.63, 329.63, 261.63, 164.81],
        [174.61, 220.00, 261.63, 329.63, 261.63, 220.00]
      ]
    }
  ];

  const turntable = document.getElementById('turntable');
  const vinylPlatter = document.getElementById('vinylPlatter');
  const ytHost = document.getElementById('ytHost');
  const nativeAudio = document.getElementById('nativeAudio');
  const audioFileInput = document.getElementById('audioFileInput');
  const discLabel = document.getElementById('discLabel');
  const labelMeta = document.getElementById('labelMeta');
  const labelTitle = document.getElementById('labelTitle');
  const playToggle = document.getElementById('playToggle');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const playText = document.getElementById('playText');
  const prevTrackBtn = document.getElementById('prevTrack');
  const nextTrackBtn = document.getElementById('nextTrack');
  const muteToggle = document.getElementById('muteToggle');
  const loadFileBtn = document.getElementById('loadFileBtn');
  const progressBar = document.getElementById('progressBar');
  const progressFill = document.getElementById('progressFill');
  const timeElapsed = document.getElementById('timeElapsed');
  const timeTotal = document.getElementById('timeTotal');
  const transportStatus = document.getElementById('transportStatus');
  const trackEls = Array.from(document.querySelectorAll('.track'));

  const isFileProtocol = window.location.protocol === 'file:';
  let currentTrack = 0;
  let activeMode = 'idle'; /* 'idle' | 'youtube' | 'preview' | 'local' | 'ambient' */
  let playSessionId = 0;
  let candidateIdx = 0;
  let loadedVideoId = null;
  let loadedNativeUrl = null;
  let audioUnlocked = false;
  let wantPlayback = false;
  let isPlaying = false;
  let isBuffering = false;
  let isMuted = false;

  /* Hidden YouTube audio state */
  let ytPlayer = null;
  let ytReady = false;
  let ytScriptLoading = false;
  let ytApiFailed = false;
  let ytSessionBlocked = false;
  let ytEverPlayed = false;
  let ytPendingPlay = false;
  let ytActiveSid = 0;
  let ytHasPlayedThisSession = false;
  let ytSawBufferingThisSession = false;
  let ytIdleErroredId = null;
  let ytProgressTimer = null;
  let ytCueTimer = null;

  /* Offline felt-piano Web Audio fallback (also plays closing candle chord) */
  let audioCtx = null;
  let ambMaster = null;
  let ambDelay = null;
  let ambStepTimer = null;
  let ambProgTimer = null;
  let ambStartTime = 0;
  let ambStep = 0;

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  }

  function setStatus(htmlStr) {
    transportStatus.innerHTML = htmlStr;
  }

  function currentVideoId() {
    const list = TRACKS[currentTrack].videoIds;
    return list[Math.min(candidateIdx, list.length - 1)];
  }

  function updateTrackUI() {
    const t = TRACKS[currentTrack];
    discLabel.style.setProperty('--label-bg', t.labelBg);
    discLabel.style.setProperty('--label-ink', t.labelInk);
    labelMeta.textContent = t.meta;
    labelTitle.textContent = t.title;

    turntable.classList.toggle('is-playing', isPlaying);
    playToggle.classList.toggle('is-playing', isPlaying || isBuffering);
    playToggle.setAttribute('aria-label', isPlaying || isBuffering ? 'Pause song' : 'Play song');
    playIcon.style.display = isPlaying ? 'none' : 'block';
    pauseIcon.style.display = isPlaying ? 'block' : 'none';
    playText.textContent = isBuffering ? 'cueing...' : (isPlaying ? 'lift needle' : 'drop needle');

    trackEls.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === currentTrack);
      el.classList.toggle('is-playing', idx === currentTrack && isPlaying);
      el.classList.toggle('has-local', Boolean(TRACKS[idx].localUrl));
    });
  }

  /* Quiet Web Audio felt-piano engine (offline fallback + birthday candle chord) */
  function ensureAudioCtx() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    ambMaster = audioCtx.createGain();
    ambMaster.gain.value = 0.0001;
    ambMaster.connect(audioCtx.destination);

    ambDelay = audioCtx.createDelay(1.0);
    ambDelay.delayTime.value = 0.34;
    const fb = audioCtx.createGain();
    fb.gain.value = 0.25;
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 760;
    ambDelay.connect(lp);
    lp.connect(fb);
    fb.connect(ambDelay);
    lp.connect(ambMaster);
    return audioCtx;
  }

  /* Synchronously unlock Web Audio and HTML5 <audio> during a user click gesture
     so async fallback playback succeeds across Chrome, Safari, iOS, and Firefox. */
  function unlockAudioOnGesture() {
    ensureAudioCtx();
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
      nativeAudio.muted = true;
      nativeAudio.src = SILENT_WAV_URI;
      loadedNativeUrl = SILENT_WAV_URI;
      const p = nativeAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (loadedNativeUrl === SILENT_WAV_URI && activeMode === 'youtube') {
            nativeAudio.pause();
            nativeAudio.muted = isMuted;
          }
        }).catch(() => {
          if (loadedNativeUrl === SILENT_WAV_URI) {
            nativeAudio.muted = isMuted;
          }
        });
      }
    } catch (_) {
      nativeAudio.muted = isMuted;
    }
  }

  function playFeltNote(freq, tone, isBass) {
    if (!audioCtx || !ambMaster) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const over = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();
    osc.type = tone === 'velvet' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    over.type = 'sine';
    over.frequency.setValueAtTime(freq * 2, now);
    const og = audioCtx.createGain();
    og.gain.value = tone === 'bright' ? 0.14 : 0.09;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(tone === 'bright' ? 1320 : 940, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 2.4);
    const amp = isBass ? 0.21 : 0.13;
    const decay = isBass ? 3.2 : 2.5;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(amp, now + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(filter);
    over.connect(og);
    og.connect(filter);
    filter.connect(env);
    env.connect(ambMaster);
    env.connect(ambDelay);
    osc.start(now);
    over.start(now);
    osc.stop(now + decay + 0.08);
    over.stop(now + decay + 0.08);
  }

  function startAmbientFallback(reasonHtml, sid) {
    if (sid !== undefined && sid !== playSessionId) return;
    stopAllEngines(false);
    const ctx = ensureAudioCtx();
    const t = TRACKS[currentTrack];
    if (ctx) {
      const now = ctx.currentTime;
      ambMaster.gain.cancelScheduledValues(now);
      ambMaster.gain.setValueAtTime(Math.max(ambMaster.gain.value, 0.0001), now);
      ambMaster.gain.linearRampToValueAtTime(isMuted ? 0.0001 : 0.44, now + 0.35);
    }
    activeMode = 'ambient';
    isBuffering = false;
    isPlaying = true;
    wantPlayback = true;
    ambStep = 0;
    ambStartTime = performance.now();
    timeTotal.textContent = t.durationText;

    const beatMs = Math.round((60 / t.bpm) * 500);
    const tick = () => {
      const ci = Math.floor(ambStep / 6) % t.chords.length;
      const pos = ambStep % 6;
      playFeltNote(t.chords[ci][pos], t.tone, pos === 0);
      ambStep++;
    };
    tick();
    ambStepTimer = setInterval(tick, beatMs);
    ambProgTimer = setInterval(() => {
      const elapsed = ((performance.now() - ambStartTime) / 1000) % 24;
      progressFill.style.width = `${(elapsed / 24) * 100}%`;
      timeElapsed.textContent = fmtTime(elapsed);
    }, 200);
    setStatus(reasonHtml);
    updateTrackUI();
  }

  function stopAmbient() {
    clearInterval(ambStepTimer);
    clearInterval(ambProgTimer);
    if (audioCtx && ambMaster) {
      const now = audioCtx.currentTime;
      ambMaster.gain.cancelScheduledValues(now);
      ambMaster.gain.setValueAtTime(Math.max(ambMaster.gain.value, 0.0001), now);
      ambMaster.gain.linearRampToValueAtTime(0.0001, now + 0.25);
    }
  }

  function playClosingChord() {
    if (isMuted) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (!(isPlaying && activeMode === 'ambient')) {
      ambMaster.gain.cancelScheduledValues(now);
      ambMaster.gain.setValueAtTime(Math.max(ambMaster.gain.value, 0.0001), now);
      ambMaster.gain.linearRampToValueAtTime(0.4, now + 0.08);
    }
    [196.00, 293.66, 369.99, 440.00, 493.88].forEach((f, idx) => {
      setTimeout(() => playFeltNote(f, 'felt', idx === 0), idx * 90);
    });
  }

  function stopAllEngines(resetFlags = true, keepYouTube = false) {
    clearTimeout(ytCueTimer);
    clearInterval(ytProgressTimer);
    ytPendingPlay = false;
    ytHasPlayedThisSession = false;
    ytSawBufferingThisSession = false;
    stopAmbient();
    if (!nativeAudio.paused) {
      try { nativeAudio.pause(); } catch (_) {}
    }
    if (!keepYouTube && ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
      try {
        const st = typeof ytPlayer.getPlayerState === 'function' ? ytPlayer.getPlayerState() : -1;
        if (st === 1 || st === 3) ytPlayer.pauseVideo();
      } catch (_) {}
    }
    if (resetFlags) {
      wantPlayback = false;
      isPlaying = false;
      isBuffering = false;
    }
  }

  /* MIME-safe retry for browsers (e.g. strict Firefox/Safari) that reject Apple's audio/x-m4p header */
  function retryPreviewAsMp4Blob(trackObj, sid) {
    if (sid !== playSessionId || !wantPlayback) return;
    if (trackObj.blobUrl) {
      startAmbientFallback(`offline mode: playing warm piano loop for ${trackObj.title}.`, sid);
      return;
    }
    fetch(trackObj.previewUrl)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.arrayBuffer();
      })
      .then((buf) => {
        if (sid !== playSessionId || !wantPlayback) return;
        const blob = new Blob([buf], { type: 'audio/mp4' });
        trackObj.blobUrl = URL.createObjectURL(blob);
        playNativeAudio(trackObj.blobUrl, false, sid, true);
      })
      .catch(() => {
        if (sid !== playSessionId || !wantPlayback) return;
        startAmbientFallback(`offline mode: playing warm piano loop for ${trackObj.title}.`, sid);
      });
  }

  /* Native HTML5 <audio> playback (attached MP3/M4A or official 30s studio preview) */
  function playNativeAudio(url, isLocalFile, sid, isBlobRetry = false) {
    if (sid === undefined) sid = ++playSessionId;
    if (sid !== playSessionId) return;
    stopAllEngines(false);
    const t = TRACKS[currentTrack];
    const effectiveUrl = (!isLocalFile && t.blobUrl) ? t.blobUrl : url;
    activeMode = isLocalFile ? 'local' : 'preview';
    isBuffering = true;
    isPlaying = false;
    wantPlayback = true;
    setStatus(`cueing ${t.title}...`);
    updateTrackUI();

    nativeAudio.volume = 1;
    nativeAudio.muted = isMuted;
    const isSameTrackSource = (loadedNativeUrl === effectiveUrl && effectiveUrl !== SILENT_WAV_URI);
    if (!isSameTrackSource) {
      loadedNativeUrl = effectiveUrl;
      nativeAudio.src = effectiveUrl;
      nativeAudio.load();
    }

    let playPromise;
    try {
      playPromise = nativeAudio.play();
    } catch (err) {
      handleNativePlayFailure(err, t, isLocalFile, sid, isBlobRetry);
      return;
    }

    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        if (sid !== playSessionId || !wantPlayback) {
          if (sid !== playSessionId) return;
          nativeAudio.pause();
          return;
        }
        audioUnlocked = true;
        isBuffering = false;
        isPlaying = true;
        if (Number.isFinite(nativeAudio.duration) && nativeAudio.duration > 0) {
          timeTotal.textContent = fmtTime(nativeAudio.duration);
        } else if (!isLocalFile) {
          timeTotal.textContent = '0:30';
        }
        if (isLocalFile) {
          setStatus(`now spinning: ${t.title} (full local audio)`);
        } else {
          setStatus(`now spinning: ${t.title} (30s preview) &middot; <a href="${t.ytMusicUrl}" target="_blank" rel="noopener noreferrer">full song on YT Music &#8599;</a>`);
        }
        updateTrackUI();
      }).catch((err) => {
        handleNativePlayFailure(err, t, isLocalFile, sid, isBlobRetry);
      });
    }
  }

  function handleNativePlayFailure(err, trackObj, isLocalFile, sid, isBlobRetry) {
    if (sid !== playSessionId || !wantPlayback) return;
    const name = (err && err.name) ? err.name : '';
    if (name === 'AbortError') return;
    if (name === 'NotAllowedError') {
      /* Next direct tap will launch nativeAudio synchronously inside the click handler */
      ytSessionBlocked = true;
      wantPlayback = false;
      isPlaying = false;
      isBuffering = false;
      setStatus(`ready: tap the record or press drop needle again to play ${trackObj.title}.`);
      updateTrackUI();
      return;
    }
    if (!isLocalFile && !isBlobRetry) {
      retryPreviewAsMp4Blob(trackObj, sid);
      return;
    }
    startAmbientFallback(`offline mode: playing warm piano loop for ${trackObj.title}.`, sid);
  }

  nativeAudio.addEventListener('loadedmetadata', () => {
    if (activeMode !== 'local' && activeMode !== 'preview') return;
    if (loadedNativeUrl === SILENT_WAV_URI) return;
    if (Number.isFinite(nativeAudio.duration) && nativeAudio.duration > 0) {
      timeTotal.textContent = fmtTime(nativeAudio.duration);
    }
  });

  nativeAudio.addEventListener('timeupdate', () => {
    if (activeMode !== 'local' && activeMode !== 'preview') return;
    if (loadedNativeUrl === SILENT_WAV_URI) return;
    const dur = nativeAudio.duration || (activeMode === 'preview' ? 30 : TRACKS[currentTrack].durationSec);
    const cur = nativeAudio.currentTime || 0;
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
    progressFill.style.width = `${pct.toFixed(2)}%`;
    progressBar.setAttribute('aria-valuenow', String(Math.round(pct)));
    timeElapsed.textContent = fmtTime(cur);
    if (Number.isFinite(dur) && dur > 0) timeTotal.textContent = fmtTime(dur);
  });

  nativeAudio.addEventListener('ended', () => {
    if (activeMode !== 'local' && activeMode !== 'preview') return;
    if (loadedNativeUrl === SILENT_WAV_URI) return;
    isPlaying = false;
    isBuffering = false;
    const nextIdx = (currentTrack + 1) % TRACKS.length;
    if (nextIdx !== 0) {
      selectTrack(nextIdx, true);
    } else {
      nativeAudio.currentTime = 0;
      progressFill.style.width = '0%';
      timeElapsed.textContent = '0:00';
      wantPlayback = false;
      updateTrackUI();
    }
  });

  nativeAudio.addEventListener('error', () => {
    if (!wantPlayback || activeMode !== 'preview') return;
    if (loadedNativeUrl === SILENT_WAV_URI) return;
    const t = TRACKS[currentTrack];
    if (!t.blobUrl) {
      retryPreviewAsMp4Blob(t, playSessionId);
    } else {
      startAmbientFallback(`offline mode: playing warm piano loop for ${t.title}.`, playSessionId);
    }
  });

  /* Hidden YouTube IFrame Player tucked strictly behind the opaque vinyl disc */
  function configureYtIframeAttrs() {
    const ifr = ytHost.querySelector('iframe');
    if (ifr) {
      ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      ifr.setAttribute('allow', 'autoplay; encrypted-media');
      ifr.setAttribute('tabindex', '-1');
      ifr.setAttribute('aria-hidden', 'true');
    }
  }

  function startYtProgressPoll(sid) {
    clearInterval(ytProgressTimer);
    ytProgressTimer = setInterval(() => {
      if (sid !== playSessionId || activeMode !== 'youtube' || !ytReady || !ytPlayer || typeof ytPlayer.getCurrentTime !== 'function') return;
      const dur = ytPlayer.getDuration() || TRACKS[currentTrack].durationSec;
      const cur = ytPlayer.getCurrentTime() || 0;
      const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
      progressFill.style.width = `${pct.toFixed(2)}%`;
      progressBar.setAttribute('aria-valuenow', String(Math.round(pct)));
      timeElapsed.textContent = fmtTime(cur);
      if (dur > 0) timeTotal.textContent = fmtTime(dur);
    }, 250);
  }

  function scheduleYtCueTimer(sid) {
    clearTimeout(ytCueTimer);
    const waitMs = ytEverPlayed ? 4800 : 2800;
    ytCueTimer = setTimeout(() => {
      if (sid === playSessionId && activeMode === 'youtube' && wantPlayback && !ytHasPlayedThisSession) {
        const t = TRACKS[currentTrack];
        /* Try next backup videoId before giving up on full playback */
        if (ytReady && ytPlayer && candidateIdx + 1 < t.videoIds.length) {
          candidateIdx++;
          loadedVideoId = currentVideoId();
          ytSawBufferingThisSession = false;
          scheduleYtCueTimer(sid);
          try { ytPlayer.loadVideoById(loadedVideoId); return; } catch (_) {}
        }
        /* Only lock the session if YouTube has never succeeded once in this browser */
        if (!ytEverPlayed) ytSessionBlocked = true;
        fallbackToStudioClip(sid);
      }
    }, waitMs);
  }

  function isCurrentYtVideoEvent() {
    if (!ytPlayer || typeof ytPlayer.getVideoData !== 'function') return true;
    try {
      const vd = ytPlayer.getVideoData();
      if (vd && vd.video_id && loadedVideoId && vd.video_id !== loadedVideoId) {
        return false;
      }
    } catch (_) {}
    return true;
  }

  function fallbackToStudioClip(sid) {
    if (sid !== undefined && sid !== playSessionId) return;
    clearTimeout(ytCueTimer);
    ytPendingPlay = false;
    if (!wantPlayback) {
      isBuffering = false;
      isPlaying = false;
      updateTrackUI();
      return;
    }
    playNativeAudio(TRACKS[currentTrack].previewUrl, false, playSessionId);
  }

  function mountYouTubePlayer() {
    if (!window.YT || !window.YT.Player || ytPlayer) return;
    const playerVars = {
      autoplay: ytPendingPlay ? 1 : 0,
      controls: 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      fs: 0,
      enablejsapi: 1
    };
    if (window.location.origin && window.location.origin.startsWith('http')) {
      playerVars.origin = window.location.origin;
    }
    ytPlayer = new window.YT.Player('ytPlayerMount', {
      width: '100%',
      height: '100%',
      videoId: currentVideoId(),
      playerVars,
      events: {
        onReady: () => {
          ytReady = true;
          loadedVideoId = currentVideoId();
          configureYtIframeAttrs();
          if (isMuted) ytPlayer.mute();
          if (ytPendingPlay && activeMode === 'youtube' && ytActiveSid === playSessionId && wantPlayback) {
            ytPendingPlay = false;
            try { ytPlayer.playVideo(); } catch (_) {
              ytSessionBlocked = true;
              fallbackToStudioClip(playSessionId);
            }
          }
        },
        onStateChange: (ev) => {
          if (activeMode !== 'youtube' || ytActiveSid !== playSessionId) return;
          const S = window.YT.PlayerState;
          if (ev.data === S.PLAYING) {
            if (!isCurrentYtVideoEvent()) return;
            clearTimeout(ytCueTimer);
            ytEverPlayed = true;
            ytHasPlayedThisSession = true;
            isPlaying = true;
            isBuffering = false;
            wantPlayback = true;
            const t = TRACKS[currentTrack];
            setStatus(`now spinning: ${t.title} &middot; <a href="${t.ytMusicUrl}" target="_blank" rel="noopener noreferrer">YT Music &#8599;</a>`);
            startYtProgressPoll(playSessionId);
            updateTrackUI();
          } else if (ev.data === S.BUFFERING) {
            if (!isCurrentYtVideoEvent()) return;
            if (wantPlayback && !ytHasPlayedThisSession) {
              ytSawBufferingThisSession = true;
              isBuffering = true;
              updateTrackUI();
            }
          } else if (ev.data === S.PAUSED) {
            if (!wantPlayback || !isCurrentYtVideoEvent()) return;
            /* Only treat PAUSED before PLAYING as a browser autoplay block when YouTube
               has never played in this session AND the new track already entered BUFFERING.
               This ignores stale PAUSED messages emitted while switching between tracks. */
            if (!ytHasPlayedThisSession) {
              if (!ytEverPlayed && ytSawBufferingThisSession) {
                ytSessionBlocked = true;
                fallbackToStudioClip(playSessionId);
              }
              return;
            }
            clearTimeout(ytCueTimer);
            isPlaying = false;
            isBuffering = false;
            wantPlayback = false;
            clearInterval(ytProgressTimer);
            updateTrackUI();
          } else if (ev.data === S.ENDED) {
            if (!isCurrentYtVideoEvent()) return;
            clearTimeout(ytCueTimer);
            isPlaying = false;
            isBuffering = false;
            clearInterval(ytProgressTimer);
            const nextIdx = (currentTrack + 1) % TRACKS.length;
            selectTrack(nextIdx, nextIdx !== 0);
          }
        },
        onError: (ev) => {
          if (activeMode !== 'youtube' || ytActiveSid !== playSessionId) {
            if (ev.data === 101 || ev.data === 150) ytIdleErroredId = loadedVideoId;
            if (ev.data === 153 || ev.data === 5) ytSessionBlocked = true;
            return;
          }
          const t = TRACKS[currentTrack];
          if (wantPlayback && (ev.data === 101 || ev.data === 150) && candidateIdx + 1 < t.videoIds.length) {
            candidateIdx++;
            loadedVideoId = currentVideoId();
            ytSawBufferingThisSession = false;
            scheduleYtCueTimer(playSessionId);
            ytPlayer.loadVideoById(loadedVideoId);
            return;
          }
          if ((ev.data === 153 || ev.data === 5) && !ytEverPlayed) {
            ytSessionBlocked = true;
          } else {
            /* Mark only this track failed so other tracks can still play full length */
            t.ytFailed = true;
          }
          if (wantPlayback) fallbackToStudioClip(playSessionId);
        }
      }
    });
    configureYtIframeAttrs();
  }

  window.onYouTubeIframeAPIReady = mountYouTubePlayer;

  function ensureYouTubeApi() {
    if (isFileProtocol) return;
    if (window.YT && window.YT.Player) {
      mountYouTubePlayer();
      return;
    }
    if (ytScriptLoading || ytApiFailed) return;
    ytScriptLoading = true;
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    s.onerror = () => {
      ytApiFailed = true;
      ytScriptLoading = false;
      if (wantPlayback && activeMode === 'youtube') fallbackToStudioClip(playSessionId);
    };
    document.head.appendChild(s);
  }

  /* Quietly pre-load the YouTube API on http/https so clicks don't wait for script download */
  if (!isFileProtocol) {
    const idleLoad = () => { if (!ytSessionBlocked && !ytApiFailed) ensureYouTubeApi(); };
    if (document.readyState === 'complete') {
      setTimeout(idleLoad, 600);
    } else {
      window.addEventListener('load', () => setTimeout(idleLoad, 600), { once: true });
    }
  }

  function playCurrentTrack() {
    const sid = ++playSessionId;
    const t = TRACKS[currentTrack];

    /* 1. User-attached local MP3/M4A file (always immediate & full length) */
    if (t.localUrl) {
      ensureAudioCtx();
      playNativeAudio(t.localUrl, true, sid);
      return;
    }

    /* 2. Direct synchronous studio audio whenever YouTube cannot run in this context */
    if (isFileProtocol || ytApiFailed || ytSessionBlocked || t.ytFailed) {
      ensureAudioCtx();
      playNativeAudio(t.previewUrl, false, sid);
      return;
    }

    /* 3. Unlock audio synchronously inside the click gesture, then attempt hidden YouTube.
          Pass keepYouTube = true so loadVideoById swaps tracks directly without emitting
          a stale PAUSED event from the previous full-length YouTube song. */
    stopAllEngines(false, true);
    activeMode = 'youtube';
    ytActiveSid = sid;
    ytHasPlayedThisSession = false;
    ytSawBufferingThisSession = false;
    candidateIdx = 0;
    wantPlayback = true;
    isBuffering = true;
    isPlaying = false;
    unlockAudioOnGesture();
    timeTotal.textContent = t.durationText;
    setStatus(`cueing ${t.title}...`);
    updateTrackUI();

    scheduleYtCueTimer(sid);

    if (!ytReady || !ytPlayer) {
      ytPendingPlay = true;
      ensureYouTubeApi();
      return;
    }
    if (ytIdleErroredId === currentVideoId() && candidateIdx + 1 < t.videoIds.length) {
      candidateIdx++;
    }
    const vid = currentVideoId();
    try {
      if (loadedVideoId !== vid || ytIdleErroredId === vid) {
        loadedVideoId = vid;
        ytIdleErroredId = null;
        ytPlayer.loadVideoById(vid);
      } else {
        ytPlayer.playVideo();
      }
    } catch (_) {
      ytSessionBlocked = true;
      fallbackToStudioClip(sid);
    }
  }

  function pauseCurrentTrack() {
    playSessionId++;
    stopAllEngines(true);
    updateTrackUI();
  }

  function togglePlayback() {
    if (isPlaying || isBuffering) pauseCurrentTrack();
    else playCurrentTrack();
  }

  function selectTrack(idx, autoPlay) {
    const nextIdx = (idx + TRACKS.length) % TRACKS.length;
    const trackChanged = nextIdx !== currentTrack;
    currentTrack = nextIdx;
    candidateIdx = 0;
    const t = TRACKS[currentTrack];
    if (trackChanged) {
      loadedNativeUrl = null;
      progressFill.style.width = '0%';
      progressBar.setAttribute('aria-valuenow', '0');
      timeElapsed.textContent = '0:00';
      timeTotal.textContent = t.durationText;
    }

    if (autoPlay) {
      playCurrentTrack();
    } else {
      pauseCurrentTrack();
      setStatus(`cued: ${t.title}. Tap the record or press drop needle to listen.`);
    }
    updateTrackUI();
  }

  playToggle.addEventListener('click', togglePlayback);
  vinylPlatter.addEventListener('click', togglePlayback);
  vinylPlatter.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePlayback(); }
  });

  prevTrackBtn.addEventListener('click', () => selectTrack(currentTrack - 1, isPlaying || isBuffering));
  nextTrackBtn.addEventListener('click', () => selectTrack(currentTrack + 1, isPlaying || isBuffering));

  muteToggle.addEventListener('click', () => {
    isMuted = !isMuted;
    muteToggle.setAttribute('aria-pressed', String(isMuted));
    muteToggle.textContent = isMuted ? 'sound: off' : 'sound: on';
    nativeAudio.muted = isMuted;
    if (ytReady && ytPlayer) {
      if (isMuted) ytPlayer.mute();
      else ytPlayer.unMute();
    }
    if (audioCtx && ambMaster && isPlaying && activeMode === 'ambient') {
      ambMaster.gain.setTargetAtTime(isMuted ? 0.0001 : 0.44, audioCtx.currentTime, 0.1);
    }
  });

  /* Subtle local MP3/M4A/WAV loader for guaranteed full offline playback */
  loadFileBtn.addEventListener('click', () => {
    audioFileInput.value = '';
    audioFileInput.click();
  });
  audioFileInput.addEventListener('change', () => {
    const file = audioFileInput.files && audioFileInput.files[0];
    if (!file) return;
    const t = TRACKS[currentTrack];
    if (t.localUrl) URL.revokeObjectURL(t.localUrl);
    t.localUrl = URL.createObjectURL(file);
    loadedNativeUrl = null;
    playNativeAudio(t.localUrl, true);
  });

  /* Clickable hairline seek bar */
  function seekFromRatio(ratio) {
    const clamped = Math.min(1, Math.max(0, ratio));
    progressFill.style.width = `${(clamped * 100).toFixed(2)}%`;
    progressBar.setAttribute('aria-valuenow', String(Math.round(clamped * 100)));

    if (activeMode === 'local' || activeMode === 'preview') {
      const dur = nativeAudio.duration || 30;
      if (Number.isFinite(dur) && dur > 0) {
        nativeAudio.currentTime = clamped * dur;
        timeElapsed.textContent = fmtTime(nativeAudio.currentTime);
      }
      return;
    }
    if (activeMode === 'youtube' && ytReady && ytPlayer && typeof ytPlayer.seekTo === 'function') {
      const dur = ytPlayer.getDuration() || TRACKS[currentTrack].durationSec;
      const target = clamped * dur;
      timeElapsed.textContent = fmtTime(target);
      ytPlayer.seekTo(target, true);
    }
  }

  progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    seekFromRatio((e.clientX - rect.left) / rect.width);
  });
  progressBar.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 5 : -5;
    if (activeMode === 'local' || activeMode === 'preview') {
      const dur = nativeAudio.duration || 30;
      seekFromRatio((nativeAudio.currentTime + delta) / dur);
    } else if (activeMode === 'youtube' && ytReady && ytPlayer && ytPlayer.getCurrentTime) {
      const dur = ytPlayer.getDuration() || TRACKS[currentTrack].durationSec;
      seekFromRatio((ytPlayer.getCurrentTime() + delta) / dur);
    }
  });

  trackEls.forEach((el) => {
    const idx = Number(el.dataset.index);
    el.addEventListener('click', (e) => {
      if (e.target && e.target.closest('a')) return;
      if (idx === currentTrack && (isPlaying || isBuffering)) {
        pauseCurrentTrack();
      } else {
        selectTrack(idx, true);
      }
    });
    el.addEventListener('keydown', (e) => {
      if (e.target && e.target.closest('a')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });

  updateTrackUI();

  /* ---------------------------------------------------------------
     7. Quiet Birthday Candle Ritual + Pressed Autumn Leaf Drift
     --------------------------------------------------------------- */
  const candleStage = document.getElementById('candleStage');
  const wishBtn = document.getElementById('wishBtn');
  const wishMain = document.getElementById('wishMain');
  const wishSub = document.getElementById('wishSub');
  const leafCanvas = document.getElementById('leafCanvas');
  const lctx = leafCanvas.getContext('2d');
  let candleOut = false;
  let leafAnimId = null;

  function launchAutumnLeaves() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    leafCanvas.width = W * dpr;
    leafCanvas.height = H * dpr;
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    /* Muted archival autumn pigments matching Shiv's painting */
    const palette = ['#703923', '#A28B65', '#B98C56', '#737768', '#CBB692', '#8B4A2D'];
    const leaves = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random() * W,
      y: -20 - Math.random() * H * 0.45,
      vx: (Math.random() - 0.5) * 0.65,
      vy: 0.9 + Math.random() * 1.15,
      size: i % 3 === 0 ? 3.5 + Math.random() * 2.5 : 8 + Math.random() * 7,
      isEmber: i % 3 === 0,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.015 + Math.random() * 0.018,
      color: palette[i % palette.length],
      alpha: 0.72 + Math.random() * 0.22
    }));

    const start = performance.now();
    const duration = 5600;
    cancelAnimationFrame(leafAnimId);

    function tick(now) {
      const t = (now - start) / duration;
      lctx.clearRect(0, 0, W, H);
      if (t >= 1) return;

      const fadeOut = t > 0.72 ? 1 - (t - 0.72) / 0.28 : 1;

      leaves.forEach((p) => {
        p.sway += p.swaySpeed;
        p.x += p.vx + Math.sin(p.sway) * 0.65;
        p.y += p.vy;
        p.rot += p.vrot;

        lctx.save();
        lctx.translate(p.x, p.y);
        lctx.rotate(p.rot);
        lctx.globalAlpha = p.alpha * fadeOut;
        lctx.fillStyle = p.color;

        if (p.isEmber) {
          /* Tiny muted gilt paper fleck */
          lctx.beginPath();
          lctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
          lctx.fill();
        } else {
          /* Slender willow leaf silhouette */
          lctx.beginPath();
          lctx.moveTo(-p.size, 0);
          lctx.quadraticCurveTo(0, -p.size * 0.42, p.size, 0);
          lctx.quadraticCurveTo(0, p.size * 0.42, -p.size, 0);
          lctx.fill();
        }
        lctx.restore();
      });

      leafAnimId = requestAnimationFrame(tick);
    }
    leafAnimId = requestAnimationFrame(tick);
  }

  function toggleCandle() {
    if (!candleOut) {
      candleOut = true;
      candleStage.classList.add('is-blowing');
      playClosingChord();
      setTimeout(() => {
        candleStage.classList.remove('is-blowing');
        candleStage.classList.add('is-out');
        candleStage.setAttribute('aria-label', 'Relight the birthday candle');
        wishMain.textContent = 'wish kept. happy birthday, gauri.';
        wishSub.textContent = 'may you get all the things you deserve.';
        wishBtn.textContent = 'relight the candle';
        launchAutumnLeaves();
      }, 320);
    } else {
      candleOut = false;
      cancelAnimationFrame(leafAnimId);
      lctx.clearRect(0, 0, leafCanvas.width, leafCanvas.height);
      candleStage.classList.remove('is-out', 'is-blowing');
      candleStage.setAttribute('aria-label', 'Blow out the birthday candle');
      wishMain.textContent = 'close your eyes, and make a wish.';
      wishSub.textContent = 'for the year waiting ahead of you.';
      wishBtn.textContent = 'blow out the candle';
    }
  }

  wishBtn.addEventListener('click', toggleCandle);
  candleStage.addEventListener('click', toggleCandle);
  candleStage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCandle(); }
  });
})();
