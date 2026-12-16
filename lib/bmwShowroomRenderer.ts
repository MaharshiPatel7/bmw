import * as THREE from "three";

export interface GeneratedFrame {
  index: number;
  angleDeg: number;
  image: HTMLImageElement;
  objectUrl: string;
}

export interface SequenceGenerationOptions {
  frameCount?: number;
  width?: number;
  height?: number;
  onProgress?: (loaded: number, total: number, phase: string) => void;
  signal?: AbortSignal;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 240);
  grad.addColorStop(0, "rgba(0, 0, 0, 0.92)");
  grad.addColorStop(0.55, "rgba(0, 0, 0, 0.65)");
  grad.addColorStop(0.85, "rgba(0, 0, 0, 0.18)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  // Motorsport Alpine White base
  ctx.fillStyle = "#f2f5f8";
  ctx.fillRect(0, 0, 1024, 1024);

  // Royal Blue diagonal wing
  ctx.fillStyle = "#004fb6";
  ctx.beginPath();
  ctx.moveTo(620, 0);
  ctx.lineTo(1024, 0);
  ctx.lineTo(1024, 1024);
  ctx.lineTo(290, 1024);
  ctx.closePath();
  ctx.fill();

  // Motorsport Red dividing stripe
  ctx.fillStyle = "#d91e36";
  ctx.beginPath();
  ctx.moveTo(545, 0);
  ctx.lineTo(630, 0);
  ctx.lineTo(300, 1024);
  ctx.lineTo(215, 1024);
  ctx.closePath();
  ctx.fill();

  // Light M-Blue pinstripe
  ctx.fillStyle = "#1e88ff";
  ctx.beginPath();
  ctx.moveTo(525, 0);
  ctx.lineTo(545, 0);
  ctx.lineTo(215, 1024);
  ctx.lineTo(195, 1024);
  ctx.closePath();
  ctx.fill();

  // ZURICH #2 Hood Numberplate
  ctx.fillStyle = "#004fb6";
  ctx.fillRect(312, 230, 400, 290);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(326, 296, 372, 210);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 40px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ZURICH", 512, 276);
  ctx.fillStyle = "#0c1118";
  ctx.font = "bold 170px sans-serif";
  ctx.fillText("2", 512, 460);

  // SIEMENS VDO Hood Wordmark
  ctx.fillStyle = "#11161f";
  ctx.font = "bold 62px sans-serif";
  ctx.fillText("SIEMENS VDO", 512, 620);
  ctx.font = "600 22px sans-serif";
  ctx.fillStyle = "#334155";
  ctx.fillText("A u t o m o t i v e", 512, 655);

  // Twin Carbon Hood Heat-Extraction Louvers
  const drawLouver = (lx: number, ly: number) => {
    ctx.fillStyle = "#0b0e14";
    ctx.fillRect(lx, ly, 165, 190);
    ctx.fillStyle = "#1f2937";
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(lx + 12, ly + 16 + i * 28, 141, 12);
    }
  };
  drawLouver(165, 290);
  drawLouver(694, 290);

  // BMW Roundel
  ctx.beginPath();
  ctx.arc(512, 795, 36, 0, Math.PI * 2);
  ctx.fillStyle = "#0f172a";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(512, 795, 28, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(512, 795);
  ctx.arc(512, 795, 28, Math.PI, Math.PI * 1.5);
  ctx.closePath();
  ctx.fillStyle = "#1e88ff";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(512, 795);
  ctx.arc(512, 795, 28, 0, Math.PI * 0.5);
  ctx.closePath();
  ctx.fillStyle = "#1e88ff";
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createSideTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#f2f5f8";
  ctx.fillRect(0, 0, 2048, 1024);

  // Front fender Royal Blue sweep
  ctx.fillStyle = "#004fb6";
  ctx.beginPath();
  ctx.moveTo(0, 320);
  ctx.lineTo(660, 480);
  ctx.lineTo(420, 1024);
  ctx.lineTo(0, 1024);
  ctx.closePath();
  ctx.fill();

  // Diagonal Red & Blue Motorsport stripes across door
  ctx.fillStyle = "#004fb6";
  ctx.beginPath();
  ctx.moveTo(860, 1024);
  ctx.lineTo(1060, 1024);
  ctx.lineTo(740, 560);
  ctx.lineTo(540, 560);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#d91e36";
  ctx.beginPath();
  ctx.moveTo(1060, 1024);
  ctx.lineTo(1240, 1024);
  ctx.lineTo(920, 560);
  ctx.lineTo(740, 560);
  ctx.closePath();
  ctx.fill();

  // ZURICH #2 Door Numberplate
  ctx.fillStyle = "#004fb6";
  ctx.fillRect(590, 470, 250, 260);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(604, 526, 222, 190);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ZURICH", 715, 510);
  ctx.fillStyle = "#0c1118";
  ctx.font = "bold 140px sans-serif";
  ctx.fillText("2", 715, 675);

  // SIEMENS VDO Door Text
  ctx.fillStyle = "#11161f";
  ctx.font = "bold 66px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("SIEMENS VDO", 890, 535);
  ctx.font = "600 26px sans-serif";
  ctx.fillStyle = "#334155";
  ctx.fillText("A u t o m o t i v e", 894, 572);

  // Castrol & DELL rear quarter decals
  ctx.fillStyle = "#004fb6";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText("Castrol", 1590, 480);
  ctx.fillStyle = "#004fb6";
  ctx.font = "bold 38px sans-serif";
  ctx.fillText("DELL", 1625, 545);
  ctx.font = "bold 52px sans-serif";
  ctx.fillText("O₂", 1420, 625);

  // MICHELIN sill decal
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText("MICHELIN", 640, 890);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createRearTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#f2f5f8";
  ctx.fillRect(0, 0, 1024, 1024);

  // Diagonal Royal Blue right-half sweep
  ctx.fillStyle = "#004fb6";
  ctx.beginPath();
  ctx.moveTo(640, 0);
  ctx.lineTo(1024, 0);
  ctx.lineTo(1024, 1024);
  ctx.lineTo(360, 1024);
  ctx.closePath();
  ctx.fill();

  // Diagonal Red stripe
  ctx.fillStyle = "#d91e36";
  ctx.beginPath();
  ctx.moveTo(535, 0);
  ctx.lineTo(640, 0);
  ctx.lineTo(360, 1024);
  ctx.lineTo(255, 1024);
  ctx.closePath();
  ctx.fill();

  // SIEMENS VDO Trunk Wordmark
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 52px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SIEMENS VDO", 512, 230);

  // MICHELIN & BILSTEIN bumper decals
  ctx.fillStyle = "#004fb6";
  ctx.fillRect(140, 610, 220, 48);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 28px sans-serif";
  ctx.fillText("MICHELIN", 250, 644);

  ctx.fillStyle = "#0284c7";
  ctx.fillRect(460, 680, 140, 56);
  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.arc(575, 708, 24, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function buildMotorsportWheel(side: "left" | "right"): THREE.Group {
  const group = new THREE.Group();
  const dir = side === "left" ? 1 : -1;

  // Red 6-Piston Brembo Caliper
  const caliper = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, 0.2, 0.14),
    new THREE.MeshStandardMaterial({
      color: "#d91e36",
      metalness: 0.78,
      roughness: 0.24,
    })
  );
  caliper.position.set(dir * 0.035, 0.07, -0.13);
  group.add(caliper);

  // Cross-drilled brake rotor
  const rotor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.035, 32),
    new THREE.MeshStandardMaterial({
      color: "#4b5563",
      metalness: 0.82,
      roughness: 0.32,
    })
  );
  rotor.rotation.z = Math.PI / 2;
  rotor.position.x = dir * 0.02;
  group.add(rotor);

  // Slick Tire
  const tire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.355, 0.355, 0.29, 44),
    new THREE.MeshStandardMaterial({
      color: "#101318",
      roughness: 0.84,
      metalness: 0.08,
    })
  );
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  group.add(tire);

  // Forged BBS Alloy Barrel
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.265, 0.265, 0.298, 40),
    new THREE.MeshStandardMaterial({
      color: "#d7dde5",
      metalness: 0.92,
      roughness: 0.16,
    })
  );
  rim.rotation.z = Math.PI / 2;
  group.add(rim);

  // Dark inner barrel
  const innerRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.235, 0.235, 0.302, 36),
    new THREE.MeshStandardMaterial({
      color: "#1b212c",
      metalness: 0.7,
      roughness: 0.4,
    })
  );
  innerRim.rotation.z = Math.PI / 2;
  group.add(innerRim);

  // 14 Forged Y-Spokes
  const spokeMat = new THREE.MeshStandardMaterial({
    color: "#e6ebf1",
    metalness: 0.94,
    roughness: 0.14,
  });
  for (let i = 0; i < 14; i++) {
    const a = (i * Math.PI * 2) / 14;
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 0.23, 0.017),
      spokeMat
    );
    spoke.position.set(dir * 0.145, Math.cos(a) * 0.12, Math.sin(a) * 0.12);
    spoke.rotation.x = a;
    group.add(spoke);
  }

  // Cobalt Center-Lock Nut
  const centerLock = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.032, 20),
    new THREE.MeshStandardMaterial({
      color: "#0057b8",
      metalness: 0.88,
      roughness: 0.2,
    })
  );
  centerLock.rotation.z = Math.PI / 2;
  centerLock.position.x = dir * 0.152;
  group.add(centerLock);

  return group;
}

