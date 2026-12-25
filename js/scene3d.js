import * as THREE from '../vendor/three.module.js';

/**
 * Igloo-Inc-inspired real-time Three.js WebGL 2 scene for HooshYar AI v2.
 * 3 vertical scroll acts:
 *  - Act 01 (y =   0): Crystalline glacial peak + frosted geodesic dome
 *  - Act 02 (y = -10..-22): 4 interactive raycastable crystal service monoliths
 *  - Act 03 (y = -32): Velocity-reactive neural particle nebula
 */
export function createHooshYar3DScene(canvas, callbacks = {}) {
  const { onSelectMonolith = () => {}, onTelemetry = () => {} } = callbacks;

  const isMobile = window.matchMedia('(max-width: 820px)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    console.warn('WebGL initialization failed; falling back to static atmosphere.', err);
    return {
      setScrollProgress: () => {},
      focusMonolith: () => {},
      setSoundEnabled: () => {},
      dispose: () => {},
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();

  // Atmospheric color stops (glacial mist -> arctic chamber -> obsidian core)
  const colorTop = new THREE.Color(0x8ea3b6);
  const colorMid = new THREE.Color(0x132635);
  const colorBot = new THREE.Color(0x071018);
  const currentBg = colorTop.clone();

  scene.background = currentBg;
  scene.fog = new THREE.FogExp2(currentBg.getHex(), 0.048);

  const camera = new THREE.PerspectiveCamera(
    isMobile ? 54 : 45,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0.2, 1.8, isMobile ? 9.2 : 7.6);

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0xd9f2ff, 0x10202e, 1.25);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xeef8ff, 1.9);
  dirLight.position.set(5, 9, 7);
  scene.add(dirLight);

  const rimLight = new THREE.DirectionalLight(0x4be8c4, 1.15);
  rimLight.position.set(-7, 2, -6);
  scene.add(rimLight);

  const travelerLight = new THREE.PointLight(0x4be8c4, 18, 22, 1.6);
  travelerLight.position.set(0, 1.5, 4);
  scene.add(travelerLight);

  // =========================================================
  // ACT 01: Crystalline Glacial Peak & Frosted Sanctuary Dome
  // =========================================================
  const act1Group = new THREE.Group();
  act1Group.position.set(isMobile ? 0 : -1.45, -0.35, -0.8);
  scene.add(act1Group);

  // Procedural faceted mountain base
  const peakGeo = new THREE.ConeGeometry(5.6, 4.4, 11, 5, false);
  const posAttr = peakGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    const dist = Math.hypot(x, z);
    if (dist > 0.2) {
      const wave = Math.sin(x * 1.35 + y * 0.9) * Math.cos(z * 1.15 - y * 0.7);
      const jitter = 0.42 * wave;
      posAttr.setXYZ(i, x + (x / dist) * jitter, y + wave * 0.18, z + (z / dist) * jitter);
    }
  }
  peakGeo.computeVertexNormals();

  const peakMat = new THREE.MeshStandardMaterial({
    color: 0xaec2d4,
    roughness: 0.48,
    metalness: 0.14,
    flatShading: true,
  });
  const peakMesh = new THREE.Mesh(peakGeo, peakMat);
  peakMesh.position.y = -2.5;
  act1Group.add(peakMesh);

  // Frosted crystal sanctuary dome atop the peak
  const domeGeo = new THREE.IcosahedronGeometry(1.65, 1);
  const domeMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff5ff,
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.34,
    flatShading: true,
  });
  const domeMesh = new THREE.Mesh(domeGeo, domeMat);
  domeMesh.position.y = 0.45;
  act1Group.add(domeMesh);

  const domeEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(domeGeo),
    new THREE.LineBasicMaterial({ color: 0x4be8c4, transparent: true, opacity: 0.55 })
  );
  domeMesh.add(domeEdges);

  // Glowing geodesic AI core inside the dome
  const coreGeo = new THREE.OctahedronGeometry(0.76, 0);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x4be8c4,
    emissive: 0x1bc49f,
    emissiveIntensity: 0.85,
    roughness: 0.2,
    metalness: 0.4,
    flatShading: true,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.y = 0.45;
  act1Group.add(coreMesh);

  // Orbital architectural rings around the sanctuary
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x9deee0,
    transparent: true,
    opacity: 0.36,
  });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.015, 8, 72), ringMat);
  ring1.position.y = 0.45;
  ring1.rotation.x = Math.PI * 0.42;
  act1Group.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.012, 8, 72), ringMat);
  ring2.position.y = 0.45;
  ring2.rotation.x = -Math.PI * 0.33;
  ring2.rotation.y = Math.PI * 0.25;
  act1Group.add(ring2);

  // Orbiting crystal shards
  const shardGroup = new THREE.Group();
  shardGroup.position.y = 0.45;
  act1Group.add(shardGroup);
  const shardGeo = new THREE.TetrahedronGeometry(0.16, 0);
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0xe6f7ff,
    roughness: 0.25,
    metalness: 0.3,
    flatShading: true,
  });
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 2;
    const radius = 2.5 + (i % 4) * 0.55;
    const shard = new THREE.Mesh(shardGeo, shardMat);
    shard.position.set(
      Math.cos(angle) * radius,
      Math.sin(i * 1.7) * 1.25,
      Math.sin(angle) * radius
    );
    shard.rotation.set(i * 0.5, i * 0.8, 0);
    shard.scale.setScalar(0.65 + (i % 3) * 0.35);
    shardGroup.add(shard);
  }

  // =========================================================
  // ACT 02: 4 Interactive Floating Crystal Monoliths
  // =========================================================
  const monoliths = [];
  const hitMeshes = [];

  const monolithConfigs = [
    {
      desktopPos: [-1.85, -10.2, -1.1],
      mobilePos: [0.0, -10.5, -1.6],
      accent: 0x4be8c4,
      createInner: () => new THREE.TorusKnotGeometry(0.52, 0.15, 64, 10),
    },
    {
      desktopPos: [-0.55, -14.2, -0.6],
      mobilePos: [0.0, -14.5, -1.6],
      accent: 0x67d8ff,
      createInner: () => new THREE.OctahedronGeometry(0.68, 0),
    },
    {
      desktopPos: [-2.0, -18.2, -1.2],
      mobilePos: [0.0, -18.5, -1.6],
      accent: 0x4be8c4,
      createInner: () => new THREE.IcosahedronGeometry(0.64, 1),
    },
    {
      desktopPos: [-0.7, -22.2, -0.7],
      mobilePos: [0.0, -22.5, -1.6],
      accent: 0x9ef0ff,
      createInner: () => new THREE.DodecahedronGeometry(0.64, 0),
    },
  ];

  const outerBoxGeo = new THREE.BoxGeometry(1.9, 2.45, 1.9);
  const outerEdgesGeo = new THREE.EdgesGeometry(outerBoxGeo);
  const hitBoxGeo = new THREE.BoxGeometry(2.35, 2.85, 2.35);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });

  monolithConfigs.forEach((cfg, index) => {
    const group = new THREE.Group();
    const pos = isMobile ? cfg.mobilePos : cfg.desktopPos;
    group.position.set(pos[0], pos[1], pos[2]);
    scene.add(group);

    // Translucent frosted crystal casing
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbe8f7,
      roughness: 0.16,
      metalness: 0.1,
      transparent: true,
      opacity: 0.22,
    });
    const shell = new THREE.Mesh(outerBoxGeo, shellMat);
    group.add(shell);

    // Crisp luminous architectural wireframe
    const edgeMat = new THREE.LineBasicMaterial({
      color: cfg.accent,
      transparent: true,
      opacity: 0.58,
    });
    const edges = new THREE.LineSegments(outerEdgesGeo, edgeMat);
    group.add(edges);

    // Distinct glowing inner 3D sculpture
    const innerGeo = cfg.createInner();
    const innerMat = new THREE.MeshStandardMaterial({
      color: cfg.accent,
      emissive: cfg.accent,
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.45,
      flatShading: true,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    group.add(inner);

    // Subtle inner wireframe halo
    const innerHalo = new THREE.LineSegments(
      new THREE.EdgesGeometry(innerGeo),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28 })
    );
    inner.add(innerHalo);

    // Invisible expanded raycast hit target
    const hitMesh = new THREE.Mesh(hitBoxGeo, hitMat);
    hitMesh.userData.monolithIndex = index;
    group.add(hitMesh);
    hitMeshes.push(hitMesh);

    monoliths.push({
      index,
      group,
      baseY: pos[1],
      shellMat,
      edgeMat,
      inner,
      innerMat,
      targetScale: 1,
      currentScale: 1,
    });
  });

  // =========================================================
  // ACT 03: Interactive Velocity-Reactive Particle Nebula
  // =========================================================
  const nebulaCount = isMobile ? 950 : 2100;
  const nebulaGeo = new THREE.BufferGeometry();
  const nebulaPositions = new Float32Array(nebulaCount * 3);
  const nebulaBasePositions = new Float32Array(nebulaCount * 3);
  const nebulaColors = new Float32Array(nebulaCount * 3);

  const cIce = new THREE.Color(0xdcf4ff);
  const cMint = new THREE.Color(0x4be8c4);
  const cDeep = new THREE.Color(0x4a8fb8);

  for (let i = 0; i < nebulaCount; i++) {
    const u = Math.random() * Math.PI * 2;
    const v = Math.random() * Math.PI * 2;
    const majorR = 3.2 + Math.sin(v * 2) * 0.55;
    const minorR = 0.75 + Math.random() * 1.45;

    const x = (majorR + minorR * Math.cos(v)) * Math.cos(u);
    const y = minorR * Math.sin(v) * 1.35;
    const z = (majorR + minorR * Math.cos(v)) * Math.sin(u);

    const i3 = i * 3;
    nebulaPositions[i3] = x;
    nebulaPositions[i3 + 1] = y;
    nebulaPositions[i3 + 2] = z;

    nebulaBasePositions[i3] = x;
    nebulaBasePositions[i3 + 1] = y;
    nebulaBasePositions[i3 + 2] = z;

    const mix = Math.random();
    const col = mix > 0.62 ? cMint : mix > 0.28 ? cIce : cDeep;
    nebulaColors[i3] = col.r;
    nebulaColors[i3 + 1] = col.g;
    nebulaColors[i3 + 2] = col.b;
  }

  nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3));
  nebulaGeo.setAttribute('color', new THREE.BufferAttribute(nebulaColors, 3));

  const nebulaMat = new THREE.PointsMaterial({
    size: isMobile ? 0.065 : 0.052,
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const nebulaPoints = new THREE.Points(nebulaGeo, nebulaMat);
  nebulaPoints.position.set(0, -32.2, -1.8);
  scene.add(nebulaPoints);

  // Ambient vertical snow / atmospheric dust spanning all 3 acts
  const dustCount = isMobile ? 260 : 480;
  const dustGeo = new THREE.BufferGeometry();
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const i3 = i * 3;
    dustPositions[i3] = (Math.random() - 0.5) * 18;
    dustPositions[i3 + 1] = 6 - Math.random() * 44;
    dustPositions[i3 + 2] = (Math.random() - 0.5) * 14 - 1;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xdff5ff,
    size: 0.038,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  // =========================================================
  // Procedural Web Audio Ambient Soundscape (Zero Downloads)
  // =========================================================
  let audioCtx = null;
  let masterGain = null;
  let droneFilter = null;
  let soundEnabled = false;

  function ensureAudio() {
    if (audioCtx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;

    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;

    droneFilter = audioCtx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 260;

    const osc1 = audioCtx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 110; // A2

    const osc2 = audioCtx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 164.81; // E3

    const osc2Gain = audioCtx.createGain();
    osc2Gain.gain.value = 0.28;

    osc1.connect(droneFilter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(droneFilter);
    droneFilter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    osc1.start();
    osc2.start();
  }

  function setSoundEnabled(enabled) {
    soundEnabled = Boolean(enabled);
    if (soundEnabled) {
      ensureAudio();
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      if (masterGain && audioCtx) {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setTargetAtTime(0.055, audioCtx.currentTime, 0.35);
      }
      playChime(0);
    } else if (masterGain && audioCtx) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.25);
    }
  }

  function playChime(idx = 0) {
    if (!soundEnabled || !audioCtx) return;
    const notes = [523.25, 659.25, 783.99, 987.77]; // C5, E5, G5, B5
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(notes[idx % notes.length], now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  // =========================================================
  // Interaction State (Pointer, Velocity, Raycaster, Scroll)
  // =========================================================
  let targetScroll = 0;
  let currentScroll = 0;
  let selectedMonolith = -1;
  let hoveredMonolith = -1;

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, vx: 0, vy: 0, energy: 0 };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2(-99, -99);

  function updatePointer(clientX, clientY) {
    const nx = (clientX / window.innerWidth) * 2 - 1;
    const ny = -(clientY / window.innerHeight) * 2 + 1;
    const dx = nx - pointer.targetX;
    const dy = ny - pointer.targetY;
    pointer.vx = dx;
    pointer.vy = dy;
    pointer.energy = Math.min(1.5, pointer.energy + Math.hypot(dx, dy) * 3.2);
    pointer.targetX = nx;
    pointer.targetY = ny;
    ndc.set(nx, ny);
  }

  function onPointerMove(e) {
    updatePointer(e.clientX, e.clientY);
  }

  function onCanvasClick(e) {
    updatePointer(e.clientX, e.clientY);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    if (hits.length > 0) {
      const idx = hits[0].object.userData.monolithIndex;
      selectedMonolith = idx;
      playChime(idx);
      onSelectMonolith(idx);
    }
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.addEventListener('click', onCanvasClick);

  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', onResize);

  // =========================================================
  // Main Render Loop (Pauses when tab is hidden)
  // =========================================================
  let rafId = 0;
  let isPaused = false;
  let lastTime = performance.now();
  let elapsed = 0;
  let lastTelemetryPush = 0;

  function onVisibilityChange() {
    isPaused = document.hidden;
    if (!isPaused) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange);

  const lookTarget = new THREE.Vector3();

  function animate(now) {
    if (isPaused) return;
    rafId = requestAnimationFrame(animate);

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (!reducedMotion) {
      elapsed += dt;
    }

    // Smooth scroll & pointer inertia
    currentScroll += (targetScroll - currentScroll) * (reducedMotion ? 0.25 : 0.075);
    pointer.x += (pointer.targetX - pointer.x) * 0.07;
    pointer.y += (pointer.targetY - pointer.y) * 0.07;
    pointer.energy *= 0.93;

    // Interpolate fog & background atmosphere by scroll depth
    if (currentScroll < 0.5) {
      currentBg.lerpColors(colorTop, colorMid, currentScroll / 0.5);
    } else {
      currentBg.lerpColors(colorMid, colorBot, (currentScroll - 0.5) / 0.5);
    }
    scene.background.copy(currentBg);
    scene.fog.color.copy(currentBg);
    scene.fog.density = 0.044 + currentScroll * 0.012;

    if (droneFilter && soundEnabled && audioCtx) {
      droneFilter.frequency.setTargetAtTime(220 + currentScroll * 340, audioCtx.currentTime, 0.2);
    }

    // Scroll-driven vertical camera spline
    const camY = 1.6 - currentScroll * 33.4;
    const swayX = Math.sin(currentScroll * Math.PI * 2.0) * (isMobile ? 0.3 : 0.75);
    const camZ = (isMobile ? 9.2 : 7.5) + Math.sin(currentScroll * Math.PI) * 0.9;

    camera.position.x += (swayX + pointer.x * 0.65 - camera.position.x) * 0.08;
    camera.position.y += (camY + pointer.y * 0.35 - camera.position.y) * 0.09;
    camera.position.z += (camZ - camera.position.z) * 0.08;

    lookTarget.set(
      pointer.x * 0.28 + (isMobile ? 0 : -0.45 * (1 - currentScroll)),
      camera.position.y - 0.75,
      -1.4
    );
    camera.lookAt(lookTarget);

    travelerLight.position.set(camera.position.x * 0.6, camera.position.y + 0.8, 3.6);

    // Animate Act 01: Crystalline Sanctuary
    domeMesh.rotation.y = elapsed * 0.14 + pointer.x * 0.35;
    domeMesh.rotation.x = Math.sin(elapsed * 0.28) * 0.08 + pointer.y * 0.18;
    coreMesh.rotation.y = -elapsed * 0.45;
    coreMesh.rotation.z = elapsed * 0.28;
    const pulse = 1 + Math.sin(elapsed * 2.1) * 0.06;
    coreMesh.scale.setScalar(pulse);
    ring1.rotation.z = elapsed * 0.18;
    ring2.rotation.z = -elapsed * 0.14;
    shardGroup.rotation.y = elapsed * 0.09;

    // Raycast hover check in Act 02 band
    let nextHovered = -1;
    if (currentScroll > 0.16 && currentScroll < 0.82) {
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        nextHovered = hits[0].object.userData.monolithIndex;
      }
    }
    if (nextHovered !== hoveredMonolith) {
      hoveredMonolith = nextHovered;
      canvas.style.cursor = hoveredMonolith >= 0 ? 'pointer' : 'default';
      if (hoveredMonolith >= 0) {
        playChime(hoveredMonolith);
      }
    }

    // Animate Act 02: 4 Service Monoliths
    for (let i = 0; i < monoliths.length; i++) {
      const m = monoliths[i];
      const isActive = i === hoveredMonolith || i === selectedMonolith;
      m.targetScale = isActive ? 1.13 : 1.0;
      m.currentScale += (m.targetScale - m.currentScale) * 0.12;
      m.group.scale.setScalar(m.currentScale);

      m.group.position.y = m.baseY + Math.sin(elapsed * 1.15 + i * 1.4) * 0.22;
      m.group.rotation.y = elapsed * 0.22 + i * 0.8 + pointer.x * 0.25;
      m.group.rotation.x = Math.sin(elapsed * 0.45 + i) * 0.07 + pointer.y * 0.12;

      m.inner.rotation.y = -elapsed * (isActive ? 1.25 : 0.55);
      m.inner.rotation.x = elapsed * 0.35;

      m.edgeMat.opacity = isActive ? 0.96 : 0.52;
      m.innerMat.emissiveIntensity = isActive ? 1.05 : 0.52;
    }

    // Animate Act 03: Velocity-Reactive Particle Nebula
    nebulaPoints.rotation.y = elapsed * (0.14 + pointer.energy * 0.22);
    nebulaPoints.rotation.x = Math.sin(elapsed * 0.25) * 0.22 + pointer.y * 0.25;
    if (!reducedMotion && currentScroll > 0.55) {
      const pArr = nebulaGeo.attributes.position.array;
      const energyAmp = 0.12 + pointer.energy * 0.32;
      for (let i = 0; i < nebulaCount; i++) {
        const i3 = i * 3;
        const bx = nebulaBasePositions[i3];
        const by = nebulaBasePositions[i3 + 1];
        const bz = nebulaBasePositions[i3 + 2];
        const wave = Math.sin(elapsed * 1.4 + bx * 0.9 + bz * 0.9) * energyAmp;
        pArr[i3 + 1] = by + wave;
      }
      nebulaGeo.attributes.position.needsUpdate = true;
    }

    // Gentle drift for ambient dust
    dustPoints.rotation.y = elapsed * 0.025;

    renderer.render(scene, camera);

    // Throttled HUD telemetry push
    if (now - lastTelemetryPush > 90) {
      lastTelemetryPush = now;
      onTelemetry({
        scroll: currentScroll,
        x: pointer.x,
        y: pointer.y,
      });
    }
  }

  rafId = requestAnimationFrame(animate);

  return {
    setScrollProgress(p) {
      targetScroll = Math.max(0, Math.min(1, p));
    },
    focusMonolith(idx) {
      selectedMonolith = idx;
      if (idx >= 0) {
        playChime(idx);
      }
    },
    setSoundEnabled,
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
