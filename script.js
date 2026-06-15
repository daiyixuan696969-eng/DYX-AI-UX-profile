// Register GSAP plugins
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const mainProjects = [
  {
    title: "Paths of life",
    year: 2024,
    type: "main project",
    description:
      "Paths of Life is a short film about the different paths we take through life; it features a main character and graphic forms that metaphorically illustrate the journey.",
    thumb: "./assets/projects/01-paths-of-life.png",
    frames: [
      "./assets/projects/01-paths-of-life-frame-1.webp",
      "./assets/projects/01-paths-of-life-frame-2.webp",
      "./assets/projects/01-paths-of-life-frame-3.webp",
    ],
    url: "https://www.behance.net/gallery/201777435/Paths-Of-Life",
  },
  {
    title: "The disease spread on Tiktok",
    year: 2024,
    type: "main project",
    description:
      "A motion piece for Leo Duff's video about ADD, designed to simplify how the attention deficit brain works through graphic movement.",
    thumb: "./assets/projects/02-the-disease-spread-on-tiktok.png",
    frames: [
      "./assets/projects/02-the-disease-spread-on-tiktok-frame-1.webp",
      "./assets/projects/02-the-disease-spread-on-tiktok-frame-2.webp",
      "./assets/projects/02-the-disease-spread-on-tiktok-frame-3.webp",
    ],
    url: "https://www.behance.net/gallery/221358177/The-disease-spread-on-Tiktok",
  },
  {
    title: "Ah, Psychedelics",
    year: 2025,
    type: "main project",
    description:
      "A scientific explainer exploring the therapeutic potential of psychedelics with sharp graphic rhythm and soft surreal transitions.",
    thumb: "./assets/projects/03-ah-psychedelics.png",
    frames: [
      "./assets/projects/03-ah-psychedelics-frame-1.webp",
      "./assets/projects/03-ah-psychedelics-frame-2.webp",
      "./assets/projects/03-ah-psychedelics-frame-3.webp",
    ],
    url: "https://www.behance.net/gallery/223730619/Ah-PsychedelicsExplainer",
  },
  {
    title: "Thought",
    year: 2025,
    type: "main project",
    description:
      "A visual meditation on the emergence of spontaneous ideas, built from cloudy transitions, abstract systems, and nervous marks.",
    thumb: "./assets/projects/04-thought.png",
    frames: [
      "./assets/projects/04-thought-frame-1.webp",
      "./assets/projects/04-thought-frame-2.webp",
      "./assets/projects/04-thought-frame-3.webp",
    ],
    url: "https://www.behance.net/gallery/217440473/Thought",
  },
];

const thinkingProjects = [
  {
    title: "Jupiter",
    year: 2026,
    type: "thinking project",
    description:
      "Release motion for Jupiter's stablecoin launch, with luminous surfaces and crisp spatial motion.",
    thumb: "./assets/projects/05-jupiter.png",
    frames: [
      "./assets/projects/05-jupiter-frame-1.png",
      "./assets/projects/05-jupiter-frame-2.png",
      "./assets/projects/05-jupiter-frame-3.png",
    ],
    url: "#",
  },
  {
    title: "Chromatik",
    year: 2025,
    type: "thinking project",
    description:
      "A visual and sound experiment where shapes, blend tones, and retro textures collide in playful motion.",
    thumb: "./assets/projects/06-chromatik.png",
    frames: [
      "./assets/projects/06-chromatik-frame-1.webp",
      "./assets/projects/06-chromatik-frame-2.webp",
      "./assets/projects/06-chromatik-frame-3.webp",
    ],
    url: "https://www.behance.net/gallery/238825325/CHROMATIK",
  },
  {
    title: "Digital Travel",
    year: 2024,
    type: "thinking project",
    description:
      "A desktop journey through a simple play button, loading worlds, color, and animated computer interiors.",
    thumb: "./assets/projects/07-digital-travel.png",
    frames: [
      "./assets/projects/07-digital-travel-frame-1.webp",
      "./assets/projects/07-digital-travel-frame-2.webp",
      "./assets/projects/07-digital-travel-frame-3.webp",
    ],
    url: "https://www.behance.net/gallery/191741223/DIgital-Travel",
  },
];

const allProjects = [...mainProjects, ...thinkingProjects];

/* ── DOM refs ── */
const loader = document.querySelector("#loader");
const galleryView = document.querySelector("#galleryView");
const listView = document.querySelector("#listView");
const mainList = document.querySelector("#mainList");
const thinkingList = document.querySelector("#thinkingList");
const hoverPreview = document.querySelector("#hoverPreview");
const modal = document.querySelector("#projectModal");
const aboutPanel = document.querySelector("#aboutPanel");
const menuPanel = document.querySelector("#menuPanel");
const soundButton = document.querySelector("#soundButton");
const aboutScroll = document.querySelector("#aboutScroll");
const searchParams = new URLSearchParams(window.location.search);

const gsapInstance = window.gsap ?? null;
if (gsapInstance) {
  gsapInstance.defaults({ ease: "power3.out", duration: 0.45, overwrite: "auto" });
}

