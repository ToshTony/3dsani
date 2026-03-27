'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, OrbitControls } from '@react-three/drei';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import Pillar from './Pillar';
import saniBg from '@/images/sanibg.jpg';

const PILLARS = [
  { name: 'Collection', position: [-2.6, -0.1, -0.4], color: '#2563eb' },
  { name: 'Transport', position: [-0.9, -0.1, -0.2], color: '#0ea5e9' },
  { name: 'Treatment', position: [0.9, -0.1, -0.2], color: '#0d9488' },
  { name: 'Reuse', position: [2.6, -0.1, -0.4], color: '#16a34a' },
];

const CAMERA_CONFIG = {
  intro: { x: 0, y: 1.6, z: 8.2 },
  resting: { x: 0, y: 1.0, z: 6.2 },
  focusY: 0.95,
  focusZ: 2.45,
};

const CONTROLS_CONFIG = {
  mobile: { minAzimuth: -0.38, maxAzimuth: 0.38 },
  desktop: { minAzimuth: -0.58, maxAzimuth: 0.58 },
};

function SceneContent({ isMobile, cameraRef }) {
  const router = useRouter();
  const itemRefs = useRef([]);

  const pillars = useMemo(() => (isMobile ? PILLARS.slice(0, 3) : PILLARS), [isMobile]);
  const controls = isMobile ? CONTROLS_CONFIG.mobile : CONTROLS_CONFIG.desktop;

  useEffect(() => {
    if (!cameraRef.current) return;

    cameraRef.current.lookAt(0, 0.25, 0);

    gsap.fromTo(
      cameraRef.current.position,
      CAMERA_CONFIG.intro,
      { ...CAMERA_CONFIG.resting, duration: 2.1, ease: 'power2.out' }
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
  }, [cameraRef, pillars]);

  const onSelect = (name, position) => {
    if (!cameraRef.current) {
      router.push(`/service/${encodeURIComponent(name.toLowerCase())}`);
      return;
    }

    gsap.to(cameraRef.current.position, {
      x: position[0],
      y: CAMERA_CONFIG.focusY,
      z: CAMERA_CONFIG.focusZ,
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
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.62}
        target={[0, 0.25, -0.2]}
        minAzimuthAngle={controls.minAzimuth}
        maxAzimuthAngle={controls.maxAzimuth}
        maxPolarAngle={Math.PI / 2.12}
        minPolarAngle={Math.PI / 3.25}
      />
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
    <section id="service-chains" className="relative h-[78vh] w-full overflow-hidden bg-slate-900 md:h-[72vh]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={saniBg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.03]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.58)_0%,rgba(2,6,23,0.72)_45%,rgba(2,6,23,0.88)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(56,189,248,0.28)_0%,rgba(15,23,42,0.12)_38%,rgba(15,23,42,0.65)_80%)]" />
        <div className="absolute -top-16 left-1/2 h-56 w-[72%] -translate-x-1/2 rounded-full bg-cyan-300/12 blur-3xl" />
      </div>

      <div className="pointer-events-none absolute top-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-cyan-200/25 bg-slate-950/60 px-5 py-2 text-xs tracking-[0.18em] text-cyan-100 uppercase backdrop-blur-sm md:text-sm">
        Interactive Service Chains
      </div>

      <div className="relative z-10 h-full w-full">
        <Canvas
          shadows
          dpr={[1, isMobile ? 1.2 : 1.8]}
          camera={{ position: [0, 1.35, 7.3], fov: isMobile ? 54 : 48 }}
          onCreated={({ camera }) => {
            internalCameraRef.current = camera;
          }}
        >
          <Suspense fallback={null}>
            <SceneContent isMobile={isMobile} cameraRef={internalCameraRef} />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
}
