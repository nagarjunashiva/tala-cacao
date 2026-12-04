import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScallopDivider } from '../components/ui/ScallopDivider';
import { RivetCard } from '../components/ui/RivetCard';
import { OvalButton } from '../components/ui/OvalButton';
import { FooterSection } from '../components/layout/FooterSection';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStage {
  number: string;
  title: string;
  metricLabel: string;
  metricTarget: number;
  metricUnit: string;
  description: string;
  image: string;
  dark: boolean;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'HARVEST',
    metricLabel: 'ESTATE ELEVATION',
    metricTarget: 1150,
    metricUnit: 'M',
    description:
      'Picked exclusively at peak amber-crimson ripeness beneath black pepper and cardamom canopies across Idukki and Wayanad hills.',
    image: '/images/cacao-harvest.jpg',
    dark: false,
  },
  {
    number: '02',
    title: 'FERMENT',
    metricLabel: 'BANANA-LEAF FERMENTATION',
    metricTarget: 144,
    metricUnit: 'HRS',
    description:
      'Wet cacao pulp rests inside wooden cedar sweatboxes lined with fresh banana leaves, turning every 48 hours to unlock bright stone-fruit acids.',
    image: '/images/cacao-roast.jpg',
    dark: true,
  },
  {
    number: '03',
    title: 'ROAST',
    metricLabel: 'SMALL-LOT DRUM ROAST',
    metricTarget: 124,
    metricUnit: '°C',
    description:
      'Gentle convective roasting strips away papery husks and builds toasted hazelnut aromatics without scorching delicate floral notes.',
    image: '/images/cacao-roast.jpg',
    dark: false,
  },
  {
    number: '04',
    title: 'STONE GRIND 48H',
    metricLabel: 'GRANITE CONCHE CYCLE',
    metricTarget: 48,
    metricUnit: 'HRS',
    description:
      'Roasted nibs spin slowly under twin granite wheels alongside unrefined cane sugar, never rushed with soy lecithin or palm oils.',
    image: '/images/stone-grinding.jpg',
    dark: true,
  },
  {
    number: '05',
    title: 'TEMPER & WRAP',
    metricLabel: 'BETA-V CRYSTAL PEAK',
    metricTarget: 31.5,
    metricUnit: '°C',
    description:
      'Precision marble cooling locks cacao butter into lustrous beta-V crystals for a glassy snap, before hand-wrapping in gold foil.',
    image: '/images/molten-tempering.jpg',
    dark: false,
  },
];

const STOCKISTS = [
  {
    city: 'BENGALURU',
    spot: 'TĀLA Roastery & Tasting Room',
    area: '12th Main, Indiranagar',
    hours: 'Tue–Sun · 11AM – 8PM',
  },
  {
    city: 'MUMBAI',
    spot: 'Bandra Bakehouse & Pantry',
    area: 'Pali Hill, Bandra West',
    hours: 'Daily · 8AM – 10PM',
  },
  {
    city: 'NEW DELHI',
    spot: 'Cinnamon Courtyard Store',
    area: 'Khan Market, Middle Lane',
    hours: 'Daily · 10:30AM – 8:30PM',
  },
  {
    city: 'KOCHI',
    spot: 'Fort Spice & Bean Co.',
    area: 'Princess Street, Fort Kochi',
    hours: 'Tue–Sun · 9:30AM – 7PM',
  },
];

