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
      label: "Khung dọc",
      ratio: "4:5"
    },
    landscape: {
      video: "assets/hero-landscape.mp4",
      poster: "assets/poster-landscape.jpg",
      label: "Khung ngang",
      ratio: "16:10"
    }
  }
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mqPortrait = window.matchMedia("(orientation: portrait)");

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

/* Trạng thái chung dùng cho Three.js + Nghiêng 3D + Cuộn */
const motionState = {
  scrollProgress: 0,
  pointerX: 0,
  pointerY: 0,
  gyroEnabled: false,
  gyroX: 0,
  gyroY: 0
};

let onThemeUpdatedFor3D = null;

/* =========================================================
   2. ĐỔI SÁNG (SƯƠNG SỚM) / TỐI (ĐÊM SƯƠNG)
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
    themeLabel.textContent = "Đêm sương";
    metaTheme.setAttribute("content", "#F7F3EC");
    themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
  } else {
    themeLabel.textContent = "Sương sớm";
    metaTheme.setAttribute("content", "#0F1115");
    themeIcon.innerHTML = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>';
  }

  if (typeof onThemeUpdatedFor3D === "function") {
    onThemeUpdatedFor3D(theme);
  }
}

applyTheme(currentTheme);
themeBtn.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

/* =========================================================
   3. KHỐI HÌNH 3D TƯƠNG TÁC (THREE.JS NHẸ, TẢI BẤT ĐỒNG BỘ)
========================================================= */
async function initThreeObject() {
  if (reducedMotion) return;
  const canvas = document.getElementById("three-canvas");
  if (!canvas) return;

  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.168.0/build/three.module.js");

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 40);
    camera.position.set(0, 0, 6.4);

    // Nhóm vật thể điêu khắc thơ mộng: Dải lụa xoắn + 2 vòng quỹ đạo mảnh + bụi sáng
    const group = new THREE.Group();
    scene.add(group);

    const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.25, 140, 26, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: currentTheme === "light" ? 0xb49589 : 0xd6b4a8,
      roughness: 0.34,
      metalness: 0.28,
      transparent: true,
      opacity: currentTheme === "light" ? 0.34 : 0.42
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    const ringGeoA = new THREE.TorusGeometry(2.05, 0.008, 12, 110);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: currentTheme === "light" ? 0x688078 : 0x9db5ae,
      transparent: true,
      opacity: 0.38
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    group.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(2.35, 0.006, 10, 110);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: currentTheme === "light" ? 0xa87d70 : 0xd6b4a8,
      transparent: true,
      opacity: 0.24
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.set(-Math.PI * 0.28, Math.PI * 0.24, 0);
    group.add(ringB);

    // 48 hạt bụi ánh trăng nhẹ
    const starCount = 48;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4.0;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const starMat = new THREE.PointsMaterial({
      color: currentTheme === "light" ? 0x6b675f : 0xf4efea,
      size: 0.036,
      transparent: true,
      opacity: 0.48
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Ánh sáng dịu kiểu hoàng hôn / trăng sương
    const hemiLight = new THREE.HemisphereLight(0xf6f0ea, 0x1a1e24, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe9de, 1.35);
    keyLight.position.set(3.5, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x9db5ae, 1.4, 14);
    rimLight.position.set(-4, -2.5, 3);
    scene.add(rimLight);

    onThemeUpdatedFor3D = (theme) => {
      const isLight = theme === "light";
      knotMat.color.setHex(isLight ? 0xb49589 : 0xd6b4a8);
      knotMat.opacity = isLight ? 0.3 : 0.42;
      ringMatA.color.setHex(isLight ? 0x688078 : 0x9db5ae);
      ringMatB.color.setHex(isLight ? 0xa87d70 : 0xd6b4a8);
      starMat.color.setHex(isLight ? 0x6b675f : 0xf4efea);
      starMat.opacity = isLight ? 0.35 : 0.5;
    };

    function layout3DPosition() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      // Đặt lệch nhẹ sang phải trên màn hình rộng, cân giữa dịu trên điện thoại
      const isWide = w >= 860;
      group.position.x = isWide ? 1.65 : 0.35;
      group.scale.setScalar(isWide ? 1.05 : 0.78);
    }
    layout3DPosition();
    window.addEventListener("resize", layout3DPosition, { passive: true });

    let smoothRotX = 0;
    let smoothRotY = 0;
    let lastTime = performance.now();

    function renderLoop(now) {
      requestAnimationFrame(renderLoop);
      if (document.hidden) return;

      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      const inputX = motionState.gyroEnabled ? motionState.gyroX : motionState.pointerX;
      const inputY = motionState.gyroEnabled ? motionState.gyroY : motionState.pointerY;

      smoothRotX = lerp(smoothRotX, inputY * 0.45, 0.06);
      smoothRotY = lerp(smoothRotY, inputX * 0.55, 0.06);

      // Xoay chậm tự nhiên + xoay theo tiến độ cuộn trang
      knotMesh.rotation.x += dt * 0.14;
      knotMesh.rotation.y += dt * 0.19;
      ringA.rotation.z += dt * 0.08;
      ringB.rotation.z -= dt * 0.06;

      group.rotation.x = smoothRotX + motionState.scrollProgress * 1.15;
      group.rotation.y = smoothRotY + motionState.scrollProgress * 1.65;
      group.position.y = 0.2 - motionState.scrollProgress * 0.85 + Math.sin(now * 0.0008) * 0.12;

      stars.rotation.y += dt * 0.025;
      stars.position.y = motionState.scrollProgress * 0.7;

      renderer.render(scene, camera);
    }
    requestAnimationFrame(renderLoop);
  } catch {
    // Nếu mạng chặn CDN hoặc thiết bị không hỗ trợ WebGL, giữ nguyên nền sương mờ
  }
}
initThreeObject();

