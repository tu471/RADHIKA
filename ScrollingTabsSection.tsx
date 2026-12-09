import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Crown,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENT_HONORS,
  ACHIEVEMENTS_METRICS,
  buildWhatsAppUrl,
  CONTACT_NUMBERS,
  SCROLLING_TABS,
  ShowcaseCard,
  TabKey,
} from '../data/scrollingTabs';
import { BrandCrest } from './BrandCrest';

interface ScrollingTabsSectionProps {
  activeTab: TabKey;
  onSelectTab?: (tab: TabKey) => void;
}

const MOBILE_SERVICE_TABS: Array<{ id: TabKey; label: string }> = [
  { id: 'weddings', label: 'Weddings' },
  { id: 'events', label: 'Events' },
  { id: 'catering', label: 'Catering' },
];

const GLASS_CARD =
  'rounded-3xl border border-white/85 ring-1 ring-[#EAB308]/40 bg-white/45 backdrop-blur-2xl shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_14px_40px_rgba(168,125,25,0.12)]';

export function ScrollingTabsSection({ activeTab, onSelectTab }: ScrollingTabsSectionProps) {
  const current = SCROLLING_TABS[activeTab];

  // Consultation Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('Royal Wedding & Reception');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lightboxCard, setLightboxCard] = useState<ShowcaseCard | null>(null);

  useEffect(() => {
    if (!lightboxCard) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxCard(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxCard]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const renderCardGrid = (cards: ShowcaseCard[]) => (
    <div
      className={`grid grid-cols-1 gap-6 mb-12 ${
        cards.length > 3 ? 'md:grid-cols-2 lg:grid-cols-6' : 'md:grid-cols-3'
      }`}
    >
      {cards.map((card, idx) => {
        let spanClass = '';
        if (cards.length > 3) {
          const mod = cards.length % 3;
          const wideTrailCount = mod === 1 ? 4 : mod === 2 ? 2 : 0;
          const isWideTrail = wideTrailCount > 0 && idx >= cards.length - wideTrailCount;
          const mdSpan =
            cards.length % 2 === 1 && idx === 0 ? 'md:col-span-2' : 'md:col-span-1';
          const lgSpan = isWideTrail ? 'lg:col-span-3' : 'lg:col-span-2';
          spanClass = `${mdSpan} ${lgSpan}`;
        }
        return (
          <article
            key={card.id}
            onClick={() => setLightboxCard(card)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxCard(card);
              }
            }}
            className={`group flex flex-col overflow-hidden hover:ring-[#CA8A04] hover:bg-white/60 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04] ${GLASS_CARD} ${spanClass}`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EDE0]">
              {card.video ? (
                <>
                  <video
                    src={card.video}
                    poster={card.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      card.imageClass ?? 'object-center'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full border border-white/90 ring-1 ring-[#EAB308]/60 bg-white/75 backdrop-blur-md flex items-center justify-center shadow-sm"
                  >
                    <Play className="w-4 h-4 text-[#9A6700] fill-[#9A6700] ml-0.5" />
                  </span>
                </>
              ) : (
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    card.imageClass ?? 'object-center'
                  }`}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F0]/40 via-transparent to-transparent pointer-events-none" />
            </div>
            <div className="p-5 sm:p-6 flex-1 flex flex-col">
              <p className="text-xs font-semibold text-[#9A6700] tracking-wide mb-1.5">
                {card.kicker}
              </p>
              <h4 className="font-display text-xl sm:text-2xl text-[#241D10] font-semibold leading-snug mb-2">
                {card.title}
              </h4>
              <p className="text-xs text-[#6B5D45] mb-3">{card.meta}</p>
              <p className="text-sm text-[#3E3321] leading-relaxed mt-auto">
                {card.description}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F0] via-[#F7F1E2] to-[#FAF7F0] text-[#241D10]">
      {/* Rich Floating Sunlit Yellow & Cream Bokeh Orbs for True Glass Refraction */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-75"
          style={{
            background:
              'radial-gradient(circle, rgba(250,204,21,0.38) 0%, rgba(253,224,71,0.16) 50%, transparent 75%)',
          }}
        />
        <div
          className="absolute top-[22%] -right-28 w-[580px] h-[580px] rounded-full blur-3xl opacity-70"
          style={{
            background:
              'radial-gradient(circle, rgba(234,179,8,0.32) 0%, rgba(250,204,21,0.14) 50%, transparent 75%)',
          }}
        />
        <div
          className="absolute top-[48%] left-[12%] w-[460px] h-[460px] rounded-full blur-3xl opacity-65"
          style={{
            background:
              'radial-gradient(circle, rgba(253,224,71,0.36) 0%, rgba(245,158,11,0.12) 52%, transparent 75%)',
          }}
        />
        <div
          className="absolute bottom-[14%] right-[14%] w-[520px] h-[520px] rounded-full blur-3xl opacity-75"
          style={{
            background:
              'radial-gradient(circle, rgba(250,204,21,0.34) 0%, rgba(234,179,8,0.14) 50%, transparent 75%)',
          }}
        />
      </div>

      {/* 1. Showcase Section */}
      <section
        id="experiences"
        className="scroll-mt-[84px] relative z-10 py-14 sm:py-24 border-t border-white/70"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Mobile Thumb-Friendly Quick Switcher */}
          {onSelectTab && (
            <div
              className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-5 -mx-1 px-1"
              role="tablist"
              aria-label="Mobile Service Categories"
            >
              {MOBILE_SERVICE_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectTab(tab.id)}
                    className={`min-h-[44px] px-5 py-2 rounded-full text-xs font-display font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FACC15]/92 text-[#241D10] border-white/85 ring-1 ring-[#CA8A04] shadow-sm'
                        : 'bg-white/60 text-[#4A3E2A] border-white/80 ring-1 ring-[#EAB308]/35'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Tab Headline */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-7 mb-8 border-b border-[#EAB308]/25">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#9A6700] mb-1">
                {current.eyebrow}
              </p>
              <h3 className="font-display text-2xl sm:text-4xl text-[#241D10] font-semibold">
                {current.headline}
              </h3>
            </div>
            <p className="text-sm text-[#4A3E2A] max-w-xl leading-relaxed">
              {current.summary}
            </p>
          </div>

          {renderCardGrid(current.cards)}

          {/* Dedicated Haldi, Mehendi & Sangeet Gallery Subsection */}
          {current.haldiMehendiSangeet && (
            <div className="pt-4 mb-12">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-7 mb-8 border-b border-[#EAB308]/25">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#9A6700] mb-1">
                    {current.haldiMehendiSangeet.eyebrow}
                  </p>
                  <h3 className="font-display text-2xl sm:text-4xl text-[#241D10] font-semibold">
                    {current.haldiMehendiSangeet.headline}
                  </h3>
                </div>
                <p className="text-sm text-[#4A3E2A] max-w-xl leading-relaxed">
                  {current.haldiMehendiSangeet.summary}
                </p>
              </div>
              {renderCardGrid(current.haldiMehendiSangeet.cards)}
            </div>
          )}

          {/* 3 Crystal Frosted Glass Signature Packages */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {current.packages.map((pkg) => {
              const waMsg = `Namaste Radhika Decorators and Caterers! I would like to inquire about the ${pkg.tier} ${current.label} Package (${pkg.capacity}).`;
              return (
                <div
                  key={pkg.tier}
                  className={`flex flex-col rounded-3xl p-6 sm:p-7 border border-white/85 backdrop-blur-2xl transition-all duration-200 ${
                    pkg.featured
                      ? 'ring-2 ring-[#CA8A04]/80 bg-gradient-to-br from-[#FEF9E7]/75 via-white/55 to-[#FEF08A]/35 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_16px_44px_rgba(234,179,8,0.22)]'
                      : 'ring-1 ring-[#EAB308]/40 bg-white/45 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_12px_36px_rgba(168,125,25,0.1)] hover:bg-white/60 hover:ring-[#CA8A04]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      {pkg.tier === 'Imperial' && (
                        <Crown className="w-5 h-5 text-[#A16B00]" aria-hidden="true" />
                      )}
                      {pkg.tier === 'Royal' && (
                        <Sparkles className="w-5 h-5 text-[#A16B00]" aria-hidden="true" />
                      )}
                      <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#241D10]">
                        {pkg.tier}
                      </h4>
                    </div>
                    {pkg.featured && (
                      <span className="text-[11px] uppercase tracking-[0.15em] font-semibold text-[#8F5F00]">
                        Signature Choice
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-semibold text-[#9A6700] mb-3">{pkg.capacity}</p>
                  <p className="text-sm text-[#3E3321] leading-relaxed pb-5 mb-5 border-b border-[#EAB308]/25">
                    {pkg.tagline}
                  </p>

                  <ul className="space-y-2.5 mb-6 flex-1">
                    {pkg.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#241D10]">
                        <Check className="w-4 h-4 text-[#A16B00] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={buildWhatsAppUrl(waMsg, CONTACT_NUMBERS.primary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 border backdrop-blur-md ${
                      pkg.featured
                        ? 'bg-[#FACC15]/92 text-[#241D10] border-white/80 ring-1 ring-[#CA8A04] hover:bg-[#EAB308]'
                        : 'border-white/85 ring-1 ring-[#EAB308]/60 bg-white/55 text-[#241D10] hover:bg-[#FACC15]/85'
                    }`}
                  >
                    <span>Inquire on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Achievements & Noida Local Presence Strip */}
      <section
        id="achievements"
        className="scroll-mt-[84px] relative z-10 py-14 sm:py-20 border-t border-white/70"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.26em] font-semibold text-[#9A6700] mb-2">
              Milestones &amp; Trust
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#241D10] font-semibold">
              15+ Years of Crafting Legacy Celebrations
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 mb-8">
            {ACHIEVEMENTS_METRICS.map((metric) => (
              <div
                key={metric.label}
                className={`${GLASS_CARD} p-4 sm:p-6 text-center hover:bg-white/60 transition-colors`}
              >
                <p className="font-display text-3xl sm:text-5xl text-[#A16B00] font-bold tabular-nums">
                  {metric.value}
                </p>
                <p className="font-display text-base sm:text-xl font-semibold text-[#241D10] mt-1.5 sm:mt-2 leading-snug">
                  {metric.label}
                </p>
                <p className="text-xs text-[#5C4F3A] mt-1">{metric.detail}</p>
              </div>
            ))}
          </div>

          {/* Civic Honours & Stage Felicitation Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {ACHIEVEMENT_HONORS.map((honor) => (
              <article
                key={honor.id}
                onClick={() => setLightboxCard(honor)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxCard(honor);
                  }
                }}
                className={`group flex flex-col overflow-hidden hover:ring-[#CA8A04] hover:bg-white/60 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04] ${GLASS_CARD}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EDE0]">
                  <img
                    src={honor.image}
                    alt={honor.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      honor.imageClass ?? 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F0]/35 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold text-[#9A6700] tracking-wide mb-1.5">
                    {honor.kicker}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl text-[#241D10] font-semibold leading-snug mb-2">
                    {honor.title}
                  </h3>
                  <p className="text-xs text-[#6B5D45] mb-3">{honor.meta}</p>
                  <p className="text-sm text-[#3E3321] leading-relaxed mt-auto">
                    {honor.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Crystal Glassmorphic Noida Local Presence Strip */}
          <div className="rounded-3xl border border-white/85 ring-1 ring-[#CA8A04]/60 bg-gradient-to-r from-white/55 via-[#FEF9E7]/65 to-white/55 backdrop-blur-2xl px-5 py-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_12px_36px_rgba(234,179,8,0.18)]">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <span className="hidden sm:flex w-10 h-10 rounded-full border border-white/85 ring-1 ring-[#CA8A04]/55 bg-[#FACC15]/35 backdrop-blur-md items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-[#8F5F00]" aria-hidden="true" />
              </span>
              <p className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-[#241D10] tracking-wide">
                Premier Decor &amp; Catering Partners Across Noida — Including Sector 52, Adara &amp; Leading Noida Venues
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Namaste Radhika Decorators and Caterers! We are planning an event in Noida (Sector 52 / Adara / Noida venue) and would love to discuss availability.',
                CONTACT_NUMBERS.primary
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-white/80 ring-1 ring-[#CA8A04] bg-[#FACC15]/92 hover:bg-[#EAB308] text-[#241D10] text-xs font-semibold whitespace-nowrap shrink-0 shadow-sm transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Book Noida Walkthrough</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Contact & Private Consultation */}
      <section
        id="contact"
        className="scroll-mt-[84px] relative z-10 py-14 sm:py-20 border-t border-white/70"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] font-semibold text-[#9A6700]">
              Private Concierge
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#241D10] font-semibold leading-tight">
              Begin Planning Your Celebration
            </h2>
            <p className="text-sm text-[#4A3E2A] leading-relaxed">
              Reach our decor architects and master catering planners directly for venue walkthroughs, mandap previews, and menu tastings.
            </p>

            {[
              { title: 'Primary Wedding & Catering Desk', number: CONTACT_NUMBERS.primary },
              { title: 'Decor & Event Concierge', number: CONTACT_NUMBERS.secondary },
            ].map((desk) => (
              <div
                key={desk.number}
                className={`${GLASS_CARD} p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#9A6700]">
                    {desk.title}
                  </p>
                  <a
                    href={`tel:+91${desk.number}`}
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#241D10] tabular-nums tracking-wider inline-flex items-center min-h-[44px] mt-0.5"
                  >
                    +91 {desk.number}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
                  <a
                    href={`tel:+91${desk.number}`}
                    className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full border border-white/85 ring-1 ring-[#EAB308]/55 bg-white/55 backdrop-blur-md text-xs font-semibold text-[#241D10] hover:bg-white/80"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#9A6700]" />
                    Call
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Namaste Radhika Decorators and Caterers! I would like to discuss decor & catering for our event.',
                      desk.number
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full bg-[#FACC15]/92 border border-white/80 ring-1 ring-[#CA8A04] text-[#241D10] text-xs font-semibold hover:bg-[#EAB308]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className={`lg:col-span-7 ${GLASS_CARD} p-5 sm:p-8`}>
            {submitted ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <CheckCircle2 className="w-12 h-12 text-[#A16B00] mx-auto mb-4" />
                <h3 className="font-display text-3xl font-semibold text-[#241D10] mb-2">
                  Consultation Request Noted
                </h3>
                <p className="text-sm text-[#4A3E2A] mb-6">
                  Thank you, {name}. Our planner will reach out on{' '}
                  <span className="tabular-nums font-semibold text-[#241D10]">{phone}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setNotes('');
                  }}
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-white/80 ring-1 ring-[#CA8A04] bg-[#FACC15]/92 text-xs font-semibold text-[#241D10] hover:bg-[#EAB308] cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#241D10] pb-3 border-b border-[#EAB308]/25">
                  Request a Private Consultation
                </h3>
                {error && (
                  <p className="text-xs text-[#991B1B] bg-[#FEF2F2]/85 backdrop-blur-md border border-[#FCA5A5] rounded-xl px-4 py-2">
                    {error}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    aria-label="Your Full Name"
                    className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-white/55 backdrop-blur-md border border-white/80 ring-1 ring-[#EAB308]/35 text-base text-[#241D10] placeholder:text-[#7A6A4E] focus:outline-none focus:ring-2 focus:ring-[#CA8A04]"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number"
                    aria-label="Phone or WhatsApp Number"
                    className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-white/55 backdrop-blur-md border border-white/80 ring-1 ring-[#EAB308]/35 text-base text-[#241D10] placeholder:text-[#7A6A4E] focus:outline-none focus:ring-2 focus:ring-[#CA8A04] tabular-nums"
                  />
                </div>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  aria-label="Celebration Type"
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-white/55 backdrop-blur-md border border-white/80 ring-1 ring-[#EAB308]/35 text-base text-[#241D10] focus:outline-none focus:ring-2 focus:ring-[#CA8A04]"
                >
                  <option value="Royal Wedding & Reception">Royal Wedding &amp; Reception</option>
                  <option value="Haldi, Mehendi & Sangeet">Haldi, Mehendi &amp; Sangeet</option>
                  <option value="Royal Feast Catering">Royal Feast Catering</option>
                  <option value="Corporate Gala / Anniversary">Corporate Gala / Anniversary</option>
                </select>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share venue, tentative date, or guest count..."
                  aria-label="Event Details"
                  className="w-full px-4 py-3 rounded-xl bg-white/55 backdrop-blur-md border border-white/80 ring-1 ring-[#EAB308]/35 text-base text-[#241D10] placeholder:text-[#7A6A4E] focus:outline-none focus:ring-2 focus:ring-[#CA8A04]"
                />
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full border border-white/85 ring-1 ring-[#EAB308]/65 bg-white/60 backdrop-blur-md hover:bg-white/85 text-sm font-semibold text-[#241D10] cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#9A6700]" />
                    <span>Schedule Consultation</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Namaste Radhika Decorators and Caterers! Name: ${name || 'Guest'}, Occasion: ${occasion}, Notes: ${notes || 'Inquiry'}`,
                      CONTACT_NUMBERS.primary
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-[#FACC15]/92 hover:bg-[#EAB308] border border-white/80 ring-1 ring-[#CA8A04] text-[#241D10] text-sm font-semibold shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Instant WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Quiet Frosted Glass Footer */}
      <footer className="relative z-10 border-t border-white/80 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] bg-white/40 backdrop-blur-xl">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <BrandCrest className="w-9 h-9" />
            <span className="font-display text-base font-semibold text-[#241D10]">
              Radhika Decorators and Caterers
            </span>
          </div>
          <p className="text-xs text-[#6B5D45]">
            © {new Date().getFullYear()} Radhika Decorators and Caterers
          </p>
        </div>
      </footer>

      {/* Glassmorphic Full-Photo Lightbox Preview */}
      {lightboxCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxCard.title}
          onClick={() => setLightboxCard(null)}
          className="fixed inset-0 z-50 bg-[#241D10]/55 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full max-h-[92dvh] flex flex-col rounded-3xl border border-white/85 ring-1 ring-[#EAB308]/60 bg-[#FAF7F0]/92 backdrop-blur-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 border-b border-[#EAB308]/25 shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#9A6700]">{lightboxCard.kicker}</p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#241D10] leading-snug">
                  {lightboxCard.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxCard(null)}
                aria-label="Close preview"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-white/80 ring-1 ring-[#EAB308]/45 bg-white/70 text-[#241D10] hover:bg-[#FACC15] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#F3EDE0] max-h-[52vh] sm:max-h-[65vh] overflow-hidden flex items-center justify-center">
              {lightboxCard.video ? (
                <video
                  src={lightboxCard.video}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[52vh] sm:max-h-[65vh] object-contain"
                />
              ) : (
                <img
                  src={lightboxCard.image}
                  alt={lightboxCard.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[52vh] sm:max-h-[65vh] object-contain"
                />
              )}
            </div>
            <div className="px-4 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <p className="text-sm text-[#3E3321]">{lightboxCard.description}</p>
              <a
                href={buildWhatsAppUrl(
                  `Namaste Radhika Decorators and Caterers! We loved the "${lightboxCard.title}" setup and would like to inquire for our wedding.`,
                  CONTACT_NUMBERS.primary
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-full bg-[#FACC15] border border-[#CA8A04] text-xs font-semibold text-[#241D10] whitespace-nowrap shrink-0 hover:bg-[#EAB308]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Inquire This Setup</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
