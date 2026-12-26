import * as THREE from '../vendor/three.module.js';

const FLOOR_SPACING = 10.6;
export const FLOOR_SCENES = [
  { file: './assets/scenes/fl00-hq.webp', accent: 0x55dac5, secondary: 0x6e5ea8 },
  { file: './assets/scenes/fl01-agents.webp', accent: 0x55dac5, secondary: 0x615596 },
  { file: './assets/scenes/fl02-robotics.webp', accent: 0x63d6c8, secondary: 0x6c5ea3 },
  { file: './assets/scenes/fl03-voice.webp', accent: 0x55dac5, secondary: 0x7664b5 },
  { file: './assets/scenes/fl04-studio.webp', accent: 0x69d4c7, secondary: 0x685a9e },
  { file: './assets/scenes/fl05-core.webp', accent: 0x55dac5, secondary: 0x6e5ea8 },
];

/**
 * Generates a soft radial glow texture on an offscreen canvas
 * for understated volumetric lighting inside the 3D scene.
 */
function createRadialGlowTexture(innerHex, midHex) {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0, innerHex);
  g.addColorStop(0.35, midHex);
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a subtle 16:9 curved panoramic chamber geometry
 * with accurate UVs for architectural depth parallax during elevator travel.
 */
function createCurvedChamberGeometry(width, height, curveDepth = 1.45) {
  const geo = new THREE.PlaneGeometry(width, height, 36, 2);
  const pos = geo.attributes.position;
  const halfW = width * 0.5;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const normX = x / halfW;
    pos.setZ(i, normX * normX * curveDepth);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * HooshYar AI — Dark Editorial 3D Architectural Tower WebGL Engine
 * Refined deep navy (#080D16) atmosphere, restrained teal (#55DAC5) architectural hairlines,
 * subtle violet ambient light strictly inside the 3D scene, progressive texture loading,
 * RTL/LTR composition balance, prefers-reduced-motion support, and graceful static fallback.
 */
export function createHooshYar3DScene(canvas, callbacks = {}) {
  const { onSelectFloor = () => {}, onTelemetry = () => {}, onFallback = () => {} } = callbacks;

  const isMobile = window.matchMedia('(max-width: 820px)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer = null;
  try {
    if (!canvas) throw new Error('Canvas missing');
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    console.warn('WebGL unavailable; switching to high-resolution static tower backdrop.', err);
    onFallback();
    return createFallbackController(onTelemetry);
  }

  let webglLost = false;
  canvas.addEventListener(
    'webglcontextlost',
    (event) => {
      event.preventDefault();
      webglLost = true;
      onFallback();
    },
    false
  );

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.94;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const voidColor = new THREE.Color(0x080d16);
  scene.background = voidColor;
  scene.fog = new THREE.FogExp2(0x080d16, 0.024);

  const camera = new THREE.PerspectiveCamera(
    isMobile ? 55 : 44,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0, 0, isMobile ? 5.65 : 4.75);

  // =========================================================
  // Restrained Dark Editorial Lighting & Architectural Materials
  // =========================================================
  const ambient = new THREE.AmbientLight(0xc7d6ea, 0.58);
  scene.add(ambient);

  const tealKeyLight = new THREE.PointLight(0x55dac5, 11, 24, 1.6);
  tealKeyLight.position.set(-3.4, 0.9, 3.0);
  scene.add(tealKeyLight);

  // Subtle violet lighting confined strictly inside the 3D spatial depth
  const violetFillLight = new THREE.PointLight(0x7463ad, 8.5, 22, 1.65);
  violetFillLight.position.set(3.4, -0.7, 2.9);
  scene.add(violetFillLight);

  const matGraphite = new THREE.MeshStandardMaterial({
    color: 0x0b1220,
    roughness: 0.34,
    metalness: 0.78,
  });
  const matBrushedMetal = new THREE.MeshStandardMaterial({
    color: 0x9eb3c9,
    roughness: 0.24,
    metalness: 0.88,
  });
  const matTealLine = new THREE.MeshBasicMaterial({
    color: 0x55dac5,
    transparent: true,
    opacity: 0.42,
  });
  const matSlateLine = new THREE.MeshBasicMaterial({
    color: 0x6f7f99,
    transparent: true,
    opacity: 0.28,
  });

  const glowTexTeal = createRadialGlowTexture('rgba(150, 236, 222, 0.46)', 'rgba(85, 218, 197, 0.14)');
  const glowTexViolet = createRadialGlowTexture('rgba(164, 150, 218, 0.36)', 'rgba(110, 94, 168, 0.12)');
  const particleTex = createRadialGlowTexture('rgba(235, 246, 255, 0.85)', 'rgba(85, 218, 197, 0.22)');

  // =========================================================
  // 6 Architectural Floors with Progressive Texture Loading
  // =========================================================
  const textureLoader = new THREE.TextureLoader();
  const chamberGeo = isMobile
    ? createCurvedChamberGeometry(21.2, 11.9, 1.5)
    : createCurvedChamberGeometry(16.8, 9.45, 1.5);
  const floorHitGeo = new THREE.PlaneGeometry(14.5, 8.2);
  const invisibleHitMat = new THREE.MeshBasicMaterial({ visible: false });

  const floorObjects = [];
  const clickableMeshes = [];
  const loadedTextures = new Set();

  function loadFloorTexture(idx) {
    if (loadedTextures.has(idx) || !floorObjects[idx]) return;
    loadedTextures.add(idx);
    const cfg = FLOOR_SCENES[idx];
    const tex = textureLoader.load(cfg.file, (loaded) => {
      loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.minFilter = THREE.LinearMipmapLinearFilter;
      loaded.magFilter = THREE.LinearFilter;
      loaded.anisotropy = Math.min(6, renderer.capabilities.getMaxAnisotropy());
      floorObjects[idx].chamberMat.map = loaded;
      floorObjects[idx].chamberMat.color.setHex(0xd4e2f0);
      floorObjects[idx].chamberMat.needsUpdate = true;
    });
    tex.colorSpace = THREE.SRGBColorSpace;
  }

  let layoutDirection = document.documentElement.dir === 'ltr' ? 1 : -1;

  FLOOR_SCENES.forEach((cfg, idx) => {
    const y = -idx * FLOOR_SPACING;
    const group = new THREE.Group();
    group.position.set(0, y, 0);
    scene.add(group);

    const chamberMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x0c1422),
    });
    const chamberMesh = new THREE.Mesh(chamberGeo, chamberMat);
    chamberMesh.position.set(0, 0, -5.8);
    group.add(chamberMesh);

    // Architectural top/bottom soft frame band for clean floor transitions
    const topVignette = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 1.6),
      new THREE.MeshBasicMaterial({ color: 0x080d16, transparent: true, opacity: 0.56 })
    );
    topVignette.position.set(0, isMobile ? 5.6 : 4.55, -4.1);
    group.add(topVignette);

    // Understated ambient depth light sprite (subtle violet strictly inside 3D scene)
    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: idx % 2 === 0 ? glowTexTeal : glowTexViolet,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    glowSprite.scale.set(5.4, 5.4, 1);
    glowSprite.position.set(isMobile ? 0 : layoutDirection * 1.85, 0.15, -2.7);
    group.add(glowSprite);

    // Subtle architectural geometric accent positioned in the open vista opposite the text dock
    const holoRig = new THREE.Group();
    holoRig.position.set(isMobile ? 0 : layoutDirection * 1.75, 0.08, -1.9);
    group.add(holoRig);

    let customAnim = () => {};

    if (idx === 0) {
      const outerArc = new THREE.Mesh(
        new THREE.TorusGeometry(1.55, 0.006, 10, 84),
        new THREE.MeshBasicMaterial({ color: 0x55dac5, transparent: true, opacity: 0.28 })
      );
      const innerArc = new THREE.Mesh(
        new THREE.TorusGeometry(1.18, 0.004, 10, 72),
        new THREE.MeshBasicMaterial({ color: 0x8fa8c7, transparent: true, opacity: 0.2 })
      );
      innerArc.rotation.x = Math.PI * 0.34;
      holoRig.add(outerArc, innerArc);

      customAnim = (t) => {
        outerArc.rotation.z = t * 0.11;
        outerArc.rotation.x = Math.sin(t * 0.26) * 0.12;
        innerArc.rotation.y = -t * 0.16;
      };
    } else if (idx >= 1 && idx <= 4) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: cfg.accent,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
      });
      const mainRing = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.0045, 10, 88), ringMat);
      const secRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.08, 0.003, 10, 88),
        new THREE.MeshBasicMaterial({
          color: cfg.secondary,
          transparent: true,
          opacity: 0.16,
          blending: THREE.AdditiveBlending,
        })
      );
      holoRig.add(mainRing, secRing);

      // Minimal architectural node marker (replaces noisy wireframe game drone)
      const nodePivot = new THREE.Group();
      const nodeMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.065, 0),
        new THREE.MeshBasicMaterial({ color: 0x55dac5, transparent: true, opacity: 0.55 })
      );
      nodeMesh.position.set(1.68, 0.08, 0.2);
      nodePivot.add(nodeMesh);
      holoRig.add(nodePivot);

      let extraMesh = null;
      if (idx === 3) {
        // Gentle acoustic voice ripple for Floor 03 (HooshAva)
        extraMesh = new THREE.Mesh(
          new THREE.TorusGeometry(2.3, 0.004, 10, 88),
          new THREE.MeshBasicMaterial({
            color: 0x55dac5,
            transparent: true,
            opacity: 0.2,
            blending: THREE.AdditiveBlending,
          })
        );
        holoRig.add(extraMesh);
      }

      const hitMesh = new THREE.Mesh(floorHitGeo, invisibleHitMat);
      hitMesh.position.set(0, 0, -2.2);
      hitMesh.userData.floorIndex = idx;
      group.add(hitMesh);
      clickableMeshes.push(hitMesh);

      customAnim = (t, boost) => {
        mainRing.rotation.z = t * (0.12 + boost * 0.14);
        mainRing.rotation.x = Math.sin(t * 0.32 + idx) * 0.14;
        secRing.rotation.y = -t * 0.15;
        secRing.rotation.x = Math.cos(t * 0.28 + idx) * 0.15;
        ringMat.opacity = 0.17 + boost * 0.14;
        nodePivot.rotation.y = t * 0.28 + idx * 0.9;
        nodeMesh.position.y = Math.sin(t * 1.1 + idx) * 0.14;

        if (idx === 3 && extraMesh) {
          const wave = 1 + Math.sin(t * 2.0) * 0.045;
          extraMesh.scale.setScalar(wave);
          extraMesh.rotation.z = -t * 0.14;
        }
      };
    } else if (idx === 5) {
      const g1 = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.014, 12, 84), matBrushedMetal);
      const g2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.25, 0.006, 10, 84),
        new THREE.MeshBasicMaterial({ color: 0x55dac5, transparent: true, opacity: 0.3 })
      );
      holoRig.position.set(0, 0, -1.7);
      holoRig.add(g1, g2);

      customAnim = (t) => {
        g1.rotation.x = t * 0.16;
        g1.rotation.y = t * 0.14;
        g2.rotation.y = -t * 0.22;
        g2.rotation.z = t * 0.11;
      };
    }

    // Architectural graphite floor slab between levels
    if (idx < FLOOR_SCENES.length - 1) {
      const dividerY = -FLOOR_SPACING * 0.5;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(19.5, 1.32, 2.2), matGraphite);
      slab.position.set(0, dividerY, -3.55);
      group.add(slab);

      const topBevel = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.024, 0.06), matTealLine);
      topBevel.position.set(0, dividerY + 0.66, -2.42);
      const botBevel = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.02, 0.06), matSlateLine);
      botBevel.position.set(0, dividerY - 0.66, -2.42);
      group.add(topBevel, botBevel);
    }

    floorObjects.push({
      index: idx,
      y,
      group,
      chamberMat,
      holoRig,
      glowSprite,
      boost: 0,
      customAnim,
    });
  });

  // Prioritize Floor 00 immediately for fast FCP, then queue lower floors gently
  loadFloorTexture(0);
  const deferQueue = () => {
    [1, 2, 3, 4, 5].forEach((idx, order) => {
      setTimeout(() => loadFloorTexture(idx), 250 + order * 180);
    });
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(deferQueue, { timeout: 1200 });
  } else {
    setTimeout(deferQueue, 350);
  }

  // =========================================================
  // Architectural Glass Elevator Mullions Spanning All 6 Floors
  // =========================================================
  const totalHeight = FLOOR_SPACING * (FLOOR_SCENES.length + 0.5);
  const shaftCenterY = -FLOOR_SPACING * ((FLOOR_SCENES.length - 1) * 0.5);
  const railX = isMobile ? 2.9 : 5.75;

  [-railX, railX].forEach((rx, i) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, totalHeight, 0.22), matGraphite);
    pillar.position.set(rx, shaftCenterY, -2.25);
    scene.add(pillar);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(0.016, totalHeight, 0.03),
      i === 0 ? matTealLine : matSlateLine
    );
    trim.position.set(rx + (i === 0 ? 0.07 : -0.07), shaftCenterY, -2.12);
    scene.add(trim);
  });

  // =========================================================
  // Understated Ambient Depth Dust (Restrained & Calm)
  // =========================================================
  const pCount = isMobile ? 120 : 280;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  const pCol = new Float32Array(pCount * 3);
  const pSpd = new Float32Array(pCount);

  const cTeal = new THREE.Color(0x55dac5);
  const cIce = new THREE.Color(0xcbd9ea);

  const minY = -FLOOR_SPACING * (FLOOR_SCENES.length - 0.3);
  const maxY = 6.5;

  for (let i = 0; i < pCount; i++) {
    const i3 = i * 3;
    pPos[i3] = (Math.random() - 0.5) * (isMobile ? 9 : 16);
    pPos[i3 + 1] = minY + Math.random() * (maxY - minY);
    pPos[i3 + 2] = -3.8 + Math.random() * 4.8;
    pSpd[i] = 0.28 + Math.random() * 0.72;

    const col = Math.random() > 0.45 ? cIce : cTeal;
    pCol[i3] = col.r;
    pCol[i3 + 1] = col.g;
    pCol[i3 + 2] = col.b;
  }

  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));

  const pMat = new THREE.PointsMaterial({
    size: isMobile ? 0.1 : 0.085,
    map: particleTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const particleSystem = new THREE.Points(pGeo, pMat);
  scene.add(particleSystem);

  // =========================================================
  // Interaction State (Pointer Parallax, Raycaster, Scroll)
  // =========================================================
  let targetScroll = 0;
  let currentScroll = 0;
  let activeFloor = 0;
  let focusedFloor = -1;
  let hoveredFloor = -1;

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2(-99, -99);

  function updatePointer(clientX, clientY) {
    if (reducedMotion) return;
    const nx = (clientX / window.innerWidth) * 2 - 1;
    const ny = -(clientY / window.innerHeight) * 2 + 1;
    pointer.targetX = nx;
    pointer.targetY = ny;
    ndc.set(nx, ny);
  }

  function onPointerMove(e) {
    updatePointer(e.clientX, e.clientY);
  }

  function onCanvasClick(e) {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = -(e.clientY / window.innerHeight) * 2 + 1;
    ndc.set(nx, ny);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    if (hits.length > 0) {
      const idx = hits[0].object.userData.floorIndex;
      focusedFloor = idx;
      onSelectFloor(idx);
    }
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.addEventListener('click', onCanvasClick);

  function onResize() {
    if (webglLost) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', onResize);

  function setDirection(dir) {
    layoutDirection = dir === 'ltr' ? 1 : -1;
    if (isMobile) return;
    floorObjects.forEach((fl) => {
      if (fl.index < 5) {
        fl.holoRig.position.x = layoutDirection * 1.75;
        fl.glowSprite.position.x = layoutDirection * 1.85;
      }
    });
  }

  // =========================================================
  // Render Loop
  // =========================================================
  let rafId = 0;
  let isPaused = false;
  let lastTime = performance.now();
  let elapsed = 0;
  let lastTelemetryPush = 0;

  function onVisibilityChange() {
    isPaused = document.hidden;
    if (!isPaused && !webglLost) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange);

  const lookTarget = new THREE.Vector3();
  const totalTravelY = FLOOR_SPACING * (FLOOR_SCENES.length - 1);

  function animate(now) {
    if (isPaused || webglLost) return;
    rafId = requestAnimationFrame(animate);

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (!reducedMotion) {
      elapsed += dt;
    }

    currentScroll += (targetScroll - currentScroll) * (reducedMotion ? 0.35 : 0.09);
    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;

    const nearestFloor = Math.min(
      FLOOR_SCENES.length - 1,
      Math.max(0, Math.round(currentScroll * (FLOOR_SCENES.length - 1)))
    );
    if (nearestFloor !== activeFloor) {
      activeFloor = nearestFloor;
      loadFloorTexture(activeFloor);
      if (activeFloor + 1 < FLOOR_SCENES.length) loadFloorTexture(activeFloor + 1);
    }

    const camY = -currentScroll * totalTravelY;
    const parallaxScale = reducedMotion ? 0 : isMobile ? 0.14 : 0.42;
    const targetCamX = pointer.x * parallaxScale;
    const targetCamY = camY + pointer.y * (parallaxScale * 0.55);
    const targetCamZ =
      (isMobile ? 5.65 : 4.75) - (reducedMotion ? 0 : Math.sin(currentScroll * Math.PI * 5) * 0.12);

    camera.position.x += (targetCamX - camera.position.x) * 0.08;
    camera.position.y += (targetCamY - camera.position.y) * 0.12;
    camera.position.z += (targetCamZ - camera.position.z) * 0.08;

    lookTarget.set(pointer.x * (reducedMotion ? 0 : 0.12), camY + pointer.y * (reducedMotion ? 0 : 0.08), -5.8);
    camera.lookAt(lookTarget);

    tealKeyLight.position.set(-3.4 + pointer.x * 0.9, camera.position.y + 0.9, 2.8);
    violetFillLight.position.set(3.4 - pointer.x * 0.9, camera.position.y - 0.7, 2.8);

    let nextHovered = -1;
    if (activeFloor >= 1 && activeFloor <= 4) {
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        nextHovered = hits[0].object.userData.floorIndex;
      }
    }
    if (nextHovered !== hoveredFloor) {
      hoveredFloor = nextHovered;
      canvas.style.cursor = hoveredFloor >= 1 && hoveredFloor <= 4 ? 'pointer' : 'default';
    }

    for (let i = 0; i < floorObjects.length; i++) {
      const fl = floorObjects[i];
      const dist = Math.abs(fl.y - camera.position.y);
      if (dist > FLOOR_SPACING * 1.65) continue;

      const isActive = i === hoveredFloor || i === focusedFloor || i === activeFloor;
      fl.boost += ((isActive ? 1 : 0) - fl.boost) * 0.08;

      if (!reducedMotion) {
        fl.holoRig.rotation.y = pointer.x * 0.16;
        fl.holoRig.rotation.x = -pointer.y * 0.1;
        fl.glowSprite.material.opacity = 0.2 + Math.sin(elapsed * 1.1 + i) * 0.04 + fl.boost * 0.06;
        fl.customAnim(elapsed, fl.boost);
      }
    }

    if (!reducedMotion) {
      const arr = pGeo.attributes.position.array;
      for (let i = 0; i < pCount; i++) {
        const i3 = i * 3;
        arr[i3 + 1] += dt * pSpd[i];
        if (arr[i3 + 1] > maxY) arr[i3 + 1] = minY;
      }
      pGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);

    if (now - lastTelemetryPush > 80) {
      lastTelemetryPush = now;
      onTelemetry({
        scroll: currentScroll,
        floorIndex: activeFloor,
      });
    }
  }

  rafId = requestAnimationFrame(animate);

  return {
    setScrollProgress(p) {
      targetScroll = Math.max(0, Math.min(1, p));
    },
    focusFloor(idx) {
      focusedFloor = idx;
    },
    setDirection,
    dispose() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('click', onCanvasClick);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.dispose();
    },
  };
}

function createFallbackController(onTelemetry) {
  let scroll = 0;
  return {
    setScrollProgress(p) {
      scroll = Math.max(0, Math.min(1, p));
      const floorIndex = Math.min(
        FLOOR_SCENES.length - 1,
        Math.max(0, Math.round(scroll * (FLOOR_SCENES.length - 1)))
      );
      onTelemetry({ scroll, floorIndex });
    },
    focusFloor() {},
    setDirection() {},
    dispose() {},
  };
}
