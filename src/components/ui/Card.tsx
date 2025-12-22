import { ReactNode } from 'react';

interface ScriptureProps {
  text: string;
  reference: string;
}

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
  scripture?: ScriptureProps;
  variant?: 'default' | 'elevated' | 'bordered';
}

export default function Card({
  title,
  children,
  className = '',
  scripture,
  variant = 'default',
}: CardProps) {
  // Base styles
  const baseStyles = 'rounded-lg overflow-hidden transition-all duration-200';
  
  // Variant styles with improved contrast
  const variantStyles = {
    default: 'bg-white border border-gray-300 shadow-sm hover:shadow-md',
    elevated: 'bg-white shadow-md hover:shadow-lg',
    bordered: 'bg-white border-2 border-brand-green-300 hover:border-brand-green-400',
  };
  
  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;
  
  return (
    <article className={combinedClassName}>
      <div className="p-4 sm:p-6">
        {title && (
          <h3 className="text-lg sm:text-xl font-semibold text-brand-dark mb-3 sm:mb-4 font-serif">
            {title}
          </h3>
        )}
        
        <div className="text-brand-dark leading-relaxed text-sm sm:text-base">
          {children}
        </div>
        
        {scripture && (
          <div className="mt-4 sm:mt-6 pt-4 border-t border-gray-300">
            <blockquote className="text-brand-green-700 italic text-sm leading-relaxed">
              &ldquo;{scripture.text}&rdquo;
            </blockquote>
            <cite className="text-brand-green-600 text-xs font-medium mt-2 block not-italic">
              — {scripture.reference}
            </cite>
          </div>
        )}
      </div>
    </article>
  );
}