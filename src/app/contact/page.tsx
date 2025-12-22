import { contactContent, siteContent } from '@/lib/content';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: siteContent.metadata.contact.title,
  description: siteContent.metadata.contact.description,
  keywords: siteContent.metadata.contact.keywords,
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <Section background="light" className="pt-24 pb-16" as="section">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6">
            {contactContent.hero.title}
          </h1>
          <p className="text-xl text-brand-dark/80 max-w-3xl mx-auto">
            {contactContent.hero.subtitle}
          </p>
        </div>
      </Section>

      {/* Contact Information Section */}
      <Section background="white" className="py-16" as="section" aria-labelledby="contact-info-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 id="contact-info-heading" className="text-3xl font-serif font-bold text-brand-dark mb-6">
              {contactContent.contactInfo.title}
            </h2>
            <p className="text-lg text-brand-dark/80 max-w-2xl mx-auto mb-8">
              {contactContent.contactInfo.intro}
            </p>
          </div>

          <Card className="max-w-2xl mx-auto text-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-brand-dark mb-3">
                  Email Us
                </h3>
                <a 
                  href={`mailto:${contactContent.contactInfo.email}`}
                  className="text-2xl font-semibold text-brand-green-600 hover:text-brand-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-green-600 focus:ring-offset-2 rounded"
                  aria-label={`Send email to ${contactContent.contactInfo.email}`}
                >
                  {contactContent.contactInfo.email}
                </a>
              </div>
              <p className="text-brand-dark/70">
                {contactContent.contactInfo.note}
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* Contact Form Section */}
      <Section background="light" className="py-16" as="section" aria-labelledby="contact-form-heading">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 id="contact-form-heading" className="text-3xl font-serif font-bold text-brand-dark mb-4">
              {contactContent.form.title}
            </h2>
            <p className="text-lg text-brand-dark/80">
              {contactContent.form.subtitle}
            </p>
          </div>

          <Card>
            <form className="space-y-6" noValidate>
              {/* Name Field */}
              <div>
                <label 
                  htmlFor="name" 
                  className="block text-sm font-medium text-brand-dark mb-2"
                >
                  {contactContent.form.fields.name} <span className="text-red-600" aria-label="required">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  aria-required="true"
                  aria-describedby="name-error"
                  className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-brand-green-600 focus:border-brand-green-600 transition-colors text-brand-dark bg-white"
                  placeholder="Enter your full name"
                />
                <div id="name-error" className="sr-only" aria-live="polite"></div>
              </div>

              {/* Email Field */}
              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-medium text-brand-dark mb-2"
                >
                  {contactContent.form.fields.email} <span className="text-red-600" aria-label="required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  aria-required="true"
                  aria-describedby="email-error email-help"
                  className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-brand-green-600 focus:border-brand-green-600 transition-colors text-brand-dark bg-white"
                  placeholder="Enter your email address"
                />
                <div id="email-help" className="text-xs text-brand-dark/70 mt-1">We&apos;ll use this to respond to your message</div>
                <div id="email-error" className="sr-only" aria-live="polite"></div>
              </div>

              {/* Partnership Interest Field */}
              <div>
                <label 
                  htmlFor="partnershipInterest" 
                  className="block text-sm font-medium text-brand-dark mb-2"
                >
                  {contactContent.form.fields.partnershipInterest}
                </label>
                <select
                  id="partnershipInterest"
                  name="partnershipInterest"
                  aria-describedby="partnership-help"
                  className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-brand-green-600 focus:border-brand-green-600 transition-colors text-brand-dark bg-white"
                >
                  <option value="">Select your interest</option>
                  {contactContent.form.partnershipOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div id="partnership-help" className="text-xs text-brand-dark/70 mt-1">Optional - helps us understand how to best respond</div>
              </div>

              {/* Message Field */}
              <div>
                <label 
                  htmlFor="message" 
                  className="block text-sm font-medium text-brand-dark mb-2"
                >
                  {contactContent.form.fields.message} <span className="text-red-600" aria-label="required">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  aria-required="true"
                  aria-describedby="message-error message-help"
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-brand-green-600 focus:border-brand-green-600 transition-colors resize-vertical text-brand-dark bg-white"
                  placeholder="Tell us about your interest in partnering with Rooted Homes..."
                />
                <div id="message-help" className="text-xs text-brand-dark/70 mt-1">Share your questions, interests, or how you&apos;d like to get involved</div>
                <div id="message-error" className="sr-only" aria-live="polite"></div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <Button 
                  variant="primary" 
                  size="lg"
                  type="submit"
                  className="w-full sm:w-auto"
                  aria-describedby="submit-note"
                >
                  Send Message
                </Button>
              </div>
            </form>

            {/* Form Submission Note */}
            <div id="submit-note" className="mt-8 p-4 bg-brand-green-50 border border-brand-green-300 rounded-lg" role="note">
              <p className="text-sm text-brand-green-800 text-center">
                <strong>Note:</strong> {contactContent.form.submitNote}
              </p>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}