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

/* Câu thơ / trích dẫn tự đổi theo khung giờ Việt Nam */
const TIME_QUOTES = {
  morning: {
    label: "Sáng sớm",
    quote: "Sáng sớm pha ly nước ấm, mở nhẹ một ngày không vội."
  },
  afternoon: {
    label: "Buổi chiều",
    quote: "Chiều trôi chậm ngoài khung cửa, giữ nhịp làm việc vừa đủ."
  },
  evening: {
    label: "Chạng vạng",
    quote: "Phố lên đèn dần rồi, bật chút nhạc êm cho dịu mắt."
  },
  night: {
    label: "Đêm muộn",
    quote: "Đêm khuya mọi thứ lắng lại, giữ riêng một góc thật yên."
  }
};

/* Câu chữ chạy trong thẻ đỏ rượu góc phải dưới */
const LYRIC_LINES = [
  "đi một đoạn đủ dài, mới biết thứ gì <em>nên giữ lại</em>",
  "không cần nói quá nhiều, quan trọng vẫn là <em>chính mình</em>",
  "đêm xuống phố thưa dần, giữ lại chút <em>yên tĩnh</em> riêng",
  "vẫn làm việc lặng lẽ, và tính tiếp cho <em>đam mê</em>",
  "nếu còn chung một nhịp, thì vẫn ở đây <em>đợi nhau</em>"
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mqPortrait = window.matchMedia("(orientation: portrait)");

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

/* Trạng thái chung đồng bộ Three.js + Cuộn + Cảm biến nghiêng */
const motionState = {
  scrollProgress: 0,
  sectionStage: 0, // 0 = Hero, 1 = Liên kết, 2 = Thẻ xếp chồng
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
   3. VẬT THỂ 3D ĐỔI HÌNH DÁNG THEO TỪNG PHẦN CUỘN (THREE.JS NHẸ)
========================================================= */
async function initThreeMorphScene() {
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

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const isLightInit = currentTheme === "light";

    // HÌNH 1 (HERO): Dải lụa xoắn mềm mại
    const shapeHero = new THREE.Group();
    const knotMat = new THREE.MeshStandardMaterial({
      color: isLightInit ? 0xb49589 : 0xd6b4a8,
      roughness: 0.34,
      metalness: 0.28,
      transparent: true,
      opacity: isLightInit ? 0.32 : 0.44
    });
    const knotMesh = new THREE.Mesh(new THREE.TorusKnotGeometry(1.12, 0.23, 136, 24, 2, 3), knotMat);
    shapeHero.add(knotMesh);
    masterGroup.add(shapeHero);

    // HÌNH 2 (MẢNG LIÊN KẾT): Tinh thể đa diện + khung lưới mảnh
    const shapeLinks = new THREE.Group();
    const crystalMat = new THREE.MeshStandardMaterial({
      color: isLightInit ? 0x688078 : 0x9db5ae,
      roughness: 0.22,
      metalness: 0.42,
      flatShading: true,
      transparent: true,
      opacity: 0
    });
    const crystalCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 0), crystalMat);

    const crystalWireMat = new THREE.MeshBasicMaterial({
      color: isLightInit ? 0xa87d70 : 0xf4efea,
      wireframe: true,
      transparent: true,
      opacity: 0
    });
    const crystalShell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.48, 0), crystalWireMat);
    shapeLinks.add(crystalCore, crystalShell);
    masterGroup.add(shapeLinks);

    // HÌNH 3 (THẺ XẾP CHỒNG): Quả cầu trăng + vòng quỹ đạo đôi thanh mảnh
    const shapeStack = new THREE.Group();
    const moonMat = new THREE.MeshStandardMaterial({
      color: isLightInit ? 0xb89688 : 0xdfd0c5,
      roughness: 0.45,
      metalness: 0.18,
      transparent: true,
      opacity: 0
    });
    const moonSphere = new THREE.Mesh(new THREE.SphereGeometry(0.66, 36, 36), moonMat);

    const orbitMatA = new THREE.MeshBasicMaterial({
      color: isLightInit ? 0x688078 : 0x9db5ae,
      transparent: true,
      opacity: 0
    });
    const orbitRingA = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.011, 12, 110), orbitMatA);
    orbitRingA.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0);

    const orbitMatB = new THREE.MeshBasicMaterial({
      color: isLightInit ? 0xa87d70 : 0xd6b4a8,
      transparent: true,
      opacity: 0
    });
    const orbitRingB = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.008, 12, 110), orbitMatB);
    orbitRingB.rotation.set(-Math.PI * 0.3, Math.PI * 0.25, 0);

    shapeStack.add(moonSphere, orbitRingA, orbitRingB);
    masterGroup.add(shapeStack);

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
      color: isLightInit ? 0x6b675f : 0xf4efea,
      size: 0.036,
      transparent: true,
      opacity: isLightInit ? 0.34 : 0.48
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Ánh sáng dịu
    scene.add(new THREE.HemisphereLight(0xf6f0ea, 0x1a1e24, 1.15));
    const keyLight = new THREE.DirectionalLight(0xffe9de, 1.35);
    keyLight.position.set(3.5, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x9db5ae, 1.35, 14);
    rimLight.position.set(-4, -2.5, 3);
    scene.add(rimLight);

    let themeLightMode = isLightInit;
    onThemeUpdatedFor3D = (theme) => {
      themeLightMode = theme === "light";
      knotMat.color.setHex(themeLightMode ? 0xb49589 : 0xd6b4a8);
      crystalMat.color.setHex(themeLightMode ? 0x688078 : 0x9db5ae);
      crystalWireMat.color.setHex(themeLightMode ? 0xa87d70 : 0xf4efea);
      moonMat.color.setHex(themeLightMode ? 0xb89688 : 0xdfd0c5);
      orbitMatA.color.setHex(themeLightMode ? 0x688078 : 0x9db5ae);
      orbitMatB.color.setHex(themeLightMode ? 0xa87d70 : 0xd6b4a8);
      starMat.color.setHex(themeLightMode ? 0x6b675f : 0xf4efea);
      starMat.opacity = themeLightMode ? 0.34 : 0.48;
    };

    let basePosX = 1.6;
    let baseScale = 1.0;

    function layout3D() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      const isWide = w >= 860;
      basePosX = isWide ? 1.65 : 0.32;
      baseScale = isWide ? 1.04 : 0.78;
    }
    layout3D();
    window.addEventListener("resize", layout3D, { passive: true });

    let smoothRotX = 0;
    let smoothRotY = 0;
    let smoothStage = 0;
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
      smoothStage = lerp(smoothStage, motionState.sectionStage, 0.075);

      // Trọng số chuyển hình mượt giữa 3 phần (0 -> 1 -> 2)
      const w0 = clamp(1 - smoothStage, 0, 1);
      const w1 = clamp(1 - Math.abs(smoothStage - 1), 0, 1);
      const w2 = clamp(smoothStage - 1, 0, 1);

      const opacityFactor = themeLightMode ? 0.75 : 1;

      // Hình 1: Dải lụa xoắn
      shapeHero.visible = w0 > 0.015;
      if (shapeHero.visible) {
        shapeHero.scale.setScalar(0.55 + w0 * 0.45);
        knotMat.opacity = w0 * 0.44 * opacityFactor;
        knotMesh.rotation.x += dt * 0.14;
        knotMesh.rotation.y += dt * 0.19;
      }

      // Hình 2: Tinh thể cắt mặt
      shapeLinks.visible = w1 > 0.015;
      if (shapeLinks.visible) {
        shapeLinks.scale.setScalar(0.55 + w1 * 0.45);
        crystalMat.opacity = w1 * 0.34 * opacityFactor;
        crystalWireMat.opacity = w1 * 0.24 * opacityFactor;
        crystalCore.rotation.y += dt * 0.22;
        crystalCore.rotation.x += dt * 0.1;
        crystalShell.rotation.y -= dt * 0.12;
      }

      // Hình 3: Quỹ đạo vòng trăng (dịu hơn để dễ đọc thẻ xếp chồng)
      shapeStack.visible = w2 > 0.015;
      if (shapeStack.visible) {
        shapeStack.scale.setScalar(0.6 + w2 * 0.4);
        moonMat.opacity = w2 * 0.28 * opacityFactor;
        orbitMatA.opacity = w2 * 0.36 * opacityFactor;
        orbitMatB.opacity = w2 * 0.24 * opacityFactor;
        orbitRingA.rotation.z += dt * 0.11;
        orbitRingB.rotation.z -= dt * 0.08;
      }

      // Vị trí lệch nhẹ theo phần đang đọc (phải -> trái -> giữa phải)
      const stageShiftX = smoothStage <= 1
        ? lerp(basePosX, -basePosX * 0.65, smoothStage)
        : lerp(-basePosX * 0.65, basePosX * 0.8, smoothStage - 1);

      masterGroup.position.x = stageShiftX;
      masterGroup.position.y = 0.16 - motionState.scrollProgress * 0.45 + Math.sin(now * 0.00085) * 0.11;
      masterGroup.scale.setScalar(baseScale);
      masterGroup.rotation.x = smoothRotX + motionState.scrollProgress * 0.9;
      masterGroup.rotation.y = smoothRotY + motionState.scrollProgress * 1.35;

      stars.rotation.y += dt * 0.024;
      stars.position.y = motionState.scrollProgress * 0.65;

      renderer.render(scene, camera);
    }
    requestAnimationFrame(renderLoop);
  } catch {
    // Dự phòng nếu WebGL không sẵn sàng: giữ nền sương mờ
  }
}
initThreeMorphScene();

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
    showToast("Thiết bị không có cảm biến nghiêng, vẫn hỗ trợ rê chuột 3D");
    return;
  }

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
    recalibrateGyro();
    window.addEventListener("deviceorientation", handleDeviceOrientation, true);
    localStorage.setItem("rio_gyro_pref", "on");
    updateTiltButtonUi(true);
    showToast("Đã bật cảm biến nghiêng 3D");
  }
});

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
   6. BỘ MÁY CUỘN 3D + ĐỔI DÁNG VẬT THỂ + THẺ XẾP CHỒNG DÍNH