/* ── Audio ── */
const audioState = { enabled: false, ambientPlaying: false, muted: false };
const sounds = {
  ambient: new Audio("./assets/sounds/ambient.ogg"),
  hover: new Audio("./assets/sounds/hover.ogg"),
  close: new Audio("./assets/sounds/close.ogg"),
  longclick: new Audio("./assets/sounds/longclick.ogg"),
  switch: new Audio("./assets/sounds/switch.ogg"),
  menuHome: new Audio("./assets/sounds/menu/home.ogg"),
  menuAbout: new Audio("./assets/sounds/menu/about.ogg"),
};
let overlayTimeline = null;

sounds.ambient.loop = true;
sounds.ambient.volume = 0.42;
sounds.hover.volume = 1;
sounds.close.volume = 0.7;
sounds.longclick.volume = 0.5;
sounds.switch.volume = 0.5;
sounds.menuHome.volume = 0.25;
sounds.menuAbout.volume = 0.25;

function playOneShot(sound) {
  if (!sound || audioState.muted) return;
  sound.currentTime = 0;
  sound.play().catch(() => {});
}
function resumeAmbient() {
  if (!audioState.enabled || audioState.muted || document.body.classList.contains("overlay-open")) return;
  sounds.ambient.play().then(() => { audioState.ambientPlaying = true; }).catch(() => {});
}
function pauseAmbient() {
  sounds.ambient.pause();
  audioState.ambientPlaying = false;
}
function setSoundEnabled(enabled) {
  audioState.enabled = enabled;
  audioState.muted = !enabled;
  soundButton.classList.toggle("enabled", enabled);
  if (enabled) resumeAmbient(); else pauseAmbient();
}
function enterSite() {
  if (!gsapInstance) { loader.classList.add("hidden"); return; }
  gsapInstance.to(loader, {
    yPercent: 102, autoAlpha: 0, duration: 0.74, ease: "power3.inOut",
    onComplete: () => loader.classList.add("hidden"),
  });
}

/* ── Overlay Transitions ── */
function beginOverlayTransition(callback) {
  if (!gsapInstance) {
    document.body.classList.add("overlay-entering");
    setTimeout(() => { document.body.classList.add("overlay-open"); document.body.classList.remove("overlay-entering"); callback(); }, 260);
    return;
  }
  overlayTimeline?.kill();
  document.body.classList.add("overlay-entering");
  overlayTimeline = gsapInstance.timeline();
  overlayTimeline
    .to(".stage", { autoAlpha: 0, scale: 0.987, filter: "blur(3px)", duration: 0.28, ease: "power2.inOut" })
    .add(() => { document.body.classList.add("overlay-open"); document.body.classList.remove("overlay-entering"); callback(); });
}
function endOverlayTransition() {
  document.body.classList.remove("overlay-open");
  if (gsapInstance) {
    gsapInstance.to(".stage", { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.32, ease: "power2.out" });
  }
  resumeAmbient();
}

document.querySelector("#enterSound").addEventListener("click", () => { setSoundEnabled(true); enterSite(); });
document.querySelector("#enterMuted").addEventListener("click", () => { setSoundEnabled(false); enterSite(); });

/* ══════════════════════════════════════════════════════
   Particle Background — ported from reactbits.dev/Particles
   Three.js POINTS with sine-wave drift + slow rotation
/* ══════════════════════════════════════════════════════
   3D Infinite Gallery — ported from shadway/3d-gallery-photography
   Uses Three.js with ShaderMaterial (cloth/flag effect)
   ══════════════════════════════════════════════════════ */

// Collect all gallery image sources (thumbs + frames + extras)
const galleryImageSources = [];
const galleryImageMeta = []; // { project | null, projectIndex: -1 }
let projectIndexMap = {}; // thumb → index in allProjects
allProjects.forEach((p, i) => { projectIndexMap[p.thumb] = i; });

mainProjects.forEach((p) => { galleryImageSources.push(p.thumb); galleryImageMeta.push({ project: p, projectIndex: projectIndexMap[p.thumb] }); });
thinkingProjects.forEach((p) => { galleryImageSources.push(p.thumb); galleryImageMeta.push({ project: p, projectIndex: projectIndexMap[p.thumb] }); });
mainProjects.forEach((p) => {
    p.frames.forEach((f) => {
      galleryImageSources.push(f);
      galleryImageMeta.push({ project: p, projectIndex: projectIndexMap[p.thumb] });
    });
  });
  thinkingProjects.forEach((p) => {
    p.frames.forEach((f) => {
      galleryImageSources.push(f);
      galleryImageMeta.push({ project: p, projectIndex: projectIndexMap[p.thumb] });
    });
  });
galleryImageSources.push("./assets/projects/08-mercedes-amg-frame-2.jpg"); galleryImageMeta.push({ project: null, projectIndex: -1 });
galleryImageSources.push("./assets/projects/09-purity-revealed-frame-2.webp"); galleryImageMeta.push({ project: null, projectIndex: -1 });

const DEPTH_RANGE = 50;
const MAX_H_OFFSET = 8;
const MAX_V_OFFSET = 8;
const VISIBLE_COUNT = Math.min(galleryImageSources.length, 12);

