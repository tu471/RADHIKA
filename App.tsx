/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { BrandCrest } from './components/BrandCrest';
import { TabKey } from './data/scrollingTabs';
import { ScrollingTabsSection } from './components/ScrollingTabsSection';

type NavKey = 'HOME' | 'WEDDINGS' | 'EVENTS' | 'CATERING' | 'ACHIEVEMENTS' | 'CONTACT';

const NAV_ITEMS: NavKey[] = [
  'HOME',
  'WEDDINGS',
  'EVENTS',
  'CATERING',
  'ACHIEVEMENTS',
  'CONTACT',
];

export default function App() {
  const [activeNav, setActiveNav] = useState<NavKey>('HOME');
  const [activeTab, setActiveTab] = useState<TabKey>('weddings');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 280);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const scrollToElement = (id: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavClick = (item: NavKey) => {
    setActiveNav(item);
    setMobileMenuOpen(false);
    if (item === 'HOME') {
      scrollToElement('home');
      return;
    }
    if (item === 'WEDDINGS') {
      setActiveTab('weddings');
      scrollToElement('experiences');
      return;
    }
    if (item === 'EVENTS') {
      setActiveTab('events');
      scrollToElement('experiences');
      return;
    }
    if (item === 'CATERING') {
      setActiveTab('catering');
      scrollToElement('experiences');
      return;
    }
    if (item === 'ACHIEVEMENTS') {
      scrollToElement('achievements');
      return;
    }
    if (item === 'CONTACT') {
      scrollToElement('contact');
    }
  };

  const handleTabSwitch = (tab: TabKey) => {
    setActiveTab(tab);
    if (tab === 'weddings') setActiveNav('WEDDINGS');
    else if (tab === 'events') setActiveNav('EVENTS');
    else if (tab === 'catering') setActiveNav('CATERING');
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF7F0] text-[#241D10]">
      {/* Fixed Floating Crystal Glassmorphic Pill Navbar — hides while scrolling, reappears when stopped */}
      <header
        className={`fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-7 lg:px-10 pointer-events-none transition-[opacity,transform] duration-300 ease-out ${
          isScrolling && !mobileMenuOpen
            ? 'opacity-0 -translate-y-6'
            : 'opacity-100 translate-y-0'
        }`}
      >
        <div
          className={`max-w-[1380px] mx-auto rounded-full border border-white/85 ring-1 ring-[#EAB308]/45 bg-[#FFFDF8]/45 backdrop-blur-2xl shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_12px_36px_rgba(180,130,15,0.16)] px-3 sm:px-7 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4 ${
            isScrolling && !mobileMenuOpen ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          {/* Brand Crest & Two-Line Title */}
          <button
            type="button"
            onClick={() => handleNavClick('HOME')}
            className="flex items-center gap-2 sm:gap-3.5 min-w-0 min-h-[44px] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] rounded-full"
          >
            <BrandCrest className="w-10 h-10 sm:w-12 sm:h-12" />
            <span className="hidden sm:block h-8 w-[1px] bg-[#EAB308]/45" aria-hidden="true" />
            <span className="font-display text-[13px] sm:text-[19px] leading-[1.12] text-[#241D10] font-semibold whitespace-nowrap">
              Radhika Decorators
              <br />
              and Caterers
            </span>
          </button>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`relative py-1.5 font-display text-[12px] xl:text-[13px] tracking-[0.15em] uppercase font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive ? 'text-[#8F5F00]' : 'text-[#4A3E2A] hover:text-[#241D10]'
                  }`}
                >
                  {item}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#EAB308] shadow-[0_0_8px_rgba(234,179,8,0.65)] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Frosted Glass Phone Capsule (Tablet/Desktop) */}
          <div className="hidden md:flex items-center gap-3.5 shrink-0 pl-1">
            <span className="h-8 w-[1px] bg-[#EAB308]/40" aria-hidden="true" />
            <div className="flex items-center gap-3 rounded-full border border-white/80 ring-1 ring-[#EAB308]/45 bg-[#FEF9E7]/55 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] px-4 py-1.5">
              <Phone className="w-4 h-4 text-[#A16B00] shrink-0" aria-hidden="true" />
              <div className="flex flex-col leading-tight">
                <a
                  href="tel:+919871544832"
                  className="font-display text-[14px] font-semibold tracking-wider text-[#241D10] hover:text-[#9A6700] tabular-nums whitespace-nowrap"
                >
                  9871544832
                </a>
                <a
                  href="tel:+919599637062"
                  className="font-display text-[14px] font-semibold tracking-wider text-[#241D10] hover:text-[#9A6700] tabular-nums whitespace-nowrap"
                >
                  9599637062
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Single Tap-to-Call + Menu Toggle */}
          <div className="flex items-center gap-1.5 lg:hidden shrink-0">
            <a
              href="tel:+919871544832"
              aria-label="Call 9871544832"
              className="md:hidden inline-flex items-center justify-center gap-1 min-h-[44px] px-2.5 sm:px-3 rounded-full border border-white/80 ring-1 ring-[#CA8A04]/70 bg-[#FACC15]/90 text-[#241D10] text-xs font-semibold whitespace-nowrap shrink-0 shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Call</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-white/80 ring-1 ring-[#EAB308]/50 text-[#241D10] bg-white/55 backdrop-blur-lg cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Dropdown */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto lg:hidden mt-2 max-w-[1380px] mx-auto rounded-2xl border border-white/85 ring-1 ring-[#EAB308]/45 bg-[#FFFDF8]/85 backdrop-blur-2xl p-4 space-y-3 shadow-2xl">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`min-h-[44px] flex items-center text-left px-3.5 py-2.5 rounded-xl font-display text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer ${
                    activeNav === item
                      ? 'bg-[#FACC15]/80 text-[#241D10]'
                      : 'text-[#4A3E2A] hover:bg-white/60'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#EAB308]/25">
              <a
                href="tel:+919871544832"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-full bg-white/60 border border-white/80 ring-1 ring-[#EAB308]/35 text-xs font-semibold text-[#241D10] tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#A16B00]" />
                9871544832
              </a>
              <a
                href="tel:+919599637062"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-full bg-white/60 border border-white/80 ring-1 ring-[#EAB308]/35 text-xs font-semibold text-[#241D10] tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#A16B00]" />
                9599637062
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION — Crystal Frosted Off-White & Sunlit Yellow Glassmorphism */}
      <section
        id="home"
        className="scroll-mt-[84px] relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden pt-24 sm:pt-32 pb-8 sm:pb-6 bg-[#FAF7F0]"
      >
        {/* Full-Bleed Sunlit Ballroom Photography + Glowing Yellow Bokeh Orbs behind Glass Panels */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/src/assets/images/hero_clean_archway_1796661313255.jpg"
            alt="Luxury wedding floral archway with ivory silk drapes, chandeliers and pillar candles"
            referrerPolicy="no-referrer"
            className="hero-dolly-in w-full h-full object-cover object-[72%_center] lg:object-right brightness-[1.08] contrast-[0.94] saturate-[0.9]"
          />

          {/* Soft Translucent Off-White Veil letting Ballroom Warmth Refract Through Frosted Glass */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(250,247,240,0.72) 0%, rgba(250,247,240,0.52) 48%, rgba(250,247,240,0.24) 76%, rgba(250,247,240,0.12) 100%)',
            }}
          />

          {/* Luminous Marigold & Sunlit Yellow Glass-Refraction Orbs */}
          <div
            className="hero-candlelight-shimmer absolute -top-12 -left-16 w-[520px] h-[520px] rounded-full blur-3xl opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(250,204,21,0.42) 0%, rgba(253,224,71,0.18) 45%, transparent 72%)',
            }}
          />
          <div
            className="hero-candlelight-shimmer absolute top-[18%] right-[8%] w-[440px] h-[440px] rounded-full blur-3xl opacity-65"
            style={{
              background:
                'radial-gradient(circle, rgba(250,204,21,0.34) 0%, rgba(234,179,8,0.14) 48%, transparent 74%)',
            }}
          />
          <div
            className="absolute -bottom-24 left-[28%] w-[560px] h-[320px] rounded-full blur-3xl opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(253,224,71,0.36) 0%, rgba(250,247,240,0.3) 55%, transparent 78%)',
            }}
          />
        </div>

        {/* Main Center Row: Frosted Glassmorphic Hero Card */}
        <div className="relative z-20 flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-12 lg:px-16 flex items-center py-4 lg:py-5">
          {/* Translucent Frosted Off-White Glassmorphic Hero Panel */}
          <div className="max-w-[590px] w-full rounded-3xl sm:rounded-[28px] border border-white/85 ring-1 ring-[#EAB308]/45 bg-gradient-to-br from-[#FFFDF9]/75 via-[#FAF7F0]/60 to-[#FEF9E7]/65 sm:from-[#FFFDF9]/58 sm:via-[#FAF7F0]/42 sm:to-[#FEF9E7]/48 backdrop-blur-2xl shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_20px_56px_rgba(168,125,25,0.18)] p-5 sm:p-10">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3">
              <p className="font-display text-[11px] sm:text-[12px] uppercase tracking-[0.2em] sm:tracking-[0.28em] font-semibold text-[#8F5F00]">
                Crafting Memorable Moments
              </p>
              <span className="h-[1px] flex-1 max-w-[5rem] sm:max-w-[7rem] bg-gradient-to-r from-[#EAB308] to-transparent" />
            </div>

            <div className="relative">
              <h1 className="font-display text-[2.1rem] sm:text-[3.5rem] lg:text-[4rem] font-semibold leading-[1.05] tracking-[-0.01em] text-[#241D10]">
                Radhika Decorators
                <br />
                and Caterers
              </h1>

              {/* Yellow-Gold Calligraphic Flourish Curve */}
              <svg
                viewBox="0 0 420 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[210px] sm:w-[350px] max-w-full h-7 sm:h-8 -mt-2 sm:-mt-3 ml-3 sm:ml-10 pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="swooshYellowHero" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#EAB308" stopOpacity="0" />
                    <stop offset="35%" stopColor="#B87D00" stopOpacity="0.95" />
                    <stop offset="80%" stopColor="#EAB308" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#EAB308" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 34C130 34 250 18 335 7C375 2 405 14 394 26"
                  stroke="url(#swooshYellowHero)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="font-calligraphy text-[1.65rem] sm:text-[2.45rem] lg:text-[2.65rem] leading-[1.15] text-[#9A6700] mt-1 mb-4">
              Turning Your Celebrations into
              <br />
              Timeless Memories
            </p>

            <div className="h-[1px] w-48 sm:w-72 max-w-full bg-gradient-to-r from-[#EAB308]/80 via-[#EAB308]/30 to-transparent mb-4" />

            <p className="font-display text-[15px] sm:text-[18px] leading-[1.5] text-[#3B301E] font-medium max-w-md mb-6">
              From grand weddings to special occasions,
              <br className="hidden sm:inline" /> we bring elegance, taste and perfection to every event.
            </p>

            {/* Sunlit Yellow Glassmorphic CTA Pill */}
            <button
              type="button"
              onClick={() => scrollToElement('experiences')}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 min-h-[44px] px-6 sm:px-7 py-3 rounded-full border border-white/80 ring-1 ring-[#CA8A04]/70 bg-gradient-to-r from-[#FACC15]/90 via-[#FDE047]/92 to-[#FACC15]/90 backdrop-blur-md text-[#241D10] font-display text-[16px] sm:text-[17px] font-semibold tracking-wide shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.85),0_10px_28px_rgba(234,179,8,0.32)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 text-[#241D10] transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* SHOWCASE SECTIONS BELOW THE HERO */}
      <ScrollingTabsSection activeTab={activeTab} onSelectTab={handleTabSwitch} />
    </div>
  );
}
