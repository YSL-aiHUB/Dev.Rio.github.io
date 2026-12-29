/* =========================================================
   1. CẤU HÌNH NHANH
========================================================= */
const CONFIG = {
  handle: "@Rioysl",
  driveImageId: "1Zs2eR28v1IDJj8Kw4o53a9gPk97prnTp",
  baseViews: 8203,
  counterNamespace: "rio-profile-rioysl",
  counterKey: "unique-ip-views",
  signalKey: "night-signals",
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

/* Câu trích dẫn tự đổi theo 4 khung giờ Việt Nam */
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

/* Lời chữ có mốc giây (t: giây) để khớp đúng bài assets/bgm.mp3 khi đang phát */
const LYRIC_TIMELINE = [
  { t: 0,    text: "đi một đoạn đủ dài, mới biết thứ gì <em>nên giữ lại</em>" },
  { t: 5.5,  text: "không cần nói quá nhiều, quan trọng vẫn là <em>chính mình</em>" },
  { t: 11.2, text: "đêm xuống phố thưa dần, giữ lại chút <em>yên tĩnh</em> riêng" },
  { t: 17.0, text: "vẫn làm việc lặng lẽ, và tính tiếp cho <em>đam mê</em>" },
  { t: 23.4, text: "nếu còn chung một nhịp, thì vẫn ở đây <em>đợi nhau</em>" }
];

/* Bảng sắc sương nền đổi mượt theo 3 chương cuộn */
const MIST_CHAPTERS = {
  dark: [
    { a: [214, 180, 168], b: [157, 181, 174], alpha: 0.14 },
    { a: [122, 166, 164], b: [112, 132, 172], alpha: 0.16 },
    { a: [152, 84, 92],   b: [178, 138, 114], alpha: 0.17 }
  ],
  light: [
    { a: [188, 146, 132], b: [132, 160, 152], alpha: 0.15 },
    { a: [124, 156, 176], b: [118, 154, 146], alpha: 0.16 },
    { a: [172, 122, 122], b: [184, 158, 122], alpha: 0.16 }
  ]
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mqPortrait = window.matchMedia("(orientation: portrait)");

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

function lerpRgb(c1, c2, t) {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return `${r}, ${g}, ${b}`;
}

function formatTime(sec) {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function getVietnamHour() {
  return Number(
    new Date().toLocaleTimeString("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour12: false,
      hour: "2-digit"
    })
  );
}

/* Trạng thái chuyển động chung */
const motionState = {
  scrollProgress: 0,
  sectionStage: 0,
  pointerX: 0,
  pointerY: 0,
  gyroEnabled: false,
  gyroX: 0,
  gyroY: 0,
  ambientMode: false,
  beatEnergy: 0 // Năng lượng dải âm trầm (0..1) giúp khối 3D thở theo nhịp nhạc
};

let onThemeUpdatedFor3D = null;

function applyMistColorAtStage(stageValue) {
  const set = currentTheme === "light" ? MIST_CHAPTERS.light : MIST_CHAPTERS.dark;
  const s = clamp(stageValue, 0, 2);
  let aRgb;
  let bRgb;
  let alpha;

  if (s <= 1) {
    aRgb = lerpRgb(set[0].a, set[1].a, s);
    bRgb = lerpRgb(set[0].b, set[1].b, s);
    alpha = lerp(set[0].alpha, set[1].alpha, s);
  } else {
    const t = s - 1;
    aRgb = lerpRgb(set[1].a, set[2].a, t);
    bRgb = lerpRgb(set[1].b, set[2].b, t);
    alpha = lerp(set[1].alpha, set[2].alpha, t);
  }

  const root = document.documentElement.style;
  root.setProperty("--mist-a-rgb", aRgb);
  root.setProperty("--mist-b-rgb", bRgb);
  root.setProperty("--mist-alpha", alpha.toFixed(3));
}

/* =========================================================
   2. TỰ ĐỔI SÁNG / TỐI THEO GIỜ VIỆT NAM + HIỆU ỨNG LAN TRÒN
========================================================= */
const themeBtn = document.getElementById("theme-btn");
const themeLabel = document.getElementById("theme-label");
const themeIcon = document.getElementById("theme-icon");
const metaTheme = document.getElementById("meta-theme");

function getThemeByVietnamHour() {
  const hour = getVietnamHour();
  return hour >= 6 && hour < 18 ? "light" : "dark";
}

function resolveInitialTheme() {
  if (localStorage.getItem("rio_theme_manual") === "1") {
    const saved = localStorage.getItem("rio_editorial_theme");
    if (saved === "light" || saved === "dark") return saved;
  }
  return getThemeByVietnamHour();
}

let currentTheme = resolveInitialTheme();

function commitThemeDom(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);

  if (theme === "light") {
    themeLabel.textContent = "Đêm sương";
    metaTheme.setAttribute("content", "#F7F3EC");
    themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
  } else {
    themeLabel.textContent = "Sương sớm";
    metaTheme.setAttribute("content", "#0F1115");
    themeIcon.innerHTML = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>';
  }

  applyMistColorAtStage(motionState.sectionStage);
  if (typeof onThemeUpdatedFor3D === "function") {
    onThemeUpdatedFor3D(theme);
  }
}

function switchThemeWithRipple(nextTheme, originEvent) {
  localStorage.setItem("rio_theme_manual", "1");
  localStorage.setItem("rio_editorial_theme", nextTheme);

  // Hiệu ứng lan vòng tròn mượt bằng View Transitions API (có dự phòng cho Safari cũ)
  if (!document.startViewTransition || reducedMotion) {
    commitThemeDom(nextTheme);
    return;
  }

  let x = window.innerWidth * 0.85;
  let y = 32;
  if (originEvent && originEvent.clientX > 0 && originEvent.clientY > 0) {
    x = originEvent.clientX;
    y = originEvent.clientY;
  } else if (themeBtn) {
    const rect = themeBtn.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = document.startViewTransition(() => {
    commitThemeDom(nextTheme);
  });

  transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ]
      },
      {
        duration: 560,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)"
      }
    );
  }).catch(() => {});
}

