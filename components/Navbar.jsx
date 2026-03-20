'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import gsap from 'gsap';

const navItems = [
  { label: 'Home', href: '#' },
  {
    label: 'Explore',
    href: '#',
    dropdown: [
      { label: 'Service Chains', href: '#service-chains' },
      { label: 'Directory', href: '#hero-directory' },
      { label: 'Data Explorer', href: '#hero-directory' },
    ],
  },
  { label: 'Service Chains', href: '#service-chains' },
  { label: 'Directory', href: '#hero-directory' },
  { label: 'Data Explorer', href: '#hero-directory' },
  {
    label: 'About',
    href: '#',
    dropdown: [
      { label: 'About SaniBook', href: '#about' },
      { label: 'Documentation', href: '#about' },
      { label: 'Contact', href: '#about' },
    ],
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!searchRef.current) return;
    gsap.to(searchRef.current, {
      width: searchOpen ? 180 : 0,
      opacity: searchOpen ? 1 : 0,
      duration: 0.3,
      ease: 'power2.out',
      pointerEvents: searchOpen ? 'auto' : 'none',
    });
  }, [searchOpen]);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? 'bg-slate-950/95 border-b border-slate-800' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link href="#" className="flex items-center gap-2 font-semibold text-white">
          <div className="h-9 w-9 rounded-md bg-emerald-500/80" />
          <span className="text-lg tracking-wide">SaniBook</span>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 text-sm text-slate-200 hover:text-white transition-colors"
              >
                {item.label}
                {item.dropdown && <ChevronDown size={16} />}
              </Link>
              {item.dropdown && (
                <div className="invisible absolute left-0 top-8 w-48 rounded-md border border-slate-700 bg-slate-900/95 p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
                  {item.dropdown.map((drop) => (
                    <Link
                      key={drop.label}
                      href={drop.href}
                      className="block rounded px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                    >
                      {drop.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((open) => !open)}
            className="rounded-md p-2 text-slate-200 hover:bg-slate-800"
            aria-label="Toggle search"
          >
            <Search size={18} />
          </button>
          <input
            ref={searchRef}
            type="text"
            placeholder="Search..."
            className="w-0 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 opacity-0 outline-none"
          />
          <button className="rounded-md border border-slate-600 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
            Login
          </button>
          <button className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-400">
            Register
          </button>
        </div>

        <button
          type="button"
          className="lg:hidden rounded-md p-2 text-white hover:bg-slate-800"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle mobile menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950/95 px-4 pb-4">
          <div className="flex flex-col gap-2 py-3">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="rounded px-2 py-2 text-sm text-slate-200 hover:bg-slate-800">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none"
            />
            <button className="rounded-md border border-slate-600 px-3 py-2 text-sm text-white">Login</button>
            <button className="rounded-md bg-emerald-500 px-3 py-2 text-sm font-semibold text-white">Register</button>
          </div>
        </div>
      )}
    </header>
  );
}
