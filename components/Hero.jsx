'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const bookRef = useRef(null);

  useEffect(() => {
    if (!bookRef.current) return;
    const tween = gsap.to(bookRef.current, {
      y: -14,
      rotation: 4,
      duration: 2.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
    return () => tween.kill();
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-20"
      style={{
        backgroundImage:
          "linear-gradient(rgba(5,12,18,.72), rgba(5,12,18,.8)), url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
            Transforming Sanitation Through Data & Innovation
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-slate-200 md:text-lg lg:mx-0">
            Explore service chains, discover insights, and connect sanitation stakeholders through one modern platform.
          </p>
          <button className="mt-8 rounded-md bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400 md:text-base">
            Navigate SaniBook
          </button>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div
            ref={bookRef}
            className="relative h-56 w-44 rounded-xl border border-emerald-300/30 bg-gradient-to-br from-emerald-400 to-cyan-600 shadow-2xl"
            style={{ transform: 'perspective(600px) rotateY(-18deg) rotateX(8deg)' }}
          >
            <div className="absolute inset-0 rounded-xl bg-black/15" />
            <div className="absolute inset-0 flex items-center justify-center px-4 text-center text-2xl font-bold tracking-wide text-white">
              SaniBook
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-24 left-4 flex flex-wrap items-center gap-2 md:left-8">
        <button className="glass rounded-md px-3 py-2 text-xs text-white md:text-sm">Submit Data</button>
        <button id="hero-directory" className="glass rounded-md px-3 py-2 text-xs text-white md:text-sm">
          Explore Directory
        </button>
        <button className="glass rounded-md px-3 py-2 text-xs text-white md:text-sm">Register</button>
      </div>

      <p className="absolute bottom-8 left-1/2 w-full -translate-x-1/2 px-4 text-center text-xs text-slate-300 md:text-sm">
        Building resilient sanitation ecosystems through transparent, actionable data.
      </p>
    </section>
  );
}