/* =========================================================
   4. CẢM BIẾN NGHIÊNG ĐIỆN THOẠI (NÚT GỌN TRÊN HEADER)
========================================================= */
const tiltBtn = document.getElementById("tilt-btn");
const tiltLabel = document.getElementById("tilt-label");
const heroTiltCard = document.getElementById("hero-tilt-card");

let zeroBeta = null;
let zeroGamma = null;

function recalibrateGyro() {
  zeroBeta = null;
  zeroGamma = null;
}

function handleDeviceOrientation(e) {
  if (!motionState.gyroEnabled || e.beta === null || e.gamma === null) return;

  if (zeroBeta === null || zeroGamma === null) {
    zeroBeta = e.beta;
    zeroGamma = e.gamma;
  }

  const dBeta = e.beta - zeroBeta;
  const dGamma = e.gamma - zeroGamma;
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

  motionState.gyroX = clamp(rx, -15, 15) / 15;
  motionState.gyroY = clamp(ry, -15, 15) / 15;
}

function updateTiltButtonUi(active) {
  motionState.gyroEnabled = active;
  tiltBtn.setAttribute("aria-pressed", String(active));
  tiltLabel.textContent = active ? "Nghiêng: Bật" : "Nghiêng";

  if (!active) {
    motionState.gyroX = 0;
    motionState.gyroY = 0;
    if (heroTiltCard) {
      heroTiltCard.style.transform = "";
      heroTiltCard.classList.remove("is-tilting");
    }
  }
}

tiltBtn.addEventListener("click", async () => {
  if (reducedMotion) {
    showToast("Máy đang bật chế độ giảm chuyển động");
    return;
  }

  if (motionState.gyroEnabled) {
    window.removeEventListener("deviceorientation", handleDeviceOrientation, true);
    localStorage.setItem("rio_gyro_pref", "off");
    updateTiltButtonUi(false);
    showToast("Đã tắt cảm biến nghiêng");
    return;
  }

  if (typeof DeviceOrientationEvent === "undefined") {
    showToast("Thiết bị này không có cảm biến nghiêng, vẫn hỗ trợ rê chuột 3D");
    return;
  }

  // iPhone (iOS 13+) cần xin quyền ngay trong cú chạm nút trên HTTPS
  if (typeof DeviceOrientationEvent.requestPermission === "function") {
    try {
      const state = await DeviceOrientationEvent.requestPermission();
      if (state === "granted") {
        recalibrateGyro();
        window.addEventListener("deviceorientation", handleDeviceOrientation, true);
        localStorage.setItem("rio_gyro_pref", "on");
        updateTiltButtonUi(true);
        showToast("Đã bật cảm biến nghiêng 3D");
      } else {
        showToast("Chưa được cấp quyền cảm biến nghiêng");
      }
    } catch {
      showToast("Cảm biến nghiêng trên iPhone cần mở qua link HTTPS");
    }
  } else {
    // Android và trình duyệt không cần hộp thoại xin quyền
    recalibrateGyro();
    window.addEventListener("deviceorientation", handleDeviceOrientation, true);
    localStorage.setItem("rio_gyro_pref", "on");
    updateTiltButtonUi(true);
    showToast("Đã bật cảm biến nghiêng 3D");
  }
});

