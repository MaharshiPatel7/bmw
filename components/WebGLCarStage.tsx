"use client";

import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

type ViewMode = "sculpt" | "aero" | "wireframe";

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function MotorsportWheel({
  position,
  side,
  spinRef,
  wireframe,
}: {
  position: [number, number, number];
  side: "left" | "right";
  spinRef: React.MutableRefObject<number>;
  wireframe: boolean;
}) {
  const wheelRef = useRef<THREE.Group>(null);
  const spokeAngles = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i * Math.PI * 2) / 12),
    []
  );

  useFrame(() => {
    if (wheelRef.current) {
      wheelRef.current.rotation.x = spinRef.current;
    }
  });

  const dir = side === "left" ? 1 : -1;

  return (
    <group position={position}>
      {/* Motorsport 6-Piston Brake Caliper */}
      <mesh position={[dir * 0.04, 0.08, -0.14]}>
        <boxGeometry args={[0.09, 0.21, 0.15]} />
        <meshStandardMaterial
          color="#e11d48"
          metalness={0.8}
          roughness={0.25}
          wireframe={wireframe}
        />
      </mesh>

      <group ref={wheelRef}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.36, 0.36, 0.28, 36]} />
          <meshStandardMaterial
            color="#0e1116"
            roughness={0.85}
            metalness={0.1}
            wireframe={wireframe}
          />
        </mesh>

        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.275, 0.275, 0.29, 32]} />
          <meshStandardMaterial
            color="#d2d8e0"
            metalness={0.94}
            roughness={0.16}
            wireframe={wireframe}
          />
        </mesh>

        <mesh position={[dir * 0.02, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.21, 0.21, 0.04, 28]} />
          <meshStandardMaterial
            color="#363c47"
            metalness={0.65}
            roughness={0.4}
            wireframe={wireframe}
          />
        </mesh>

        {spokeAngles.map((angle, idx) => (
          <mesh
            key={idx}
            position={[
              dir * 0.145,
              Math.cos(angle) * 0.135,
              Math.sin(angle) * 0.135,
            ]}
            rotation={[angle, 0, 0]}
          >
            <boxGeometry args={[0.018, 0.23, 0.02]} />
            <meshStandardMaterial
              color="#e3e8ee"
              metalness={0.95}
              roughness={0.14}
              wireframe={wireframe}
            />
          </mesh>
        ))}

        {/* Cobalt Center-Lock Nut */}
        <mesh position={[dir * 0.152, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.052, 0.052, 0.03, 18]} />
          <meshStandardMaterial
            color="#0057b8"
            metalness={0.9}
            roughness={0.2}
            wireframe={wireframe}
          />
        </mesh>
      </group>
    </group>
  );
}