// Compute spatial positions using golden-angle distribution (no overlap)
function computeSpatialPositions(count) {
  const positions = [];
  for (let i = 0; i < count; i++) {
    const hAngle = (i * 2.618) % (Math.PI * 2);
    const vAngle = (i * 1.618 + Math.PI / 3) % (Math.PI * 2);
    const hRadius = (i % 3) * 1.2;
    const vRadius = ((i + 1) % 4) * 0.8;
    positions.push({
      x: (Math.sin(hAngle) * hRadius * MAX_H_OFFSET) / 3,
      y: (Math.cos(vAngle) * vRadius * MAX_V_OFFSET) / 4,
    });
  }
  return positions;
}

const spatialPositions = computeSpatialPositions(VISIBLE_COUNT);

// Standard material with transparency — simpler and more reliable
function createClothMaterial() {
  return new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 1.0,
    side: THREE.DoubleSide
  });
}

// ── Three.js Gallery State ──
let scene, camera, renderer, clock;
let planes = [];        // { mesh, material, imageIndex, z, spatialIdx }
let scrollVelocity = 0;
let autoPlay = true;
let lastInteractionTime = Date.now();
let galleryInitialized = false;
let galleryHoveredPlaneIdx = -1;

// Raycaster for hover detection
const raycaster = typeof THREE !== 'undefined' ? new THREE.Raycaster() : null;
const mouse = typeof THREE !== 'undefined' ? new THREE.Vector2(-999, -999) : null;

function initGallery() {
  try {
    console.log('[Gallery] initGallery called');
    if (typeof THREE === 'undefined') {
      console.error('[Gallery] Three.js NOT loaded');
      console.warn('Three.js not loaded, gallery unavailable');
      return;
    }
    console.log('[Gallery] Three.js OK, version:', THREE.REVISION);
    const container = document.getElementById("galleryCanvas");
    if (!container) { console.error('[Gallery] #galleryCanvas NOT FOUND'); return; }
    console.log('[Gallery] container:', container.clientWidth, 'x', container.clientHeight);
    if (galleryInitialized) { console.log('[Gallery] already initialized, skipping'); return; }
    console.log('[Gallery] starting initialization...');

    // Ensure container has dimensions
    const cw = container.clientWidth || window.innerWidth;
    const ch = container.clientHeight || window.innerHeight;

    // Scene
    scene = new THREE.Scene();

    // Camera — positioned closer for better visibility
    camera = new THREE.PerspectiveCamera(60, cw / ch, 0.1, 200);
    camera.position.set(0, 0, DEPTH_RANGE * 0.4);  // Was 0.6, now 0.4 = closer
    camera.lookAt(0, 0, 0);  // Look at center instead of behind

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(cw, ch);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    console.log('[Gallery] Canvas appended! Size:', cw, 'x', ch, 'Container children now:', container.children.length);

    clock = new THREE.Clock();

    // Load textures
    const texLoader = new THREE.TextureLoader();
  const totalImages = galleryImageSources.length;

  let texturesLoaded = 0;
  const textures = new Array(totalImages);

  galleryImageSources.forEach((src, idx) => {
    console.log('[Gallery] Loading texture:', src);
    texLoader.load(src, (texture) => {
      console.log('[Gallery] Texture loaded OK:', src);
      texture.colorSpace = THREE.SRGBColorSpace;
      textures[idx] = texture;
      texturesLoaded++;
      if (texturesLoaded === totalImages) {
        console.log('[Gallery] All textures loaded:', totalImages);
        buildPlanes(textures);
      }
    }, undefined, (err) => {
      console.error('[Gallery] Texture FAILED:', src, err);
      textures[idx] = null;
      texturesLoaded++;
      if (texturesLoaded === totalImages) {
        buildPlanes(textures);
      }
    });
  });

  // Interaction — wheel
  renderer.domElement.addEventListener("wheel", (event) => {
    event.preventDefault();
    scrollVelocity += event.deltaY * 0.01 * 1.2;
    autoPlay = false;
    lastInteractionTime = Date.now();
  }, { passive: false });

  // Interaction — keyboard
  document.addEventListener("keydown", (event) => {
    if (!galleryView.classList.contains("active")) return;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      scrollVelocity -= 2 * 1.2;
      autoPlay = false;
      lastInteractionTime = Date.now();
    } else if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      scrollVelocity += 2 * 1.2;
      autoPlay = false;
      lastInteractionTime = Date.now();
    }
  });

  // Interaction — touch
  let touchStartX = 0;
  renderer.domElement.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
    autoPlay = false;
    lastInteractionTime = Date.now();
  }, { passive: true });
  renderer.domElement.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) scrollVelocity += dx > 0 ? -3 : 3;
  }, { passive: true });

  // Interaction — mouse hover
  renderer.domElement.addEventListener("mousemove", (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  });
  renderer.domElement.addEventListener("mouseleave", () => {
    mouse.set(-999, -999);
  });

  // Interaction — click on front plane
  renderer.domElement.addEventListener("click", () => {
    if (galleryHoveredPlaneIdx >= 0) {
      const plane = planes[galleryHoveredPlaneIdx];
      if (plane) {
        const meta = galleryImageMeta[plane.imageIndex];
        if (meta && meta.project) openProject(meta.project, meta.projectIndex);
      }
    }
  });

  // Resize
  window.addEventListener("resize", () => {
    if (!renderer) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  galleryInitialized = true;

  // Visual diagnostic overlay
  const diag = () => {
    let el = document.getElementById('gDiag');
    if (!el) {
      el = document.createElement('div');
      el.id = 'gDiag';
      el.style.cssText = 'position:fixed;left:10px;top:10px;z-index:9999;background:rgba(0,0,0,0.85);color:#0f0;padding:12px 16px;font:11px/1.5 monospace;border-radius:8px;pointer-events:none;max-width:360px;white-space:pre;';
      document.body.appendChild(el);
    }
    const p = planes[0] || {};
    el.textContent = [
      'canvas: ' + !!document.querySelector('#galleryCanvas canvas'),
      'planes: ' + planes.length,
      'p0 pos: ' + (p.mesh ? p.mesh.position.x.toFixed(1) + ',' + p.mesh.position.y.toFixed(1) + ',' + p.mesh.position.z.toFixed(1) : 'n/a'),
      'p0 opacity: ' + (p.material ? p.material.opacity : 'n/a'),
      'p0 map: ' + (p.material && p.material.map ? 'yes' : 'no'),
      'renderer: ' + !!renderer,
      'scene child: ' + (scene ? scene.children.length : 0),
      'cam pos: ' + (camera ? camera.position.z.toFixed(1) : 'n/a'),
      'scrollVel: ' + scrollVelocity.toFixed(3),
      'autoPlay: ' + autoPlay,
    ].join('\n');
  };
  setTimeout(diag, 2000);
  setInterval(diag, 3000);
  } catch (err) {
    console.error('Gallery init failed:', err);
    console.error('Gallery error stack:', err.stack);
  }
}

