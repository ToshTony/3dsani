import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ThreeSceneSection from '@/components/ThreeSceneSection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <ThreeSceneSection />
    </main>
  );
}