commitThemeDom(currentTheme);

themeBtn.addEventListener("click", (e) => {
  const next = currentTheme === "dark" ? "light" : "dark";
  switchThemeWithRipple(next, e);
});

/* =========================================================
   3. CHẾ ĐỘ KHÔNG GIAN (BẢN XEM TRƯỚC 3D TOÀN MÀN HÌNH)
========================================================= */
const ambientBtn = document.getElementById("ambient-btn");
const ambientHud = document.getElementById("ambient-hud");
const ambientExitBtn = document.getElementById("ambient-exit-btn");
const ambientTiltBtn = document.getElementById("ambient-tilt-btn");
const ambientMusicBtn = document.getElementById("ambient-music-btn");
const ambientStageBtns = Array.from(document.querySelectorAll("[data-ambient-stage]"));

function syncAmbientControls() {
  if (ambientTiltBtn) {
    ambientTiltBtn.setAttribute("aria-pressed", String(motionState.gyroEnabled));
    ambientTiltBtn.textContent = motionState.gyroEnabled ? "Nghiêng: Bật" : "Nghiêng";
  }
  if (ambientMusicBtn && typeof bgMusic !== "undefined") {
    const playing = !bgMusic.paused;
    ambientMusicBtn.setAttribute("aria-pressed", String(playing));
    ambientMusicBtn.textContent = playing ? "Tắt nhạc" : "Nhạc";
  }
  const activeIdx = Math.round(clamp(motionState.sectionStage, 0, 2));
  ambientStageBtns.forEach((b) => {
    b.setAttribute("aria-pressed", String(Number(b.dataset.ambientStage) === activeIdx));
  });
}

function setAmbientMode(active) {
  motionState.ambientMode = active;
  document.body.classList.toggle("is-ambient", active);
  if (ambientBtn) ambientBtn.setAttribute("aria-pressed", String(active));
  if (ambientHud) ambientHud.setAttribute("aria-hidden", String(!active));

  if (active) {
    syncAmbientControls();
    if (reducedMotion) {
      showToast("Máy đang giảm chuyển động, nền 3D sẽ giữ tĩnh");
    }
  } else {
    triggerScrollFrame();
  }
}

if (ambientBtn) {
  ambientBtn.addEventListener("click", () => setAmbientMode(!motionState.ambientMode));
}

if (ambientExitBtn) {
  ambientExitBtn.addEventListener("click", () => setAmbientMode(false));
}

ambientStageBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const stage = Number(btn.dataset.ambientStage || 0);
    motionState.sectionStage = stage;
    applyMistColorAtStage(stage);
    syncAmbientControls();
  });
});

if (ambientTiltBtn) {
  ambientTiltBtn.addEventListener("click", () => {
    tiltBtn.click();
    setTimeout(syncAmbientControls, 220);
  });
}

if (ambientMusicBtn) {
  ambientMusicBtn.addEventListener("click", () => {
    toggleBackgroundMusic();
    setTimeout(syncAmbientControls, 120);
  });
}

window.addEventListener("touchmove", (e) => {
  if (!motionState.ambientMode || reducedMotion || motionState.gyroEnabled) return;
  if (!e.touches || !e.touches.length) return;
  const touch = e.touches[0];
  motionState.pointerX = clamp((touch.clientX / window.innerWidth) * 2 - 1, -1, 1);
  motionState.pointerY = clamp((touch.clientY / window.innerHeight) * 2 - 1, -1, 1);
}, { passive: true });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && motionState.ambientMode) {
    setAmbientMode(false);
  }
});

