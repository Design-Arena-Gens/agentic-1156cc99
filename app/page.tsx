'use client';

import { HeroSection } from '@/components/HeroSection';
import { GuaranteeSection } from '@/components/GuaranteeSection';
import { ProblemSection } from '@/components/ProblemSection';
import { SolutionSection } from '@/components/SolutionSection';
import { ROISection } from '@/components/ROISection';
import { SecuritySection } from '@/components/SecuritySection';
import { SocialProofSection } from '@/components/SocialProofSection';
import { PricingSection } from '@/components/PricingSection';
import { FAQSection } from '@/components/FAQSection';
import { CTASection } from '@/components/CTASection';

export default function Home() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <GuaranteeSection />
      <ProblemSection />
      <SolutionSection />
      <ROISection />
      <SecuritySection />
      <SocialProofSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