function createRoundedPlaneGeometry(width, height, radius, segments) {
  const shape = new THREE.Shape();
  const w = width / 2, h = height / 2, r = Math.min(radius, Math.min(w, h));
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -w + r, -h, -h);
  return new THREE.ShapeGeometry(shape, segments || 32);
}

function buildPlanes(textures) {
  const totalImages = galleryImageSources.length;
  console.log('[Gallery] buildPlanes called, textures:', textures.length, 'sources:', totalImages, 'VISIBLE_COUNT:', VISIBLE_COUNT);
  console.log('[Gallery] Non-null textures:', textures.filter(t => t !== null).length);
  let visiblePlanes = 0;
  for (let i = 0; i < VISIBLE_COUNT; i++) {
    const imageIndex = i % totalImages;
    const texture = textures[imageIndex];
    
    // DEBUG: Use bright colored materials to verify rendering
    const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff];
    const material = new THREE.MeshBasicMaterial({
      color: colors[i % colors.length],
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide
    });
    
    // If texture loaded, use it instead
    if (texture) {
      material.map = texture;
      material.color = new THREE.Color(0xffffff);
    }

    // Calculate aspect-ratio scale first — INCREASED for visibility
    let scaleX = 8, scaleY = 8;  // Was 3, now 8 for better visibility
    if (texture && texture.image) {
      const aspect = texture.image.width / texture.image.height;
      if (aspect > 1) { scaleX = 8 * aspect; } else { scaleY = 8 / aspect; }
    }

    // Rounded geometry — radius proportional to smaller dimension after scaling
    const cornerRadius = Math.min(scaleX, scaleY) * 0.05;
    const geometry = createRoundedPlaneGeometry(1, 1, cornerRadius, 64);

    const mesh = new THREE.Mesh(geometry, material);

    mesh.scale.set(scaleX, scaleY, 1);

    const z = ((DEPTH_RANGE / VISIBLE_COUNT) * i) % DEPTH_RANGE;
    const sp = spatialPositions[i];

    mesh.position.set(sp.x, sp.y, z - DEPTH_RANGE / 2);

    scene.add(mesh);
    planes.push({ mesh, material, imageIndex, z, spatialIdx: i });
  }
  console.log('[Gallery] Created', planes.length, 'planes');
  console.log('[Gallery] Camera position:', camera.position.x, camera.position.y, camera.position.z);

  // Start render loop
  animateGallery();
}

