import Button from '../ui/Button';
import Section from '../ui/Section';
import type { SectionContent } from '@/lib/types';

export default function WhyWeExist({
  title,
  content,
  cta,
}: SectionContent) {
  return (
    <Section background="white" padding="lg" maxWidth="4xl" as="section">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold text-brand-dark mb-6">
          {title}
        </h2>
        
        <p className="text-lg text-brand-dark/80 leading-relaxed mb-8 max-w-3xl mx-auto">
          {content}
        </p>
        
        <Button
          variant="secondary"
          size="md"
          href={cta.href}
        >
          {cta.text}
        </Button>
      </div>
    </Section>
  );
}