/**
 * BrandMark3DScene — o símbolo da Brandify (a seta do logo) em 3D de verdade (WebGL).
 * Geometria própria: ExtrudeGeometry do MESMO traçado de /brandify-mark-white.svg (nenhum modelo de terceiros).
 * Material: preto sólido acetinado com verniz (clearcoat) — luz 100% local com <Lightformer>, nada baixado.
 * NÃO importe direto: use <BrandMark3D/>, que carrega este chunk só depois do load + idle + visível.
 * Pose de repouso (t = 0, mouse no centro) = pose do pôster (brandmark3d-poster.webp): troca sem "pulo".
 */
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";

/* Traçado do símbolo (coordenadas do SVG oficial, viewBox 317 265 413 462). */
const PTS = "522 279 508 277 493 284 397 381 393 388 391 398 397 413 491 506 492 512 334 669 329 681 330 694 335 703 346 711 358 714 457 713 466 710 484 695 634 547 638 540 641 524 634 509 538 413 526 408 515 410 508 420 511 433 604 525 604 531 454 679 445 682 372 682 369 679 529 521 532 516 533 506 529 497 430 399 431 392 508 315 512 314 516 316 681 480 685 488 685 503 683 508 688 518 702 522 709 519 714 512 717 499 717 481 709 463 535 289"
  .split(" ")
  .map(Number);

const CX = 523.5;
const CY = 496;
const S = 1 / 190;

const REST_POSE = { rotX: 0.14, rotY: -0.42, rotZ: 0 };

function useMarkGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    for (let i = 0; i < PTS.length; i += 2) {
      const x = (PTS[i] - CX) * S;
      const y = -(PTS[i + 1] - CY) * S;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.022,
      bevelSegments: 5,
      curveSegments: 4,
    });
    g.center();
    g.computeVertexNormals();
    return g;
  }, []);
}

interface Input {
  mx: number;
  my: number;
}

function Mark({ input, frozen }: { input: MutableRefObject<Input>; frozen: boolean }) {
  const group = useRef<THREE.Group>(null);
  const geo = useMarkGeometry();

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    if (frozen) {
      g.rotation.set(REST_POSE.rotX, REST_POSE.rotY, REST_POSE.rotZ);
      g.position.y = 0;
      return;
    }
    const t = state.clock.elapsedTime;
    const { mx, my } = input.current;
    // giro lento (vai e volta ~±30°) + reação ao mouse; começa exatamente na pose do pôster (sen 0 = 0)
    const targetY = REST_POSE.rotY + Math.sin(t * 0.32) * 0.55 + mx * 0.35;
    const targetX = REST_POSE.rotX + my * 0.2;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 3, dt);
    g.position.y = Math.sin(t * 0.8) * 0.05;
  });

  return (
    <group ref={group} rotation={[REST_POSE.rotX, REST_POSE.rotY, REST_POSE.rotZ]}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial color="#101218" metalness={0.75} roughness={0.24} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.4} />
      </mesh>
    </group>
  );
}

function FirstFrame({ onReady }: { onReady?: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    requestAnimationFrame(() => onReady?.());
  });
  return null;
}

export interface BrandMark3DSceneProps {
  interactive?: boolean;
  quality?: "high" | "low";
  onReady?: () => void;
  /** congela na pose de repouso (só para gerar o pôster) */
  frozen?: boolean;
}

export default function BrandMark3DScene({ interactive = true, quality = "high", onReady, frozen = false }: BrandMark3DSceneProps) {
  const input = useRef<Input>({ mx: 0, my: 0 });

  useEffect(() => {
    if (frozen || !interactive) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      input.current.mx = (e.clientX / window.innerWidth - 0.5) * 2;
      input.current.my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [frozen, interactive]);

  return (
    <Canvas
      dpr={quality === "high" ? [1, 2] : [1, 1.25]}
      camera={{ position: [0, 0, 7.4], fov: 26 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: frozen }}
      frameloop={frozen ? "demand" : "always"}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <directionalLight position={[-4, -2, 3]} intensity={0.3} color="#9DB8FF" />
      <Mark input={input} frozen={frozen} />
      <Environment resolution={128} frames={1}>
        {/* softbox branca em cima e na frente, recorte azul da marca na lateral */}
        <Lightformer form="rect" intensity={3.2} position={[0, 4, 4]} scale={[10, 1.4, 1]} />
        <Lightformer form="rect" intensity={3} position={[-5, 0.5, 2]} rotation-y={Math.PI / 2} scale={[4, 4, 1]} />
        <Lightformer form="rect" color="#7FA6FF" intensity={5} position={[5, 0, 1]} rotation-y={-Math.PI / 2} scale={[4, 5, 1]} />
        <Lightformer form="rect" intensity={0.8} position={[0, -4, 2]} scale={[10, 0.8, 1]} />
        {/* faixa diagonal na frente: dá o degradê de luz na face da seta */}
        <Lightformer form="rect" intensity={1.4} position={[-2.5, 2, 6]} rotation-z={-0.6} scale={[3, 12, 1]} />
      </Environment>
      <FirstFrame onReady={onReady} />
    </Canvas>
  );
}