// Tự bật lại cho Android nếu lần trước người dùng đã chọn bật
if (
  !reducedMotion &&
  localStorage.getItem("rio_gyro_pref") === "on" &&
  typeof DeviceOrientationEvent !== "undefined" &&
  typeof DeviceOrientationEvent.requestPermission !== "function"
) {
  recalibrateGyro();
  window.addEventListener("deviceorientation", handleDeviceOrientation, true);
  updateTiltButtonUi(true);
}

// Vòng lặp đồng bộ nghiêng mượt từ cảm biến cho khung video Hero
let heroRx = 0;
let heroRy = 0;
function syncGyroToHero() {
  if (!reducedMotion && motionState.gyroEnabled && heroTiltCard) {
    heroRx = lerp(heroRx, -motionState.gyroY * 9, 0.12);
    heroRy = lerp(heroRy, motionState.gyroX * 9, 0.12);
    heroTiltCard.style.transform = `rotateX(${heroRx.toFixed(2)}deg) rotateY(${heroRy.toFixed(2)}deg)`;
    heroTiltCard.style.setProperty("--mx", `${(50 + motionState.gyroX * 35).toFixed(1)}%`);
    heroTiltCard.style.setProperty("--my", `${(50 + motionState.gyroY * 35).toFixed(1)}%`);
    heroTiltCard.classList.add("is-tilting");
  }
  requestAnimationFrame(syncGyroToHero);
}
if (!reducedMotion) requestAnimationFrame(syncGyroToHero);

// Lưu tọa độ chuột nhẹ cho vật thể 3D
window.addEventListener("pointermove", (e) => {
  if (reducedMotion) return;
  motionState.pointerX = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
  motionState.pointerY = clamp((e.clientY / window.innerHeight) * 2 - 1, -1, 1);
}, { passive: true });

/* =========================================================
   5. VIDEO HAI HƯỚNG (DỌC / NGANG) + CHUYỂN CẢNH XOAY
========================================================= */
const pageShell = document.getElementById("page-shell");
const heroVideo = document.getElementById("hero-video");
const heroPoster = document.getElementById("hero-poster");
const orientText = document.getElementById("orient-text");
const depthRatio = document.getElementById("depth-ratio");
const playFallbackBtn = document.getElementById("video-play-fallback");
const vidToggleBtn = document.getElementById("vid-toggle-btn");
const vidMuteBtn = document.getElementById("vid-mute-btn");

const fallbackDriveUrl = `https://lh3.googleusercontent.com/d/${CONFIG.driveImageId}=s800`;
let currentOrientation = null;
let shiftTimer = null;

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
  if (depthRatio) depthRatio.textContent = spec.ratio;

  if (animateShift && !reducedMotion) {
    pageShell.classList.add("is-shifting");
    clearTimeout(shiftTimer);
    shiftTimer = setTimeout(() => pageShell.classList.remove("is-shifting"), 380);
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
  recalibrateGyro();
}

checkOrientation(false);
if (typeof mqPortrait.addEventListener === "function") {
  mqPortrait.addEventListener("change", () => checkOrientation(true));
}
window.addEventListener("orientationchange", () => setTimeout(() => checkOrientation(true), 150));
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
   6. BỘ MÁY CUỘN 3D + THẺ XẾP CHỒNG DÍNH MÀN HÌNH (STICKY STACK)
========================================================= */
const scrollProgressBar = document.getElementById("scroll-progress");
const heroMediaWrap = document.querySelector('[data-scroll-hero="media"]');
const heroTextWrap = document.querySelector('[data-scroll-hero="text"]');
const unfoldEl = document.querySelector("[data-scroll-unfold]");
const stackCards = Array.from(document.querySelectorAll("[data-stack-card]"));

let targetScrollY = window.scrollY;
let smoothScrollY = window.scrollY;
let rafScrollId = null;

