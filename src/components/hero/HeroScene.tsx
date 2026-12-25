"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { buildSlabs, FLOORS } from "@/lib/sculpture";

const SIZE = 3; // largura das letras na cena
const HEIGHT = 3.5;
const SLAB_THICKNESS = (HEIGHT / FLOORS) * 0.62;
const CYCLE = 22; // segundos para ir do M ao A e voltar
const DRAG_SPEED = 0.008; // radianos por pixel arrastado
const MAX_TILT = 0.6;
const REST = 2.5; // segundos parada depois de soltar, antes de voltar a girar sozinha

const slabs = buildSlabs();
const box = new THREE.BoxGeometry(1, 1, 1);
const helper = new THREE.Object3D();

/** Posiciona todas as lajes. `time` controla a montagem, de baixo para cima. */
function placeSlabs(mesh: THREE.InstancedMesh, time: number) {
  slabs.forEach((slab, index) => {
    const progress = THREE.MathUtils.clamp((time - slab.floor * 0.035) / 1.3, 0, 1);
    const eased = 1 - (1 - progress) ** 4;
    const spread = 1 + (1 - eased) * 1.6;

    helper.position.set(slab.x * SIZE * spread, slab.y * HEIGHT + (1 - eased) * 0.7, slab.z * SIZE * spread);
    helper.scale.set(slab.width * SIZE * eased + 0.0001, SLAB_THICKNESS, slab.depth * SIZE * eased + 0.0001);
    helper.updateMatrix();
    mesh.setMatrixAt(index, helper.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
}

/** Brilho no miolo do prédio, que vaza entre os andares. */
function makeGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(96, 165, 250, 0.85)");
  gradient.addColorStop(0.35, "rgba(37, 99, 235, 0.35)");
  gradient.addColorStop(1, "rgba(37, 99, 235, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

function Sculpture({ still, onReady }: { still: boolean; onReady: () => void }) {
  const group = useRef<THREE.Group>(null);
  const building = useRef<THREE.InstancedMesh>(null);
  const reflection = useRef<THREE.InstancedMesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const time = useRef(0);
  const drag = useRef({ active: false, x: 0, y: 0, speed: 0, rest: 0 });
  const canvas = useThree((state) => state.gl.domElement);
  // Em áreas estreitas a escultura encolhe, para não ser cortada nem invadir o texto.
  const scale = useThree((state) => Math.min(1, state.viewport.width / 4.6));
  const invalidate = useThree((state) => state.invalidate);
  const glow = useMemo(makeGlowTexture, []);

  useLayoutEffect(() => {
    for (const mesh of [building.current!, reflection.current!]) placeSlabs(mesh, still ? 99 : 0);
    onReady();
  }, [still, onReady]);

  useEffect(() => {
    // Na janela inteira, porque o texto do hero fica por cima do canvas.
    const handleMove = (event: PointerEvent) => {
      pointer.current.x = event.clientX / window.innerWidth - 0.5;
      pointer.current.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  useEffect(() => {
    const state = drag.current;
    const start = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      Object.assign(state, { active: true, x: event.clientX, y: event.clientY, speed: 0 });
      canvas.style.cursor = "grabbing";
    };
    const move = (event: PointerEvent) => {
      if (!state.active || !event.isPrimary) return;
      const turn = (event.clientX - state.x) * DRAG_SPEED;
      const tilt = (event.clientY - state.y) * DRAG_SPEED;
      const { rotation } = group.current!;
      rotation.y += turn;
      rotation.x = THREE.MathUtils.clamp(rotation.x + tilt, -MAX_TILT, MAX_TILT);
      Object.assign(state, { x: event.clientX, y: event.clientY, speed: turn * 60 });
      invalidate(); // com movimento reduzido, a cena só desenha quando pedimos
    };
    const end = () => {
      if (!state.active) return;
      Object.assign(state, { active: false, rest: REST });
      canvas.style.cursor = "grab";
    };

    canvas.style.cursor = "grab";
    canvas.style.touchAction = "pan-y"; // no celular, arrastar na vertical continua rolando a página
    canvas.addEventListener("pointerdown", start);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("lostpointercapture", end);
    return () => {
      canvas.removeEventListener("pointerdown", start);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("lostpointercapture", end);
    };
  }, [canvas, invalidate]);

  useFrame((_, delta) => {
    if (still) return;
    const { rotation } = group.current!;
    const held = drag.current.active || drag.current.rest > 0;
    const before = time.current;
    // Enquanto a pessoa mexe, o giro automático espera (menos na montagem inicial).
    if (!held || before < 3) time.current += Math.min(delta, 0.05);

    // A montagem termina antes de 3 s; depois disso as lajes não mudam mais.
    if (before < 3) {
      placeSlabs(building.current!, time.current);
      placeSlabs(reflection.current!, time.current);
    }

    if (held) {
      // A velocidade diminui sozinha: some se a mão parar e vira embalo depois de soltar.
      drag.current.speed = THREE.MathUtils.damp(drag.current.speed, 0, 3, delta);
      if (!drag.current.active) {
        rotation.y += drag.current.speed * delta;
        drag.current.rest -= delta;
      }
      return;
    }

    // 0 = de frente (M), 1 = de lado (A). O smoothstep faz uma pausa em cada letra.
    const wave = 0.5 - 0.5 * Math.cos((time.current / CYCLE) * Math.PI * 2);
    const turn = THREE.MathUtils.smoothstep(wave, 0.08, 0.92);
    const targetY = -turn * (Math.PI / 2) + pointer.current.x * 0.5 - 0.12;
    const targetX = pointer.current.y * 0.12;

    // Volta pelo caminho mais curto, mesmo depois de várias voltas completas.
    const fullTurn = Math.PI * 2;
    const nearestY = targetY + Math.round((rotation.y - targetY) / fullTurn) * fullTurn;
    rotation.y = THREE.MathUtils.damp(rotation.y, nearestY, 3, delta);
    rotation.x = THREE.MathUtils.damp(rotation.x, targetX, 3, delta);
  });

  return (
    <group ref={group} scale={scale} rotation-y={still ? -0.3 : -0.9}>
      <instancedMesh ref={building} args={[box, undefined, slabs.length]} frustumCulled={false}>
        <meshStandardMaterial color="#8fb4ee" metalness={0.35} roughness={0.38} />
      </instancedMesh>

      {/* Reflexo no chão: a mesma forma de cabeça para baixo. */}
      <group scale-y={-1} position-y={-HEIGHT - 0.12}>
        <instancedMesh ref={reflection} args={[box, undefined, slabs.length]} frustumCulled={false}>
          <meshStandardMaterial color="#2563eb" transparent opacity={0.13} depthWrite={false} side={THREE.DoubleSide} />
        </instancedMesh>
      </group>

      <pointLight color="#3b82f6" intensity={26} distance={5} position={[0, -0.5, 0]} />
      <sprite scale={[5.4, 6, 1]}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.5} />
      </sprite>
    </group>
  );
}

type Props = { active: boolean; still: boolean; onReady: () => void };

export default function HeroScene({ active, still, onReady }: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ fov: 17, position: [0, 1.2, 19] }}
      frameloop={still ? "demand" : active ? "always" : "never"}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ camera }) => camera.lookAt(0, -0.2, 0)}
    >
      <ambientLight color="#1e3a8a" intensity={0.9} />
      <directionalLight color="#e8f0fc" intensity={2.1} position={[-5, 6, 4]} />
      <directionalLight color="#2563eb" intensity={5} position={[6, 1, 2]} />
      <directionalLight color="#60a5fa" intensity={3} position={[0, 3, -6]} />
      <Sculpture still={still} onReady={onReady} />
    </Canvas>
  );
}
