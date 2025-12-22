import Card from '../ui/Card';
import Section from '../ui/Section';
import type { HowItWorksCard } from '@/lib/types';

interface HowItWorksProps {
  title: string;
  cards: HowItWorksCard[];
}

export default function HowItWorks({
  title,
  cards,
}: HowItWorksProps) {
  return (
    <Section background="green" padding="lg" maxWidth="6xl" as="section">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold text-brand-dark mb-6">
          {title}
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            variant="elevated"
            className="h-full"
          >
            <p className="text-brand-dark/80 leading-relaxed">
              {card.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}