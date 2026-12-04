import React from 'react';
import { FLAGSHIP_PRODUCTS } from '../data/products';
import { ScallopDivider } from '../components/ui/ScallopDivider';
import { StarburstCacaoIcon } from '../components/ui/BrandVisuals';
import { PourHeroSection } from '../components/landing/PourHeroSection';
import { ManifestoSection } from '../components/landing/ManifestoSection';
import { FlavourGrid } from '../components/landing/FlavourGrid';
import { CraftCollageSection } from '../components/landing/CraftCollageSection';
import { TestimonialCarousel } from '../components/landing/TestimonialCarousel';
import { TastingFlightSwitcher } from '../components/landing/TastingFlightSwitcher';
import { FooterSection } from '../components/layout/FooterSection';

/**
 * Landing Page combining:
 * - CHANGE 1: 4-Stage Editorial Scroll-Crafting Pour & Box Hero (PourHeroSection)
 * - Intact Middle Sections: Scallop waves, Word-flipping manifesto, 3-col hover-spin FlavourGrid,
 *   Tilted CraftCollage, Rivet-corner Testimonials, Two-panel TastingFlightSwitcher
 * - CHANGE 2: Refined Luxury Dark Espresso Footer (no mini-game)
 */
export const LandingPage: React.FC = () => {
  return (
    <main className="relative">
      {/* CHANGE 1: 4-Stage Confectionery Pour & Gift Box Opening */}
      <PourHeroSection />

      {/* Clean scalloped transition bridge from Beat 4 Deep Chocolate (#160A07) into Dark Manifesto (#24130D) */}
      <div className="relative z-30">
        <div className="bg-[#160A07]">
          <ScallopDivider fill="#EFE1D1" direction="up" heightClass="h-10 sm:h-14" />
          <div className="bg-[#EFE1D1] pt-2">
            <ScallopDivider fill="#24130D" direction="up" />
          </div>
        </div>

        {/* Word-Flipping Manifesto */}
        <ManifestoSection />

        {/* 3-Column Interactive Flavour Showcase */}
        <section
          id="flavours"
          className="bg-[#24130D] px-6 pt-8 pb-20 sm:px-10 sm:pb-28 text-[#F5E7D9]"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-center">
              <h2 className="font-display text-5xl sm:text-7xl md:text-8xl tracking-tight">
                EXPLORE ALL
              </h2>
              <StarburstCacaoIcon
                className="h-10 w-10 sm:h-16 sm:w-16"
                color="#E5B45C"
              />
              <h2 className="font-display text-5xl sm:text-7xl md:text-8xl tracking-tight">
                FLAVOURS
              </h2>
            </div>

            <FlavourGrid products={FLAGSHIP_PRODUCTS} theme="dark-surface" />
          </div>
        </section>

        {/* Inverted Scalloped Edge revealing Cocoa Cream Parchment below */}
        <div className="bg-[#24130D]">
          <ScallopDivider fill="#EFE1D1" direction="up" />
        </div>

        {/* Editorial Craft & Lifestyle Collage (3 Tilted Parallax Polaroids) */}
        <CraftCollageSection />

        {/* Rivet-Corner Testimonial Carousel */}
        <TestimonialCarousel />

        {/* Two-Panel Rivet-Corner Tasting Box Switcher */}
        <TastingFlightSwitcher />

        {/* CHANGE 2: Refined Luxury Dark Espresso Footer (no mini-game) */}
        <FooterSection />
      </div>
    </main>
  );
};
