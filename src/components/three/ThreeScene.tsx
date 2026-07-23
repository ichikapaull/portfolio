"use client";

import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

function SystemModel() {
  const group = useRef<Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const { invalidate } = useThree();

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.x +=
      (target.current.y * 0.08 - group.current.rotation.x) * 0.08;
    group.current.rotation.y +=
      (target.current.x * 0.1 - group.current.rotation.y) * 0.08;
  });

  return (
    <group
      ref={group}
      onPointerMove={(event: ThreeEvent<PointerEvent>) => {
        target.current = { x: event.pointer.x, y: event.pointer.y };
        invalidate();
      }}
    >
      {[-2.7, -0.9, 0.9, 2.7].map((x, index) => (
        <group key={x} position={[x, index % 2 === 0 ? -0.7 : 0.7, 0]}>
          <mesh>
            <boxGeometry args={[1.15, 1.15, 0.24]} />
            <meshStandardMaterial
              color={
                index === 3 ? "#c45122" : index === 2 ? "#345b67" : "#b6aa96"
              }
              roughness={0.78}
              metalness={0.02}
            />
          </mesh>
          {index < 3 && (
            <mesh
              position={[1.35, index % 2 === 0 ? 0.7 : -0.7, -0.03]}
              rotation={[0, 0, index % 2 === 0 ? 0.48 : -0.48]}
            >
              <boxGeometry args={[1.8, 0.035, 0.035]} />
              <meshBasicMaterial color="#5f5a50" />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

export function ThreeScene() {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.35]}
      camera={{ position: [0, 0, 8.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={2.2} />
      <directionalLight position={[4, 5, 6]} intensity={2.8} />
      <SystemModel />
    </Canvas>
  );
}
