import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  background?: 'light' | 'white' | 'green';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | '8xl';
  as?: 'section' | 'div' | 'main' | 'article' | 'aside';
}

export default function Section({
  children,
  className = '',
  containerClassName = '',
  background = 'light',
  padding = 'lg',
  maxWidth = '6xl',
  as: Component = 'section',
}: SectionProps) {
  // Background styles
  const backgroundStyles = {
    light: 'bg-brand-light',
    white: 'bg-white',
    green: 'bg-brand-green-50',
  };
  
  // Responsive padding styles
  const paddingStyles = {
    sm: 'py-6 sm:py-8',
    md: 'py-8 sm:py-12',
    lg: 'py-12 sm:py-16',
    xl: 'py-16 sm:py-20',
  };
  
  // Max width styles
  const maxWidthStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '4xl': 'max-w-4xl',
    '6xl': 'max-w-6xl',
    '8xl': 'max-w-8xl',
  };
  
  const sectionClassName = `${backgroundStyles[background]} ${paddingStyles[padding]} ${className}`;
  const containerClass = `mx-auto px-4 sm:px-6 lg:px-8 ${maxWidthStyles[maxWidth]} ${containerClassName}`;
  
  return (
    <Component className={sectionClassName}>
      <div className={containerClass}>
        {children}
      </div>
    </Component>
  );
}