import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import * as THREE from "three";

type Tuple3 = [number, number, number];
type CorePointer = { x: number; y: number };
type Palette = {
  armor: THREE.Color;
  edge: THREE.Color;
  recess: THREE.Color;
  signal: THREE.Color;
  critical: THREE.Color;
  light: THREE.Color;
};

const LAYERS = [-0.94, 0, 0.94];
const CIRCUIT_PATH: Array<[number, number]> = [
  [-1.23, 1.05],
  [-1.23, -0.88],
  [-0.48, -0.88],
  [-0.48, -0.24],
  [0.4, -0.24],
  [0.4, 0.62],
  [1.22, 0.62],
];

function colorFromToken(token: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return new THREE.Color();
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(
    (pixel[0] ?? 255) / 255,
    (pixel[1] ?? 255) / 255,
    (pixel[2] ?? 255) / 255,
    THREE.SRGBColorSpace,
  );
}

function usePalette(): Palette {
  return useMemo(
    () => ({
      armor: colorFromToken("--secondary"),
      edge: colorFromToken("--muted-foreground"),
      recess: colorFromToken("--background"),
      signal: colorFromToken("--primary"),
      critical: colorFromToken("--critical"),
      light: colorFromToken("--foreground"),
    }),
    [],
  );
}

function useMetalTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    if (!context) return null;
    const image = context.createImageData(128, 128);
    let seed = 9137;
    for (let i = 0; i < image.data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const noise = 142 + (seed % 64);
      image.data[i] = noise;
      image.data[i + 1] = noise;
      image.data[i + 2] = noise;
      image.data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    context.globalAlpha = 0.14;
    context.strokeStyle = "#ffffff";
    context.lineWidth = 1;
    for (let line = 0; line <= 128; line += 16) {
      context.beginPath();
      context.moveTo(line + 0.5, 0);
      context.lineTo(line + 0.5, 128);
      context.stroke();
      context.beginPath();
      context.moveTo(0, line + 0.5);
      context.lineTo(128, line + 0.5);
      context.stroke();
    }
    const nextTexture = new THREE.CanvasTexture(canvas);
    nextTexture.wrapS = THREE.RepeatWrapping;
    nextTexture.wrapT = THREE.RepeatWrapping;
    nextTexture.repeat.set(2, 2);
    nextTexture.colorSpace = THREE.SRGBColorSpace;
    return nextTexture;
  }, []);

  useEffect(() => () => texture?.dispose(), [texture]);
  return texture;
}

function ArmorMaterial({
  color,
  texture,
  roughness = 0.38,
}: {
  color: THREE.Color;
  texture: THREE.CanvasTexture | null;
  roughness?: number;
}) {
  return (
    <meshStandardMaterial color={color} map={texture} metalness={0.82} roughness={roughness} />
  );
}

function CircuitSegment({
  from,
  to,
  palette,
}: {
  from: [number, number];
  to: [number, number];
  palette: Palette;
}) {
  const dx = to[0] - from[0];
  const dz = to[1] - from[1];
  const length = Math.sqrt(dx * dx + dz * dz);
  return (
    <mesh
      position={[(from[0] + to[0]) / 2, 1.742, (from[1] + to[1]) / 2]}
      rotation={[0, -Math.atan2(dz, dx), 0]}
    >
      <boxGeometry args={[length, 0.035, 0.045]} />
      <meshBasicMaterial color={palette.signal} toneMapped={false} />
    </mesh>
  );
}

