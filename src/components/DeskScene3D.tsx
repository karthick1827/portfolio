"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/** Small canvas-generated texture that reads as "colorful code" on the laptop screen. */
function useCodeScreenTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 160;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const colors = ["#7c3aed", "#4f46e5", "#06b6d4", "#f59e0b", "#e2e8f0"];
    let y = 14;
    let seed = 7;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    while (y < canvas.height - 10) {
      const indent = Math.floor(rand() * 4) * 10 + 10;
      const len = 40 + rand() * 140;
      ctx.fillStyle = colors[Math.floor(rand() * colors.length)];
      ctx.globalAlpha = 0.85;
      ctx.fillRect(indent, y, len, 6);
      y += 13;
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

function Laptop() {
  const screenTex = useCodeScreenTexture();
  return (
    <group position={[-0.3, -0.42, 0.3]}>
      {/* base / keyboard deck */}
      <RoundedBox args={[1.5, 0.07, 1.02]} radius={0.03} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.3} />
      </RoundedBox>
      {/* screen */}
      <group position={[0, 0.5, -0.48]} rotation={[-0.28, 0, 0]}>
        <RoundedBox args={[1.5, 0.95, 0.05]} radius={0.03}>
          <meshStandardMaterial color="#111827" roughness={0.5} metalness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[1.34, 0.8]} />
          <meshBasicMaterial map={screenTex ?? undefined} color={screenTex ? "#ffffff" : "#1e293b"} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function Mug() {
  return (
    <group position={[1.15, -0.62, 0.55]}>
      <mesh>
        <cylinderGeometry args={[0.17, 0.14, 0.32, 24]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0.19, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.09, 0.025, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>
      {/* faint steam */}
      <Sparkles count={6} scale={[0.15, 0.5, 0.15]} position={[0, 0.4, 0]} size={2} speed={0.3} color="#cbd5e1" opacity={0.25} />
    </group>
  );
}

function Notebook() {
  return (
    <group position={[0.55, -0.63, 1.05]} rotation={[0, -0.35, 0]}>
      <RoundedBox args={[0.85, 0.04, 0.62]} radius={0.02}>
        <meshStandardMaterial color="#e7d3ab" roughness={0.9} />
      </RoundedBox>
      {/* pen resting diagonally */}
      <mesh position={[0.05, 0.04, 0.05]} rotation={[0, 0.7, Math.PI / 2.3]}>
        <cylinderGeometry args={[0.018, 0.018, 0.55, 10]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.4} metalness={0.3} />
      </mesh>
    </group>
  );
}

// Fixed per-leaf tilt values — deterministic (not Math.random) so render
// output stays stable/pure across re-renders.
const LEAVES = [
  { rx: 0.18, rz: 0.3 },
  { rx: 0.35, rz: 0.1 },
  { rx: 0.05, rz: 0.38 },
  { rx: 0.28, rz: 0.22 },
  { rx: 0.12, rz: 0.05 },
];

function Plant() {
  return (
    <group position={[-1.55, -0.5, 0.9]}>
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[0.16, 0.13, 0.22, 16]} />
        <meshStandardMaterial color="#9a5b3c" roughness={0.9} />
      </mesh>
      {LEAVES.map((leaf, i) => (
        <mesh
          key={i}
          position={[Math.sin(i) * 0.08, 0.18 + i * 0.05, Math.cos(i) * 0.08]}
          rotation={[leaf.rx, i, leaf.rz]}
        >
          <coneGeometry args={[0.07, 0.32, 8]} />
          <meshStandardMaterial color={i % 2 ? "#16a34a" : "#22c55e"} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function DeskLamp() {
  const lightRef = useRef<THREE.PointLight>(null);
  return (
    <group position={[-1.4, -0.4, -0.7]}>
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.14, 0.16, 0.06, 16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.5} />
      </mesh>
      <mesh position={[0, -0.05, 0]} rotation={[0, 0, 0.35]}>
        <cylinderGeometry args={[0.02, 0.02, 0.75, 8]} />
        <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0.28, 0.28, 0]} rotation={[0, 0, 1.1]}>
        <coneGeometry args={[0.14, 0.22, 16, 1, true]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.6} side={THREE.DoubleSide} roughness={0.5} />
      </mesh>
      <pointLight ref={lightRef} position={[0.32, 0.22, 0]} color="#f59e0b" intensity={3.5} distance={4} decay={2} />
    </group>
  );
}

function GlowOrb() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = -0.35 + Math.sin(clock.getElapsedTime() * 0.8) * 0.03;
    }
  });
  return (
    <mesh ref={ref} position={[0.15, -0.35, 0.85]}>
      <sphereGeometry args={[0.11, 32, 32]} />
      <meshStandardMaterial color="#f8fafc" emissive="#f59e0b" emissiveIntensity={1.4} roughness={0.2} />
    </mesh>
  );
}

function DeskGroup() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ pointer }) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        0.15 + pointer.x * 0.12,
        0.03
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        -pointer.y * 0.05,
        0.03
      );
    }
  });

  return (
    <group ref={group}>
      {/* desk surface */}
      <RoundedBox args={[4.2, 0.14, 2.3]} radius={0.05} position={[0, -0.72, 0]}>
        <meshStandardMaterial color="#3b2a1e" roughness={0.75} metalness={0.05} />
      </RoundedBox>
      <Float speed={1.1} rotationIntensity={0.05} floatIntensity={0.15}>
        <Laptop />
      </Float>
      <Mug />
      <Notebook />
      <Plant />
      <DeskLamp />
      <GlowOrb />
    </group>
  );
}

export default function DeskScene3D() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [2.6, 1.15, 3.6], fov: 34 }}
      className="!absolute inset-0"
      onCreated={({ camera }) => camera.lookAt(0, -0.55, 0)}
    >
      <ambientLight intensity={0.35} color="#1e293b" />
      <directionalLight position={[-2, 2, 2]} intensity={0.35} color="#7c3aed" />
      <pointLight position={[2, 1.5, -1]} intensity={0.6} color="#4f46e5" />
      <Suspense fallback={null}>
        <DeskGroup />
      </Suspense>
    </Canvas>
  );
}