function smoothstep(edge0, edge1, value) {
  const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function animateGallery() {
  requestAnimationFrame(animateGallery);

  const delta = clock.getDelta();
  const elapsed = clock.getElapsedTime();
  const totalImages = galleryImageSources.length;

  // Auto-play: resume after 3s inactivity
  if (Date.now() - lastInteractionTime > 3000) {
    autoPlay = true;
  }
  if (autoPlay) {
    scrollVelocity += 0.3 * delta;
  }

  // Damping
  scrollVelocity *= 0.95;

  const halfRange = DEPTH_RANGE / 2;
  const imageAdvance = totalImages > 0 ? VISIBLE_COUNT % totalImages || totalImages : 0;

  const fadeStart = 0.34;
  const fadeEnd = 0.96;
  const blurStart = 0.12;
  const maxBlur = 4.2;

  // Update each plane
  let visibleCount = 0;
  planes.forEach((plane) => {
    let newZ = plane.z + scrollVelocity * delta * 10;

    // Wrap Z
    let wrapsFwd = 0, wrapsBwd = 0;
    if (newZ >= DEPTH_RANGE) {
      wrapsFwd = Math.floor(newZ / DEPTH_RANGE);
      newZ -= DEPTH_RANGE * wrapsFwd;
    } else if (newZ < 0) {
      wrapsBwd = Math.ceil(-newZ / DEPTH_RANGE);
      newZ += DEPTH_RANGE * wrapsBwd;
    }

    if (wrapsFwd > 0 && totalImages > 0) {
      plane.imageIndex = (plane.imageIndex + wrapsFwd * imageAdvance) % totalImages;
    }
    if (wrapsBwd > 0 && totalImages > 0) {
      plane.imageIndex = ((plane.imageIndex - wrapsBwd * imageAdvance) % totalImages + totalImages) % totalImages;
    }

    plane.z = ((newZ % DEPTH_RANGE) + DEPTH_RANGE) % DEPTH_RANGE;

    const sp = spatialPositions[plane.spatialIdx];
    const worldZ = plane.z - halfRange;
    plane.mesh.position.set(sp.x, sp.y, worldZ);

    // Compute normalized position for fade/blur
    const norm = plane.z / DEPTH_RANGE;

    // Full clarity near the center, then fade out toward both depth edges.
    const distanceFromCenter = Math.abs(norm - 0.5) * 2;
    let opacity = 1 - smoothstep(fadeStart, fadeEnd, distanceFromCenter);
    opacity = Math.max(0, Math.min(1, opacity));

    // Blur ramps up only after the image leaves the focused center band.
    let blur = maxBlur * smoothstep(blurStart, 1, distanceFromCenter);
    blur = Math.max(0, Math.min(maxBlur, blur));

    // Update opacity for standard material
    plane.material.opacity = opacity;
  });

  // Hover detection via raycaster
  raycaster.setFromCamera(mouse, camera);
  const meshes = planes.map(p => p.mesh);
  const intersects = raycaster.intersectObjects(meshes);
  let hoveredIdx = -1;

  if (intersects.length > 0) {
    const hitMesh = intersects[0].object;
    hoveredIdx = planes.findIndex(p => p.mesh === hitMesh);
    renderer.domElement.style.cursor = "pointer";
  } else {
    renderer.domElement.style.cursor = "grab";
  }

  planes.forEach((plane, i) => {
    // isHovered hover effect not available in MeshBasicMaterial — skip
  });

  galleryHoveredPlaneIdx = hoveredIdx;

  // Update caption for the nearest-to-camera visible plane
  updateGalleryCaption();

  renderer.render(scene, camera);
  
  // Debug: log first frame
  if (!window.__galleryFirstFrameLogged) {
    window.__galleryFirstFrameLogged = true;
    console.log('[Gallery] First frame rendered, planes count:', planes.length);
    if (planes.length > 0) {
      console.log('[Gallery] First plane position:', planes[0].mesh.position);
      console.log('[Gallery] First plane opacity:', planes[0].material.opacity);
    }
  }
}

function updateGalleryCaption() {
  // Find the plane closest to camera (highest worldZ = nearest)
  let nearestPlane = null;
  let nearestZ = -Infinity;
  planes.forEach((plane) => {
    if (plane.material.opacity > 0.5) {
      if (plane.mesh.position.z > nearestZ) {
        nearestZ = plane.mesh.position.z;
        nearestPlane = plane;
      }
    }
  });

  const captionEl = document.getElementById("galleryCenterTitle");
  const titleEl = document.getElementById("galleryCaptionTitle");
  const kickerEl = document.getElementById("galleryCaptionKicker");

  if (nearestPlane) {
    const meta = galleryImageMeta[nearestPlane.imageIndex];
    if (meta && meta.project) {
      titleEl.textContent = meta.project.title;
      kickerEl.textContent = `${meta.project.type} • ${meta.project.year}`;
      captionEl.classList.add("visible");
    } else {
      captionEl.classList.remove("visible");
    }
  } else {
    captionEl.classList.remove("visible");
  }
}

function destroyGallery() {
  if (renderer) {
    renderer.dispose();
    renderer.domElement?.remove();
    renderer = null;
  }
  planes.forEach(p => {
    p.material.dispose();
    p.mesh.geometry.dispose();
  });
  planes = [];
  scene = null;
  camera = null;
  galleryInitialized = false;
}

/* ── List View Rendering ── */
function renderList(target, projects) {
  target.innerHTML = "";
  projects.forEach((project) => {
    const item = document.createElement("button");
    item.className = "project-line";
    item.textContent = project.title;
    item.addEventListener("click", () => openProject(project));
    item.addEventListener("mouseenter", () => {
      playOneShot(sounds.hover);
      hoverPreview.innerHTML = `<img src="${project.thumb}" alt="">`;
      hoverPreview.classList.add("visible");
    });
    item.addEventListener("mousemove", (event) => {
      hoverPreview.style.left = `${event.clientX + 170}px`;
      hoverPreview.style.top = `${event.clientY + 14}px`;
    });
    item.addEventListener("mouseleave", () => hoverPreview.classList.remove("visible"));
    target.appendChild(item);
  });
}

/* ── Mode Switch ── */
function setMode(mode) {
  const currentMode = galleryView.classList.contains("active") ? "gallery" : "list";
  if (currentMode !== mode) playOneShot(sounds.switch);
  document.querySelectorAll(".mode").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  galleryView.classList.toggle("active", mode === "gallery");
  listView.classList.toggle("active", mode === "list");
  if (gsapInstance) {
    gsapInstance.to(galleryView, { autoAlpha: mode === "gallery" ? 1 : 0, duration: 0.32 });
    gsapInstance.to(listView, { autoAlpha: mode === "list" ? 1 : 0, duration: 0.32 });
  }
  if (mode === "gallery") {
    if (!galleryInitialized) initGallery();
  }
}

document.querySelectorAll(".mode").forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

document.querySelector("#brandButton").addEventListener("click", () => {
  closeAbout(); closeModal(); closeMenu(); setMode("gallery");
});

/* ── Project Modal ── */
let currentProjectIndex = -1;
let currentProjectArray = [];

function openProject(project, indexInArray) {
  console.log('[DEBUG] openProject called:', project.title, 'index:', indexInArray);
  pauseAmbient();
  playOneShot(sounds.longclick);

  // Hero image
  const heroImg = document.querySelector("#modalHero");
  heroImg.src = project.thumb;
  heroImg.alt = project.title;

  // Video (if available)
  const hero = document.querySelector("#projectHero");
  const vid = document.querySelector("#modalVideo");
  hero.classList.remove("video-mode");
  vid.src = project.video || "";
  vid.load();

  // Text content
  document.querySelector("#modalKicker").textContent = `${project.type} · ${project.year}`;
  document.querySelector("#modalTitle").textContent = project.title;
  document.querySelector("#modalDescription").textContent = project.description;

  // CTA link
  const link = document.querySelector("#modalLink");
  link.href = project.url || "#";
  link.style.display = project.url && project.url !== "#" ? "inline-flex" : "none";

  // Frame strip
  document.querySelector("#frameStrip").innerHTML = project.frames
    .map((frame) => `<img src="${frame}" alt="${project.title} frame">`)
    .join("");

  currentProjectArray = allProjects;
  currentProjectIndex = indexInArray;

  // Next Up preview (pacome style)
  const nextUpSection = document.querySelector("#projectNextUp");
  const nextUpCard = document.querySelector("#nextUpCard");
  const nextUpImg = document.querySelector("#nextUpImage");
  const nextUpTitle = document.querySelector("#nextUpTitle");
  const nextIdx = indexInArray < allProjects.length - 1 ? indexInArray + 1 : -1;

  if (nextIdx >= 0) {
    const nextProj = allProjects[nextIdx];
    nextUpImg.src = nextProj.thumb;
    nextUpImg.alt = nextProj.title;
    nextUpTitle.textContent = nextProj.title;
    nextUpCard.onclick = (e) => { e.preventDefault(); openProject(nextProj, nextIdx); };
    nextUpSection.style.display = "";
  } else {
    // Last project – hide next up
    nextUpSection.style.display = "none";
  }

  modal.scrollTo({ top: 0, behavior: "auto" });

  const openingFromAbout = aboutPanel.classList.contains("open");
  closeMenu();

  if (openingFromAbout) {
    aboutPanel.classList.remove("open");
    aboutPanel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("about-open");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    return;
  }

  beginOverlayTransition(() => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    // Init scroll-reveal animations and parallax after modal opens
    requestAnimationFrame(initModalScrollEffects);
  });
}

