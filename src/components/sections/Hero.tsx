import Image from 'next/image';
import Button from '../ui/Button';
import Section from '../ui/Section';
import type { HeroContent } from '@/lib/types';

export default function Hero({
  headline,
  subtext,
  primaryCTA,
  secondaryCTA,
}: HeroContent) {
  return (
    <Section background="light" padding="xl" maxWidth="6xl" as="section">
      <div className="text-center lg:text-left lg:flex lg:items-center lg:justify-between lg:gap-12">
        {/* Content */}
        <div className="lg:flex-1">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-brand-dark mb-6 leading-tight">
            {headline}
          </h1>
          
          <p className="text-lg md:text-xl text-brand-dark/80 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {subtext}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              variant="primary"
              size="lg"
              href={primaryCTA.href}
              className="w-full sm:w-auto"
            >
              {primaryCTA.text}
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              href={secondaryCTA.href}
              className="w-full sm:w-auto"
            >
              {secondaryCTA.text}
            </Button>
          </div>
        </div>
        
        {/* Logo placement - responsive */}
        <div className="mt-12 lg:mt-0 lg:flex-shrink-0">
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/logo.png"
              alt="Rooted Homes Logo"
              width={192}
              height={192}
              className="h-32 md:h-40 lg:h-48 w-auto opacity-90"
              priority
            />
          </div>
        </div>
      </div>
    </Section>
  );
}