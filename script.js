/* =========================================================
   1. TỪ ĐIỂN SONG NGỮ VIỆT / ANH (i18n)
========================================================= */
const i18n = {
  vi: {
    page_title: "RIO // SYS.09 — Trang Cá Nhân HUD",
    meta_desc: "Trang cá nhân sci-fi HUD chính thức của Rio (@Rioysl). Tham gia nhóm Telegram và kênh TikTok.",
    boot_loading: "ĐANG KHỞI TẠO HỆ THỐNG...",
    boot_enter: "CHẠM ĐỂ VÀO / TAP TO ENTER",
    boot_hint: "Cú chạm đầu tiên sẽ kích hoạt nhạc nền và cảm biến nghiêng 3D (nếu hỗ trợ).",
    poster_alt: "Ảnh xem trước video giới thiệu của Rio",
    tap_to_play: "CHẠM ĐỂ PHÁT",
    stat_views: "LƯỢT XEM",
    stat_projects: "DỰ ÁN",
    stat_uptime: "HOẠT ĐỘNG",
    role: "Admin Cộng Đồng & Kiến Tạo Không Gian Số",
    bio: "Chào mừng tới trạm điều khiển cá nhân của Rio (@Rioysl). Tập trung vào cộng đồng chất lượng, giao diện tương tác mượt và các dự án sáng tạo trên nền tảng số.",
    skills_title: "KỸ NĂNG // MODULES",
    projects_tag: "ARCHIVE // 03 DỰ ÁN NỔI BẬT",
    p1_title: "Rio Telegram Hub",
    p1_desc: "Nhóm kết nối trực tiếp, cập nhật thông tin nhanh và tài nguyên chọn lọc.",
    p2_title: "Visual Motion Lab",
    p2_desc: "Kho video ngắn, intro 3D và ý tưởng thiết kế đăng tải trên TikTok.",
    p3_title: "Cyber HUD Portfolio",
    p3_desc: "Giao diện web sci-fi thuần CSS/JS hỗ trợ 2 bản video, cảm biến nghiêng và âm thanh.",
    cta_telegram: "Tham gia nhóm Telegram",
    cta_tiktok: "Kênh TikTok",
    btn_copy: "Sao chép link",
    btn_share: "Chia sẻ",
    btn_qr: "Mã QR",
    term_hint: 'Gõ "help" để xem lệnh',
    term_placeholder: "help, about, skills, telegram, tiktok, lang, theme...",
    footer_copy: "© 2026 RIO (@Rioysl) // HỆ THỐNG ĐANG HOẠT ĐỘNG",
    audio_vol: "ÂM LƯỢNG",
    audio_toggle: "Bật / Tắt âm",
    qr_title: "QR // TRUY CẬP NHANH",
    qr_note: "Quét bằng camera để mở trực tiếp trang này.",
    aria_theme: "Đổi bảng màu giao diện",
    aria_vid_play: "Phát hoặc tạm dừng video",
    aria_vid_mute: "Bật hoặc tắt tiếng video",
    toast_copied: "Đã sao chép liên kết trang.",
    toast_theme: "Đã chuyển theme: ",
    toast_tilt_on: "Đã bật cảm biến nghiêng (Tilt).",
    toast_tilt_off: "Đã tắt cảm biến nghiêng.",
    toast_easter: "CHẾ ĐỘ ẨN: OVERDRIVE ĐÃ KÍCH HOẠT!",
    toast_audio_missing: "Chưa có file assets/bgm.mp3 — âm UI vẫn hoạt động.",
    term_welcome: "HỆ THỐNG RIO//09 SẴN SÀNG. Gõ 'help' để xem danh sách lệnh.",
    term_help: "Lệnh hỗ trợ: help, about, skills, telegram, tiktok, lang, theme, clear",
    term_about: "RIO (@Rioysl) — Admin cộng đồng & xây dựng giao diện web tương tác.",
    term_skills: "Kỹ năng: Community Ops, Telegram Bots, UI/UX Sci-Fi, HTML/CSS/JS, Motion, Web Audio.",
    term_unknown: "Không nhận diện được lệnh. Gõ 'help' để xem hướng dẫn.",
    term_open_tg: "Đang mở liên kết nhóm Telegram...",
    term_open_tt: "Đang mở kênh TikTok...",
    term_lang_switched: "Đã đổi ngôn ngữ sang Tiếng Việt.",
    term_theme_switched: "Đã chuyển sang bảng màu: "
  },
  en: {
    page_title: "RIO // SYS.09 — Official Sci-Fi HUD",
    meta_desc: "Official 90s sci-fi terminal portfolio of Rio (@Rioysl). Join the Telegram group and TikTok channel.",
    boot_loading: "INITIALIZING CORE SYSTEMS...",
    boot_enter: "TAP TO ENTER // ACCESS HUD",
    boot_hint: "First tap unlocks background audio and 3D tilt sensors (where supported).",
    poster_alt: "Rio visual showcase poster",
    tap_to_play: "TAP TO PLAY",
    stat_views: "VIEWS",
    stat_projects: "PROJECTS",
    stat_uptime: "ACTIVE",
    role: "Community Admin & Interactive Builder",
    bio: "Welcome to Rio's personal terminal (@Rioysl). Focused on curated communities, responsive visual systems, and lightweight interactive web experiences.",
    skills_title: "SKILLS // MODULES",
    projects_tag: "ARCHIVE // 03 FEATURED PROJECTS",
    p1_title: "Rio Telegram Hub",
    p1_desc: "Direct community group for updates, curated drops, and fast communication.",
    p2_title: "Visual Motion Lab",
    p2_desc: "Short-form motion design, 3D intros, and visual concepts published on TikTok.",
    p3_title: "Cyber HUD Portfolio",
    p3_desc: "Zero-dependency sci-fi web interface with dual-orientation video, tilt parallax, and Web Audio.",
    cta_telegram: "Join Telegram Group",
    cta_tiktok: "TikTok Channel",
    btn_copy: "Copy Link",
    btn_share: "Share",
    btn_qr: "QR Code",
    term_hint: 'Type "help" for commands',
    term_placeholder: "help, about, skills, telegram, tiktok, lang, theme...",
    footer_copy: "© 2026 RIO (@Rioysl) // ALL SYSTEMS OPERATIONAL",
    audio_vol: "VOLUME",
    audio_toggle: "Toggle Audio",
    qr_title: "QR // QUICK ACCESS",
    qr_note: "Scan with your camera to open this page directly.",
    aria_theme: "Cycle color theme",
    aria_vid_play: "Play or pause video",
    aria_vid_mute: "Mute or unmute video",
    toast_copied: "Page link copied to clipboard.",
    toast_theme: "Theme switched: ",
    toast_tilt_on: "3D Tilt parallax enabled.",
    toast_tilt_off: "3D Tilt parallax disabled.",
    toast_easter: "HIDDEN MODE: OVERDRIVE UNLOCKED!",
    toast_audio_missing: "assets/bgm.mp3 not found — UI sound effects remain active.",
    term_welcome: "RIO//09 TERMINAL READY. Type 'help' for available commands.",
    term_help: "Commands: help, about, skills, telegram, tiktok, lang, theme, clear",
    term_about: "RIO (@Rioysl) — Community Admin & Creative Web Interface Builder.",
    term_skills: "Skills: Community Ops, Telegram Bots, UI/UX Sci-Fi, HTML/CSS/JS, Motion, Web Audio.",
    term_unknown: "Unknown command. Type 'help' for command list.",
    term_open_tg: "Opening Telegram group link...",
    term_open_tt: "Opening TikTok channel...",
    term_lang_switched: "Language switched to English.",
    term_theme_switched: "Switched color theme to: "
  }
};

