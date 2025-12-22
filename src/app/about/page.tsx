import { aboutContent, siteContent } from '@/lib/content';
import Card from '@/components/ui/Card';
import { Metadata } from 'next';
import type { CoreValue } from '@/lib/types';

export const metadata: Metadata = {
  title: siteContent.metadata.about.title,
  description: siteContent.metadata.about.description,
  keywords: siteContent.metadata.about.keywords,
};

function ValueCard({ title, description, scripture }: CoreValue) {
  return (
    <Card className="h-full">
      <h3 className="text-xl font-serif font-semibold text-brand-dark mb-4">
        {title}
      </h3>
      <p className="text-gray-700 mb-4">{description}</p>
      {scripture && (
        <div className="border-t border-gray-200 pt-4 mt-4">
          <blockquote className="text-brand-green-600 italic text-sm">
            &ldquo;{scripture.text}&rdquo;
          </blockquote>
          <cite className="text-brand-green-700 text-xs font-medium block mt-1">
            — {scripture.reference}
          </cite>
        </div>
      )}
    </Card>
  );
}

export default function AboutPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-brand-light py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-brand-dark mb-6">
            About Rooted Homes
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building Christ-centered foster families and transforming lives through the power of community
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-brand-dark mb-8 text-center">
            Our Mission
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed text-center">
            {aboutContent.mission}
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-brand-light py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-brand-dark mb-8 text-center">
            Our Vision
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed text-center">
            {aboutContent.vision}
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-brand-dark mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aboutContent.coreValues.map((value, index) => (
              <ValueCard
                key={index}
                title={value.title}
                description={value.description}
                scripture={value.scripture}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why We Exist Section */}
      <section className="bg-brand-light py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-brand-dark mb-8 text-center">
            {aboutContent.whyWeExist.title}
          </h2>
          <article className="prose prose-lg max-w-none text-gray-700">
            {aboutContent.whyWeExist.narrative.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-6 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}