export const ProcessPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const counters = root.querySelectorAll<HTMLElement>('.process-odometer');
    if (prefersReduced) {
      counters.forEach((c) => {
        c.textContent = c.dataset.target ?? '0';
      });
      return;
    }

    const ctx = gsap.context(() => {
      counters.forEach((counterEl) => {
        const target = parseFloat(counterEl.dataset.target ?? '0');
        const hasDecimal = String(counterEl.dataset.target).includes('.');
        const proxy = { val: 0 };

        gsap.to(proxy, {
          val: target,
          duration: 1.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counterEl,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            counterEl.textContent = hasDecimal
              ? proxy.val.toFixed(1)
              : String(Math.round(proxy.val));
          },
        });
      });

      const photos = root.querySelectorAll<HTMLElement>('.process-photo');
      photos.forEach((photo) => {
        gsap.fromTo(
          photo,
          { scale: 1.08, y: 20 },
          {
            scale: 1,
            y: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: photo,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className="bg-[#24130D] text-[#F5E7D9]">
      <section className="px-6 pt-32 pb-20 sm:px-10 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#E5C470]">
            BEAN TO BAR · FIVE SLOW STEPS
          </span>
          <h1 className="mt-3 max-w-5xl font-display text-6xl sm:text-8xl lg:text-9xl leading-[0.88]">
            TIME IS OUR ONLY ADDITIVE.
          </h1>
          <p className="mt-6 max-w-xl font-body text-base sm:text-lg leading-relaxed text-[#F5ECE2]/80">
            Every batch takes over two weeks from fresh tree-cut cacao pod to
            gold-foil wrapped tablet, tracked by temperature, humidity, and
            granite stone particle size.
          </p>
        </div>
      </section>

      {PROCESS_STAGES.map((stage, idx) => {
        const bgClass = stage.dark
          ? 'bg-[#24130D] text-[#F5E7D9]'
          : 'bg-[#EFE1D1] text-[#24130D]';
        const prevBgHex =
          idx === 0 || PROCESS_STAGES[idx - 1].dark ? '#24130D' : '#EFE1D1';
        const curBgHex = stage.dark ? '#24130D' : '#EFE1D1';

        return (
          <React.Fragment key={stage.number}>
            <ScallopDivider fill={curBgHex} bg={prevBgHex} direction="up" />

            <section className={`px-6 py-20 sm:px-10 sm:py-28 ${bgClass}`}>
              <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#E5C470] px-3 py-1 font-mono-tech text-xs font-bold text-[#241712]">
                      STAGE {stage.number}
                    </span>
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] opacity-70">
                      {stage.metricLabel}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-6xl sm:text-8xl leading-[0.9]">
                    {stage.title}
                  </h2>

                  <div className="mt-6 inline-flex items-baseline gap-2 border-y border-current/20 py-3">
                    <span
                      data-target={stage.metricTarget}
                      className="process-odometer font-mono-tech text-4xl sm:text-5xl font-bold text-[#A84332]"
                    >
                      0
                    </span>
                    <span className="font-mono-tech text-sm font-bold opacity-75">
                      {stage.metricUnit}
                    </span>
                  </div>

                  <p className="mt-6 max-w-lg font-body text-base sm:text-lg leading-relaxed opacity-85">
                    {stage.description}
                  </p>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="overflow-hidden rounded-[32px] border-4 border-[#E5C470]/40 shadow-2xl">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={stage.image}
                        alt={stage.title}
                        className="process-photo h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </React.Fragment>
        );
      })}

      <section
        id="stockists"
        className="bg-[#EFE1D1] px-6 pt-6 pb-20 sm:px-10 text-[#24130D]"
      >
        <div className="mx-auto max-w-7xl border-t border-[#241712]/15 pt-16">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#A84332]">
                FIND OUR BARS IN PERSON
              </span>
              <h2 className="mt-1 font-display text-5xl sm:text-7xl">
                ROASTERY &amp; STOCKISTS.
              </h2>
            </div>
            <OvalButton label="Shop Online" to="/shop" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STOCKISTS.map((st) => (
              <RivetCard
                key={st.city}
                bgColorClass="bg-[#EFE4D7]"
                borderColorClass="border-[#241712]/25"
                rivetColor="#241712"
                className="p-6"
              >
                <span className="font-mono-tech text-xs font-bold text-[#A84332]">
                  {st.city}
                </span>
                <h3 className="mt-2 font-condensed text-2xl font-bold uppercase">
                  {st.spot}
                </h3>
                <p className="mt-2 font-body text-sm text-[#241712]/75">
                  {st.area}
                </p>
                <p className="mt-4 font-mono-tech text-[11px] text-[#241712]/60">
                  {st.hours}
                </p>
              </RivetCard>
            ))}
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
};
