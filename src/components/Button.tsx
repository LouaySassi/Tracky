import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-medium rounded-lg
    transition-all duration-200 ease-out
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    active:scale-[0.98]
    ${!isDisabled ? 'hover:scale-[1.02]' : ''}
  `;

  const variantStyles = {
    primary: `
      bg-brand-primary text-white
      hover:bg-brand-primary/90
      focus-visible:ring-brand-primary focus-visible:ring-offset-background-primary
      shadow-md hover:shadow-lg
      disabled:bg-border-strong disabled:text-text-disabled
    `,
    secondary: `
      bg-background-tertiary text-brand-primary
      border-2 border-brand-primary
      hover:bg-brand-primary hover:text-white
      focus-visible:ring-brand-primary focus-visible:ring-offset-background-primary
      disabled:border-border-strong disabled:text-text-disabled
    `,
    ghost: `
      bg-transparent text-text-secondary
      hover:bg-background-hover hover:text-text-primary
      focus-visible:ring-text-tertiary focus-visible:ring-offset-background-primary
      disabled:text-text-disabled
    `,
    danger: `
      bg-error text-white
      hover:bg-error-dark
      focus-visible:ring-error focus-visible:ring-offset-background-primary
      shadow-md hover:shadow-lg hover:shadow-error/20
      disabled:bg-border-strong disabled:text-text-disabled
    `,
  };

  const sizeStyles = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 text-base',
    lg: 'h-12 px-5 text-lg',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  const iconSize = {
    sm: 'w-4 h-4',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyle}`.trim().replace(/\s+/g, ' ')}
    >
      {loading && (
        <Loader2 className={`${iconSize[size]} animate-spin`} />
      )}
      {!loading && icon && iconPosition === 'left' && (
        <span className={iconSize[size]}>{icon}</span>
      )}
      <span>{children}</span>
      {!loading && icon && iconPosition === 'right' && (
        <span className={iconSize[size]}>{icon}</span>
      )}
    </button>
  );
}