/* =========================================================
   4. VẬT THỂ 3D ĐỔI DÁNG + "THỞ" THEO NHỊP NHẠC (THREE.JS NHẸ)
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

    // Hình 1 (Hero): Dải lụa xoắn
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

    // Hình 2 (Liên kết): Tinh thể đa diện + khung lưới mảnh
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

    // Hình 3 (Thẻ xếp chồng): Quả cầu trăng + vòng quỹ đạo đôi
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

    // Hạt bụi ánh trăng nhẹ
    const starCount = 52;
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
      basePosX = isWide ? 1.65 : 0.3;
      baseScale = isWide ? 1.04 : 0.8;
    }
    layout3D();
    window.addEventListener("resize", layout3D, { passive: true });

    let smoothRotX = 0;
    let smoothRotY = 0;
    let smoothStage = 0;
    let smoothPosX = basePosX;
    let smoothScale = baseScale;
    let lastTime = performance.now();

    function renderLoop(now) {
      requestAnimationFrame(renderLoop);
      if (document.hidden) return;

      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      // Đọc năng lượng nhịp nhạc (êm nhẹ 0..1)
      sampleMusicBeat(now);
      const beat = motionState.beatEnergy;
      const breathScale = 1 + beat * 0.055; // Phồng nở nhẹ theo nhịp trầm

      const inputX = motionState.gyroEnabled ? motionState.gyroX : motionState.pointerX;
      const inputY = motionState.gyroEnabled ? motionState.gyroY : motionState.pointerY;

      smoothRotX = lerp(smoothRotX, inputY * 0.45, 0.06);
      smoothRotY = lerp(smoothRotY, inputX * 0.55, 0.06);
      smoothStage = lerp(smoothStage, motionState.sectionStage, 0.075);

      const w0 = clamp(1 - smoothStage, 0, 1);
      const w1 = clamp(1 - Math.abs(smoothStage - 1), 0, 1);
      const w2 = clamp(smoothStage - 1, 0, 1);

      const ambientBoost = motionState.ambientMode ? 1.38 : 1;
      const beatGlowBoost = 1 + beat * 0.24;
      const opacityFactor = (themeLightMode ? 0.78 : 1) * ambientBoost * beatGlowBoost;

      shapeHero.visible = w0 > 0.015;
      if (shapeHero.visible) {
        shapeHero.scale.setScalar((0.55 + w0 * 0.45) * breathScale);
        knotMat.opacity = clamp(w0 * 0.44 * opacityFactor, 0, 0.82);
        knotMesh.rotation.x += dt * (0.14 + beat * 0.14);
        knotMesh.rotation.y += dt * (0.19 + beat * 0.18);
      }

      shapeLinks.visible = w1 > 0.015;
      if (shapeLinks.visible) {
        shapeLinks.scale.setScalar((0.55 + w1 * 0.45) * breathScale);
        crystalMat.opacity = clamp(w1 * 0.34 * opacityFactor, 0, 0.72);
        crystalWireMat.opacity = clamp(w1 * 0.24 * opacityFactor, 0, 0.56);
        crystalCore.rotation.y += dt * (0.22 + beat * 0.16);
        crystalCore.rotation.x += dt * 0.1;
        crystalShell.rotation.y -= dt * (0.12 + beat * 0.1);
        crystalShell.scale.setScalar(1 + beat * 0.04);
      }

      shapeStack.visible = w2 > 0.015;
      if (shapeStack.visible) {
        shapeStack.scale.setScalar((0.6 + w2 * 0.4) * breathScale);
        moonMat.opacity = clamp(w2 * 0.32 * opacityFactor, 0, 0.75);
        orbitMatA.opacity = clamp(w2 * 0.38 * opacityFactor, 0, 0.75);
        orbitMatB.opacity = clamp(w2 * 0.26 * opacityFactor, 0, 0.58);
        orbitRingA.rotation.z += dt * (0.11 + beat * 0.12);
        orbitRingB.rotation.z -= dt * (0.08 + beat * 0.1);
      }

      rimLight.intensity = 1.35 + beat * 0.85;

      const targetX = motionState.ambientMode
        ? 0
        : smoothStage <= 1
          ? lerp(basePosX, -basePosX * 0.65, smoothStage)
          : lerp(-basePosX * 0.65, basePosX * 0.8, smoothStage - 1);

      const targetScale = motionState.ambientMode ? baseScale * 1.18 : baseScale;

      smoothPosX = lerp(smoothPosX, targetX, 0.06);
      smoothScale = lerp(smoothScale, targetScale, 0.06);

      masterGroup.position.x = smoothPosX;
      masterGroup.position.y = (motionState.ambientMode ? 0 : 0.16 - motionState.scrollProgress * 0.45) + Math.sin(now * 0.00085) * 0.11;
      masterGroup.scale.setScalar(smoothScale);
      masterGroup.rotation.x = smoothRotX + motionState.scrollProgress * 0.9;
      masterGroup.rotation.y = smoothRotY + motionState.scrollProgress * 1.35;

      stars.rotation.y += dt * (0.024 + beat * 0.03);
      stars.position.y = motionState.scrollProgress * 0.65;

      renderer.render(scene, camera);
    }
    requestAnimationFrame(renderLoop);
  } catch {
    // WebGL không sẵn sàng thì giữ nguyên nền sương mờ
  }
}
initThreeMorphScene();

/* =========================================================
   5. CẢM BIẾN NGHIÊNG ĐIỆN THOẠI (NÚT GỌN TRÊN HEADER)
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
   6. VIDEO HAI HƯỚNG (DỌC / NGANG) + CHUYỂN CẢNH XOAY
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
   7. CUỘN 3D + ĐỔI SẮC SƯƠNG 3 CHƯƠNG + THẺ XẾP CHỒNG + NÉ FOOTER
========================================================= */
const scrollProgressBar = document.getElementById("scroll-progress");
const heroMediaWrap = document.querySelector('[data-scroll-hero="media"]');
const heroTextWrap = document.querySelector('[data-scroll-hero="text"]');
const unfoldEl = document.querySelector("[data-scroll-unfold]");
const linksSection = document.getElementById("links-section");
const stackSection = document.getElementById("stack-section");
const siteFooter = document.getElementById("site-footer");
const lyricWidget = document.getElementById("lyric-widget");
const shapeIndicator = document.getElementById("shape-indicator");
const stackCards = Array.from(document.querySelectorAll("[data-stack-card]"));