========================================================= */
const scrollProgressBar = document.getElementById("scroll-progress");
const heroMediaWrap = document.querySelector('[data-scroll-hero="media"]');
const heroTextWrap = document.querySelector('[data-scroll-hero="text"]');
const unfoldEl = document.querySelector("[data-scroll-unfold]");
const linksSection = document.getElementById("links-section");
const stackSection = document.getElementById("stack-section");
const shapeIndicator = document.getElementById("shape-indicator");
const stackCards = Array.from(document.querySelectorAll("[data-stack-card]"));

let targetScrollY = window.scrollY;
let smoothScrollY = window.scrollY;
let rafScrollId = null;

function computeSectionStage(vh) {
  if (!linksSection || !stackSection) return motionState.scrollProgress * 2;
  const linksTop = linksSection.getBoundingClientRect().top;
  const stackTop = stackSection.getBoundingClientRect().top;

  // Đoạn 0 -> 1 khi phần Liên kết tiến vào giữa màn hình
  const toLinks = clamp((vh * 0.85 - linksTop) / (vh * 0.55), 0, 1);
  // Đoạn 1 -> 2 khi phần Đang làm tiến vào giữa màn hình
  const toStack = clamp((vh * 0.82 - stackTop) / (vh * 0.55), 0, 1);
  return toLinks + toStack;
}

