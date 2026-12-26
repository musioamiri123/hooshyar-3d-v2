import * as THREE from '../vendor/three.module.js';

/**
 * HooshYar AI v2 — High-Tech Factory & Executive HQ 3D WebGL Scene
 * Vertical elevator descent from Executive HQ down through animated robotics & AI agent factory floors:
 *  - Floor  00 (y =   0.0): Executive Tech HQ Office (glass command desk, live KPI holo-bars, ceiling beams)
 *  - Floor -01 (y =  -9.5): Telegram Automation & CRM Bay (server racks, blinking LEDs, AI agent drones)
 *  - Floor -02 (y = -14.2): Autonomous Robotics Assembly Line (articulated robot arms, moving conveyor belt)
 *  - Floor -03 (y = -18.9): HooshAva 3D Voice & AI Agent Lab (central AI voice core, audio equalizer bars)
 *  - Floor -04 (y = -23.6): AI Content Studio & Academy Foundry (robotic cinema crane, studio softboxes)
 *  - Floor -05 (y = -32.0): Central AI Reactor & Rising Data Conduit Shaft
 */
export function createHooshYar3DScene(canvas, callbacks = {}) {
  const { onSelectStation = () => {}, onTelemetry = () => {} } = callbacks;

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
    console.warn('WebGL initialization failed; falling back to static background.', err);
    return {
      setScrollProgress: () => {},
      focusStation: () => {},
      setSoundEnabled: () => {},
      dispose: () => {},
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();

  // Industrial-architectural atmosphere: Warm Tech HQ -> Graphite Robotics Factory -> Carbon AI Core
  const colorHQ = new THREE.Color(0x1b232e);
  const colorFactory = new THREE.Color(0x111720);
  const colorCore = new THREE.Color(0x090d14);
  const currentBg = colorHQ.clone();

  scene.background = currentBg;
  scene.fog = new THREE.FogExp2(currentBg.getHex(), 0.036);

  const camera = new THREE.PerspectiveCamera(
    isMobile ? 54 : 44,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0.0, 2.2, isMobile ? 9.6 : 8.2);

  // =========================================================
  // Shared Architectural & Industrial Materials
  // =========================================================
  const matSteelDark = new THREE.MeshStandardMaterial({
    color: 0x263140,
    roughness: 0.42,
    metalness: 0.72,
  });
  const matSteelMid = new THREE.MeshStandardMaterial({
    color: 0x3b495c,
    roughness: 0.35,
    metalness: 0.78,
  });
  const matChassisWhite = new THREE.MeshStandardMaterial({
    color: 0xd8e2ec,
    roughness: 0.28,
    metalness: 0.35,
  });
  const matAmber = new THREE.MeshStandardMaterial({
    color: 0xff9f43,
    emissive: 0xd96b14,
    emissiveIntensity: 0.45,
    roughness: 0.32,
    metalness: 0.5,
  });
  const matCyanGlow = new THREE.MeshStandardMaterial({
    color: 0x38e8b5,
    emissive: 0x1fc99a,
    emissiveIntensity: 0.9,
    roughness: 0.2,
    metalness: 0.3,
  });
  const matBlueGlow = new THREE.MeshStandardMaterial({
    color: 0x56c8ff,
    emissive: 0x2299e6,
    emissiveIntensity: 0.85,
    roughness: 0.2,
    metalness: 0.3,
  });
  const matWarmLed = new THREE.MeshStandardMaterial({
    color: 0xffe0b2,
    emissive: 0xffb76b,
    emissiveIntensity: 1.0,
    roughness: 0.25,
  });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: 0x89c4e1,
    roughness: 0.14,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
  });
  const matDeskWood = new THREE.MeshStandardMaterial({
    color: 0x3d3530,
    roughness: 0.55,
    metalness: 0.18,
  });

  // =========================================================
  // Lighting (Warm Office Top + Cool/Amber Factory Rig)
  // =========================================================
  const hemiLight = new THREE.HemisphereLight(0xdcebff, 0x121821, 1.05);
  scene.add(hemiLight);

  // Warm executive ceiling key light for Floor 00 HQ
  const hqWarmLight = new THREE.PointLight(0xffcfa0, 26, 20, 1.4);
  hqWarmLight.position.set(-1.2, 3.6, 2.4);
  scene.add(hqWarmLight);

  const dirLight = new THREE.DirectionalLight(0xeef6ff, 1.55);
  dirLight.position.set(5, 8, 7);
  scene.add(dirLight);

  const rimLight = new THREE.DirectionalLight(0x38e8b5, 0.95);
  rimLight.position.set(-8, -4, -5);
  scene.add(rimLight);

  // Elevator carriage light that travels smoothly with the camera
  const elevatorLight = new THREE.PointLight(0x52e5c2, 18, 22, 1.5);
  elevatorLight.position.set(0, 1.5, 4.5);
  scene.add(elevatorLight);

  const elevatorWarmFill = new THREE.PointLight(0xffa94d, 10, 18, 1.6);
  elevatorWarmFill.position.set(-3.2, -10, 3.2);
  scene.add(elevatorWarmFill);

  const stageX = isMobile ? 0 : -1.55;

  // =========================================================
  // Continuous Industrial Glass Elevator Shaft & Columns
  // =========================================================
  const shaftGroup = new THREE.Group();
  shaftGroup.position.x = stageX;
  scene.add(shaftGroup);

  const shaftHeight = 40;
  const colGeo = new THREE.BoxGeometry(0.18, shaftHeight, 0.18);
  const colOffsets = [
    [-3.15, -2.2],
    [3.15, -2.2],
    [-3.15, 1.6],
    [3.15, 1.6],
  ];
  colOffsets.forEach(([cx, cz]) => {
    const col = new THREE.Mesh(colGeo, matSteelDark);
    col.position.set(cx, -16.5, cz);
    shaftGroup.add(col);
  });

  // Glowing vertical elevator guide rails on back corners
  const railGeo = new THREE.BoxGeometry(0.04, shaftHeight, 0.04);
  [-2.95, 2.95].forEach((rx) => {
    const rail = new THREE.Mesh(railGeo, matCyanGlow);
    rail.position.set(rx, -16.5, -2.05);
    shaftGroup.add(rail);
  });

  // Horizontal steel trusses & floor markers along the shaft
  const floorDividerYs = [-4.6, -11.9, -16.6, -21.3, -27.2];
  const trussBackGeo = new THREE.BoxGeometry(6.4, 0.12, 0.16);
  const trussSideGeo = new THREE.BoxGeometry(0.14, 0.12, 3.9);
  floorDividerYs.forEach((fy) => {
    const backBeam = new THREE.Mesh(trussBackGeo, matSteelMid);
    backBeam.position.set(0, fy, -2.2);
    shaftGroup.add(backBeam);

    const leftBeam = new THREE.Mesh(trussSideGeo, matSteelDark);
    leftBeam.position.set(-3.15, fy, -0.3);
    shaftGroup.add(leftBeam);

    const rightBeam = new THREE.Mesh(trussSideGeo, matSteelDark);
    rightBeam.position.set(3.15, fy, -0.3);
    shaftGroup.add(rightBeam);
  });

  // Helper: Create a sleek floating AI Agent Drone
  function createAgentDrone(accentMat = matCyanGlow) {
    const drone = new THREE.Group();

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 14), matChassisWhite);
    body.scale.set(1.08, 0.88, 1.0);
    drone.add(body);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.16), matSteelDark);
    visor.position.set(0, 0.02, 0.22);
    drone.add(visor);

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.04), accentMat);
    eye.position.set(0, 0.02, 0.295);
    drone.add(eye);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.02, 8, 28), accentMat);
    halo.rotation.x = Math.PI * 0.5;
    halo.position.y = -0.18;
    drone.add(halo);

    // Side wing fins
    const finGeo = new THREE.BoxGeometry(0.08, 0.18, 0.14);
    const finL = new THREE.Mesh(finGeo, matSteelMid);
    finL.position.set(-0.34, 0, 0);
    const finR = new THREE.Mesh(finGeo, matSteelMid);
    finR.position.set(0.34, 0, 0);
    drone.add(finL, finR);

    return drone;
  }

  // Helper: Create an articulated 3-joint industrial robotic arm
  function createRobotArm(scale = 1) {
    const root = new THREE.Group();
    root.scale.setScalar(scale);

    // Heavy bolted base
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.28, 12), matSteelDark);
    base.position.y = 0.14;
    root.add(base);

    const turret = new THREE.Group();
    turret.position.y = 0.28;
    root.add(turret);

    const shoulderJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.28, 12), matAmber);
    shoulderJoint.rotation.z = Math.PI * 0.5;
    turret.add(shoulderJoint);

    const lowerPivot = new THREE.Group();
    turret.add(lowerPivot);

    const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.05, 0.18), matChassisWhite);
    lowerArm.position.y = 0.52;
    lowerPivot.add(lowerArm);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.y = 1.05;
    lowerPivot.add(elbowPivot);

    const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.24, 12), matAmber);
    elbowJoint.rotation.z = Math.PI * 0.5;
    elbowPivot.add(elbowJoint);

    const foreArm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.88, 0.13), matSteelMid);
    foreArm.position.y = 0.44;
    elbowPivot.add(foreArm);

    const wrist = new THREE.Group();
    wrist.position.y = 0.9;
    elbowPivot.add(wrist);

    const gripperHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.16), matSteelDark);
    wrist.add(gripperHead);

    const clawGeo = new THREE.BoxGeometry(0.04, 0.22, 0.06);
    const clawL = new THREE.Mesh(clawGeo, matAmber);
    clawL.position.set(-0.09, 0.12, 0);
    const clawR = new THREE.Mesh(clawGeo, matAmber);
    clawR.position.set(0.09, 0.12, 0);
    const laserTip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), matCyanGlow);
    laserTip.position.set(0, 0.14, 0);
    wrist.add(clawL, clawR, laserTip);

    return { root, turret, lowerPivot, elbowPivot, wrist };
  }

  // =========================================================
  // FLOOR 00 (y = 0.0): EXECUTIVE TECH HEADQUARTERS OFFICE
  // =========================================================
  const hqGroup = new THREE.Group();
  hqGroup.position.set(stageX, -0.35, -0.35);
  scene.add(hqGroup);

  // Executive Floor Slab with architectural grid
  const hqFloor = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.24, 4.2), matSteelDark);
  hqFloor.position.y = -1.25;
  hqGroup.add(hqFloor);

  const hqFloorRim = new THREE.Mesh(new THREE.BoxGeometry(6.04, 0.05, 4.24), matAmber);
  hqFloorRim.position.y = -1.12;
  hqGroup.add(hqFloorRim);

  const hqGrid = new THREE.GridHelper(5.6, 12, 0x38e8b5, 0x2d3c4d);
  hqGrid.position.y = -1.11;
  hqGrid.scale.set(1.0, 1.0, 0.72);
  hqGroup.add(hqGrid);

  // Glass Atrium Balustrade along front edge looking down into the factory
  const glassRail = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.65, 0.06), matGlass);
  glassRail.position.set(0, -0.78, 1.92);
  hqGroup.add(glassRail);

  const topHandrail = new THREE.Mesh(new THREE.BoxGeometry(5.7, 0.05, 0.08), matSteelMid);
  topHandrail.position.set(0, -0.45, 1.92);
  hqGroup.add(topHandrail);

  // Architectural Ceiling Canopy with Warm Office Light Bars
  const ceilingBeam = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.18, 3.8), matSteelDark);
  ceilingBeam.position.set(0, 2.35, -0.2);
  hqGroup.add(ceilingBeam);

  [-1.7, 0, 1.7].forEach((lx) => {
    const ledBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 2.9), matWarmLed);
    ledBar.position.set(lx, 2.24, -0.2);
    hqGroup.add(ledBar);
  });

  // Back Glass Wall & Executive Command Wall Screen
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.3, 0.12), matGlass);
  backWall.position.set(0, 0.52, -1.98);
  hqGroup.add(backWall);

  const wallFrame = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(4.4, 1.65, 0.06)),
    new THREE.LineBasicMaterial({ color: 0x38e8b5, transparent: true, opacity: 0.72 })
  );
  wallFrame.position.set(0, 0.85, -1.86);
  hqGroup.add(wallFrame);

  // Live animated 3D KPI dashboard bars mounted on the executive glass wall
  const hqKpiBars = [];
  for (let i = 0; i < 9; i++) {
    const barGeo = new THREE.BoxGeometry(0.24, 1.0, 0.08);
    const bar = new THREE.Mesh(barGeo, i % 3 === 0 ? matAmber : matCyanGlow);
    bar.position.set(-1.6 + i * 0.4, 0.3, -1.82);
    hqGroup.add(bar);
    hqKpiBars.push({ mesh: bar, phase: i * 0.75 });
  }

  // Executive Command Desk (Sleek architectural wood + dark steel)
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.11, 1.35), matDeskWood);
  deskTop.position.set(0, -0.32, 0.15);
  hqGroup.add(deskTop);

  const deskUnderGlow = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.04, 1.15), matWarmLed);
  deskUnderGlow.position.set(0, -0.39, 0.15);
  hqGroup.add(deskUnderGlow);

  const deskLegL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.76, 1.15), matSteelMid);
  deskLegL.position.set(-1.32, -0.75, 0.15);
  const deskLegR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.76, 1.15), matSteelMid);
  deskLegR.position.set(1.32, -0.75, 0.15);
  hqGroup.add(deskLegL, deskLegR);

  // Curved Ultrawide Executive Monitor on Desk
  const monitorStand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, 0.12), matSteelMid);
  monitorStand.position.set(-0.65, -0.1, -0.15);
  const monitorScreen = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.52, 0.05), matSteelDark);
  monitorScreen.position.set(-0.65, 0.15, -0.12);
  monitorScreen.rotation.y = 0.22;
  const monitorGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.44), matBlueGlow);
  monitorGlow.position.set(0, 0, 0.032);
  monitorScreen.add(monitorGlow);
  hqGroup.add(monitorStand, monitorScreen);

  // Floating Holographic Factory Blueprint Cube above right side of Executive Desk
  const holoFactoryGroup = new THREE.Group();
  holoFactoryGroup.position.set(0.75, 0.34, 0.2);
  hqGroup.add(holoFactoryGroup);

  const holoWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0.86, 0.86, 0.86)),
    new THREE.LineBasicMaterial({ color: 0x38e8b5, transparent: true, opacity: 0.82 })
  );
  const holoInner = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), matAmber);
  holoFactoryGroup.add(holoWire, holoInner);

  // Hovering Executive AI Supervisor Drone patrolling the office
  const hqDrone = createAgentDrone(matCyanGlow);
  hqDrone.position.set(1.85, 0.75, 0.45);
  hqGroup.add(hqDrone);

  // =========================================================
  // FLOORS -01 TO -04: 4 ANIMATED ROBOTICS & AI FACTORY BAYS
  // =========================================================
  const stations = [];
  const hitMeshes = [];
  const stationHitGeo = new THREE.BoxGeometry(5.6, 3.4, 3.8);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });

  function createStationBase(yPos, index, accentHex) {
    const group = new THREE.Group();
    group.position.set(stageX, yPos, -0.35);
    scene.add(group);

    // Industrial catwalk floor deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 3.6), matSteelDark);
    deck.position.y = -1.2;
    group.add(deck);

    // Luminous safety beacon strip around deck perimeter
    const beaconMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.6,
      roughness: 0.25,
    });
    const frontStrip = new THREE.Mesh(new THREE.BoxGeometry(5.62, 0.07, 0.09), beaconMat);
    frontStrip.position.set(0, -1.08, 1.78);
    group.add(frontStrip);

    // Architectural glass containment frame (subtle open front)
    const frameEdgeMat = new THREE.LineBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.45,
    });
    const bayFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(5.65, 2.7, 3.65)),
      frameEdgeMat
    );
    bayFrame.position.y = 0.15;
    group.add(bayFrame);

    // Invisible click/hover raycast target
    const hitMesh = new THREE.Mesh(stationHitGeo, hitMat);
    hitMesh.position.y = 0.15;
    hitMesh.userData.stationIndex = index;
    group.add(hitMesh);
    hitMeshes.push(hitMesh);

    const record = {
      index,
      group,
      beaconMat,
      frameEdgeMat,
      targetBoost: 0,
      currentBoost: 0,
      update: () => {},
    };
    stations.push(record);
    return record;
  }

  // ---------------------------------------------------------
  // FLOOR -01 (y = -9.5): Telegram Automation & CRM Control Bay
  // ---------------------------------------------------------
  {
    const st = createStationBase(-9.5, 0, 0x38e8b5);
    const g = st.group;

    // 3 Server Racks on back deck
    const leds = [];
    for (let r = 0; r < 3; r++) {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.05, 0.72), matSteelMid);
      rack.position.set(-1.6 + r * 1.15, -0.08, -1.1);
      g.add(rack);

      for (let k = 0; k < 5; k++) {
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.55, 0.055, 0.05),
          (r + k) % 3 === 0 ? matAmber : matCyanGlow
        );
        led.position.set(-1.6 + r * 1.15, -0.75 + k * 0.34, -0.72);
        g.add(led);
        leds.push({ mesh: led, offset: r * 1.9 + k * 0.85 });
      }
    }

    // Two AI Agent Drones handling Telegram messages
    const agentA = createAgentDrone(matCyanGlow);
    agentA.position.set(-1.25, 0.25, 0.55);
    const agentB = createAgentDrone(matBlueGlow);
    agentB.position.set(1.15, 0.35, 0.35);
    g.add(agentA, agentB);

    // Floating holographic chat panels
    const chatPanel1 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.62, 0.05), matGlass);
    chatPanel1.position.set(0.0, 0.45, 0.78);
    const chatEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.15, 0.62, 0.05)),
      new THREE.LineBasicMaterial({ color: 0x38e8b5 })
    );
    chatPanel1.add(chatEdge);
    g.add(chatPanel1);

    // Glowing data packets shuttling between AI agents & server racks
    const packets = [];
    const pktGeo = new THREE.BoxGeometry(0.18, 0.12, 0.18);
    for (let p = 0; p < 6; p++) {
      const pkt = new THREE.Mesh(pktGeo, p % 2 === 0 ? matCyanGlow : matAmber);
      g.add(pkt);
      packets.push({ mesh: pkt, t: p / 6 });
    }

    // CRM core cylinder on right
    const crmCore = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.4, 16), matSteelDark);
    crmCore.position.set(1.95, -0.35, -0.45);
    const crmRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.035, 8, 32), matCyanGlow);
    crmRing.rotation.x = Math.PI * 0.5;
    crmRing.position.set(1.95, -0.1, -0.45);
    g.add(crmCore, crmRing);

    st.update = (t) => {
      agentA.position.y = 0.25 + Math.sin(t * 2.1) * 0.16;
      agentA.rotation.y = Math.sin(t * 0.9) * 0.35 + 0.3;
      agentB.position.y = 0.35 + Math.cos(t * 1.9) * 0.16;
      agentB.rotation.y = Math.cos(t * 0.85) * 0.35 - 0.35;
      chatPanel1.position.y = 0.48 + Math.sin(t * 1.6) * 0.08;
      crmRing.position.y = -0.35 + Math.sin(t * 2.2) * 0.42;

      for (let i = 0; i < leds.length; i++) {
        const pulse = 0.35 + 0.65 * Math.abs(Math.sin(t * 3.1 + leds[i].offset));
        leds[i].mesh.scale.x = 0.55 + pulse * 0.45;
      }

      for (let i = 0; i < packets.length; i++) {
        const u = (t * 0.36 + packets[i].t) % 1;
        packets[i].mesh.position.set(
          -1.8 + u * 3.7,
          -0.25 + Math.sin(u * Math.PI) * 0.85,
          0.35 - Math.sin(u * Math.PI) * 0.65
        );
        packets[i].mesh.rotation.y = t * 2.2 + i;
      }
    };
  }

  // ---------------------------------------------------------
  // FLOOR -02 (y = -14.2): Autonomous Robotics Assembly Line
  // ---------------------------------------------------------
  {
    const st = createStationBase(-14.2, 1, 0xff9f43);
    const g = st.group;

    // Conveyor Belt Structure
    const beltBase = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.32, 0.95), matSteelMid);
    beltBase.position.set(0, -0.82, 0.52);
    g.add(beltBase);

    const beltTop = new THREE.Mesh(new THREE.BoxGeometry(4.75, 0.05, 0.78), matSteelDark);
    beltTop.position.set(0, -0.64, 0.52);
    g.add(beltTop);

    // Moving automated modules on the conveyor belt
    const beltBoxes = [];
    const boxGeo = new THREE.BoxGeometry(0.42, 0.32, 0.42);
    for (let b = 0; b < 5; b++) {
      const boxGroup = new THREE.Group();
      const shell = new THREE.Mesh(boxGeo, matChassisWhite);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.07, 0.44), b % 2 === 0 ? matAmber : matCyanGlow);
      boxGroup.add(shell, stripe);
      boxGroup.position.set(0, -0.45, 0.52);
      g.add(boxGroup);
      beltBoxes.push({ mesh: boxGroup, offset: b / 5 });
    }

    // Two Articulated Industrial Robotic Arms actively working the line!
    const arm1 = createRobotArm(0.95);
    arm1.root.position.set(-1.35, -1.08, -0.58);
    g.add(arm1.root);

    const arm2 = createRobotArm(0.95);
    arm2.root.position.set(1.35, -1.08, -0.58);
    g.add(arm2.root);

    // Overhead Gantry Rail + Scanning Carriage
    const gantryRail = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.14, 0.22), matSteelMid);
    gantryRail.position.set(0, 1.18, 0.52);
    g.add(gantryRail);

    const scannerHead = new THREE.Group();
    scannerHead.position.set(0, 0.98, 0.52);
    const scanBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.26, 0.36), matSteelDark);
    const scanBeam = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.25, 12, 1, true), matGlass);
    scanBeam.position.y = -0.68;
    const scanLed = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.38), matAmber);
    scanLed.position.y = -0.1;
    scannerHead.add(scanBody, scanBeam, scanLed);
    g.add(scannerHead);

    st.update = (t) => {
      // Conveyor boxes glide left-to-right continuously
      for (let i = 0; i < beltBoxes.length; i++) {
        const u = (t * 0.22 + beltBoxes[i].offset) % 1;
        beltBoxes[i].mesh.position.x = -2.15 + u * 4.3;
        const edgeFade = Math.min(u * 8, (1 - u) * 8, 1);
        beltBoxes[i].mesh.scale.setScalar(0.5 + 0.5 * edgeFade);
      }

      // Synchronized robotic arm pick-and-place choreography
      arm1.turret.rotation.y = Math.sin(t * 1.15) * 0.65;
      arm1.lowerPivot.rotation.x = 0.32 + Math.sin(t * 2.3) * 0.26;
      arm1.elbowPivot.rotation.x = 0.72 + Math.cos(t * 2.3) * 0.32;

      arm2.turret.rotation.y = Math.cos(t * 1.05) * 0.65;
      arm2.lowerPivot.rotation.x = 0.35 + Math.cos(t * 2.1) * 0.25;
      arm2.elbowPivot.rotation.x = 0.68 + Math.sin(t * 2.1) * 0.3;

      // Overhead gantry scanner glides smoothly across the conveyor
      scannerHead.position.x = Math.sin(t * 0.95) * 1.85;
    };
  }

  // ---------------------------------------------------------
  // FLOOR -03 (y = -18.9): HooshAva 3D Voice & AI Agent Lab
  // ---------------------------------------------------------
  {
    const st = createStationBase(-18.9, 2, 0x56c8ff);
    const g = st.group;

    // Raised circular laboratory stage
    const stagePedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.75, 0.28, 24), matSteelMid);
    stagePedestal.position.set(0, -0.95, 0);
    g.add(stagePedestal);

    // Central HooshAva 3D AI Voice Core
    const voiceHeadGroup = new THREE.Group();
    voiceHeadGroup.position.set(0, 0.22, 0);
    g.add(voiceHeadGroup);

    const headCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), matChassisWhite);
    const headVisor = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.045, 10, 36), matCyanGlow);
    headVisor.rotation.x = Math.PI * 0.45;
    const headHalo = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.025, 10, 48), matBlueGlow);
    headHalo.rotation.x = Math.PI * 0.5;
    headHalo.rotation.y = 0.35;
    voiceHeadGroup.add(headCore, headVisor, headHalo);

    // 16 Radial Live Audio Equalizer Bars around the Voice AI Core
    const eqBars = [];
    const eqGeo = new THREE.BoxGeometry(0.11, 0.75, 0.11);
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const bar = new THREE.Mesh(eqGeo, i % 4 === 0 ? matCyanGlow : matBlueGlow);
      bar.position.set(Math.cos(ang) * 1.25, -0.45, Math.sin(ang) * 1.25);
      g.add(bar);
      eqBars.push({ mesh: bar, phase: i * 0.6 });
    }

    // 2 Orbiting Voice Support Drones
    const voiceOrbit = new THREE.Group();
    voiceOrbit.position.y = 0.25;
    const d1 = createAgentDrone(matBlueGlow);
    d1.position.set(2.05, 0.15, 0);
    d1.scale.setScalar(0.82);
    const d2 = createAgentDrone(matCyanGlow);
    d2.position.set(-2.05, -0.1, 0);
    d2.scale.setScalar(0.82);
    voiceOrbit.add(d1, d2);
    g.add(voiceOrbit);

    st.update = (t) => {
      voiceHeadGroup.position.y = 0.22 + Math.sin(t * 2.0) * 0.12;
      headCore.rotation.y = t * 0.55;
      headVisor.rotation.z = t * 1.1;
      headHalo.rotation.z = -t * 0.75;
      voiceOrbit.rotation.y = t * 0.45;

      for (let i = 0; i < eqBars.length; i++) {
        const h = 0.32 + Math.abs(Math.sin(t * 4.2 + eqBars[i].phase)) * 1.15;
        eqBars[i].mesh.scale.y = h;
        eqBars[i].mesh.position.y = -0.82 + h * 0.38;
      }
    };
  }

  // ---------------------------------------------------------
  // FLOOR -04 (y = -23.6): AI Content Studio & Academy Foundry
  // ---------------------------------------------------------
  {
    const st = createStationBase(-23.6, 3, 0x38e8b5);
    const g = st.group;

    // Wide Studio LED Wall Frame
    const screenBg = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.5, 0.12), matSteelDark);
    screenBg.position.set(0, 0.05, -0.95);
    const screenFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.86, 1.56, 0.14)),
      new THREE.LineBasicMaterial({ color: 0x38e8b5 })
    );
    screenBg.add(screenFrame);
    g.add(screenBg);

    // Floating generative media sculpture being filmed on stage
    const studioProp = new THREE.Mesh(new THREE.TorusKnotGeometry(0.42, 0.12, 48, 8), matAmber);
    studioProp.position.set(0, -0.08, 0.05);
    g.add(studioProp);

    // Two Studio Softbox Lighting Rigs on Left & Right
    [-2.0, 2.0].forEach((sx) => {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.9, 8), matSteelMid);
      stand.position.set(sx, -0.18, 0.35);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.75, 0.55), matSteelDark);
      box.position.set(sx, 0.62, 0.35);
      box.rotation.y = sx < 0 ? 0.5 : -0.5;
      const glowFace = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.64), matWarmLed);
      glowFace.position.set(sx < 0 ? 0.1 : -0.1, 0, 0);
      glowFace.rotation.y = sx < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      box.add(glowFace);
      g.add(stand, box);
    });

    // Orbiting Cinema Camera Drone
    const camRig = new THREE.Group();
    camRig.position.set(0, 0.2, 0.05);
    const camDrone = createAgentDrone(matAmber);
    camDrone.position.set(1.35, 0.35, 0.95);
    camDrone.scale.setScalar(0.85);
    camRig.add(camDrone);
    g.add(camRig);

    st.update = (t) => {
      studioProp.rotation.y = t * 0.85;
      studioProp.rotation.x = t * 0.42;
      camRig.rotation.y = Math.sin(t * 0.65) * 0.72;
      camDrone.position.y = 0.25 + Math.sin(t * 2.2) * 0.15;
    };
  }

  // =========================================================
  // FLOOR -05 (y = -32.0): CENTRAL AI REACTOR & RISING DATA SHAFT
  // =========================================================
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, -32.2, -2.0);
  scene.add(coreGroup);

  const reactorCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 1), matCyanGlow);
  const reactorRing1 = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.09, 10, 48), matSteelMid);
  const reactorRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.055, 10, 56), matAmber);
  const reactorRing3 = new THREE.Mesh(new THREE.TorusGeometry(3.65, 0.035, 8, 64), matCyanGlow);
  coreGroup.add(reactorCore, reactorRing1, reactorRing2, reactorRing3);

  // Vertical rising data-stream particles traveling up the factory shaft from Core to HQ!
  const streamCount = isMobile ? 420 : 950;
  const streamGeo = new THREE.BufferGeometry();
  const streamPos = new Float32Array(streamCount * 3);
  const streamColors = new Float32Array(streamCount * 3);
  const streamSpeeds = new Float32Array(streamCount);

  const cMint = new THREE.Color(0x38e8b5);
  const cAmber = new THREE.Color(0xff9f43);
  const cSky = new THREE.Color(0x56c8ff);

  for (let i = 0; i < streamCount; i++) {
    const i3 = i * 3;
    const angle = Math.random() * Math.PI * 2;
    const radius = 1.6 + Math.random() * 4.4;
    streamPos[i3] = stageX + Math.cos(angle) * radius;
    streamPos[i3 + 1] = -36 + Math.random() * 41;
    streamPos[i3 + 2] = -0.8 + Math.sin(angle) * radius * 0.7;
    streamSpeeds[i] = 0.8 + Math.random() * 2.2;

    const pick = Math.random();
    const col = pick > 0.62 ? cMint : pick > 0.3 ? cSky : cAmber;
    streamColors[i3] = col.r;
    streamColors[i3 + 1] = col.g;
    streamColors[i3 + 2] = col.b;
  }

  streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
  streamGeo.setAttribute('color', new THREE.BufferAttribute(streamColors, 3));

  const streamMat = new THREE.PointsMaterial({
    size: isMobile ? 0.075 : 0.06,
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const streamPoints = new THREE.Points(streamGeo, streamMat);
  scene.add(streamPoints);

  // =========================================================
  // Procedural Web Audio Soundscape (Tech Factory Hum + Servo Chirp)
  // =========================================================
  let audioCtx = null;
  let masterGain = null;
  let humFilter = null;
  let soundEnabled = false;

  function ensureAudio() {
    if (audioCtx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;

    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;

    humFilter = audioCtx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.value = 180;

    // Subtle warm power-core hum
    const osc1 = audioCtx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 65.41; // C2

    const osc2 = audioCtx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 130.81; // C3

    const g1 = audioCtx.createGain();
    g1.gain.value = 0.16;
    const g2 = audioCtx.createGain();
    g2.gain.value = 0.34;

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(humFilter);
    g2.connect(humFilter);
    humFilter.connect(masterGain);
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
        masterGain.gain.setTargetAtTime(0.055, audioCtx.currentTime, 0.3);
      }
      playServoChirp(0);
    } else if (masterGain && audioCtx) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.22);
    }
  }

  function playServoChirp(idx = 0) {
    if (!soundEnabled || !audioCtx) return;
    const freqs = [392.0, 440.0, 523.25, 587.33];
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freqs[idx % freqs.length], now);
    osc.frequency.exponentialRampToValueAtTime(freqs[idx % freqs.length] * 1.25, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  // =========================================================
  // Interaction State (Pointer, Velocity, Raycaster, Scroll)
  // =========================================================
  let targetScroll = 0;
  let currentScroll = 0;
  let selectedStation = -1;
  let hoveredStation = -1;

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, energy: 0 };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2(-99, -99);

  function updatePointer(clientX, clientY) {
    const nx = (clientX / window.innerWidth) * 2 - 1;
    const ny = -(clientY / window.innerHeight) * 2 + 1;
    const dx = nx - pointer.targetX;
    const dy = ny - pointer.targetY;
    pointer.energy = Math.min(1.6, pointer.energy + Math.hypot(dx, dy) * 3.5);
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
      const idx = hits[0].object.userData.stationIndex;
      selectedStation = idx;
      playServoChirp(idx);
      onSelectStation(idx);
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
  // Render Loop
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

    currentScroll += (targetScroll - currentScroll) * (reducedMotion ? 0.25 : 0.08);
    pointer.x += (pointer.targetX - pointer.x) * 0.07;
    pointer.y += (pointer.targetY - pointer.y) * 0.07;
    pointer.energy *= 0.93;

    // Smooth atmospheric color transition from Executive HQ -> Industrial Factory -> Deep AI Core
    if (currentScroll < 0.5) {
      currentBg.lerpColors(colorHQ, colorFactory, currentScroll / 0.5);
    } else {
      currentBg.lerpColors(colorFactory, colorCore, (currentScroll - 0.5) / 0.5);
    }
    scene.background.copy(currentBg);
    scene.fog.color.copy(currentBg);
    scene.fog.density = 0.032 + currentScroll * 0.012;

    if (humFilter && soundEnabled && audioCtx) {
      humFilter.frequency.setTargetAtTime(160 + currentScroll * 280, audioCtx.currentTime, 0.2);
    }

    // Elevator Camera Descent Path
    const camY = 1.65 - currentScroll * 32.8;
    const camXBase = isMobile ? 0 : 0.25;
    const camZ = (isMobile ? 9.8 : 8.1) + Math.sin(currentScroll * Math.PI) * 0.65;

    camera.position.x += (camXBase + pointer.x * 0.55 - camera.position.x) * 0.08;
    camera.position.y += (camY + pointer.y * 0.3 - camera.position.y) * 0.09;
    camera.position.z += (camZ - camera.position.z) * 0.08;

    lookTarget.set(
      (isMobile ? 0 : -0.65 * (1 - currentScroll * 0.55)) + pointer.x * 0.25,
      camera.position.y - 0.85,
      -0.8
    );
    camera.lookAt(lookTarget);

    elevatorLight.position.set(stageX * 0.5, camera.position.y + 0.6, 4.2);
    elevatorWarmFill.position.set(stageX - 2.4, camera.position.y - 0.8, 2.5);

    // Animate Floor 00: Executive HQ Office
    holoFactoryGroup.rotation.y = elapsed * 0.45;
    holoInner.rotation.x = elapsed * 0.75;
    hqDrone.position.y = 0.72 + Math.sin(elapsed * 2.1) * 0.14;
    hqDrone.position.x = 1.75 + Math.cos(elapsed * 0.8) * 0.24;
    hqDrone.rotation.y = -0.55 + Math.sin(elapsed * 0.9) * 0.3;

    for (let i = 0; i < hqKpiBars.length; i++) {
      const h = 0.35 + 0.65 * Math.abs(Math.sin(elapsed * 1.45 + hqKpiBars[i].phase));
      hqKpiBars[i].mesh.scale.y = h;
      hqKpiBars[i].mesh.position.y = 0.1 + h * 0.48;
    }

    // Raycast hover detection on the 4 Factory Robotics Stations
    let nextHovered = -1;
    if (currentScroll > 0.12 && currentScroll < 0.86) {
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        nextHovered = hits[0].object.userData.stationIndex;
      }
    }
    if (nextHovered !== hoveredStation) {
      hoveredStation = nextHovered;
      canvas.style.cursor = hoveredStation >= 0 ? 'pointer' : 'default';
      if (hoveredStation >= 0) {
        playServoChirp(hoveredStation);
      }
    }

    // Animate all 4 Robotics & AI Agent Factory Floors
    for (let i = 0; i < stations.length; i++) {
      const st = stations[i];
      st.update(elapsed);
      const isActive = i === hoveredStation || i === selectedStation;
      st.targetBoost = isActive ? 1 : 0;
      st.currentBoost += (st.targetBoost - st.currentBoost) * 0.12;
      st.frameEdgeMat.opacity = 0.36 + st.currentBoost * 0.62;
      st.beaconMat.emissiveIntensity = 0.52 + st.currentBoost * 0.85;
    }

    // Animate Floor -05: Central AI Reactor
    reactorCore.rotation.y = elapsed * 0.65;
    reactorCore.rotation.x = elapsed * 0.35;
    reactorRing1.rotation.x = elapsed * 0.45 + 0.5;
    reactorRing1.rotation.y = elapsed * 0.28;
    reactorRing2.rotation.y = -elapsed * 0.52;
    reactorRing2.rotation.z = elapsed * 0.25;
    reactorRing3.rotation.x = -elapsed * 0.32;
    reactorRing3.rotation.z = -elapsed * 0.4;

    // Animate Rising Data-Stream Particles flowing upward from Factory Core to HQ Office
    if (!reducedMotion) {
      const posArr = streamGeo.attributes.position.array;
      const speedMult = 1 + pointer.energy * 1.4;
      for (let i = 0; i < streamCount; i++) {
        const i3 = i * 3;
        posArr[i3 + 1] += dt * streamSpeeds[i] * speedMult;
        if (posArr[i3 + 1] > 4.5) {
          posArr[i3 + 1] = -36;
        }
      }
      streamGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);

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
    focusStation(idx) {
      selectedStation = idx;
      if (idx >= 0) {
        playServoChirp(idx);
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
