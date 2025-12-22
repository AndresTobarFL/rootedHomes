import { siteContent } from '@/lib/content';

interface FooterProps {
  className?: string;
}

export default function Footer({ className = '' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`bg-brand-green-700 text-white ${className}`} role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          {/* Scripture Reference */}
          <div className="mb-6">
            <blockquote className="text-lg lg:text-xl font-serif italic text-brand-green-50 mb-2 leading-relaxed">
              &ldquo;{siteContent.footer.scripture.text}&rdquo;
            </blockquote>
            <cite className="text-brand-green-100 font-medium">
              {siteContent.footer.scripture.reference}
            </cite>
          </div>

          {/* Copyright Notice */}
          <div className="pt-6 border-t border-brand-green-600">
            <p className="text-brand-green-100 text-sm">
              © {currentYear} {siteContent.footer.copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}