let targetScrollY = window.scrollY;
let smoothScrollY = window.scrollY;
let rafScrollId = null;

function computeSectionStage(vh) {
  if (!linksSection || !stackSection) return motionState.scrollProgress * 2;
  const linksTop = linksSection.getBoundingClientRect().top;
  const stackTop = stackSection.getBoundingClientRect().top;
  const toLinks = clamp((vh * 0.85 - linksTop) / (vh * 0.55), 0, 1);
  const toStack = clamp((vh * 0.82 - stackTop) / (vh * 0.55), 0, 1);
  return toLinks + toStack;
}

function updateScroll3D() {
  if (reducedMotion) return;

  smoothScrollY = lerp(smoothScrollY, targetScrollY, 0.1);
  const vh = window.innerHeight || 800;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  motionState.scrollProgress = clamp(smoothScrollY / maxScroll, 0, 1);
  if (!motionState.ambientMode) {
    motionState.sectionStage = computeSectionStage(vh);
  }

  applyMistColorAtStage(motionState.sectionStage);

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

  if (siteFooter && lyricWidget) {
    const footRect = siteFooter.getBoundingClientRect();
    lyricWidget.classList.toggle("near-footer", footRect.top < vh - 20);
  }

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
   8. NGHIÊNG 3D THEO CHUỘT / CHẠM CHO KHUNG VIDEO & LIÊN KẾT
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
   9. DẢI ẢNH PHIM 35MM: LẬT 3D MẶT SAU & PLACEHOLDER DỰ PHÒNG
========================================================= */
document.querySelectorAll("[data-film-img]").forEach((img) => {
  const slot = img.closest(".film-frame-slot");
  const markPlaceholder = () => {
    if (slot) slot.classList.add("is-placeholder");
  };
  img.addEventListener("error", markPlaceholder);
  if (img.complete && img.naturalWidth === 0) markPlaceholder();
});

document.querySelectorAll("[data-film-flip]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const slot = btn.closest(".film-frame-slot");
    if (!slot) return;
    const nextFlipped = !slot.classList.contains("is-flipped");
    slot.classList.toggle("is-flipped", nextFlipped);
    btn.setAttribute("aria-pressed", String(nextFlipped));
  });
});

/* =========================================================
   10. NHẠC NỀN + WEB AUDIO ANALYSER (THỞ THEO NHỊP) + ĐĨA THAN
========================================================= */
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const musicLabel = document.getElementById("music-label");
const musicIcon = document.getElementById("music-icon");
const vinylDisc = document.getElementById("vinyl-disc");
const ticketPlayBtn = document.getElementById("ticket-play-btn");
const ticketPlayIcon = document.getElementById("ticket-play-icon");
const ticketPlayLabel = document.getElementById("ticket-play-label");
const ticketProgress = document.getElementById("ticket-progress");
const ticketTime = document.getElementById("ticket-time");

bgMusic.volume = 0.35;
let wasPlayingBeforeHide = false;

let beatAudioCtx = null;
let beatAnalyser = null;
let beatData = null;