function closeModal() {
  if (!modal.classList.contains("open")) return;
  playOneShot(sounds.close);
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  // Reset scroll-reveal and parallax state
  destroyModalScrollEffects();
  modal.querySelectorAll(".scroll-reveal").forEach((el) => el.classList.remove("revealed"));
  modal.querySelectorAll(".frame-strip img").forEach((el) => el.classList.remove("frame-revealed"));
  const backHome = document.querySelector("#backHome");
  if (backHome) backHome.classList.remove("revealed");
  const heroImg = document.querySelector("#modalHero");
  if (heroImg) heroImg.style.transform = "";
  const heroEl = document.querySelector("#projectHero");
  if (heroEl) heroEl.style.opacity = "";

  // Stop video
  const vid = document.querySelector("#modalVideo");
  vid.pause();
  vid.src = "";

  setTimeout(endOverlayTransition, 120);
}

/* ── Modal: Scroll-triggered effects (reveal + parallax) ── */
let modalScrollAnimActive = false;

function initModalScrollEffects() {
  if (modalScrollAnimActive) return;
  modalScrollAnimActive = true;

  const modalEl = modal;
  const heroEl = document.querySelector("#projectHero");
  const heroImg = document.querySelector("#modalHero");

  // ── Hero parallax on scroll ──
  function onModalScroll() {
    if (!modal.classList.contains("open")) return;
    const scrolled = modalEl.scrollTop;
    const heroHeight = heroEl.offsetHeight;

    // Parallax: move hero image by ~30% of scroll, capped
    if (scrolled < heroHeight) {
      const parallaxOffset = Math.min(scrolled * 0.25, 120);
      heroImg.style.transform = `translateY(${parallaxOffset}px) scale(1.08)`;
      heroEl.style.opacity = Math.max(1 - scrolled / heroHeight * 0.6, 0.4);
    }

    // ── Scroll-reveal content elements ──
    const revealTargets = modalEl.querySelectorAll(".scroll-reveal");
    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      if (rect.top < windowH * 0.88 && rect.bottom > 0) {
        el.classList.add("revealed");
      }
    });

    // ── Frame strip staggered reveal ──
    const frameImgs = modalEl.querySelectorAll(".frame-strip img");
    frameImgs.forEach((img, i) => {
      const rect = img.getBoundingClientRect();
      const windowH = window.innerHeight;
      if (rect.top < windowH * 0.85 && rect.bottom > 0) {
        setTimeout(() => img.classList.add("frame-revealed"), i * 100);
      }
    });

    // ── Back home reveal ──
    const backHome = document.querySelector("#backHome");
    if (backHome) {
      const rect = backHome.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        backHome.classList.add("revealed");
      }
    }
  }

  modalEl.removeEventListener("scroll", onModalScroll);
  modalEl.addEventListener("scroll", onModalScroll, { passive: true });

  // Trigger once on open to catch elements already in view
  setTimeout(onModalScroll, 80);
}