function buildBMWM3GTRModel(disposables: Array<{ dispose: () => void }>): THREE.Group {
  const car = new THREE.Group();

  const hoodTex = createHoodTexture();
  const sideTex = createSideTexture();
  const rearTex = createRearTexture();
  disposables.push(hoodTex, sideTex, rearTex);

  const whitePaintMat = new THREE.MeshPhysicalMaterial({
    color: "#f2f5f8",
    metalness: 0.28,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const bluePaintMat = new THREE.MeshPhysicalMaterial({
    color: "#004fb6",
    metalness: 0.35,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const redPaintMat = new THREE.MeshPhysicalMaterial({
    color: "#d91e36",
    metalness: 0.32,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const carbonMat = new THREE.MeshPhysicalMaterial({
    color: "#11161f",
    metalness: 0.35,
    roughness: 0.34,
    clearcoat: 0.65,
    clearcoatRoughness: 0.16,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: "#080c14",
    metalness: 0.15,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    transparent: true,
    opacity: 0.88,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: "#eef2f6",
    metalness: 0.96,
    roughness: 0.08,
  });
  const hoodMat = new THREE.MeshPhysicalMaterial({
    map: hoodTex,
    metalness: 0.25,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const sideMat = new THREE.MeshPhysicalMaterial({
    map: sideTex,
    metalness: 0.25,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const rearMat = new THREE.MeshPhysicalMaterial({
    map: rearTex,
    metalness: 0.25,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });

  disposables.push(
    whitePaintMat,
    bluePaintMat,
    redPaintMat,
    carbonMat,
    glassMat,
    chromeMat,
    hoodMat,
    sideMat,
    rearMat
  );

  // 1. Sculpted Main E46 Widebody Chassis
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(2.32, 0.16);
  bodyShape.lineTo(2.36, 0.36);
  bodyShape.bezierCurveTo(2.28, 0.56, 2.02, 0.67, 1.48, 0.74);
  bodyShape.bezierCurveTo(1.06, 0.81, 0.66, 0.85, 0.42, 0.87);
  bodyShape.lineTo(-0.1, 1.24);
  bodyShape.lineTo(-0.98, 1.24);
  bodyShape.lineTo(-1.58, 0.9);
  bodyShape.lineTo(-2.24, 0.87);
  bodyShape.lineTo(-2.28, 0.4);
  bodyShape.lineTo(-2.12, 0.17);
  bodyShape.lineTo(2.32, 0.16);

  const bodyGeom = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 1.66,
    bevelEnabled: true,
    bevelSegments: 8,
    steps: 2,
    bevelSize: 0.12,
    bevelThickness: 0.16,
  });
  bodyGeom.center();
  bodyGeom.rotateY(-Math.PI / 2);
  bodyGeom.computeVertexNormals();
  disposables.push(bodyGeom);

  const bodyMesh = new THREE.Mesh(bodyGeom, whitePaintMat);
  bodyMesh.position.set(0, 0.71, 0);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  car.add(bodyMesh);

  // 2. Crisp Livery Panels (Hood, Left/Right Doors, Rear Deck)
  const hoodPanelGeom = new THREE.PlaneGeometry(1.52, 1.45);
  disposables.push(hoodPanelGeom);
  const hoodPanel = new THREE.Mesh(hoodPanelGeom, hoodMat);
  hoodPanel.position.set(0, 0.835, 1.46);
  hoodPanel.rotation.set(-Math.PI / 2 + 0.085, 0, 0);
  car.add(hoodPanel);

  const sidePanelGeom = new THREE.PlaneGeometry(3.8, 0.64);
  disposables.push(sidePanelGeom);
  const leftSidePanel = new THREE.Mesh(sidePanelGeom, sideMat);
  leftSidePanel.position.set(0.995, 0.56, -0.02);
  leftSidePanel.rotation.y = Math.PI / 2;
  car.add(leftSidePanel);

  const rightSidePanel = new THREE.Mesh(sidePanelGeom, sideMat);
  rightSidePanel.position.set(-0.995, 0.56, -0.02);
  rightSidePanel.rotation.y = -Math.PI / 2;
  car.add(rightSidePanel);

  const rearPanelGeom = new THREE.PlaneGeometry(1.68, 0.68);
  disposables.push(rearPanelGeom);
  const rearPanel = new THREE.Mesh(rearPanelGeom, rearMat);
  rearPanel.position.set(0, 0.56, -2.355);
  rearPanel.rotation.y = Math.PI;
  car.add(rearPanel);

  // Diagonal Front Bumper Livery Accents (Red + Royal Blue)
  const frontBlue = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.34, 0.14), bluePaintMat);
  frontBlue.position.set(0.56, 0.35, 2.34);
  car.add(frontBlue);

  const frontRed = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.145), redPaintMat);
  frontRed.position.set(0.14, 0.35, 2.34);
  frontRed.rotation.z = -0.35;
  car.add(frontRed);

  // 3. Tinted Greenhouse & Windshield Banner
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(0.43, 0.85);
  cabinShape.lineTo(-0.08, 1.23);
  cabinShape.lineTo(-0.96, 1.23);
  cabinShape.lineTo(-1.52, 0.89);
  cabinShape.lineTo(-1.2, 0.82);
  cabinShape.lineTo(0.43, 0.85);

  const cabinGeom = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 1.32,
    bevelEnabled: true,
    bevelSegments: 5,
    bevelSize: 0.06,
    bevelThickness: 0.08,
  });
  cabinGeom.center();
  cabinGeom.rotateY(-Math.PI / 2);
  cabinGeom.computeVertexNormals();
  disposables.push(cabinGeom);

  const cabinMesh = new THREE.Mesh(cabinGeom, glassMat);
  cabinMesh.position.set(0, 1.04, -0.45);
  car.add(cabinMesh);

  // Hasseröder Windshield Sunstrip
  const sunstrip = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.09, 0.04),
    whitePaintMat
  );
  sunstrip.position.set(0, 1.2, 0.06);
  sunstrip.rotation.x = -0.68;
  car.add(sunstrip);

  // 4. Front Carbon Splitter, Lower Air Dam & Red Tow Hook
  const splitter = new THREE.Mesh(
    new THREE.BoxGeometry(2.04, 0.055, 0.42),
    carbonMat
  );
  splitter.position.set(0, 0.16, 2.26);
  car.add(splitter);

  const intakeMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.18, 0.08),
    carbonMat
  );
  intakeMesh.position.set(0, 0.28, 2.35);
  car.add(intakeMesh);

  const towHook = new THREE.Mesh(
    new THREE.TorusGeometry(0.055, 0.015, 10, 24),
    redPaintMat
  );
  towHook.position.set(-0.56, 0.25, 2.43);
  towHook.rotation.x = Math.PI / 2;
  car.add(towHook);

  // 5. Signature Twin Kidney Grilles
  [-0.2, 0.2].forEach((kx) => {
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.18, 0.06),
      chromeMat
    );
    frame.position.set(kx, 0.56, 2.37);
    car.add(frame);

    const slats = new THREE.Mesh(
      new THREE.BoxGeometry(0.27, 0.13, 0.07),
      carbonMat
    );
    slats.position.set(kx, 0.56, 2.375);
    car.add(slats);
  });

  // 6. Quad Angel-Eye Projector Headlights + Amber Corners
  const xenonMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    emissive: "#e0f2fe",
    emissiveIntensity: 3.2,
  });
  const amberMat = new THREE.MeshStandardMaterial({
    color: "#f59e0b",
    emissive: "#f59e0b",
    emissiveIntensity: 2.0,
  });
  disposables.push(xenonMat, amberMat);

  [-0.64, 0.64].forEach((hx) => {
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.15, 0.12),
      carbonMat
    );
    housing.position.set(hx, 0.57, 2.33);
    car.add(housing);

    const sign = hx > 0 ? 1 : -1;
    [-0.08, 0.07].forEach((offset) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.048, 0.009, 10, 28),
        xenonMat
      );
      ring.position.set(hx + offset * sign, 0.57, 2.39);
      car.add(ring);
    });

    const amber = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.1, 0.06),
      amberMat
    );
    amber.position.set(hx + sign * 0.18, 0.57, 2.36);
    car.add(amber);
  });

  // 7. Flared Widebody Box Fenders (Front & Rear)
  [
    { x: 0.93, z: 1.38, mat: bluePaintMat },
    { x: -0.93, z: 1.38, mat: whitePaintMat },
    { x: 0.95, z: -1.36, mat: whitePaintMat },
    { x: -0.95, z: -1.36, mat: whitePaintMat },
  ].forEach((f) => {
    const arch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.96), f.mat);
    arch.position.set(f.x, 0.44, f.z);
    arch.castShadow = true;
    car.add(arch);
  });

  // Side Skirts & Side-Exit Exhaust Tips
  [-0.98, 0.98].forEach((sx) => {
    const skirt = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.1, 2.15),
      carbonMat
    );
    skirt.position.set(sx, 0.2, 0);
    car.add(skirt);

    const mirror = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.09, 0.14),
      bluePaintMat
    );
    mirror.position.set(sx * 0.9, 0.95, 0.48);
    car.add(mirror);
  });

  // 8. Rear E46 LED Taillights
  const tailMat = new THREE.MeshStandardMaterial({
    color: "#ef4444",
    emissive: "#dc2626",
    emissiveIntensity: 2.2,
  });
  disposables.push(tailMat);
  [-0.64, 0.64].forEach((tx) => {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.08), tailMat);
    tail.position.set(tx, 0.72, -2.35);
    car.add(tail);
  });

  // 9. Twin-Strut Carbon GT Rear Wing + White Endplates
  const wingBlade = new THREE.Mesh(
    new THREE.BoxGeometry(1.88, 0.045, 0.34),
    whitePaintMat
  );
  wingBlade.position.set(0, 1.36, -2.14);
  wingBlade.rotation.x = 0.12;
  wingBlade.castShadow = true;
  car.add(wingBlade);

  [-0.94, 0.94].forEach((ex) => {
    const endplate = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.24, 0.4),
      ex > 0 ? bluePaintMat : whitePaintMat
    );
    endplate.position.set(ex, 1.33, -2.14);
    car.add(endplate);
  });

  [-0.42, 0.42].forEach((px) => {
    const pylon = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.42, 0.16),
      carbonMat
    );
    pylon.position.set(px, 1.15, -2.1);
    pylon.rotation.x = -0.18;
    car.add(pylon);
  });

  // 10. Rear 5-Fin Venturi Diffuser & Exhaust
  const diffuserBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 0.18, 0.28),
    carbonMat
  );
  diffuserBase.position.set(0, 0.21, -2.28);
  car.add(diffuserBase);

  [-0.5, -0.25, 0, 0.25, 0.5].forEach((fx) => {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.025, 0.19, 0.32),
      carbonMat
    );
    fin.position.set(fx, 0.2, -2.3);
    car.add(fin);
  });

  // 11. Four 18-inch BBS Center-Lock Motorsport Wheels
  const fl = buildMotorsportWheel("left");
  fl.position.set(0.92, 0.355, 1.38);
  const fr = buildMotorsportWheel("right");
  fr.position.set(-0.92, 0.355, 1.38);
  const rl = buildMotorsportWheel("left");
  rl.position.set(0.95, 0.355, -1.36);
  const rr = buildMotorsportWheel("right");
  rr.position.set(-0.95, 0.355, -1.36);
  car.add(fl, fr, rl, rr);

  return car;
}