function setupBeatAnalyser() {
  if (beatAudioCtx) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    beatAudioCtx = new AC();
    const src = beatAudioCtx.createMediaElementSource(bgMusic);
    beatAnalyser = beatAudioCtx.createAnalyser();
    beatAnalyser.fftSize = 128;
    beatAnalyser.smoothingTimeConstant = 0.85;
    src.connect(beatAnalyser);
    beatAnalyser.connect(beatAudioCtx.destination);
    beatData = new Uint8Array(beatAnalyser.frequencyBinCount);
  } catch {
    beatAnalyser = null;
  }
}

function sampleMusicBeat(now) {
  let target = 0;

  if (!bgMusic.paused && beatAnalyser && beatData) {
    beatAnalyser.getByteFrequencyData(beatData);
    let bassSum = 0;
    const bins = 6;
    for (let i = 0; i < bins; i++) bassSum += beatData[i];
    const norm = bassSum / (bins * 255);
    target = clamp((norm - 0.28) / 0.62, 0, 1);
  } else if (!bgMusic.paused) {
    // Dự phòng nhịp thở êm nếu trình duyệt hạn chế Web Audio
    target = (Math.sin(now * 0.0062) + 1) * 0.28;
  } else {
    // Nhịp thở tĩnh rất nhỏ khi tắt nhạc
    target = (Math.sin(now * 0.0018) + 1) * 0.08;
  }

  motionState.beatEnergy = lerp(motionState.beatEnergy, target, 0.14);
}

const SVG_PLAY = '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
const SVG_PAUSE = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';

let onMusicStateChangedForLyrics = null;

function syncMusicUi(playing) {
  musicBtn.setAttribute("aria-pressed", String(playing));
  musicLabel.textContent = playing ? "Đang phát" : "Nhạc";
  musicIcon.innerHTML = playing ? SVG_PAUSE : SVG_PLAY;

  if (ticketPlayBtn) ticketPlayBtn.setAttribute("aria-pressed", String(playing));
  if (ticketPlayLabel) ticketPlayLabel.textContent = playing ? "Dừng" : "Phát";
  if (ticketPlayIcon) ticketPlayIcon.innerHTML = playing ? SVG_PAUSE : SVG_PLAY;
  if (vinylDisc) vinylDisc.classList.toggle("is-spinning", playing);

  syncAmbientControls();
  if (typeof onMusicStateChangedForLyrics === "function") {
    onMusicStateChangedForLyrics(playing);
  }
}

async function toggleBackgroundMusic() {
  if (bgMusic.paused) {
    setupBeatAnalyser();
    if (beatAudioCtx && beatAudioCtx.state === "suspended") {
      await beatAudioCtx.resume().catch(() => {});
    }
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
}

musicBtn.addEventListener("click", toggleBackgroundMusic);
if (ticketPlayBtn) ticketPlayBtn.addEventListener("click", toggleBackgroundMusic);

bgMusic.addEventListener("loadedmetadata", () => {
  if (ticketTime) ticketTime.textContent = formatTime(bgMusic.duration);
});

bgMusic.addEventListener("timeupdate", () => {
  if (bgMusic.duration) {
    if (ticketProgress) {
      ticketProgress.value = ((bgMusic.currentTime / bgMusic.duration) * 100).toFixed(1);
    }
    if (ticketTime) ticketTime.textContent = formatTime(bgMusic.currentTime);
  }
});

if (ticketProgress) {
  ticketProgress.addEventListener("input", () => {
    if (!bgMusic.duration) return;
    bgMusic.currentTime = (Number(ticketProgress.value) / 100) * bgMusic.duration;
  });
}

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
   11. ĐỒNG HỒ, TRÍCH DẪN THEO GIỜ, TỰ ĐỔI SÁNG/TỐI, LƯỢT GHÉ & TÍN HIỆU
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

  const hourVN = getVietnamHour();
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

  // Nếu người dùng chưa bấm đổi thủ công, tự cập nhật Sáng/Tối khi qua mốc 6h hoặc 18h
  if (localStorage.getItem("rio_theme_manual") !== "1") {
    const autoTheme = getThemeByVietnamHour();
    if (autoTheme !== currentTheme) {
      commitThemeDom(autoTheme);
    }
  }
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

(function initSignalButton() {
  const btn = document.getElementById("signal-btn");
  const label = document.getElementById("signal-btn-label");
  const countEl = document.getElementById("signal-count");
  const ringLayer = document.getElementById("signal-ring-layer");
  if (!btn || !countEl) return;

  let totalSignals = Number(localStorage.getItem("rio_cached_signals") || 0);
  let alreadySent = localStorage.getItem("rio_signal_sent") === "1";

  function renderSignalUi() {
    countEl.textContent = `${totalSignals.toLocaleString("vi-VN")} tín hiệu`;
    btn.classList.toggle("is-sent", alreadySent);
    if (label) label.textContent = alreadySent ? "Đã gửi tín hiệu" : "Gửi một tín hiệu";
  }

  function spawnRipple() {
    if (!ringLayer || reducedMotion) return;
    const wave = document.createElement("span");
    wave.className = "signal-ripple";
    ringLayer.appendChild(wave);
    setTimeout(() => wave.remove(), 1000);
  }

  renderSignalUi();

  fetch(`https://api.counterapi.dev/v1/${CONFIG.counterNamespace}/${CONFIG.signalKey}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data && typeof data.count === "number") {
        totalSignals = data.count;
        localStorage.setItem("rio_cached_signals", String(totalSignals));
        renderSignalUi();
      }
    })
    .catch(() => {});

  btn.addEventListener("click", async () => {
    spawnRipple();
    if (alreadySent) {
      showToast("Cảm ơn bạn đã ghé qua lần nữa");
      return;
    }

    alreadySent = true;
    localStorage.setItem("rio_signal_sent", "1");
    totalSignals += 1;
    localStorage.setItem("rio_cached_signals", String(totalSignals));
    renderSignalUi();
    showToast("Tín hiệu đã được gửi đi");

    try {
      const res = await fetch(`https://api.counterapi.dev/v1/${CONFIG.counterNamespace}/${CONFIG.signalKey}/up`);
      if (res.ok) {
        const data = await res.json();
        if (typeof data.count === "number") {
          totalSignals = data.count;
          localStorage.setItem("rio_cached_signals", String(totalSignals));
          renderSignalUi();
        }
      }
    } catch {}
  });
})();

