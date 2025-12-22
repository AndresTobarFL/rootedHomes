import { getInvolvedContent, siteContent } from '@/lib/content';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: siteContent.metadata.getInvolved.title,
  description: siteContent.metadata.getInvolved.description,
  keywords: siteContent.metadata.getInvolved.keywords,
};

export default function GetInvolvedPage() {
  return (
    <main>
      {/* Hero Section */}
      <Section background="light" className="py-16 lg:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-bold text-brand-dark mb-6 font-serif">
            {getInvolvedContent.hero.title}
          </h1>
          <p className="text-xl text-brand-dark/80 leading-relaxed">
            {getInvolvedContent.hero.subtitle}
          </p>
        </div>
      </Section>

      {/* Church Partnership Section */}
      <Section className="py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark mb-6 font-serif">
              {getInvolvedContent.churchPartnership.title}
            </h2>
            <p className="text-lg text-brand-dark/80 leading-relaxed max-w-3xl mx-auto">
              {getInvolvedContent.churchPartnership.intro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {getInvolvedContent.churchPartnership.opportunities.map((opportunity, index) => (
              <Card key={index} title={opportunity.title} variant="elevated" className="h-full">
                <div className="space-y-4">
                  <p className="text-brand-dark/80 leading-relaxed">
                    {opportunity.description}
                  </p>
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-brand-green-700 font-medium text-sm">
                      {opportunity.action}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Donor Partnership Section */}
      <Section background="light" className="py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark mb-6 font-serif">
              {getInvolvedContent.donorPartnership.title}
            </h2>
            <p className="text-lg text-brand-dark/80 leading-relaxed max-w-3xl mx-auto">
              {getInvolvedContent.donorPartnership.intro}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {getInvolvedContent.donorPartnership.opportunities.map((opportunity, index) => (
              <Card key={index} title={opportunity.title} variant="bordered" className="h-full">
                <div className="space-y-4">
                  <p className="text-brand-dark/80 leading-relaxed">
                    {opportunity.description}
                  </p>
                  <div className="pt-2 border-t border-brand-green-100">
                    <p className="text-brand-green-700 font-medium text-sm">
                      {opportunity.action}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="bg-brand-green-50 border border-brand-green-200 rounded-lg p-6 text-center">
            <p className="text-brand-green-800 font-medium">
              {getInvolvedContent.donorPartnership.note}
            </p>
          </div>
        </div>
      </Section>

      {/* Call to Action Section */}
      <Section className="py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark mb-6 font-serif">
            {getInvolvedContent.cta.title}
          </h2>
          <p className="text-lg text-brand-dark/80 leading-relaxed mb-8">
            {getInvolvedContent.cta.content}
          </p>
          <Button 
            href={getInvolvedContent.cta.button.href}
            variant="primary"
            size="lg"
          >
            {getInvolvedContent.cta.button.text}
          </Button>
        </div>
      </Section>
    </main>
  );
}