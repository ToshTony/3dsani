'use client';

import dynamic from 'next/dynamic';

const ThreeScene = dynamic(() => import('@/components/ThreeScene'), {
  ssr: false,
  loading: () => (
    <section className="h-[70vh] w-full bg-slate-900 flex items-center justify-center text-slate-200">
      Loading 3D service chains...
    </section>
  ),
});

export default function ThreeSceneSection() {
  return <ThreeScene />;
}