function updateScroll3D() {
  if (reducedMotion) return;

  smoothScrollY = lerp(smoothScrollY, targetScrollY, 0.1);
  const vh = window.innerHeight || 800;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  motionState.scrollProgress = clamp(smoothScrollY / maxScroll, 0, 1);

  if (scrollProgressBar) {
    scrollProgressBar.style.transform = `scaleX(${motionState.scrollProgress.toFixed(4)})`;
  }

  // Hero lùi dịu nhẹ vào chiều sâu khi cuộn qua đầu trang
  const heroRatio = clamp(smoothScrollY / (vh * 0.9), 0, 1);
  if (heroMediaWrap) {
    heroMediaWrap.style.transform = `perspective(1100px) translate3d(0, ${(heroRatio * -20).toFixed(2)}px, 0) rotateX(${(heroRatio * 5.5).toFixed(2)}deg) scale(${(1 - heroRatio * 0.035).toFixed(4)})`;
  }
  if (heroTextWrap) {
    heroTextWrap.style.transform = `translate3d(0, ${(heroRatio * 14).toFixed(2)}px, 0)`;
    heroTextWrap.style.opacity = (1 - heroRatio * 0.22).toFixed(3);
  }

  // Mảng đảo sắc Liên kết mở phẳng 3D khi tiến vào màn hình
  if (unfoldEl) {
    const rect = unfoldEl.getBoundingClientRect();
    const enter = clamp((vh - rect.top) / (vh * 0.62), 0, 1);
    const eased = 1 - Math.pow(1 - enter, 3);
    unfoldEl.style.transform = `perspective(1200px) translate3d(0, ${((1 - eased) * 28).toFixed(2)}px, 0) rotateX(${((1 - eased) * 11).toFixed(2)}deg) scale(${(0.965 + eased * 0.035).toFixed(4)})`;
  }

  // Thẻ xếp chồng 3D dính màn hình: thẻ sau trồi lên làm thẻ trước thu nhỏ và lùi sâu nhẹ
  stackCards.forEach((card, i) => {
    const nextCard = stackCards[i + 1];
    if (!nextCard) {
      card.style.transform = "perspective(1100px) translate3d(0, 0, 0) scale(1)";
      card.style.opacity = "1";
      return;
    }

    const rect = card.getBoundingClientRect();
    const nextRect = nextCard.getBoundingClientRect();
    const distance = nextRect.top - rect.top;
    const coverProgress = clamp(1 - (distance - 24) / (rect.height + 120), 0, 1);

    const scale = 1 - coverProgress * 0.055;
    const tiltX = coverProgress * 3.5;
    const liftY = coverProgress * -10;
    const opacity = 1 - coverProgress * 0.24;

    card.style.transform = `perspective(1100px) translate3d(0, ${liftY.toFixed(2)}px, 0) rotateX(${tiltX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    card.style.opacity = opacity.toFixed(3);
  });

  if (Math.abs(targetScrollY - smoothScrollY) > 0.2) {
    rafScrollId = requestAnimationFrame(updateScroll3D);
  } else {
    rafScrollId = null;
  }
}

function triggerScrollFrame() {
  targetScrollY = window.scrollY;
  if (!rafScrollId && !reducedMotion) {
    rafScrollId = requestAnimationFrame(updateScroll3D);
  }
}

window.addEventListener("scroll", triggerScrollFrame, { passive: true });
window.addEventListener("resize", triggerScrollFrame, { passive: true });
if (!reducedMotion) triggerScrollFrame();

/* =========================================================
   7. TƯƠNG TÁC NGHIÊNG 3D THEO CHUỘT / CHẠM CHO KHUNG VIDEO & LIÊN KẾT
========================================================= */
if (!reducedMotion) {
  document.querySelectorAll(".tilt-surface").forEach((card) => {
    const maxAngle = parseFloat(card.dataset.tiltMax || "7");
    let rx = 0, ry = 0, tx = 0, ty = 0, rafId = null;

    function tick() {
      rx = lerp(rx, tx, 0.13);
      ry = lerp(ry, ty, 0.13);
      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;

      if (Math.abs(rx - tx) > 0.04 || Math.abs(ry - ty) > 0.04) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        if (tx === 0 && ty === 0) card.style.transform = "";
      }
    }

    card.addEventListener("pointermove", (e) => {
      if (motionState.gyroEnabled && card === heroTiltCard) return;
      const rect = card.getBoundingClientRect();
      const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);

      tx = (0.5 - py) * (maxAngle * 2);
      ty = (px - 0.5) * (maxAngle * 2);
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.classList.add("is-tilting");

      if (!rafId) rafId = requestAnimationFrame(tick);
    }, { passive: true });

    const reset = () => {
      if (motionState.gyroEnabled && card === heroTiltCard) return;
      tx = 0;
      ty = 0;
      card.classList.remove("is-tilting");
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    card.addEventListener("pointerleave", reset);
    card.addEventListener("pointercancel", reset);
  });
}

/* =========================================================
   8. NHẠC NỀN (assets/bgm.mp3) + TỰ DỪNG KHI ẨN TAB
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
   9. ĐẾM LƯỢT GHÉ THEO IP (MỐC 8.203), ĐỒNG HỒ & TIỆN ÍCH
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

const reveals = document.querySelectorAll(".reveal-soft");
if ("IntersectionObserver" in window && !reducedMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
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
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2300);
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