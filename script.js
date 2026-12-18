/* =========================================================
   1. CẤU HÌNH NHANH
========================================================= */
const CONFIG = {
  handle: "@Rioysl",
  driveImageId: "1Zs2eR28v1IDJj8Kw4o53a9gPk97prnTp",
  baseViews: 8203,
  counterNamespace: "rio-profile-rioysl",
  counterKey: "unique-ip-views",
  media: {
    portrait: {
      video: "assets/hero-portrait.mp4",
      poster: "assets/poster-portrait.jpg",
      label: "Khung dọc"
    },
    landscape: {
      video: "assets/hero-landscape.mp4",
      poster: "assets/poster-landscape.jpg",
      label: "Khung ngang"
    }
  }
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mqPortrait = window.matchMedia("(orientation: portrait)");

/* =========================================================
   2. CHUYỂN ĐỔI SÁNG (GIẤY KEM) / TỐI (TẠP CHÍ TỐI)
========================================================= */
const themeBtn = document.getElementById("theme-btn");
const themeLabel = document.getElementById("theme-label");
const themeIcon = document.getElementById("theme-icon");
const metaTheme = document.getElementById("meta-theme");

function getInitialTheme() {
  const saved = localStorage.getItem("rio_editorial_theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

let currentTheme = getInitialTheme();

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("rio_editorial_theme", theme);

  if (theme === "light") {
    themeLabel.textContent = "Đêm ấm";
    metaTheme.setAttribute("content", "#F5F2EB");
    themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
  } else {
    themeLabel.textContent = "Giấy sáng";
    metaTheme.setAttribute("content", "#10100E");
    themeIcon.innerHTML = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>';
  }
}

applyTheme(currentTheme);
themeBtn.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

/* =========================================================
   3. CHUYỂN CẢNH MÀN HÌNH DỌC / NGANG + VIDEO 2 BẢN
========================================================= */
const pageShell = document.getElementById("page-shell");
const heroVideo = document.getElementById("hero-video");
const heroPoster = document.getElementById("hero-poster");
const orientText = document.getElementById("orient-text");
const playFallbackBtn = document.getElementById("video-play-fallback");
const vidToggleBtn = document.getElementById("vid-toggle-btn");
const vidMuteBtn = document.getElementById("vid-mute-btn");

const fallbackDriveUrl = `https://lh3.googleusercontent.com/d/${CONFIG.driveImageId}=s800`;
let currentOrientation = null;
let shiftTimer = null;

// Dự phòng nếu chưa up file poster riêng -> tự lấy ảnh Google Drive
heroPoster.onerror = () => {
  if (!heroPoster.dataset.fallbackUsed) {
    heroPoster.dataset.fallbackUsed = "1";
    heroPoster.src = fallbackDriveUrl;
  }
};

function syncVideoControls() {
  vidToggleBtn.textContent = heroVideo.paused ? "Phát tiếp" : "Tạm dừng";
  vidMuteBtn.textContent = heroVideo.muted ? "Bật tiếng" : "Tắt tiếng";
}

function loadOrientationMedia(mode, animateShift = false) {
  if (currentOrientation === mode) return;
  currentOrientation = mode;

  const spec = CONFIG.media[mode];
  orientText.textContent = spec.label;

  if (animateShift && !reducedMotion) {
    pageShell.classList.add("is-shifting");
    clearTimeout(shiftTimer);
    shiftTimer = setTimeout(() => pageShell.classList.remove("is-shifting"), 340);
  }

  delete heroPoster.dataset.fallbackUsed;
  heroPoster.classList.remove("is-hidden");
  heroPoster.src = spec.poster;
  playFallbackBtn.hidden = true;

  heroVideo.pause();
  heroVideo.oncanplay = () => {
    heroVideo.oncanplay = null;
    vidToggleBtn.hidden = false;
    vidMuteBtn.hidden = false;
    const p = heroVideo.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        heroPoster.classList.add("is-hidden");
        playFallbackBtn.hidden = true;
        syncVideoControls();
      }).catch(() => {
        playFallbackBtn.hidden = false;
        syncVideoControls();
      });
    }
  };

  heroVideo.onerror = () => {
    vidToggleBtn.hidden = true;
    vidMuteBtn.hidden = true;
    playFallbackBtn.hidden = true;
    heroPoster.classList.remove("is-hidden");
  };

  heroVideo.src = spec.video;
  heroVideo.load();
}