function Conduit({ palette, side = "front" }: { palette: Palette; side?: "front" | "right" }) {
  const geometry = useMemo(() => {
    const points = [
      new THREE.Vector3(-0.72, -0.42, 0),
      new THREE.Vector3(-0.72, -0.16, 0),
      new THREE.Vector3(-0.5, 0.04, 0),
      new THREE.Vector3(-0.5, 0.29, 0),
      new THREE.Vector3(-0.26, 0.42, 0),
    ];
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 28, 0.035, 6, false);
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <group
      position={side === "front" ? [0.64, -0.93, 1.62] : [1.62, 0.02, -0.58]}
      rotation={side === "right" ? [0, Math.PI / 2, 0] : [0, 0, 0]}
    >
      <mesh geometry={geometry}>
        <meshBasicMaterial color={palette.critical} toneMapped={false} />
      </mesh>
      {[-0.72, -0.26].map((x, index) => (
        <mesh key={x} position={[x, index === 0 ? -0.42 : 0.42, 0]}>
          <sphereGeometry args={[0.07, 12, 8]} />
          <meshStandardMaterial color={palette.edge} metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function Layer({
  y,
  index,
  palette,
  texture,
}: {
  y: number;
  index: number;
  palette: Palette;
  texture: THREE.CanvasTexture | null;
}) {
  return (
    <group position={[0, y, 0]}>
      <mesh>
        <boxGeometry args={[3.04, 0.74, 3.04]} />
        <ArmorMaterial color={palette.armor} texture={texture} />
      </mesh>
      <mesh position={[0, 0, 1.545]}>
        <boxGeometry args={[2.34, 0.47, 0.08]} />
        <ArmorMaterial color={palette.recess} texture={texture} roughness={0.5} />
      </mesh>
      <mesh position={[1.545, 0, 0]}>
        <boxGeometry args={[0.08, 0.47, 2.34]} />
        <ArmorMaterial color={palette.recess} texture={texture} roughness={0.5} />
      </mesh>
      <mesh position={[-0.38, 0.1, 1.594]}>
        <boxGeometry args={[1.18, 0.045, 0.025]} />
        <meshBasicMaterial color={palette.signal} toneMapped={false} />
      </mesh>
      <mesh position={[1.594, -0.1, 0.28]}>
        <boxGeometry args={[0.025, 0.045, 1.08]} />
        <meshBasicMaterial
          color={index === 2 ? palette.critical : palette.signal}
          toneMapped={false}
        />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[0, side * 0.34, 1.57]}>
            <boxGeometry args={[2.9, 0.075, 0.12]} />
            <ArmorMaterial color={palette.edge} texture={texture} />
          </mesh>
          <mesh position={[1.57, side * 0.34, 0]}>
            <boxGeometry args={[0.12, 0.075, 2.9]} />
            <ArmorMaterial color={palette.edge} texture={texture} />
          </mesh>
        </group>
      ))}
      {[-0.82, -0.58, -0.34, 0.34, 0.58, 0.82].map((x) => (
        <mesh key={x} position={[x, -0.12, 1.594]}>
          <boxGeometry args={[0.12, 0.12, 0.025]} />
          <meshStandardMaterial color={palette.armor} metalness={0.7} roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function CoreModel({
  pointer,
  reducedMotion,
}: {
  pointer: React.RefObject<CorePointer>;
  reducedMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const palette = usePalette();
  const texture = useMetalTexture();

  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    const idle = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.32) * 0.055;
    const targetY = -0.52 + pointer.current.x * 0.38 + idle;
    const targetX = 0.08 + pointer.current.y * 0.18;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 5, dt);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 5, dt);
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.55) * 0.055,
      4,
      dt,
    );
  });

  return (
    <group ref={group} rotation={[0.08, -0.52, 0]}>
      <mesh>
        <boxGeometry args={[2.8, 2.9, 2.8]} />
        <ArmorMaterial color={palette.recess} texture={texture} roughness={0.58} />
      </mesh>
      {LAYERS.map((y, index) => (
        <Layer key={y} y={y} index={index} palette={palette} texture={texture} />
      ))}
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <mesh key={`${x}-${z}`} position={[x * 1.47, 0, z * 1.47]}>
            <boxGeometry args={[0.17, 3.12, 0.17]} />
            <ArmorMaterial color={palette.edge} texture={texture} roughness={0.3} />
          </mesh>
        )),
      )}
      <mesh position={[0, -1.53, 0]}>
        <boxGeometry args={[3.34, 0.16, 3.34]} />
        <ArmorMaterial color={palette.edge} texture={texture} roughness={0.3} />
      </mesh>
      <mesh position={[0, -1.66, 0]}>
        <boxGeometry args={[3.12, 0.12, 3.12]} />
        <ArmorMaterial color={palette.recess} texture={texture} />
      </mesh>
      <mesh position={[0, 1.49, 0]}>
        <boxGeometry args={[3.24, 0.18, 3.24]} />
        <ArmorMaterial color={palette.edge} texture={texture} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[3.04, 0.08, 3.04]} />
        <ArmorMaterial color={palette.recess} texture={texture} roughness={0.48} />
      </mesh>
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <group key={`${x}-${z}`} position={[x * 0.91, 1.665, z * 0.91]}>
            <mesh>
              <boxGeometry args={[0.91, 0.09, 0.91]} />
              <ArmorMaterial color={palette.armor} texture={texture} roughness={0.44} />
            </mesh>
            <mesh position={[0, 0.065, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.055, 0.014, 6, 16]} />
              <meshStandardMaterial color={palette.edge} metalness={0.9} roughness={0.25} />
            </mesh>
          </group>
        )),
      )}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 1.51, 1.68, 0]}>
            <boxGeometry args={[0.12, 0.16, 3.18]} />
            <ArmorMaterial color={palette.edge} texture={texture} />
          </mesh>
          <mesh position={[0, 1.68, side * 1.51]}>
            <boxGeometry args={[3.18, 0.16, 0.12]} />
            <ArmorMaterial color={palette.edge} texture={texture} />
          </mesh>
        </group>
      ))}
      {CIRCUIT_PATH.slice(0, -1).map((point, index) => {
        const next = CIRCUIT_PATH[index + 1];
        return next ? (
          <CircuitSegment key={index} from={point} to={next} palette={palette} />
        ) : null;
      })}
      {CIRCUIT_PATH.map(([x, z], index) => (
        <mesh key={`${x}-${z}`} position={[x, 1.745, z]}>
          <cylinderGeometry
            args={[
              index === 0 || index === CIRCUIT_PATH.length - 1 ? 0.09 : 0.055,
              index === 0 || index === CIRCUIT_PATH.length - 1 ? 0.09 : 0.055,
              0.045,
              16,
            ]}
          />
          <meshBasicMaterial color={palette.signal} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0.08, 1.75, 0.22]}>
        <cylinderGeometry args={[0.14, 0.16, 0.12, 20]} />
        <meshBasicMaterial color={palette.critical} toneMapped={false} />
      </mesh>
      <mesh position={[0.08, 1.69, 0.22]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.22, 0.025, 8, 24]} />
        <meshStandardMaterial color={palette.edge} metalness={0.9} roughness={0.25} />
      </mesh>
      <Conduit palette={palette} />
      <Conduit palette={palette} side="right" />
    </group>
  );
}

