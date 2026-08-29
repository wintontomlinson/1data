import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { ValueProp } from '@/components/home/ValueProp';
import { Features } from '@/components/home/Features';
import { HowItWorks } from '@/components/home/HowItWorks';
import { Metrics } from '@/components/home/Metrics';
import { Testimonials } from '@/components/home/Testimonials';
import { PricingPreview } from '@/components/home/PricingPreview';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCta } from '@/components/home/FinalCta';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProp />
      <Features />
      <HowItWorks />
      <Metrics />
      <Testimonials />
      <PricingPreview />
      <FaqSection />
      <FinalCta />
    </>
  );
}
