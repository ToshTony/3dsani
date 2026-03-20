'use client';

import { useRef } from 'react';
import { Html, Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Pillar({ name, position, color, onSelect }) {
  const meshRef = useRef(null);
  const hovered = useRef(false);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetScale = hovered.current ? 1.12 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, delta * 7));
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, hovered.current ? 0.25 : 0.12, Math.min(1, delta * 5));
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        onPointerOver={() => {
          hovered.current = true;
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          hovered.current = false;
          document.body.style.cursor = 'default';
        }}
        onClick={() => onSelect(name, position)}
      >
        <cylinderGeometry args={[0.45, 0.55, 1.6, 20]} />
        <meshStandardMaterial color={hovered.current ? '#10b981' : color} roughness={0.45} metalness={0.12} />
      </mesh>

      <Text position={[0, 1.2, 0]} fontSize={0.2} color="#d1fae5" anchorX="center" anchorY="middle">
        {name}
      </Text>

      <Html position={[0, -0.8, 0]} center>
        <div className="glass rounded-md px-2 py-1 text-[10px] text-white flex gap-1 shadow-lg md:text-xs">
          <button className="rounded bg-white/10 px-1.5 py-0.5">View Details</button>
          <button className="rounded bg-white/10 px-1.5 py-0.5">Data</button>
          <button className="rounded bg-white/10 px-1.5 py-0.5">Insights</button>
        </div>
      </Html>
    </group>
  );
}