function buildShowroomEnvironment(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  disposables: Array<{ dispose: () => void }>
) {
  scene.background = new THREE.Color("#05070b");
  scene.fog = new THREE.Fog("#05070b", 10, 26);

  // PMREM Studio Environment for crisp clearcoat reflections
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#05070b");

  const addLightPanel = (
    w: number,
    h: number,
    pos: [number, number, number],
    rot: [number, number, number],
    color: string,
    intensity: number
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
    });
    const geom = new THREE.PlaneGeometry(w, h);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    envScene.add(mesh);
    disposables.push(geom, mat);
  };

  addLightPanel(12, 1.4, [0, 5.5, 0], [Math.PI / 2, 0, 0], "#f8fafc", 3.2);
  addLightPanel(10, 0.9, [-5.5, 2.5, 2], [0, Math.PI / 2, 0], "#60a5fa", 2.2);
  addLightPanel(10, 0.9, [5.5, 2.5, -1], [0, -Math.PI / 2, 0], "#e2e8f0", 2.0);
  addLightPanel(8, 0.8, [0, 2.2, 6.5], [0, Math.PI, 0], "#ffffff", 1.8);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(envScene, 0.03);
  scene.environment = envRT.texture;
  disposables.push(envRT);
  pmrem.dispose();

  // Key, Fill & Rim Lights
  scene.add(new THREE.AmbientLight("#dbeafe", 0.35));

  const keyLight = new THREE.SpotLight("#ffffff", 95, 25, 0.55, 0.75, 1.4);
  keyLight.position.set(4.5, 7.5, 5.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight);

  const rimLight = new THREE.SpotLight("#3b82f6", 65, 25, 0.6, 0.85, 1.4);
  rimLight.position.set(-5.5, 4.5, -5.5);
  scene.add(rimLight);

  const frontFill = new THREE.DirectionalLight("#f1f5f9", 0.95);
  frontFill.position.set(0, 2.5, 7);
  scene.add(frontFill);

  const rearFill = new THREE.DirectionalLight("#cbd5e1", 0.85);
  rearFill.position.set(0, 2.5, -7);
  scene.add(rearFill);

  // Reflective Epoxy Showroom Floor
  const floorGeom = new THREE.CircleGeometry(18, 72);
  const floorMat = new THREE.MeshStandardMaterial({
    color: "#090d14",
    metalness: 0.78,
    roughness: 0.24,
  });
  const floor = new THREE.Mesh(floorGeom, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  disposables.push(floorGeom, floorMat);

  // Subtle Turntable Ring
  const ringGeom = new THREE.RingGeometry(2.92, 2.96, 128);
  const ringMat = new THREE.MeshBasicMaterial({
    color: "#1e88ff",
    transparent: true,
    opacity: 0.42,
  });
  const ring = new THREE.Mesh(ringGeom, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.004;
  scene.add(ring);
  disposables.push(ringGeom, ringMat);

  // Overhead Architectural Lightbars in Showroom
  const barGeom = new THREE.BoxGeometry(5.5, 0.06, 0.18);
  const barMat = new THREE.MeshBasicMaterial({ color: "#e2e8f0" });
  disposables.push(barGeom, barMat);
  [-2.6, 0, 2.6].forEach((bz) => {
    const bar = new THREE.Mesh(barGeom, barMat);
    bar.position.set(0, 4.1, bz);
    scene.add(bar);
  });

  // Ground Contact Shadow Plane
  const shadowTex = createContactShadowTexture();
  const shadowGeom = new THREE.PlaneGeometry(3.2, 5.4);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const shadowPlane = new THREE.Mesh(shadowGeom, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.006;
  scene.add(shadowPlane);
  disposables.push(shadowTex, shadowGeom, shadowMat);
}

export async function generateM3GTRSequence(
  options: SequenceGenerationOptions = {}
): Promise<GeneratedFrame[]> {
  const frameCount = options.frameCount ?? 36;
  const width = options.width ?? 2560;
  const height = options.height ?? 1440;
  const { onProgress, signal } = options;

  const offscreen = document.createElement("canvas");
  offscreen.width = width;
  offscreen.height = height;

  const renderer = new THREE.WebGLRenderer({
    canvas: offscreen,
    antialias: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: true,
  });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
  const disposables: Array<{ dispose: () => void }> = [];

  buildShowroomEnvironment(scene, renderer, disposables);
  const carModel = buildBMWM3GTRModel(disposables);
  scene.add(carModel);

  const frames: GeneratedFrame[] = [];
  const radius = 5.35;
  const camY = 1.24;
  const lookTarget = new THREE.Vector3(0, 0.56, 0);

  try {
    for (let i = 0; i < frameCount; i++) {
      if (signal?.aborted) {
        throw new DOMException("Aborted", "AbortError");
      }

      const t = i / (frameCount - 1);
      const theta = t * Math.PI; // 0° Front -> 180° Rear
      camera.position.set(
        Math.sin(theta) * radius,
        camY,
        Math.cos(theta) * radius
      );
      camera.lookAt(lookTarget);
      renderer.render(scene, camera);

      const blob = await new Promise<Blob>((resolve, reject) => {
        offscreen.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Canvas encode failed"))),
          "image/webp",
          0.92
        );
      });

      const objectUrl = URL.createObjectURL(blob);
      const img = new window.Image();
      img.src = objectUrl;
      if (typeof img.decode === "function") {
        await img.decode();
      } else {
        await new Promise<void>((res, rej) => {
          img.onload = () => res();
          img.onerror = () => rej(new Error("Image load failed"));
        });
      }

      frames.push({
        index: i,
        angleDeg: Math.round(t * 180),
        image: img,
        objectUrl,
      });

      onProgress?.(i + 1, frameCount, `Rendering & Decoding ${Math.round(t * 180)}°`);

      // Yield briefly to keep UI progress bar fluid
      await new Promise((r) => setTimeout(r, 0));
    }
  } finally {
    disposables.forEach((d) => {
      try {
        d.dispose();
      } catch {
        // ignore disposal errors
      }
    });
    renderer.dispose();
  }

  return frames;
}
