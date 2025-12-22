import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  href,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  // Base styles with improved accessibility
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed border-0';
  
  // Variant styles with WCAG AA compliant colors
  const variantStyles = {
    primary: 'bg-brand-green-600 text-white hover:bg-brand-green-700 focus:ring-brand-green-600 shadow-md hover:shadow-lg active:bg-brand-green-800',
    secondary: 'bg-brand-brown-600 text-white hover:bg-brand-brown-700 focus:ring-brand-brown-600 shadow-md hover:shadow-lg active:bg-brand-brown-800',
    outline: 'border-2 border-brand-green-600 text-brand-green-600 bg-white hover:bg-brand-green-50 focus:ring-brand-green-600 active:bg-brand-green-100',
  };
  
  // Size styles
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm min-h-[36px]',
    md: 'px-6 py-3 text-base min-h-[44px]',
    lg: 'px-8 py-4 text-lg min-h-[48px]',
  };
  
  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;
  
  // If href is provided, render as Link
  if (href) {
    return (
      <Link
        href={href}
        className={combinedClassName}
        aria-disabled={disabled}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        role="button"
      >
        {children}
      </Link>
    );
  }
  
  // Otherwise render as button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
      aria-label={typeof children === 'string' ? children : undefined}
    >
      {children}
    </button>
  );
}
