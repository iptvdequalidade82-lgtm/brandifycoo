/**
 * Phone3DScene — celular 3D de verdade (WebGL) com o PRINT REAL do portfólio na tela.
 * Geometria própria (RoundedBox do drei + tela em retângulo arredondado), sem modelo de terceiros.
 * Luz 100% local: <Environment> com <Lightformer> (NENHUM preset/HDR baixado da internet).
 * Pilha: three.js (MIT) + @react-three/fiber (MIT) + @react-three/drei (MIT).
 * NÃO importe direto: use <Phone3D/>, que carrega este chunk só depois do load + idle.
 *
 * Pose de repouso (t = 0, mouse no centro, rolagem 0) é IGUAL à do pôster estático
 * (phone3d-poster.webp), para a troca pôster → canvas não "pular".
 */
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox, useTexture } from "@react-three/drei";

/* proporção de um celular moderno (≈ 71.5 × 147 mm) */
const W = 1;
const H = 2.06;
const D = 0.11;
const SW = 0.92; // tela
const SH = 1.97;
const SR = 0.12; // raio da tela

const REST_POSE = { rotX: -0.1, rotY: -0.38, rotZ: -0.105 }; // ≈ −6° de inclinação lateral

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ShapeGeometry(s, 24);
  // UV 0..1 a partir da posição (ShapeGeometry usa coordenadas cruas)
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) - x) / w;
    uv[i * 2 + 1] = (pos.getY(i) - y) / h;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

interface Input {
  mx: number;
  my: number;
  scroll: number;
}

function Phone({ screenSrc, input, interactive, frozen }: { screenSrc: string; input: MutableRefObject<Input>; interactive: boolean; frozen: boolean }) {
  const group = useRef<THREE.Group>(null);
  const tex = useTexture(screenSrc);
  const gl = useThree((s) => s.gl);
  const screenGeo = useMemo(() => roundedRect(SW, SH, SR), []);
  const islandGeo = useMemo(() => roundedRect(0.27, 0.075, 0.0375), []);
  const frontGeo = useMemo(() => roundedRect(W - 0.035, H - 0.035, 0.115), []);

  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    const img = tex.image as { width: number; height: number } | undefined;
    if (img?.width && img?.height) {
      const imgAspect = img.width / img.height;
      const scrAspect = SW / SH;
      if (imgAspect > scrAspect) {
        tex.repeat.set(scrAspect / imgAspect, 1);
        tex.offset.set((1 - scrAspect / imgAspect) / 2, 0);
      } else {
        // imagem mais alta que a tela: mostra o topo
        const r = imgAspect / scrAspect;
        tex.repeat.set(1, r);
        tex.offset.set(0, 1 - r);
      }
    }
    tex.needsUpdate = true;
  }, [tex, gl]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    if (frozen) {
      g.rotation.set(REST_POSE.rotX, REST_POSE.rotY, REST_POSE.rotZ);
      g.position.y = 0;
      return;
    }
    const t = state.clock.elapsedTime;
    const { mx, my, scroll } = input.current;
    const k = interactive ? 1 : 0;
    const targetY = REST_POSE.rotY + mx * 0.35 * k + scroll * 0.25;
    const targetX = REST_POSE.rotX + my * 0.18 * k;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, dt);
    g.rotation.z = REST_POSE.rotZ + Math.sin(t * 0.6) * 0.015;
    g.position.y = Math.sin(t * 0.9) * 0.06; // flutuação lenta, começa no repouso (sen 0 = 0)
  });

  return (
    <group ref={group} position={[-0.06, 0, 0]} rotation={[REST_POSE.rotX, REST_POSE.rotY, REST_POSE.rotZ]}>
      {/* corpo em titânio escuro */}
      <RoundedBox args={[W, H, D]} radius={0.13} smoothness={8} bevelSegments={6} creaseAngle={0.4}>
        <meshPhysicalMaterial color="#17181a" metalness={0.85} roughness={0.28} clearcoat={1} clearcoatRoughness={0.15} />
      </RoundedBox>
      {/* vidro preto da frente (moldura) */}
      <mesh position={[0, 0, D / 2 + 0.001]} geometry={frontGeo}>
        <meshPhysicalMaterial color="#030303" roughness={0.08} metalness={0} clearcoat={1} />
      </mesh>
      {/* tela com o print real */}
      <mesh position={[0, 0, D / 2 + 0.0025]} geometry={screenGeo}>
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {/* reflexo de vidro sobre a tela */}
      <mesh position={[0, 0, D / 2 + 0.003]} geometry={screenGeo}>
        <meshPhysicalMaterial transparent opacity={0.12} roughness={0.05} metalness={0} clearcoat={1} color="#ffffff" />
      </mesh>
      {/* ilha da câmera */}
      <mesh position={[0, SH / 2 - 0.075, D / 2 + 0.0035]} geometry={islandGeo}>
        <meshBasicMaterial color="#000000" />
      </mesh>
      {/* botões laterais */}
      <mesh position={[W / 2 + 0.006, 0.45, 0]}>
        <boxGeometry args={[0.02, 0.3, 0.05]} />
        <meshStandardMaterial color="#222" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-W / 2 - 0.006, 0.6, 0]}>
        <boxGeometry args={[0.02, 0.18, 0.05]} />
        <meshStandardMaterial color="#222" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-W / 2 - 0.006, 0.35, 0]}>
        <boxGeometry args={[0.02, 0.18, 0.05]} />
        <meshStandardMaterial color="#222" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

/** Avisa quando o 1º quadro foi desenhado (para o fade pôster → canvas). */
function FirstFrame({ onReady }: { onReady?: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    requestAnimationFrame(() => onReady?.());
  });
  return null;
}

export interface Phone3DSceneProps {
  screenSrc: string;
  interactive?: boolean;
  quality?: "high" | "low";
  onReady?: () => void;
  /** congela a animação (usado só para gerar o pôster) */
  frozen?: boolean;
}

export default function Phone3DScene({ screenSrc, interactive = true, quality = "high", onReady, frozen = false }: Phone3DSceneProps) {
  const input = useRef<Input>({ mx: 0, my: 0, scroll: 0 });

  useEffect(() => {
    if (frozen) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      input.current.mx = (e.clientX / window.innerWidth - 0.5) * 2;
      input.current.my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const scroll = () => {
      input.current.scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, [frozen]);

  return (
    <Canvas
      dpr={quality === "high" ? [1, 2] : [1, 1.25]}
      camera={{ position: [0, 0, 4.9], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: frozen }}
      frameloop={frozen ? "demand" : "always"}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.5, 3, 4]} intensity={1.4} />
      <Phone screenSrc={screenSrc} input={input} interactive={interactive && !frozen} frozen={frozen} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 1.2, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[-5, 0.5, 1]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer form="rect" color="#9DB8FF" intensity={2.5} position={[5, -0.5, 0]} rotation-y={-Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer form="rect" intensity={1} position={[0, -4, 2]} scale={[8, 0.8, 1]} />
      </Environment>
      <FirstFrame onReady={onReady} />
    </Canvas>
  );
}