function ReadySignal() {
  const ready = useRef(false);
  useFrame(({ gl }) => {
    if (ready.current) return;
    gl.domElement.closest(".security-core")?.setAttribute("data-scene-ready", "true");
    ready.current = true;
  });
  return null;
}

function Scene({
  pointer,
  reducedMotion,
}: {
  pointer: React.RefObject<CorePointer>;
  reducedMotion: boolean;
}) {
  const palette = usePalette();
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color={palette.light} />
      <directionalLight position={[-4, 2, -3]} intensity={0.35} color={palette.light} />
      <Environment resolution={64}>
        <Lightformer intensity={2.5} position={[0, 5, 2]} scale={[5, 5, 1]} color={palette.light} />
        <Lightformer
          intensity={1}
          position={[-5, 1, -1]}
          rotation-y={Math.PI / 2}
          scale={[4, 2, 1]}
          color={palette.light}
        />
        <Lightformer
          intensity={1}
          position={[5, 0, 1]}
          rotation-y={-Math.PI / 2}
          scale={[4, 2, 1]}
          color={palette.light}
        />
      </Environment>
      <CoreModel pointer={pointer} reducedMotion={reducedMotion} />
      <ReadySignal />
    </>
  );
}

export function SecurityCore() {
  const pointer = useRef<CorePointer>({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current.x = THREE.MathUtils.clamp(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -1,
      1,
    );
    pointer.current.y = THREE.MathUtils.clamp(
      ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
      -1,
      1,
    );
  }

  return (
    <div
      className="security-core"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointer.current.x = 0;
        pointer.current.y = 0;
      }}
    >
      <div className="security-core-hud security-core-hud-top">
        <span>[ DEFUSE / CORE-01 ]</span>
        <span>3D · INTERACTIVE</span>
      </div>
      <div className="security-core-canvas">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [5.3, 4.25, 6.3], fov: 34, near: 0.1, far: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          role="img"
          aria-label="Interactive three-dimensional Defuse security core with layered graphite armor and amber circuit paths"
        >
          <Scene pointer={pointer} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
      <div className="security-core-status">
        <span className="security-core-status-mark" />
        <span>BOUNDARY / SECURE</span>
      </div>
      <div className="security-core-hud security-core-hud-bottom">
        <span>MULTI-LAYER DEFENSE</span>
        <span>MOVE POINTER TO ROTATE</span>
      </div>
    </div>
  );
}