/* =========================================================
   12. LẤY NÉT ỐNG KÍNH, CHỮ KÝ TỰ VẼ & REVEAL NHẸ
========================================================= */
const sigWrap = document.getElementById("signature-wrap");
const sigPaths = Array.from(document.querySelectorAll(".sig-path"));

sigPaths.forEach((p) => {
  const len = p.getTotalLength();
  p.style.strokeDasharray = `${len}`;
  p.style.strokeDashoffset = reducedMotion ? "0" : `${len}`;
});

if (reducedMotion || !("IntersectionObserver" in window)) {
  document.querySelectorAll(".reveal-soft").forEach((el) => el.classList.add("is-visible"));
  document.querySelectorAll(".soft-focus").forEach((el) => el.classList.add("is-focused"));
  if (sigWrap) sigWrap.classList.add("is-drawn");
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal-soft").forEach((el) => revealObserver.observe(el));

  const focusObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-focused");
        focusObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".soft-focus").forEach((el) => focusObserver.observe(el));

  if (sigWrap) {
    const sigObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          sigWrap.classList.add("is-drawn");
          sigObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    sigObserver.observe(sigWrap);
  }
}

/* =========================================================
   13. TOAST, COPY, CHIA SẺ & THẺ LỜI CHỮ KHỚP GIÂY BÀI NHẠC
========================================================= */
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