function AeroStreamlines({ active }: { active: boolean }) {
  const particlesRef = useRef<THREE.Points>(null);

  const curves = useMemo(() => {
    const offsetsX = [-0.76, -0.45, -0.18, 0.18, 0.45, 0.76];
    return offsetsX.map((x) => {
      const yLift = Math.abs(x) < 0.3 ? 1.32 : 1.06;
      return new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, 0.24, 3.25),
        new THREE.Vector3(x * 0.96, 0.56, 2.15),
        new THREE.Vector3(x * 0.88, 0.88, 0.9),
        new THREE.Vector3(x * 0.78, yLift, -0.15),
        new THREE.Vector3(x * 0.86, 1.08, -1.45),
        new THREE.Vector3(x * 0.95, 1.18, -2.35),
        new THREE.Vector3(x * 1.04, 0.92, -3.45),
      ]);
    });
  }, []);

  const particlePositions = useMemo(() => {
    const count = 240;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const curve = curves[i % curves.length];
      const t = (i / count) % 1;
      const pt = curve.getPoint(t);
      arr[i * 3] = pt.x;
      arr[i * 3 + 1] = pt.y;
      arr[i * 3 + 2] = pt.z;
    }
    return arr;
  }, [curves]);

  useFrame((state) => {
    if (!active || !particlesRef.current) return;
    const posAttr = particlesRef.current.geometry.getAttribute(
      "position"
    ) as THREE.BufferAttribute;
    const count = posAttr.count;
    const elapsed = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const curve = curves[i % curves.length];
      const t = (elapsed * 0.42 + i / count) % 1;
      const pt = curve.getPoint(t);
      posAttr.setXYZ(i, pt.x, pt.y, pt.z);
    }
    posAttr.needsUpdate = true;
  });

  if (!active) return null;

  return (
    <group>
      {curves.map((curve, i) => (
        <mesh key={i}>
          <tubeGeometry args={[curve, 48, 0.006, 6, false]} />
          <meshBasicMaterial color="#1e88ff" transparent opacity={0.42} />
        </mesh>
      ))}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#7cc4ff"
          size={0.046}
          transparent
          opacity={0.92}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function M3GTRSculpture({
  progressRef,
  viewMode,
  interactive,
}: {
  progressRef: React.MutableRefObject<number>;
  viewMode: ViewMode;
  interactive: boolean;
}) {
  const carGroupRef = useRef<THREE.Group>(null);
  const wheelSpinRef = useRef(0);
  const prevProgressRef = useRef(0);
  const { camera, pointer } = useThree();

  const wireframe = viewMode === "wireframe";

  // E46 Coupe Widebody Profile (Sloped Hood, Tapered Roof & Trunk Deck)
  const bodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(2.36, 0.17);
    shape.lineTo(2.4, 0.36);
    shape.bezierCurveTo(2.32, 0.54, 2.08, 0.66, 1.55, 0.75);
    shape.bezierCurveTo(1.12, 0.82, 0.72, 0.86, 0.44, 0.88);
    // Windshield rake
    shape.lineTo(-0.08, 1.25);
    // Roofline
    shape.lineTo(-0.98, 1.25);
    // C-pillar & Notchback Decklid
    shape.lineTo(-1.58, 0.91);
    shape.lineTo(-2.24, 0.88);
    shape.lineTo(-2.28, 0.42);
    shape.lineTo(-2.12, 0.19);
    shape.lineTo(2.36, 0.17);

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 1.68,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 2,
      bevelSize: 0.14,
      bevelThickness: 0.18,
    });
    geom.center();
    geom.rotateY(-Math.PI / 2);
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Procedural BMW Motorsport Livery Texture (Silver/White + Diagonal Red + Royal Blue)
  const liveryTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Metallic Silver-White Base
    ctx.fillStyle = "#dce2e8";
    ctx.fillRect(0, 0, 1024, 1024);

    // Diagonal Royal Blue Block (Left/Rear Motorsport Sweep)
    ctx.fillStyle = "#004fb6";
    ctx.beginPath();
    ctx.moveTo(0, 620);
    ctx.lineTo(1024, 220);
    ctx.lineTo(1024, 1024);
    ctx.lineTo(0, 1024);
    ctx.closePath();
    ctx.fill();

    // Diagonal Motorsport Red Stripe Dividing Silver & Blue
    ctx.fillStyle = "#d91e36";
    ctx.beginPath();
    ctx.moveTo(0, 560);
    ctx.lineTo(1024, 160);
    ctx.lineTo(1024, 235);
    ctx.lineTo(0, 635);
    ctx.closePath();
    ctx.fill();

    // Light M-Blue Accent Pinstripe
    ctx.fillStyle = "#1e88ff";
    ctx.beginPath();
    ctx.moveTo(0, 535);
    ctx.lineTo(1024, 135);
    ctx.lineTo(1024, 160);
    ctx.lineTo(0, 560);
    ctx.closePath();
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  const cabinGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0.45, 0.86);
    shape.lineTo(-0.06, 1.24);
    shape.lineTo(-0.96, 1.24);
    shape.lineTo(-1.52, 0.9);
    shape.lineTo(-1.25, 0.83);
    shape.lineTo(0.45, 0.86);

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 1.34,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.07,
      bevelThickness: 0.1,
    });
    geom.center();
    geom.rotateY(-Math.PI / 2);
    geom.computeVertexNormals();
    return geom;
  }, []);

  useFrame((state, delta) => {
    const p = progressRef.current;
    const dp = p - prevProgressRef.current;
    prevProgressRef.current = p;

    wheelSpinRef.current += dp * 42 + delta * 0.55;

    if (carGroupRef.current && !interactive) {
      carGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        carGroupRef.current.rotation.y,
        -0.38 + p * Math.PI * 1.45 + pointer.x * 0.12,
        0.08
      );
      carGroupRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.5) * 0.007;
    }

    if (!interactive) {
      const camPos = new THREE.Vector3();
      const lookPos = new THREE.Vector3(0, 0.58, 0);

      if (p < 0.33) {
        const t = p / 0.33;
        camPos.set(
          THREE.MathUtils.lerp(3.55, 4.35, t),
          THREE.MathUtils.lerp(1.42, 0.88, t),
          THREE.MathUtils.lerp(4.35, 2.25, t)
        );
        lookPos.set(0, THREE.MathUtils.lerp(0.55, 0.5, t), THREE.MathUtils.lerp(0.2, 0.65, t));
      } else if (p < 0.68) {
        const t = (p - 0.33) / 0.35;
        camPos.set(
          THREE.MathUtils.lerp(4.35, 0.45, t),
          THREE.MathUtils.lerp(0.88, 3.25, t),
          THREE.MathUtils.lerp(2.25, -1.65, t)
        );
        lookPos.set(0, 0.54, THREE.MathUtils.lerp(0.65, -0.25, t));
      } else {
        const t = (p - 0.68) / 0.32;
        camPos.set(
          THREE.MathUtils.lerp(0.45, -3.55, t),
          THREE.MathUtils.lerp(3.25, 1.3, t),
          THREE.MathUtils.lerp(-1.65, -4.35, t)
        );
        lookPos.set(0, 0.62, THREE.MathUtils.lerp(-0.25, -0.75, t));
      }

      camPos.x += pointer.x * 0.35;
      camPos.y += pointer.y * 0.2;

      camera.position.lerp(camPos, 0.07);
      camera.lookAt(lookPos);
    }
  });

  return (
    <group ref={carGroupRef}>
      {/* Main Sculpted BMW Motorsport Body (Silver + Red + Royal Blue Livery) */}
      <mesh geometry={bodyGeometry} position={[0, 0.72, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={wireframe ? "#1e88ff" : "#ffffff"}
          map={wireframe ? null : liveryTexture}
          metalness={0.78}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.07}
          emissive={wireframe ? "#003575" : "#080d14"}
          emissiveIntensity={wireframe ? 0.55 : 0.12}
          wireframe={wireframe}
        />
      </mesh>

      {/* Diagonal Hood Livery Stripes (Silver / Red / Royal Blue matching original car) */}
      <mesh position={[0.24, 0.85, 1.48]} rotation={[0.09, -0.38, 0]}>
        <boxGeometry args={[0.16, 0.02, 1.55]} />
        <meshPhysicalMaterial color="#d91e36" metalness={0.6} roughness={0.2} clearcoat={1} wireframe={wireframe} />
      </mesh>
      <mesh position={[0.42, 0.845, 1.44]} rotation={[0.09, -0.38, 0]}>
        <boxGeometry args={[0.28, 0.02, 1.58]} />
        <meshPhysicalMaterial color="#004fb6" metalness={0.72} roughness={0.2} clearcoat={1} wireframe={wireframe} />
      </mesh>

      {/* Hood Heat-Extraction Louvers */}
      <mesh position={[-0.42, 0.86, 1.42]} rotation={[0.09, 0, 0]}>
        <boxGeometry args={[0.32, 0.025, 0.42]} />
        <meshStandardMaterial color="#10141c" roughness={0.5} metalness={0.4} wireframe={wireframe} />
      </mesh>
      <mesh position={[0.42, 0.86, 1.42]} rotation={[0.09, 0, 0]}>
        <boxGeometry args={[0.32, 0.025, 0.42]} />
        <meshStandardMaterial color="#10141c" roughness={0.5} metalness={0.4} wireframe={wireframe} />
      </mesh>

      {/* Front Red Motorsport Tow Hook */}
      <mesh position={[-0.58, 0.34, 2.48]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.055, 0.015, 8, 20]} />
        <meshStandardMaterial color="#e11d48" metalness={0.7} roughness={0.25} wireframe={wireframe} />
      </mesh>

      {/* Left & Right Flank Livery Accent Stripes (Red + Blue) */}
      <mesh position={[-0.99, 0.56, 0.02]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.035, 0.14, 3.05]} />
        <meshPhysicalMaterial color="#d91e36" metalness={0.65} roughness={0.2} clearcoat={1} wireframe={wireframe} />
      </mesh>
      <mesh position={[-0.99, 0.42, 0.02]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.035, 0.18, 3.05]} />
        <meshPhysicalMaterial color="#004fb6" metalness={0.75} roughness={0.18} clearcoat={1} wireframe={wireframe} />
      </mesh>
      <mesh position={[0.99, 0.56, 0.02]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.035, 0.14, 3.05]} />
        <meshPhysicalMaterial color="#d91e36" metalness={0.65} roughness={0.2} clearcoat={1} wireframe={wireframe} />
      </mesh>
      <mesh position={[0.99, 0.42, 0.02]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.035, 0.18, 3.05]} />
        <meshPhysicalMaterial color="#004fb6" metalness={0.75} roughness={0.18} clearcoat={1} wireframe={wireframe} />
      </mesh>

      {/* Dark Smoked Glass Greenhouse */}
      <mesh geometry={cabinGeometry} position={[0, 0.98, -0.45]}>
        <meshPhysicalMaterial
          color="#090d14"
          metalness={0.25}
          roughness={0.06}
          clearcoat={1}
          transparent
          opacity={0.92}
          wireframe={wireframe}
        />
      </mesh>

      {/* Flared GTR Widebody Fender Blisters */}
      {[
        [-0.92, 0.44, 1.48],
        [0.92, 0.44, 1.48],
        [-0.94, 0.46, -1.4],
        [0.94, 0.46, -1.4],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]} scale={[0.28, 0.34, 0.85]}>
          <sphereGeometry args={[1, 20, 16]} />
          <meshPhysicalMaterial
            color={wireframe ? "#1e88ff" : "#0057b8"}
            metalness={0.82}
            roughness={0.18}
            clearcoat={1}
            wireframe={wireframe}
          />
        </mesh>
      ))}

      {/* Front Carbon Splitter */}
      <mesh position={[0, 0.17, 2.34]}>
        <boxGeometry args={[1.94, 0.05, 0.38]} />
        <meshStandardMaterial color="#12161e" metalness={0.5} roughness={0.35} wireframe={wireframe} />
      </mesh>

      {/* Iconic Twin BMW Kidney Grilles */}
      <mesh position={[-0.22, 0.48, 2.38]}>
        <boxGeometry args={[0.34, 0.22, 0.05]} />
        <meshStandardMaterial color="#0b0e14" metalness={0.85} roughness={0.25} wireframe={wireframe} />
      </mesh>
      <mesh position={[0.22, 0.48, 2.38]}>
        <boxGeometry args={[0.34, 0.22, 0.05]} />
        <meshStandardMaterial color="#0b0e14" metalness={0.85} roughness={0.25} wireframe={wireframe} />
      </mesh>

      {/* Quad Corona Angel-Eyes Headlights */}
      {[-0.78, -0.58, 0.58, 0.78].map((x, idx) => (
        <mesh key={idx} position={[x, 0.56, 2.34]}>
          <torusGeometry args={[0.068, 0.014, 10, 24]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#8fd3ff"
            emissiveIntensity={3.5}
          />
        </mesh>
      ))}

      {/* Side-Exit Motorsport Exhaust Tips */}
      <mesh position={[-1.01, 0.21, -0.78]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 0.12, 16]} />
        <meshStandardMaterial color="#b4bec9" metalness={0.95} roughness={0.2} wireframe={wireframe} />
      </mesh>
      <mesh position={[1.01, 0.21, -0.78]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 0.12, 16]} />
        <meshStandardMaterial color="#b4bec9" metalness={0.95} roughness={0.2} wireframe={wireframe} />
      </mesh>

      {/* Tall Carbon-Fiber GT Rear Wing & Uprights */}
      <group position={[0, 1.24, -2.05]}>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[1.96, 0.036, 0.34]} />
          <meshStandardMaterial color="#121720" metalness={0.65} roughness={0.3} wireframe={wireframe} />
        </mesh>
        <mesh position={[-0.98, 0.12, 0]}>
          <boxGeometry args={[0.025, 0.22, 0.38]} />
          <meshStandardMaterial color="#0057b8" metalness={0.75} roughness={0.25} wireframe={wireframe} />
        </mesh>
        <mesh position={[0.98, 0.12, 0]}>
          <boxGeometry args={[0.025, 0.22, 0.38]} />
          <meshStandardMaterial color="#0057b8" metalness={0.75} roughness={0.25} wireframe={wireframe} />
        </mesh>
        <mesh position={[-0.55, -0.1, 0]}>
          <boxGeometry args={[0.035, 0.42, 0.18]} />
          <meshStandardMaterial color="#cfd6de" metalness={0.9} roughness={0.2} wireframe={wireframe} />
        </mesh>
        <mesh position={[0.55, -0.1, 0]}>
          <boxGeometry args={[0.035, 0.42, 0.18]} />
          <meshStandardMaterial color="#cfd6de" metalness={0.9} roughness={0.2} wireframe={wireframe} />
        </mesh>
      </group>

      {/* E46 Taillights & Rear Carbon Diffuser */}
      <mesh position={[-0.66, 0.72, -2.26]}>
        <boxGeometry args={[0.46, 0.12, 0.04]} />
        <meshStandardMaterial color="#ff2a3c" emissive="#e11d48" emissiveIntensity={3.2} />
      </mesh>
      <mesh position={[0.66, 0.72, -2.26]}>
        <boxGeometry args={[0.46, 0.12, 0.04]} />
        <meshStandardMaterial color="#ff2a3c" emissive="#e11d48" emissiveIntensity={3.2} />
      </mesh>
      <mesh position={[0, 0.2, -2.22]}>
        <boxGeometry args={[1.76, 0.14, 0.26]} />
        <meshStandardMaterial color="#10141c" roughness={0.4} metalness={0.5} wireframe={wireframe} />
      </mesh>

      {/* Four BBS-Style Motorsport Wheels */}
      <MotorsportWheel position={[-0.92, 0.36, 1.46]} side="left" spinRef={wheelSpinRef} wireframe={wireframe} />
      <MotorsportWheel position={[0.92, 0.36, 1.46]} side="right" spinRef={wheelSpinRef} wireframe={wireframe} />
      <MotorsportWheel position={[-0.94, 0.36, -1.4]} side="left" spinRef={wheelSpinRef} wireframe={wireframe} />
      <MotorsportWheel position={[0.94, 0.36, -1.4]} side="right" spinRef={wheelSpinRef} wireframe={wireframe} />

      <AeroStreamlines active={viewMode === "aero"} />
    </group>
  );
}