function destroyModalScrollEffects() {
  modalScrollAnimActive = false;
}

/* ── Modal: video play & nav buttons ── */
document.querySelector("#projectHero").addEventListener("click", () => {
  const vid = document.querySelector("#modalVideo");
  const hero = document.querySelector("#projectHero");
  if (!vid.src || vid.src === window.location.href) return; // no video
  if (vid.paused) {
    vid.play();
    hero.classList.add("video-mode");
  } else {
    vid.pause();
    hero.classList.remove("video-mode");
  }
});

// Next Up card click is handled inline in openProject()
document.querySelector("#backHome").addEventListener("click", (e) => {
  e.preventDefault();
  closeModal();
  setMode("gallery");
});

function openAbout() {
  pauseAmbient();
  playOneShot(sounds.longclick);
  beginOverlayTransition(() => {
    aboutScroll.scrollTo({ top: 0, behavior: "auto" });
    aboutPanel.classList.add("open");
    aboutPanel.setAttribute("aria-hidden", "false");
    document.body.classList.add("about-open");
    // Init Pacome-style scroll text animation
    initAboutScrollText();
    initAboutCarousel();
  });
}

function closeAbout() {
  if (!aboutPanel.classList.contains("open")) return;
  playOneShot(sounds.close);
  aboutPanel.classList.remove("open");
  aboutPanel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("about-open");
  resumeAmbient();
  setTimeout(endOverlayTransition, 120);
}

document.querySelector("#modalClose").addEventListener("click", closeModal);
document.querySelector("#aboutClose").addEventListener("click", closeAbout);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { closeModal(); closeAbout(); closeMenu(); }
});

function openMenu() { menuPanel.classList.add("open"); menuPanel.setAttribute("aria-hidden", "false"); }
function closeMenu() { menuPanel.classList.remove("open"); menuPanel.setAttribute("aria-hidden", "true"); }

document.querySelector("#menuButton").addEventListener("click", openMenu);
document.querySelector("#menuClose").addEventListener("click", closeMenu);
menuPanel.addEventListener("click", (event) => { if (event.target === menuPanel) closeMenu(); });

document.querySelectorAll("[data-menu-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.menuAction;
    closeMenu();
    if (action === "works") { playOneShot(sounds.menuHome); closeAbout(); setMode("list"); }
    if (action === "about" || action === "contact") { playOneShot(sounds.menuAbout); openAbout(); }
  });
});

document.querySelector("#showreelButton").addEventListener("click", () => {
  openProject({
    title: "Showreel 2025", year: 2025, type: "motion reel",
    description: "The source portfolio opens a showreel video. This local prototype keeps the reel thumbnail and interaction shell ready for your final video file.",
    thumb: "./assets/ui/reel-thumbnail.png",
    frames: [mainProjects[0].thumb, mainProjects[1].thumb, mainProjects[2].thumb],
    url: "#",
  });
});

soundButton.addEventListener("click", () => { setSoundEnabled(!audioState.enabled); });

/* ── About: MagicText-style scroll reveal ── */
let aboutScrollAnim = null;
const aboutScrollTriggers = [];