(function initSyncedLyricWidget() {
  const widget = document.getElementById("lyric-widget");
  const card = document.getElementById("lyric-card");
  const lineEl = document.getElementById("lyric-line");
  const stepEl = document.getElementById("lyric-step");
  const syncTagEl = document.getElementById("lyric-sync-tag");
  const toggleBtn = document.getElementById("lyric-toggle-btn");
  const toggleLabel = document.getElementById("lyric-toggle-label");
  const portraitEl = document.getElementById("lyric-portrait");

  if (!widget || !card || !lineEl || !LYRIC_TIMELINE.length) return;

  if (portraitEl) {
    portraitEl.addEventListener("error", () => {
      portraitEl.hidden = true;
      card.classList.add("no-portrait");
    });
  }

  let activeIdx = -1;
  let cycleTimer = null;

  function renderLine(nextIndex, animate = true) {
    const clamped = (nextIndex + LYRIC_TIMELINE.length) % LYRIC_TIMELINE.length;
    if (clamped === activeIdx) return;
    activeIdx = clamped;

    const item = LYRIC_TIMELINE[activeIdx];
    const total = String(LYRIC_TIMELINE.length).padStart(2, "0");
    const current = String(activeIdx + 1).padStart(2, "0");

    if (!animate || reducedMotion) {
      lineEl.innerHTML = item.text;
      if (stepEl) stepEl.textContent = `${current} / ${total}`;
      return;
    }

    lineEl.classList.add("is-fading");
    setTimeout(() => {
      lineEl.innerHTML = item.text;
      if (stepEl) stepEl.textContent = `${current} / ${total}`;
      lineEl.classList.remove("is-fading");
    }, 280);
  }

  function findIndexForTime(seconds) {
    let found = 0;
    for (let i = 0; i < LYRIC_TIMELINE.length; i++) {
      if (seconds >= LYRIC_TIMELINE[i].t) {
        found = i;
      } else {
        break;
      }
    }
    return found;
  }

  function syncLyricToMusicTime() {
    if (bgMusic.paused) return;
    const nextIdx = findIndexForTime(bgMusic.currentTime);
    if (nextIdx !== activeIdx) {
      renderLine(nextIdx, true);
    }
  }

  function startIdleCycle() {
    clearInterval(cycleTimer);
    if (reducedMotion || !bgMusic.paused) return;
    cycleTimer = setInterval(() => {
      if (bgMusic.paused && !document.hidden && !motionState.ambientMode && !widget.classList.contains("is-collapsed")) {
        renderLine(activeIdx + 1, true);
      }
    }, 3600);
  }

  function updateSyncMode(isPlaying) {
    if (syncTagEl) syncTagEl.textContent = isPlaying ? "Theo nhạc" : "Tự chạy";
    if (isPlaying) {
      clearInterval(cycleTimer);
      syncLyricToMusicTime();
    } else {
      startIdleCycle();
    }
  }

  onMusicStateChangedForLyrics = updateSyncMode;
  bgMusic.addEventListener("timeupdate", syncLyricToMusicTime);
  bgMusic.addEventListener("seeked", syncLyricToMusicTime);

  function setCollapsed(collapsed) {
    widget.classList.toggle("is-collapsed", collapsed);
    toggleBtn.setAttribute("aria-expanded", String(!collapsed));
    toggleLabel.textContent = collapsed ? "Lời chữ" : "−";
    localStorage.setItem("rio_lyric_collapsed", collapsed ? "1" : "0");
  }

  renderLine(0, false);
  updateSyncMode(!bgMusic.paused);

  if (localStorage.getItem("rio_lyric_collapsed") === "1") {
    setCollapsed(true);
  }

  // Khi đang bật nhạc: chạm thẻ sẽ nhảy sang mốc giây của câu kế tiếp; khi tắt nhạc: đổi câu kế tiếp
  card.addEventListener("click", () => {
    const next = (activeIdx + 1) % LYRIC_TIMELINE.length;
    if (!bgMusic.paused && isFinite(bgMusic.duration)) {
      bgMusic.currentTime = clamp(LYRIC_TIMELINE[next].t, 0, Math.max(0, bgMusic.duration - 0.5));
      renderLine(next, true);
    } else {
      renderLine(next, true);
      startIdleCycle();
    }
  });

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setCollapsed(!widget.classList.contains("is-collapsed"));
  });
})();