function updateScroll3D() {
  if (reducedMotion) return;

  smoothScrollY = lerp(smoothScrollY, targetScrollY, 0.1);
  const vh = window.innerHeight || 800;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  motionState.scrollProgress = clamp(smoothScrollY / maxScroll, 0, 1);
  motionState.sectionStage = computeSectionStage(vh);

  if (shapeIndicator) {
    if (motionState.sectionStage < 0.5) {
      shapeIndicator.textContent = "01 / Dải lụa";
    } else if (motionState.sectionStage < 1.5) {
      shapeIndicator.textContent = "02 / Tinh thể";
    } else {
      shapeIndicator.textContent = "03 / Quỹ đạo";
    }
  }

  if (scrollProgressBar) {
    scrollProgressBar.style.transform = `scaleX(${motionState.scrollProgress.toFixed(4)})`;
  }

  const heroRatio = clamp(smoothScrollY / (vh * 0.9), 0, 1);
  if (heroMediaWrap) {
    heroMediaWrap.style.transform = `perspective(1100px) translate3d(0, ${(heroRatio * -20).toFixed(2)}px, 0) rotateX(${(heroRatio * 5.5).toFixed(2)}deg) scale(${(1 - heroRatio * 0.035).toFixed(4)})`;
  }
  if (heroTextWrap) {
    heroTextWrap.style.transform = `translate3d(0, ${(heroRatio * 14).toFixed(2)}px, 0)`;
    heroTextWrap.style.opacity = (1 - heroRatio * 0.22).toFixed(3);
  }

  if (unfoldEl) {
    const rect = unfoldEl.getBoundingClientRect();
    const enter = clamp((vh - rect.top) / (vh * 0.62), 0, 1);
    const eased = 1 - Math.pow(1 - enter, 3);
    unfoldEl.style.transform = `perspective(1200px) translate3d(0, ${((1 - eased) * 28).toFixed(2)}px, 0) rotateX(${((1 - eased) * 11).toFixed(2)}deg) scale(${(0.965 + eased * 0.035).toFixed(4)})`;
  }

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
   7. NGHIÊNG 3D THEO CHUỘT / CHẠM CHO KHUNG VIDEO & LIÊN KẾT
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
   9. ĐỒNG HỒ GIỜ VN, CÂU THƠ THEO GIỜ & ĐẾM LƯỢT GHÉ THEO IP
========================================================= */
function updateClockAndPoeticQuote() {
  const now = new Date();
  const timeText = now.toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit"
  });
  document.getElementById("live-clock").textContent = timeText;

  const hourVN = Number(
    now.toLocaleTimeString("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour12: false,
      hour: "2-digit"
    })
  );

  let slot = TIME_QUOTES.night;
  if (hourVN >= 5 && hourVN < 11) {
    slot = TIME_QUOTES.morning;
  } else if (hourVN >= 11 && hourVN < 17) {
    slot = TIME_QUOTES.afternoon;
  } else if (hourVN >= 17 && hourVN < 22) {
    slot = TIME_QUOTES.evening;
  }

  const slotTagEl = document.getElementById("time-slot-tag");
  const noteEl = document.getElementById("poetic-time-note");
  if (slotTagEl) slotTagEl.textContent = `${slot.label} / ${timeText}`;
  if (noteEl) noteEl.textContent = slot.quote;
}
updateClockAndPoeticQuote();
setInterval(updateClockAndPoeticQuote, 30000);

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