export default function WebGLCarStage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [progressPct, setProgressPct] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>("sculpt");
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => (window.innerWidth < 768 ? "+=1200" : "+=2200"),
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          setProgressPct(Math.round(self.progress * 100));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const fallbackView = (
    <div className="relative h-full w-full flex items-center justify-center bg-obsidian">
      <Image
        src="/images/bmw-m3-gtr/gtr-hero.jpg"
        alt="BMW M3 GTR E46"
        fill
        sizes="100vw"
        className="object-cover opacity-85"
      />
      <div className="absolute inset-0 cinema-vignette" />
    </div>
  );

  const stageLabel =
    progressPct < 33
      ? "Phase I · Twin Kidney Intake & Silver Hood"
      : progressPct < 68
      ? "Phase II · Overhead Livery & Aero Flow"
      : "Phase III · Carbon GT Wing & Diffuser";

  return (
    <section
      id="stage-3d"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-obsidian border-t hairline-silver"
    >
      <div
        className="absolute inset-0"
        data-cursor={interactive ? "DRAG 3D" : "3D STAGE"}
      >
        <WebGLErrorBoundary fallback={fallbackView}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [3.55, 1.42, 4.35], fov: 38 }}
            gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
          >
            <color attach="background" args={["#050608"]} />
            <fog attach="fog" args={["#050608", 7, 19]} />

            <ambientLight intensity={0.4} />
            <spotLight
              position={[4, 7, 5]}
              angle={0.45}
              penumbra={0.8}
              intensity={48}
              color="#ffffff"
            />
            <spotLight
              position={[-5, 4, -5]}
              angle={0.5}
              penumbra={0.9}
              intensity={32}
              color="#1e88ff"
            />

            <Environment resolution={256}>
              <Lightformer
                form="rect"
                intensity={3.5}
                position={[0, 5, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[10, 1.2, 1]}
                color="#f3f6fa"
              />
              <Lightformer
                form="rect"
                intensity={2.4}
                position={[-5, 2, 3]}
                rotation={[0, Math.PI / 2, 0]}
                scale={[8, 0.8, 1]}
                color="#1e88ff"
              />
              <Lightformer
                form="rect"
                intensity={2}
                position={[5, 2, -2]}
                rotation={[0, -Math.PI / 2, 0]}
                scale={[8, 0.8, 1]}
                color="#cfd6de"
              />
            </Environment>

            <Suspense fallback={null}>
              <M3GTRSculpture
                progressRef={progressRef}
                viewMode={viewMode}
                interactive={interactive}
              />
            </Suspense>

            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
              <circleGeometry args={[14, 64]} />
              <meshStandardMaterial
                color="#07090e"
                metalness={0.82}
                roughness={0.26}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
              <ringGeometry args={[2.85, 2.88, 96]} />
              <meshBasicMaterial color="#1e88ff" transparent opacity={0.5} />
            </mesh>

            {interactive && (
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                minPolarAngle={Math.PI / 6}
                maxPolarAngle={Math.PI / 2.15}
              />
            )}
          </Canvas>
        </WebGLErrorBoundary>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/70" />

      <div className="pointer-events-none absolute top-22 left-6 md:left-12 z-10 max-w-md">
        <div className="flex items-center gap-3 mb-2">
          <span className="h-[1px] w-7 bg-electric-blue" />
          <span className="font-mono text-[10px] tracking-[0.38em] uppercase text-electric-blue">
            01 · Interactive 3D Wind Tunnel
          </span>
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight text-platinum">
          Silver & Cobalt Icon
        </h2>
        <p className="mt-2 text-xs md:text-sm text-silver/75 leading-relaxed">
          {stageLabel}. Scroll to choreograph camera elevation or unlock 360° studio orbit.
        </p>
      </div>

      <div className="absolute bottom-7 inset-x-6 md:inset-x-12 z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
          {(
            [
              { id: "sculpt", label: "M3 GTR Livery" },
              { id: "aero", label: "Aero Flow" },
              { id: "wireframe", label: "CAD Wireframe" },
            ] as { id: ViewMode; label: string }[]
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-[0.22em] uppercase border transition-all cursor-pointer ${
                viewMode === mode.id
                  ? "bg-cobalt border-electric-blue text-platinum"
                  : "bg-obsidian/70 backdrop-blur-md hairline-silver text-silver hover:text-platinum"
              }`}
              data-cursor="MODE"
            >
              {mode.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setInteractive((v) => !v)}
            className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-[0.22em] uppercase border transition-all cursor-pointer ${
              interactive
                ? "bg-platinum text-obsidian border-platinum"
                : "bg-obsidian/70 backdrop-blur-md hairline-silver text-silver hover:text-platinum"
            }`}
            data-cursor={interactive ? "LOCK" : "ORBIT"}
          >
            {interactive ? "Free Orbit: On" : "Unlock 360° Orbit"}
          </button>
        </div>

        <div className="pointer-events-none flex items-center gap-6 bg-obsidian/75 backdrop-blur-md border hairline-silver px-4 py-2.5 rounded-lg font-mono text-[10px] tracking-[0.22em] uppercase">
          <div>
            <span className="block text-silver/50">Downforce</span>
            <span className="text-platinum">240 KG @ VMAX</span>
          </div>
          <div className="h-6 w-[1px] bg-white/10" />
          <div>
            <span className="block text-silver/50">Chassis</span>
            <span className="text-platinum">E46 WIDEBODY</span>
          </div>
          <div className="h-6 w-[1px] bg-white/10" />
          <div>
            <span className="block text-silver/50">Sequence</span>
            <span className="text-electric-blue">{String(progressPct).padStart(2, "0")}%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
