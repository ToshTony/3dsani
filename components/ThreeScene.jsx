'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, OrbitControls } from '@react-three/drei';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import Pillar from './Pillar';

const PILLARS = [
  { name: 'Collection', position: [-2.6, -0.1, -0.4], color: '#2563eb' },
  { name: 'Transport', position: [-0.9, -0.1, -0.2], color: '#0ea5e9' },
  { name: 'Treatment', position: [0.9, -0.1, -0.2], color: '#0d9488' },
  { name: 'Reuse', position: [2.6, -0.1, -0.4], color: '#16a34a' },
];

function SceneContent({ isMobile, cameraRef }) {
  const router = useRouter();
  const itemRefs = useRef([]);

  const pillars = useMemo(() => (isMobile ? PILLARS.slice(0, 3) : PILLARS), [isMobile]);

  useEffect(() => {
    if (!cameraRef.current) return;

    gsap.fromTo(
      cameraRef.current.position,
      { x: 0, y: 1.8, z: 8.5 },
      { x: 0, y: 1.4, z: 5.8, duration: 2.1, ease: 'power2.out' }
    );

    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      gsap.fromTo(
        item.position,
        { y: -2.3 },
        {
          y: item.userData.targetY ?? -0.1,
          duration: 0.85,
          ease: 'back.out(1.6)',
          delay: 0.2 + index * 0.16,
        }
      );
    });
  }, [pillars]);

  const onSelect = (name, position) => {
    if (!cameraRef.current) {
      router.push(`/service/${encodeURIComponent(name.toLowerCase())}`);
      return;
    }

    gsap.to(cameraRef.current.position, {
      x: position[0],
      y: 1.0,
      z: 2.35,
      duration: 0.65,
      ease: 'power2.out',
      onComplete: () => router.push(`/service/${encodeURIComponent(name.toLowerCase())}`),
    });
  };

  return (
    <>
      <ambientLight intensity={0.58} />
      <directionalLight position={[3, 7, 4]} intensity={1.1} castShadow />

      <mesh position={[0, 0.8, -4.8]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[7.4, 7.4, 3.4, 48, 1, true, Math.PI / 2, Math.PI]} />
        <meshStandardMaterial color="#0b3d46" side={2} roughness={0.94} metalness={0.05} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.75, 0]} receiveShadow>
        <circleGeometry args={[7.5, 48]} />
        <meshStandardMaterial color="#1e293b" roughness={0.92} />
      </mesh>

      {pillars.map((pillar, index) => (
        <group
          key={pillar.name}
          ref={(node) => {
            itemRefs.current[index] = node;
            if (node) node.userData.targetY = pillar.position[1];
          }}
        >
          <Float speed={1.2} rotationIntensity={0.16} floatIntensity={0.28}>
            <Pillar {...pillar} onSelect={onSelect} />
          </Float>
        </group>
      ))}

      <Environment preset="city" />
      <OrbitControls enablePan={false} enableZoom={false} maxPolarAngle={Math.PI / 2.15} minPolarAngle={Math.PI / 3.2} />
    </>
  );
}

export default function ThreeScene() {
  const [isMobile, setIsMobile] = useState(false);
  const internalCameraRef = useRef(null);

  useEffect(() => {
    const evaluate = () => setIsMobile(window.innerWidth < 768);
    evaluate();
    window.addEventListener('resize', evaluate);
    return () => window.removeEventListener('resize', evaluate);
  }, []);

  return (
    <section id="service-chains" className="relative h-[72vh] w-full bg-slate-900">
      <div className="pointer-events-none absolute top-6 left-1/2 z-10 -translate-x-1/2 rounded-md bg-slate-950/65 px-4 py-2 text-sm text-slate-200">
        Interactive Service Chains
      </div>

      <Canvas
        shadows
        dpr={[1, isMobile ? 1.2 : 1.8]}
        camera={{ position: [0, 1.7, 8], fov: isMobile ? 52 : 45 }}
        onCreated={({ camera }) => {
          internalCameraRef.current = camera;
        }}
      >
        <Suspense fallback={null}>
          <SceneContent isMobile={isMobile} cameraRef={internalCameraRef} />
        </Suspense>
      </Canvas>
    </section>
  );
}