/* =========================================================
   2. CẤU HÌNH CỐT LÕI
========================================================= */
const CONFIG = {
  telegramUrl: "https://t.me/+AkHzMcYfN2VhYTVl",
  tiktokUrl: "https://www.tiktok.com/@vevewhefsxw_alo?_r=1&_t=ZS-9CKgkCYcv0q",
  baseViews: 8203,
  counterNamespace: "rio-profile-rioysl",
  counterKey: "unique-ip-views",
  videos: {
    portrait: {
      src: "assets/hero-portrait.mp4",
      poster: "assets/poster-portrait.jpg",
      ratioLabel: "9:16"
    },
    landscape: {
      src: "assets/hero-landscape.mp4",
      poster: "assets/poster-landscape.jpg",
      ratioLabel: "16:9"
    }
  }
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mqPortrait = window.matchMedia("(orientation: portrait)");

/* =========================================================
   3. TIỆN ÍCH PHẢN HỒI: TOAST, RIPPLE, RUNG (ANDROID/iOS), WEB AUDIO SFX
========================================================= */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
}

let audioCtx = null;
let soundEnabled = localStorage.getItem("rio_hud_sound") !== "off";
let bgmVolume = Number(localStorage.getItem("rio_hud_vol") ?? 0.35);
let bgmWasPlayingBeforeHide = false;