/* =========================================================
   14. KHUNG KÝ TÊN BẰNG TAY THẬT (SVG SIGNATURE STUDIO)
========================================================= */
(function initHandSignaturePad() {
  const openBtn = document.getElementById("open-sig-pad");
  const modal = document.getElementById("sig-modal");
  const closeBtn = document.getElementById("sig-close-btn");
  const canvas = document.getElementById("sig-canvas");
  const placeholder = document.getElementById("sig-placeholder");
  const clearBtn = document.getElementById("sig-clear-btn");
  const resetBtn = document.getElementById("sig-reset-btn");
  const copyBtn = document.getElementById("sig-copy-btn");
  const applyBtn = document.getElementById("sig-apply-btn");
  const footerSvg = document.querySelector(".signature-svg");
  const footerWrap = document.getElementById("signature-wrap");

  if (!openBtn || !modal || !canvas || !footerSvg) return;

  const ctx = canvas.getContext("2d");
  const STORAGE_KEY = "rio_custom_signature_paths";
  const DEFAULT_SVG_HTML = footerSvg.innerHTML;
  const SVG_W = 176;
  const SVG_H = 68;

  let strokes = [];
  let activeStroke = null;
  let isDrawing = false;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawCanvas();
  }

  function strokeColor() {
    return getComputedStyle(document.documentElement).getPropertyValue("--accent-warm").trim() || "#D6B4A8";
  }

  function redrawCanvas() {
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    if (!strokes.length) return;

    const sx = rect.width / SVG_W;
    const sy = rect.height / SVG_H;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = strokeColor();

    for (const pts of strokes) {
      if (!pts.length) continue;
      ctx.beginPath();
      ctx.moveTo(pts[0].x * sx, pts[0].y * sy);
      if (pts.length === 1) {
        ctx.lineTo(pts[0].x * sx + 0.5, pts[0].y * sy + 0.5);
      } else {
        for (let i = 1; i < pts.length - 1; i++) {
          const midX = ((pts[i].x + pts[i + 1].x) * 0.5) * sx;
          const midY = ((pts[i].y + pts[i + 1].y) * 0.5) * sy;
          ctx.quadraticCurveTo(pts[i].x * sx, pts[i].y * sy, midX, midY);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x * sx, last.y * sy);
      }
      ctx.stroke();
    }
  }

  function toSvgPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: clamp(((e.clientX - rect.left) / rect.width) * SVG_W, 2, SVG_W - 2),
      y: clamp(((e.clientY - rect.top) / rect.height) * SVG_H, 2, SVG_H - 2)
    };
  }

  function strokesToPathStrings() {
    return strokes
      .filter((pts) => pts.length > 0)
      .map((pts) => {
        const f = (n) => n.toFixed(1);
        if (pts.length === 1) {
          return `M${f(pts[0].x)} ${f(pts[0].y)} L${f(pts[0].x + 0.5)} ${f(pts[0].y + 0.5)}`;
        }
        if (pts.length === 2) {
          return `M${f(pts[0].x)} ${f(pts[0].y)} L${f(pts[1].x)} ${f(pts[1].y)}`;
        }
        let d = `M${f(pts[0].x)} ${f(pts[0].y)}`;
        for (let i = 1; i < pts.length - 1; i++) {
          const mx = (pts[i].x + pts[i + 1].x) * 0.5;
          const my = (pts[i].y + pts[i + 1].y) * 0.5;
          d += ` Q${f(pts[i].x)} ${f(pts[i].y)} ${f(mx)} ${f(my)}`;
        }
        const last = pts[pts.length - 1];
        d += ` L${f(last.x)} ${f(last.y)}`;
        return d;
      });
  }

  function renderPathsToFooter(pathList, replayAnimation = true) {
    footerSvg.innerHTML = "";
    let cumulativeDelay = 0;

    pathList.forEach((d) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("class", "sig-path");
      path.setAttribute("d", d);
      footerSvg.appendChild(path);

      const len = path.getTotalLength();
      const dur = clamp(len / 190, 0.28, 1.15);
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = reducedMotion ? "0" : `${len}`;
      path.style.transitionDuration = `${dur.toFixed(2)}s`;
      path.style.transitionDelay = `${cumulativeDelay.toFixed(2)}s`;
      cumulativeDelay += dur * 0.72;
    });

    if (replayAnimation && footerWrap) {
      footerWrap.classList.remove("is-drawn");
      void footerSvg.getBoundingClientRect();
      requestAnimationFrame(() => footerWrap.classList.add("is-drawn"));
    }
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved) && saved.length) {
      renderPathsToFooter(saved, footerWrap && footerWrap.classList.contains("is-drawn"));
    }
  } catch {}

  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    isDrawing = true;
    activeStroke = [toSvgPoint(e)];
    strokes.push(activeStroke);
    if (placeholder) placeholder.classList.add("is-hidden");
    redrawCanvas();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDrawing || !activeStroke) return;
    const pt = toSvgPoint(e);
    const prev = activeStroke[activeStroke.length - 1];
    if (Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 1.6) {
      activeStroke.push(pt);
      redrawCanvas();
    }
  });

  const endStroke = () => {
    isDrawing = false;
    activeStroke = null;
  };
  canvas.addEventListener("pointerup", endStroke);
  canvas.addEventListener("pointercancel", endStroke);

  function openModal() {
    modal.hidden = false;
    requestAnimationFrame(resizeCanvas);
  }

  function closeModal() {
    modal.hidden = true;
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  clearBtn.addEventListener("click", () => {
    strokes = [];
    if (placeholder) placeholder.classList.remove("is-hidden");
    redrawCanvas();
  });

  resetBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    footerSvg.innerHTML = DEFAULT_SVG_HTML;
    footerSvg.querySelectorAll(".sig-path").forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = reducedMotion ? "0" : `${len}`;
    });
    if (footerWrap) {
      footerWrap.classList.remove("is-drawn");
      void footerSvg.getBoundingClientRect();
      requestAnimationFrame(() => footerWrap.classList.add("is-drawn"));
    }
    showToast("Đã khôi phục chữ ký mặc định");
    closeModal();
  });

  applyBtn.addEventListener("click", () => {
    const paths = strokesToPathStrings();
    if (!paths.length) {
      showToast("Hãy vẽ chữ ký trước khi chạy thử");
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(paths));
    renderPathsToFooter(paths, true);
    closeModal();
    showToast("Đã gắn chữ ký tay vào chân trang");
  });

  copyBtn.addEventListener("click", async () => {
    const paths = strokesToPathStrings();
    if (!paths.length) {
      showToast("Chưa có nét vẽ để sao chép");
      return;
    }
    const snippet = paths
      .map((d, i) => `<path class="sig-path sig-${i + 1}" d="${d}" />`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(snippet);
      showToast("Đã chép mã SVG để dán vào index.html");
    } catch {
      showToast("Trình duyệt chặn chép tự động, hãy thử bấm lại");
    }
  });

  window.addEventListener("resize", () => {
    if (!modal.hidden) resizeCanvas();
  });
})();