function checkOrientation(animate = true) {
  const mode = mqPortrait.matches ? "portrait" : "landscape";
  loadOrientationMedia(mode, animate);
}

checkOrientation(false);
if (typeof mqPortrait.addEventListener === "function") {
  mqPortrait.addEventListener("change", () => checkOrientation(true));
}
window.addEventListener("orientationchange", () => setTimeout(() => checkOrientation(true), 140));
window.addEventListener("resize", () => checkOrientation(true));

playFallbackBtn.addEventListener("click", () => {
  heroVideo.play().then(() => {
    heroPoster.classList.add("is-hidden");
    playFallbackBtn.hidden = true;
    syncVideoControls();
  }).catch(() => {});
});

vidToggleBtn.addEventListener("click", () => {
  if (heroVideo.paused) {
    heroVideo.play().then(() => {
      heroPoster.classList.add("is-hidden");
      syncVideoControls();
    }).catch(() => {});
  } else {
    heroVideo.pause();
    syncVideoControls();
  }
});

vidMuteBtn.addEventListener("click", () => {
  heroVideo.muted = !heroVideo.muted;
  bgMusic.volume = !heroVideo.muted && !bgMusic.paused ? 0.08 : 0.35;
  syncVideoControls();
});

/* =========================================================
   4. NHẠC NỀN (assets/bgm.mp3) + TỰ DỪNG KHI ẨN TAB
========================================================= */
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const musicLabel = document.getElementById("music-label");
const musicIcon = document.getElementById("music-icon");
bgMusic.volume = 0.35;
let wasPlayingBeforeHide = false;

function syncMusicUi(playing) {
  musicBtn.setAttribute("aria-pressed", String(playing));
  musicLabel.textContent = playing ? "Đang phát" : "Nhạc";
  musicIcon.innerHTML = playing
    ? '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'
    : '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
}

musicBtn.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      syncMusicUi(true);
    } catch {
      showToast("Kiểm tra lại file assets/bgm.mp3 để bật nhạc");
    }
  } else {
    bgMusic.pause();
    syncMusicUi(false);
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    wasPlayingBeforeHide = !bgMusic.paused;
    bgMusic.pause();
    syncMusicUi(false);
  } else if (wasPlayingBeforeHide) {
    bgMusic.play().then(() => syncMusicUi(true)).catch(() => {});
  }
});

/* =========================================================
   5. ĐẾM LƯỢT GHÉ THEO IP (MỐC 8.203) & ĐỒNG HỒ GIỜ VIỆT NAM
========================================================= */
async function initViewCounter() {
  const counterEl = document.getElementById("view-counter");
  let ip = "unknown";
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    ip = data.ip || "unknown";
  } catch {
    ip = "fallback";
  }

  const counted = JSON.parse(localStorage.getItem("rio_counted_ips") || "[]");
  const isNew = !counted.includes(ip);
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
        counted.push(ip);
        localStorage.setItem("rio_counted_ips", JSON.stringify(counted));
      }
      localStorage.setItem("rio_cached_views", String(extra));
    }
  } catch {
    if (isNew) {
      extra += 1;
      counted.push(ip);
      localStorage.setItem("rio_counted_ips", JSON.stringify(counted));
      localStorage.setItem("rio_cached_views", String(extra));
    }
  }

  const total = CONFIG.baseViews + extra;
  counterEl.textContent = `${total.toLocaleString("vi-VN")} lượt ghé`;
}
initViewCounter();

function updateClock() {
  const now = new Date();
  document.getElementById("live-clock").textContent = now.toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit"
  });
}
updateClock();
setInterval(updateClock, 10000);

/* =========================================================
   6. REVEAL KHI CUỘN, SAO CHÉP & CHIA SẺ
========================================================= */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("is-visible"), idx * 70);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
}

document.getElementById("copy-handle-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.handle);
    showToast(`Đã sao chép ${CONFIG.handle}`);
  } catch {
    showToast(CONFIG.handle);
  }
});

document.getElementById("share-btn").addEventListener("click", async () => {
  const url = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast("Đã sao chép liên kết trang");
  } catch {
    showToast(url);
  }
});