function initAboutScrollText() {
  // Cleanup previous
  if (aboutScrollAnim) {
    aboutScrollAnim.kill();
    aboutScrollAnim = null;
  }
  aboutScrollTriggers.forEach((st) => st.kill());
  aboutScrollTriggers.length = 0;

  const section = document.getElementById("aboutTextSection");
  if (!section) return;
  const textEl = document.getElementById("aboutScrollText");
  if (!textEl) return;

  // Collect all tokens in document order (words + images + bare text)
  const tokens = [];
  Array.from(textEl.childNodes).forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const trimmed = (node.textContent || "").trim();
      if (trimmed) {
        trimmed.split(/\s+/).forEach((word) => {
          tokens.push({ type: "word", text: word });
        });
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.classList && node.classList.contains("word")) {
        tokens.push({ type: "word", text: node.textContent || "" });
      } else if (node.classList && node.classList.contains("about-inline-img")) {
        tokens.push({
          type: "image",
          src: node.getAttribute("src"),
          alt: node.getAttribute("alt") || "",
        });
      }
    }
  });
  if (!tokens.length) return;

  // Rebuild textEl with ghost + foreground wrappers
  textEl.innerHTML = "";
  const wrappers = [];

  tokens.forEach((t) => {
    const wrapper = document.createElement("span");
    wrapper.className = "word-wrapper" + (t.type === "image" ? " img-wrap" : "");

    if (t.type === "word") {
      const ghost = document.createElement("span");
      ghost.className = "word-ghost";
      ghost.textContent = t.text;

      const fg = document.createElement("span");
      fg.className = "word-foreground";
      fg.textContent = t.text;

      wrapper.appendChild(ghost);
      wrapper.appendChild(fg);
    } else {
      const ghostImg = document.createElement("img");
      ghostImg.className = "word-ghost";
      ghostImg.src = t.src;
      ghostImg.alt = t.alt;

      const fgImg = document.createElement("img");
      fgImg.className = "word-foreground";
      fgImg.src = t.src;
      fgImg.alt = t.alt;

      wrapper.appendChild(ghostImg);
      wrapper.appendChild(fgImg);
    }

    textEl.appendChild(wrapper);
    textEl.appendChild(document.createTextNode(" "));

    wrappers.push({
      el: wrapper,
      foreground: wrapper.querySelector(".word-foreground"),
    });
  });

  // ── Per-word ScrollTrigger (MagicText-style) ──
  // Reference: 21st.dev/hextaui/magic-text
  // Ghost layer always visible at 0.2; foreground fades in per-word as user scrolls
  const total = wrappers.length;

  // Foregrounds start invisible; ghost (0.2) ensures text is readable immediately
  wrappers.forEach((w) => {
    if (w.foreground) w.foreground.style.opacity = "0";
  });

  const master = ScrollTrigger.create({
    trigger: section,
    scroller: "#aboutScroll",
    start: "top 80%",   // when section top is at 80% of viewport height (MagicText "start 0.9")
    end: "bottom 20%", // when section bottom is at 20% of viewport height (MagicText "start 0.25")
    onUpdate: (self) => {
      const progress = self.progress;
      wrappers.forEach((w, i) => {
        const s = i / total;
        const e = (i + 1) / total;
        let p = (progress - s) / (e - s);
        p = Math.max(0, Math.min(1, p));
        w.foreground.style.opacity = p;
        if (tokens[i].type === "image") {
          w.foreground.style.transform = `scale(${0.8 + p * 0.2})`;
        }
      });
    },
  });
  aboutScrollTriggers.push(master);

  // Force refresh and trigger initial progress calculation
  ScrollTrigger.refresh();
  
  // Simulate scroll to trigger initial state (panel just opened, scrollTop=0)
  // This ensures foreground starts at opacity 0 and ghost is visible
  const initialProgress = master.progress;
  wrappers.forEach((w, i) => {
    const s = i / total;
    const e = (i + 1) / total;
    let p = (initialProgress - s) / (e - s);
    p = Math.max(0, Math.min(1, p));
    w.foreground.style.opacity = p;
  });
}

/* ── About: Project carousel ── */
function initAboutCarousel() {
  const track = document.querySelector(".about-carousel-track");
  if (!track) return;
  track.innerHTML = ""; // clear

  // Duplicate items for infinite feel (like pacome)
  const items = [...allProjects, ...allProjects]; // double for scroll

  items.forEach((proj, i) => {
    const sizeClass = `size-${i % 4}`;
    const div = document.createElement("div");
    div.className = `about-carousel-item ${sizeClass}`;
    div.innerHTML = `<img src="${proj.thumb}" alt="${proj.title}" /><div class="carousel-overlay"><span>查看项目</span></div>`;
    div.addEventListener("click", () => {
      openProject(proj, allProjects.indexOf(proj));
    });
    track.appendChild(div);
  });
}

// Enhanced scroll listener for carousel parallax
aboutScroll.addEventListener("scroll", () => {
  if (!aboutPanel.classList.contains("open")) return;
  const progress = aboutScroll.scrollTop / Math.max(aboutScroll.scrollHeight - aboutScroll.clientHeight, 1);
  const galleryTrack = document.querySelector(".about-carousel-track");
  if (galleryTrack) galleryTrack.style.transform = `translateX(${-progress * 220}px)`;
});

/* ── Initialize ── */
renderList(mainList, mainProjects);
renderList(thinkingList, thinkingProjects);

console.log('[gallery] Script loaded, THREE:', typeof THREE !== 'undefined' ? 'OK' : 'MISSING');
console.log('[gallery] mainList children:', mainList ? mainList.children.length : 'null');
console.log('[gallery] mode buttons:', document.querySelectorAll('.mode').length);

// Initialize gallery when DOM is ready and Three.js is available
function initializeWhenReady() {
  console.log('[gallery] Checking if ready to initialize...');
  
  // Check if Three.js is loaded
  if (typeof THREE === 'undefined') {
    console.log('[gallery] Three.js not ready yet, waiting...');
    setTimeout(initializeWhenReady, 100);
    return;
  }
  
  console.log('[gallery] Three.js is ready, version:', THREE.REVISION);
  
  // Check if gallery view is active
  const galleryViewActive = galleryView.classList.contains('active');
  console.log('[gallery] Gallery view active:', galleryViewActive);
  
  if (galleryViewActive && !galleryInitialized) {
    console.log('[gallery] Initializing gallery...');
    initGallery();
  } else {
    console.log('[gallery] Gallery not initialized: active=', galleryViewActive, ', initialized=', galleryInitialized);
  }
}

// Start initialization check when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('[gallery] DOM ready, starting init check...');
    setTimeout(initializeWhenReady, 500); // Small delay to let scripts load
  });
} else {
  console.log('[gallery] DOM already ready, starting init check...');
  setTimeout(initializeWhenReady, 500);
}

if (searchParams.has("capture")) {
  requestAnimationFrame(enterSite);
}
