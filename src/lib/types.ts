// TypeScript interfaces for content structure

export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface CTAButton {
  text: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export interface CoreValue {
  title: string;
  description: string;
  scripture?: {
    text: string;
    reference: string;
  };
}

export interface ContactFormField {
  name: string;
  email: string;
  partnershipInterest: 'church' | 'donor' | 'volunteer' | 'other' | '';
  message: string;
}

export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
}

export interface PartnershipOpportunity {
  title: string;
  description: string;
  action: string;
}

export interface PartnershipOption {
  value: string;
  label: string;
}

export interface HeroContent {
  headline: string;
  subtext: string;
  primaryCTA: CTAButton;
  secondaryCTA: CTAButton;
}

export interface SectionContent {
  title: string;
  content: string;
  cta: CTAButton;
}

export interface HowItWorksCard {
  title: string;
  description: string;
}

export interface Scripture {
  text: string;
  reference: string;
}

export interface Logo {
  src: string;
  alt: string;
  width: number;
  height: number;
}
