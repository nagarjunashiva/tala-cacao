import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_CONFIG } from '../../config/brand';
import { useAppNavigation } from '../../context/NavigationContext';
import { ScallopDivider } from '../ui/ScallopDivider';
import { RollingText } from '../ui/RollingText';

gsap.registerPlugin(ScrollTrigger);

const NEWSLETTER_KEY = 'tala-cacao-newsletter-email';

type PolicyType = 'coldpack' | 'terms' | null;

export const FooterSection: React.FC = () => {
  const { navigateWithCurtain } = useAppNavigation();
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(NEWSLETTER_KEY);
    } catch {
      return null;
    }
  });
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmark,
        { yPercent: 40, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wordmark,
            start: 'top 95%',
            end: 'top 65%',
            scrub: 0.7,
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activePolicy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePolicy(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePolicy]);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setSubscribedEmail(cleaned);
    setEmail('');
    try {
      localStorage.setItem(NEWSLETTER_KEY, cleaned);
    } catch {
      // ignore storage failure
    }
  };

  const handleResetNewsletter = () => {
    setSubscribedEmail(null);
    try {
      localStorage.removeItem(NEWSLETTER_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <footer ref={footerRef} className="relative bg-[#EFE1D1] text-[#F5E7D9]">
      <ScallopDivider fill="#1A0D09" bg="#EFE1D1" direction="up" />

      <div className="relative overflow-hidden bg-[#1A0D09] px-6 pt-16 pb-10 sm:px-10 sm:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Minimalist Newsletter */}
            <div className="lg:col-span-5">
              <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.24em] text-[#E5C470]">
                JOIN THE SMALL-BATCH LIST
              </p>
              <p className="mt-3 max-w-sm font-luxury-serif text-2xl sm:text-3xl italic text-[#FAF6F0]/90">
                Single-estate micro-lot releases and private Bengaluru tastings.
              </p>

              {subscribedEmail ? (
                <div className="mt-6 flex items-center justify-between gap-3 border-b border-[#E5C470]/45 pb-3 font-mono-tech text-xs text-[#E5C470]">
                  <span>Subscribed ({subscribedEmail})</span>
                  <button
                    type="button"
                    onClick={handleResetNewsletter}
                    className="underline opacity-80 hover:opacity-100 cursor-pointer"
                  >
                    Change
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletter}
                  className="mt-6 flex max-w-md items-center border-b border-[#FAF6F0]/30 pb-2 transition-colors focus-within:border-[#E5C470]"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for small-batch newsletter"
                    className="min-w-0 flex-1 bg-transparent py-2 font-body text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Submit newsletter email"
                    className="ml-3 flex h-9 w-9 items-center justify-center rounded-full text-xl text-[#E5C470] transition-transform duration-300 hover:translate-x-1 hover:bg-[#E5C470]/10 cursor-pointer"
                  >
                    →
                  </button>
                </form>
              )}
            </div>

            {/* 3 Navigation Columns: SHOP, CRAFT, VISIT / SOCIAL */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <p className="mb-4 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E5C470]">
                  SHOP
                </p>
                <ul className="space-y-2.5 font-body text-sm text-[#FAF6F0]/80">
                  {[
                    { label: 'All Chocolate Bars', to: '/shop' },
                    { label: 'Idukki 72% Dark', to: '/product/idukki-72-dark' },
                    {
                      label: 'Pistachio & Sea Salt',
                      to: '/product/roasted-pistachio-sea-salt',
                    },
                    { label: 'Wild Raspberry & Rose', to: '/product/wild-raspberry-rose' },
                    { label: 'Build a Tasting Flight', to: '/tasting-flight' },
                  ].map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.to}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateWithCurtain(item.to);
                        }}
                        className="group/roll inline-block hover:text-[#E5C470] transition-colors"
                      >
                        <RollingText text={item.label} staggerMs={10} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-4 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E5C470]">
                  CRAFT
                </p>
                <ul className="space-y-2.5 font-body text-sm text-[#FAF6F0]/80">
                  {[
                    { label: 'Bean-to-Bar Process', to: '/process' },
                    { label: 'Estate Origins', to: '/process' },
                    { label: '48H Stone Conching', to: '/process' },
                    { label: 'Zero Soy Lecithin', to: '/shop' },
                  ].map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.to}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateWithCurtain(item.to);
                        }}
                        className="group/roll inline-block hover:text-[#E5C470] transition-colors"
                      >
                        <RollingText text={item.label} staggerMs={10} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-4 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E5C470]">
                  VISIT / SOCIAL
                </p>
                <ul className="space-y-2.5 font-body text-sm text-[#FAF6F0]/80">
                  <li>
                    <a
                      href="/process#stockists"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateWithCurtain('/process#stockists');
                      }}
                      className="hover:text-[#E5C470] transition-colors"
                    >
                      Tasting Rooms &amp; Stockists
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${BRAND_CONFIG.contactEmail}`}
                      className="hover:text-[#E5C470] transition-colors"
                    >
                      {BRAND_CONFIG.contactEmail}
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/talacacao"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E5C470] transition-colors"
                    >
                      Instagram (@talacacao)
                    </a>
                  </li>
                  <li className="text-[#FAF6F0]/55 text-xs">
                    {BRAND_CONFIG.roasteryLocation}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Edge-to-Edge Editorial Wordmark */}
          <div className="my-12 overflow-hidden py-4 sm:my-16">
            <div
              ref={wordmarkRef}
              className="select-none text-center will-change-transform"
            >
              <span className="block whitespace-nowrap font-luxury-serif text-[15vw] sm:text-[13.5vw] font-semibold leading-[0.86] tracking-tight text-[#FAF6F0]/[0.09]">
                {BRAND_CONFIG.name}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-[#FAF6F0]/12 pt-6 font-mono-tech text-[11px] text-[#FAF6F0]/50 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                © {new Date().getFullYear()} {BRAND_CONFIG.name}
              </span>
              <span className="text-[#E5C470]/80">SMALL-BATCH TEMPERED</span>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setActivePolicy('coldpack')}
                className="hover:text-[#FAF6F0] transition-colors cursor-pointer"
              >
                Cold-Pack Guarantee
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="hover:text-[#FAF6F0] transition-colors cursor-pointer"
              >
                Terms &amp; Privacy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#140A07]/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePolicy(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-[#E5C470]/35 bg-[#F5ECE2] p-7 text-[#241712] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#241712]/15 pb-4">
              <div>
                <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#8F2E1E]">
                  {BRAND_CONFIG.name} · ROASTERY POLICY
                </p>
                <h3 className="mt-1 font-luxury-serif text-2xl font-semibold">
                  {activePolicy === 'coldpack'
                    ? 'Insulated Cold-Pack Guarantee'
                    : 'Terms & Privacy'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="text-sm font-bold text-[#241712]/60 hover:text-[#241712] cursor-pointer"
              >
                ✕
              </button>
            </div>

            {activePolicy === 'coldpack' ? (
              <div className="mt-4 space-y-3 font-body text-sm leading-relaxed text-[#241712]/80">
                <p>
                  Every parcel leaves our Bengaluru tempering room in reflective
                  thermal liners paired with chilled gel packs from March
                  through October or for warm-weather routes.
                </p>
                <p>
                  Orders placed before 2:00 PM IST ship Monday through Thursday
                  so chocolate never sits over the weekend in transit hubs. If
                  any bar arrives soft or heat-bloomed, email{' '}
                  <a
                    href={`mailto:${BRAND_CONFIG.contactEmail}`}
                    className="underline font-medium"
                  >
                    {BRAND_CONFIG.contactEmail}
                  </a>{' '}
                  with a photo within 48 hours for a free replacement batch.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 font-body text-sm leading-relaxed text-[#241712]/80">
                <p>
                  Your shopping bag and newsletter preferences stay stored
                  locally in your browser. We never sell or share customer
                  emails with third-party brokers.
                </p>
                <p>
                  All chocolate is crafted in a workshop that also roasts tree
                  nuts (pistachios and hazelnuts) and does not use soy lecithin
                  or hydrogenated oils.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