function ensureAudioContext() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

function playSfx(type = "blip") {
  if (!soundEnabled || prefersReducedMotion) return;
  ensureAudioContext();
  if (!audioCtx) return;

  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    if (type === "whoosh") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } else {
      osc.type = "square";
      osc.frequency.setValueAtTime(760, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.045);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    }
  } catch {
    // Bỏ qua nếu thiết bị chặn audio
  }
}

function triggerButtonFeedback(el, event) {
  playSfx("blip");

  // Android hỗ trợ rung vật lý; iOS thay bằng CSS shake + chớp viền
  if ("vibrate" in navigator) {
    try { navigator.vibrate(14); } catch {}
  }

  if (el && !prefersReducedMotion) {
    el.classList.remove("haptic-shake");
    void el.offsetWidth;
    el.classList.add("haptic-shake");
    setTimeout(() => el.classList.remove("haptic-shake"), 220);

    // Ripple effect
    if (event && typeof event.clientX === "number") {
      const rect = el.getBoundingClientRect();
      const wave = document.createElement("span");
      wave.className = "ripple-wave";
      const size = Math.max(rect.width, rect.height) * 0.5;
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${event.clientX - rect.left - size / 2}px`;
      wave.style.top = `${event.clientY - rect.top - size / 2}px`;
      el.appendChild(wave);
      setTimeout(() => wave.remove(), 480);
    }
  }
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("button, .cta-btn, .project-card");
  if (btn && btn.id !== "enter-btn") {
    triggerButtonFeedback(btn, e);
  }
});

/* =========================================================
   4. SONG NGỮ VIỆT / ANH + TYPEWRITER BIO
========================================================= */
function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  if (queryLang === "vi" || queryLang === "en") return queryLang;
  const saved = localStorage.getItem("rio_hud_lang");
  if (saved === "vi" || saved === "en") return saved;
  return (navigator.language || "").toLowerCase().startsWith("vi") ? "vi" : "en";
}

let currentLang = detectInitialLang();
let typewriterTimer = null;

function runTypewriter(text) {
  const target = document.getElementById("bio-typewriter");
  if (!target) return;
  clearInterval(typewriterTimer);
  if (prefersReducedMotion) {
    target.textContent = text;
    return;
  }
  target.textContent = "";
  let i = 0;
  typewriterTimer = setInterval(() => {
    target.textContent += text.charAt(i);
    i += 1;
    if (i >= text.length) clearInterval(typewriterTimer);
  }, 22);
}

function applyLanguage(lang, triggerEffect = true) {
  currentLang = lang === "en" ? "en" : "vi";
  localStorage.setItem("rio_hud_lang", currentLang);
  const dict = i18n[currentLang];

  document.documentElement.lang = currentLang;
  document.title = dict.page_title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.meta_desc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
      if (el.hasAttribute("data-text")) el.setAttribute("data-text", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.textContent = currentLang === "vi" ? "VI | en" : "vi | EN";

  if (triggerEffect && !prefersReducedMotion) {
    document.body.classList.add("is-rgb-glitch");
    setTimeout(() => document.body.classList.remove("is-rgb-glitch"), 180);
    playSfx("whoosh");
  }

  runTypewriter(dict.bio);
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  applyLanguage(currentLang === "vi" ? "en" : "vi", true);
});

/* =========================================================
   5. THEME MÀU (MINT / RED / BLUE + EASTER EGG OVERDRIVE)
========================================================= */
const THEMES = ["mint", "red", "blue"];
const THEME_META_COLORS = {
  mint: "#040706",
  red: "#080405",
  blue: "#04060b",
  overdrive: "#090603"
};

let currentTheme = localStorage.getItem("rio_hud_theme") || "mint";
if (!THEMES.includes(currentTheme) && currentTheme !== "overdrive") {
  currentTheme = "mint";
}

function applyTheme(themeName, notify = false) {
  currentTheme = themeName;
  document.documentElement.setAttribute("data-theme", themeName);
  localStorage.setItem("rio_hud_theme", themeName);

  const label = document.getElementById("theme-label");
  if (label) label.textContent = themeName.toUpperCase();

  const metaTheme = document.getElementById("meta-theme-color");
  if (metaTheme) metaTheme.setAttribute("content", THEME_META_COLORS[themeName] || "#040706");

  if (notify) {
    playSfx("whoosh");
    showToast(i18n[currentLang].toast_theme + themeName.toUpperCase());
  }
}

applyTheme(currentTheme, false);

document.getElementById("theme-cycle").addEventListener("click", () => {
  const idx = THEMES.indexOf(currentTheme);
  const next = THEMES[(idx + 1) % THEMES.length];
  applyTheme(next, true);
});

// Easter Egg: chạm logo 5 lần mở chế độ màu ẩn
let logoTaps = 0;
let logoTapReset = null;
document.getElementById("logo-trigger").addEventListener("click", () => {
  logoTaps += 1;
  clearTimeout(logoTapReset);
  logoTapReset = setTimeout(() => { logoTaps = 0; }, 1600);

  if (logoTaps >= 5) {
    logoTaps = 0;
    applyTheme("overdrive", false);
    playSfx("whoosh");
    showToast(i18n[currentLang].toast_easter);
  }
});

/* =========================================================
   6. VIDEO HAI BẢN (PORTRAIT 9:16 / LANDSCAPE 16:9) + XOAY MÀN HÌNH
========================================================= */
const heroVideo = document.getElementById("hero-video");
const heroPosterMask = document.getElementById("hero-poster-mask");
const videoFrame = document.querySelector(".video-frame");
const videoFallbackBtn = document.getElementById("video-fallback-btn");
const videoPlayBtn = document.getElementById("video-play-btn");
const videoPlayLabel = document.getElementById("video-play-label");
const videoMuteBtn = document.getElementById("video-mute-btn");
const videoMuteLabel = document.getElementById("video-mute-label");
const orientBadge = document.getElementById("orient-badge");
const ratioLabel = document.getElementById("video-ratio-label");

let activeOrientation = null;
let videoSwitchTimer = null;

function supportsH264() {
  return Boolean(
    heroVideo &&
    typeof heroVideo.canPlayType === "function" &&
    heroVideo.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"') !== ""
  );
}

function getOrientationMode() {
  return mqPortrait.matches ? "portrait" : "landscape";
}

function syncVideoButtons() {
  if (videoPlayLabel) videoPlayLabel.textContent = heroVideo.paused ? "PLAY" : "PAUSE";
  if (videoMuteLabel) videoMuteLabel.textContent = heroVideo.muted ? "MUTED" : "SOUND";
}

function loadVideoForOrientation(mode, isRotation = false) {
  if (activeOrientation === mode) return;
  activeOrientation = mode;

  const spec = CONFIG.videos[mode];
  if (orientBadge) orientBadge.textContent = mode.toUpperCase();
  if (ratioLabel) ratioLabel.textContent = spec.ratioLabel;

  // Hiện poster che + hiệu ứng glitch ngắn để chuyển không nhảy giật
  heroPosterMask.src = spec.poster;
  heroPosterMask.classList.add("is-visible");
  videoFallbackBtn.classList.add("is-hidden");

  if (isRotation && !prefersReducedMotion) {
    videoFrame.classList.remove("is-glitching");
    void videoFrame.offsetWidth;
    videoFrame.classList.add("is-glitching");
    playSfx("whoosh");
  }

  if (!supportsH264()) {
    videoFallbackBtn.classList.remove("is-hidden");
    return;
  }

  heroVideo.pause();
  heroVideo.poster = spec.poster;
  heroVideo.src = spec.src;
  heroVideo.load();

  clearTimeout(videoSwitchTimer);
  const revealVideo = () => {
    const playPromise = heroVideo.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          heroPosterMask.classList.remove("is-visible");
          videoFallbackBtn.classList.add("is-hidden");
          syncVideoButtons();
        })
        .catch(() => {
          // Chế độ tiết kiệm pin iPhone hoặc chặn autoplay -> hiện nút chạm để phát
          heroPosterMask.classList.add("is-visible");
          videoFallbackBtn.classList.remove("is-hidden");
          syncVideoButtons();
        });
    }
  };

  heroVideo.addEventListener("canplay", revealVideo, { once: true });
  videoSwitchTimer = setTimeout(() => {
    if (heroVideo.readyState < 2) {
      videoFallbackBtn.classList.remove("is-hidden");
    }
  }, 3500);
}

heroVideo.addEventListener("error", () => {
  heroPosterMask.classList.add("is-visible");
  videoFallbackBtn.classList.remove("is-hidden");
  syncVideoButtons();
});

videoFallbackBtn.addEventListener("click", () => {
  heroVideo.play()
    .then(() => {
      heroPosterMask.classList.remove("is-visible");
      videoFallbackBtn.classList.add("is-hidden");
      syncVideoButtons();
    })
    .catch(() => {
      showToast("Hãy đặt file assets/hero-portrait.mp4 và hero-landscape.mp4");
    });
});

videoPlayBtn.addEventListener("click", () => {
  if (heroVideo.paused) {
    heroVideo.play().then(() => {
      heroPosterMask.classList.remove("is-visible");
      videoFallbackBtn.classList.add("is-hidden");
      syncVideoButtons();
    }).catch(() => {});
  } else {
    heroVideo.pause();
    syncVideoButtons();
  }
});

// Video mặc định tắt tiếng; khi bật tiếng video -> tự giảm nhạc nền (ducking)
videoMuteBtn.addEventListener("click", () => {
  heroVideo.muted = !heroVideo.muted;
  syncVideoButtons();
  updateBgmDucking();
});

function handleOrientationShift() {
  const mode = getOrientationMode();
  loadVideoForOrientation(mode, true);
  recalibrateTilt();
}

if (typeof mqPortrait.addEventListener === "function") {
  mqPortrait.addEventListener("change", handleOrientationShift);
} else if (typeof mqPortrait.addListener === "function") {
  mqPortrait.addListener(handleOrientationShift);
}
window.addEventListener("orientationchange", () => setTimeout(handleOrientationShift, 150));
window.addEventListener("resize", () => {
  const mode = getOrientationMode();
  if (mode !== activeOrientation) loadVideoForOrientation(mode, true);
});

/* =========================================================
   7. NHẠC NỀN + DUCKING + TỰ DỪNG KHI ẨN TAB
========================================================= */
const bgm = document.getElementById("bgm");
const audioFab = document.getElementById("audio-fab");
const audioMenu = document.getElementById("audio-menu");
const eqBars = document.getElementById("eq-bars");
const volumeSlider = document.getElementById("volume-slider");
const volumeVal = document.getElementById("volume-val");
const audioMuteBtn = document.getElementById("audio-mute-btn");

bgm.volume = bgmVolume;
volumeSlider.value = String(Math.round(bgmVolume * 100));
volumeVal.textContent = `${Math.round(bgmVolume * 100)}%`;

function updateBgmDucking() {
  if (!bgm) return;
  const targetVol = !heroVideo.muted ? Math.min(0.08, bgmVolume * 0.25) : bgmVolume;
  bgm.volume = Math.max(0, Math.min(1, targetVol));
}

function updateAudioUi() {
  const playing = soundEnabled && !bgm.paused;
  eqBars.classList.toggle("is-playing", playing);
  document.getElementById("audio-state-label").textContent = soundEnabled ? "BGM" : "OFF";
}

function startBgm() {
  if (!soundEnabled) {
    updateAudioUi();
    return;
  }
  updateBgmDucking();
  bgm.play()
    .then(updateAudioUi)
    .catch(() => {
      updateAudioUi();
    });
}

function setSoundEnabled(enabled) {
  soundEnabled = enabled;
  localStorage.setItem("rio_hud_sound", enabled ? "on" : "off");
  if (enabled) {
    ensureAudioContext();
    bgm.play().then(updateAudioUi).catch(() => {
      showToast(i18n[currentLang].toast_audio_missing);
      updateAudioUi();
    });
  } else {
    bgm.pause();
    updateAudioUi();
  }
}

audioFab.addEventListener("click", (e) => {
  e.stopPropagation();
  const hidden = audioMenu.classList.toggle("is-hidden");
  audioFab.setAttribute("aria-expanded", String(!hidden));
});

document.addEventListener("click", (e) => {
  if (!e.target.closest("#audio-dock")) {
    audioMenu.classList.add("is-hidden");
    audioFab.setAttribute("aria-expanded", "false");
  }
});

volumeSlider.addEventListener("input", () => {
  bgmVolume = Number(volumeSlider.value) / 100;
  volumeVal.textContent = `${volumeSlider.value}%`;
  localStorage.setItem("rio_hud_vol", String(bgmVolume));
  updateBgmDucking();
});

audioMuteBtn.addEventListener("click", () => {
  setSoundEnabled(!soundEnabled);
});

// Tự dừng khi chuyển tab / thu nhỏ app, phát lại khi quay lại
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    bgmWasPlayingBeforeHide = !bgm.paused;
    bgm.pause();
    updateAudioUi();
  } else if (bgmWasPlayingBeforeHide && soundEnabled) {
    bgm.play().then(updateAudioUi).catch(() => {});
  }
});

window.addEventListener("pagehide", () => {
  bgmWasPlayingBeforeHide = !bgm.paused;
  bgm.pause();
});

/* =========================================================
   8. HIỆU ỨNG NGHIÊNG PARALLAX 3D (TILT SENSOR + POINTER FALLBACK)
========================================================= */
const tiltToggleBtn = document.getElementById("tilt-toggle");
const tiltStateLabel = document.getElementById("tilt-state");
const depthLayers = Array.from(document.querySelectorAll("[data-depth]"));

let tiltEnabled = !prefersReducedMotion && localStorage.getItem("rio_hud_tilt") !== "off";
let sensorActive = false;
let zeroBeta = null;
let zeroGamma = null;
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

function updateTiltUi() {
  tiltStateLabel.textContent = tiltEnabled ? "ON" : "OFF";
  tiltToggleBtn.setAttribute("aria-pressed", String(tiltEnabled));
  if (!tiltEnabled) {
    targetX = 0;
    targetY = 0;
  }
}
updateTiltUi();

function recalibrateTilt() {
  zeroBeta = null;
  zeroGamma = null;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function onDeviceOrientation(e) {
  if (!tiltEnabled || e.beta === null || e.gamma === null) return;
  sensorActive = true;

  if (zeroBeta === null || zeroGamma === null) {
    zeroBeta = e.beta;
    zeroGamma = e.gamma;
  }

  let dBeta = e.beta - zeroBeta;
  let dGamma = e.gamma - zeroGamma;

  // Hoán đổi trục beta/gamma khi xoay ngang
  const angle = (screen.orientation && typeof screen.orientation.angle === "number")
    ? screen.orientation.angle
    : (typeof window.orientation === "number" ? window.orientation : 0);

  let rx = dGamma;
  let ry = dBeta;
  if (angle === 90) {
    rx = dBeta;
    ry = -dGamma;
  } else if (angle === -90 || angle === 270) {
    rx = -dBeta;
    ry = dGamma;
  }

  targetX = clamp(rx, -15, 15) / 15;
  targetY = clamp(ry, -15, 15) / 15;
}

function enableOrientationListener() {
  if ("DeviceOrientationEvent" in window) {
    window.addEventListener("deviceorientation", onDeviceOrientation, true);
  }
}

// Dự phòng bằng chuột / kéo ngón tay khi không có cảm biến hoặc trên máy tính
window.addEventListener("pointermove", (e) => {
  if (!tiltEnabled || sensorActive) return;
  const nx = (e.clientX / window.innerWidth) * 2 - 1;
  const ny = (e.clientY / window.innerHeight) * 2 - 1;
  targetX = clamp(nx, -1, 1);
  targetY = clamp(ny, -1, 1);
}, { passive: true });

tiltToggleBtn.addEventListener("click", () => {
  if (prefersReducedMotion) {
    showToast("Reduced motion active.");
    return;
  }
  tiltEnabled = !tiltEnabled;
  localStorage.setItem("rio_hud_tilt", tiltEnabled ? "on" : "off");
  recalibrateTilt();
  updateTiltUi();
  showToast(tiltEnabled ? i18n[currentLang].toast_tilt_on : i18n[currentLang].toast_tilt_off);
});

function animateParallax() {
  if (!prefersReducedMotion) {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    for (const layer of depthLayers) {
      const depth = parseFloat(layer.dataset.depth || "0.4");
      const tx = (currentX * 12 * depth).toFixed(2);
      const ty = (currentY * 10 * depth).toFixed(2);
      layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    }
  }
  requestAnimationFrame(animateParallax);
}
requestAnimationFrame(animateParallax);

/* =========================================================
   9. BOOT SEQUENCE + TAP TO ENTER (MỞ KHÓA NHẠC & CẢM BIẾN iOS)
========================================================= */
const bootScreen = document.getElementById("boot-screen");
const bootLog = document.getElementById("boot-log");
const bootBar = document.getElementById("boot-bar");
const bootPercent = document.getElementById("boot-percent");
const enterBtn = document.getElementById("enter-btn");

const bootLines = [
  "BIOS CHECK ............ OK",
  "MOUNTING RIO//SYS.09 .. OK",
  "SCANLINE ENGINE ....... READY",
  "AUDIO SYNTH & BGM ..... STANDBY",
  "DUAL VIDEO MODULE ..... LINKED",
  "WAITING FOR OPERATOR INPUT..."
];

function startBootSequence() {
  applyLanguage(currentLang, false);
  loadVideoForOrientation(getOrientationMode(), false);

  if (prefersReducedMotion) {
    bootLog.textContent = bootLines.join("\n");
    bootBar.style.width = "100%";
    bootPercent.textContent = "100%";
    enterBtn.disabled = false;
    return;
  }

  let pct = 0;
  let lineIdx = 0;

  const timer = setInterval(() => {
    pct = Math.min(100, pct + Math.floor(Math.random() * 14) + 8);
    bootBar.style.width = `${pct}%`;
    bootPercent.textContent = `${pct}%`;

    const targetLines = Math.min(bootLines.length, Math.ceil((pct / 100) * bootLines.length));
    while (lineIdx < targetLines) {
      bootLog.textContent += (lineIdx > 0 ? "\n" : "") + bootLines[lineIdx];
      lineIdx += 1;
    }

    if (pct >= 100) {
      clearInterval(timer);
      enterBtn.disabled = false;
    }
  }, 145);
}

enterBtn.addEventListener("click", () => {
  // 1. Xin quyền cảm biến nghiêng iOS 13+ ngay trong cú chạm đầu tiên (cần HTTPS)
  if (
    tiltEnabled &&
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    DeviceOrientationEvent.requestPermission()
      .then((state) => {
        if (state === "granted") {
          recalibrateTilt();
          enableOrientationListener();
        }
      })
      .catch(() => {
        // Bị từ chối hoặc chưa phải HTTPS -> tự dùng pointermove fallback
      });
  } else {
    recalibrateTilt();
    enableOrientationListener();
  }

  // 2. Mở khóa Web Audio & BGM
  ensureAudioContext();
  playSfx("whoosh");
  startBgm();

  // 3. Thử phát video nếu bị tạm dừng trước đó
  if (heroVideo.paused) {
    heroVideo.play().then(() => {
      heroPosterMask.classList.remove("is-visible");
      videoFallbackBtn.classList.add("is-hidden");
      syncVideoButtons();
    }).catch(() => {});
  }

  // 4. Ẩn màn hình boot & mở lần lượt các panel
  bootScreen.classList.add("is-done");
  document.body.classList.remove("is-booting");
  initRevealObserver();
  startCounterAnimations();
  runTypewriter(i18n[currentLang].bio);
  printTermLine(i18n[currentLang].term_welcome);
});

startBootSequence();

/* =========================================================
   10. REVEAL KHI CUỘN (IntersectionObserver) & ĐẾM SỐ LIỆU + IP VIEWS 8203
========================================================= */
function initRevealObserver() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("is-in"), i * 75);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  els.forEach((el) => io.observe(el));
}

function animateNumber(el, from, to, duration = 1000) {
  if (!el) return;
  if (prefersReducedMotion) {
    el.textContent = to.toLocaleString("vi-VN");
    return;
  }
  const t0 = performance.now();
  function frame(now) {
    const p = Math.min((now - t0) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(from + (to - from) * eased).toLocaleString("vi-VN");
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

let resolvedViews = CONFIG.baseViews;
let countersStarted = false;

async function fetchIpViews() {
  let ip = "unknown";
  try {
    const r = await fetch("https://api.ipify.org?format=json");
    const d = await r.json();
    ip = d.ip || "unknown";
  } catch {
    ip = "client-fallback";
  }

  const seen = JSON.parse(localStorage.getItem("rio_counted_ips") || "[]");
  const isNew = !seen.includes(ip);
  let extra = Number(localStorage.getItem("rio_cached_views") || 0);

  try {
    const endpoint = isNew
      ? `https://api.counterapi.dev/v1/${CONFIG.counterNamespace}/${CONFIG.counterKey}/up`
      : `https://api.counterapi.dev/v1/${CONFIG.counterNamespace}/${CONFIG.counterKey}`;
    const res = await fetch(endpoint);
    if (res.ok) {
      const json = await res.json();
      if (typeof json.count === "number") extra = json.count;
      if (isNew) {
        seen.push(ip);
        localStorage.setItem("rio_counted_ips", JSON.stringify(seen));
      }
      localStorage.setItem("rio_cached_views", String(extra));
    }
  } catch {
    if (isNew) {
      extra += 1;
      seen.push(ip);
      localStorage.setItem("rio_counted_ips", JSON.stringify(seen));
      localStorage.setItem("rio_cached_views", String(extra));
    }
  }

  resolvedViews = CONFIG.baseViews + extra;
  if (countersStarted) {
    animateNumber(document.getElementById("view-count"), CONFIG.baseViews, resolvedViews, 900);
  }
}
fetchIpViews();

function startCounterAnimations() {
  countersStarted = true;
  animateNumber(document.getElementById("view-count"), CONFIG.baseViews, resolvedViews, 1000);
  document.querySelectorAll("[data-count-target]").forEach((el) => {
    const target = Number(el.getAttribute("data-count-target") || 0);
    animateNumber(el, 0, target, 900);
  });
}

/* =========================================================
   11. ĐỒNG HỒ ĐỊA PHƯƠNG & DÒNG LOG CHẠY GIẢ LẬP
========================================================= */
function updateClocks() {
  const now = new Date();
  const str = now.toLocaleTimeString("en-GB", { hour12: false });
  const hClock = document.getElementById("live-clock-header");
  const fClock = document.getElementById("footer-clock");
  if (hClock) hClock.textContent = str;
  if (fClock) fClock.textContent = `SYS.TIME ${str}`;
}
updateClocks();
setInterval(updateClocks, 1000);

const simLogs = [
  "[NET] LINK @RIOYSL VERIFIED // LATENCY 14ms",
  "[HUD] RENDERING 60FPS // TRANSFORM-ONLY PIPELINE",
  "[SEC] TELEGRAM CHANNEL ENCRYPTED // READY",
  "[MEM] SENSOR CALIBRATION NOMINAL // ZERO-DRIFT",
  "[SYS] WAITING FOR COMMAND INPUT..."
];
let simLogIdx = 0;
setInterval(() => {
  const feed = document.getElementById("sys-log-feed");
  if (!feed) return;
  simLogIdx = (simLogIdx + 1) % simLogs.length;
  feed.textContent = simLogs[simLogIdx];
}, 3200);

/* =========================================================
   12. COPY LINK, WEB SHARE API & MÃ QR
========================================================= */
document.getElementById("copy-link-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast(i18n[currentLang].toast_copied);
  } catch {
    showToast(window.location.href);
  }
});