/* =========================================================
   10. REVEAL NHẸ, SAO CHÉP, CHIA SẺ & THẺ LỜI CHỮ ĐỎ RƯỢU
========================================================= */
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

(function initLyricWidget() {
  const widget = document.getElementById("lyric-widget");
  const card = document.getElementById("lyric-card");
  const lineEl = document.getElementById("lyric-line");
  const stepEl = document.getElementById("lyric-step");
  const toggleBtn = document.getElementById("lyric-toggle-btn");
  const toggleLabel = document.getElementById("lyric-toggle-label");
  const portraitEl = document.getElementById("lyric-portrait");

  if (!widget || !card || !lineEl) return;

  if (portraitEl) {
    portraitEl.addEventListener("error", () => {
      portraitEl.hidden = true;
      card.classList.add("no-portrait");
    });
  }

  let idx = 0;
  let timer = null;

  function renderLine(nextIndex, animate = true) {
    idx = (nextIndex + LYRIC_LINES.length) % LYRIC_LINES.length;
    const total = String(LYRIC_LINES.length).padStart(2, "0");
    const current = String(idx + 1).padStart(2, "0");

    if (!animate || reducedMotion) {
      lineEl.innerHTML = LYRIC_LINES[idx];
      if (stepEl) stepEl.textContent = `${current} / ${total}`;
      return;
    }

    lineEl.classList.add("is-fading");
    setTimeout(() => {
      lineEl.innerHTML = LYRIC_LINES[idx];
      if (stepEl) stepEl.textContent = `${current} / ${total}`;
      lineEl.classList.remove("is-fading");
    }, 320);
  }

  function startCycle() {
    clearInterval(timer);
    if (reducedMotion) return;
    timer = setInterval(() => {
      if (!document.hidden && !widget.classList.contains("is-collapsed")) {
        renderLine(idx + 1, true);
      }
    }, 3600);
  }

  function setCollapsed(collapsed) {
    widget.classList.toggle("is-collapsed", collapsed);
    toggleBtn.setAttribute("aria-expanded", String(!collapsed));
    toggleLabel.textContent = collapsed ? "Lời chữ" : "−";
    localStorage.setItem("rio_lyric_collapsed", collapsed ? "1" : "0");
  }

  renderLine(0, false);
  startCycle();

  if (localStorage.getItem("rio_lyric_collapsed") === "1") {
    setCollapsed(true);
  }

  card.addEventListener("click", () => {
    renderLine(idx + 1, true);
    startCycle();
  });

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setCollapsed(!widget.classList.contains("is-collapsed"));
  });
})();