document.getElementById("share-btn").addEventListener("click", async () => {
  const url = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, text: i18n[currentLang].meta_desc, url });
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast(i18n[currentLang].toast_copied);
  } catch {
    showToast(url);
  }
});

const qrModal = document.getElementById("qr-modal");
const qrImg = document.getElementById("qr-img");
const qrUrlText = document.getElementById("qr-url-text");

document.getElementById("qr-btn").addEventListener("click", () => {
  const url = window.location.href;
  qrUrlText.textContent = url;
  qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&bgcolor=040706&color=7effd4&margin=6&data=${encodeURIComponent(url)}`;
  qrModal.classList.remove("is-hidden");
});

function closeQrModal() {
  qrModal.classList.add("is-hidden");
}
document.getElementById("qr-close").addEventListener("click", closeQrModal);
qrModal.addEventListener("click", (e) => {
  if (e.target === qrModal) closeQrModal();
});

/* =========================================================
   13. TERMINAL MINI (help, about, skills, telegram, tiktok, lang, theme)
========================================================= */
const termOutput = document.getElementById("term-output");
const termForm = document.getElementById("term-form");
const termInput = document.getElementById("term-input");

function printTermLine(text, cls = "") {
  const line = document.createElement("div");
  line.className = `term-line ${cls}`.trim();
  line.textContent = text;
  termOutput.appendChild(line);
  termOutput.scrollTop = termOutput.scrollHeight;
}

// Đảm bảo bàn phím ảo trên điện thoại không che ô nhập lệnh
termInput.addEventListener("focus", () => {
  setTimeout(() => {
    termForm.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 280);
});

termForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = termInput.value.trim();
  if (!raw) return;
  termInput.value = "";

  const cmd = raw.toLowerCase();
  const dict = i18n[currentLang];
  printTermLine(`> ${raw}`, "is-cmd");

  if (cmd === "help") {
    printTermLine(dict.term_help);
  } else if (cmd === "about") {
    printTermLine(dict.term_about);
  } else if (cmd === "skills") {
    printTermLine(dict.term_skills);
  } else if (cmd === "telegram") {
    printTermLine(dict.term_open_tg);
    window.open(CONFIG.telegramUrl, "_blank", "noopener,noreferrer");
  } else if (cmd === "tiktok") {
    printTermLine(dict.term_open_tt);
    window.open(CONFIG.tiktokUrl, "_blank", "noopener,noreferrer");
  } else if (cmd === "lang") {
    applyLanguage(currentLang === "vi" ? "en" : "vi", true);
    printTermLine(i18n[currentLang].term_lang_switched);
  } else if (cmd === "theme") {
    const idx = THEMES.indexOf(currentTheme);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next, false);
    printTermLine(dict.term_theme_switched + next.toUpperCase());
  } else if (cmd === "clear") {
    termOutput.innerHTML = "";
  } else {
    printTermLine(dict.term_unknown, "is-err");
  }
});
