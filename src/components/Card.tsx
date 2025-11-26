import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'interactive' | 'elevated' | 'outlined';
  padding?: 'sm' | 'md' | 'lg';
  hover?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  hover = false,
  onClick,
  className = '',
}: CardProps) {
  const isInteractive = variant === 'interactive' || Boolean(onClick);

  const baseStyles = `
    rounded-lg
    transition-all duration-200 ease-out
  `;

  const variantStyles = {
    default: `
      bg-background-secondary
      border border-border
      shadow-md
    `,
    interactive: `
      bg-background-secondary
      border border-border
      shadow-md
      cursor-pointer
      hover:bg-background-hover
      hover:border-border-strong
      hover:shadow-lg
      hover:-translate-y-0.5
      active:translate-y-0
    `,
    elevated: `
      bg-background-tertiary
      border border-border-strong
      shadow-lg
    `,
    outlined: `
      bg-transparent
      border-2 border-border-strong
      shadow-none
    `,
  };

  const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const hoverStyles = hover && !isInteractive ? `
    hover:bg-background-hover
    hover:shadow-lg
    hover:-translate-y-0.5
  ` : '';

  const interactiveStyles = isInteractive ? 'cursor-pointer' : '';

  const combinedClasses = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${paddingStyles[padding]}
    ${hoverStyles}
    ${interactiveStyles}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      onClick={onClick}
      className={combinedClasses}
      {...(onClick && { type: 'button' })}
    >
      {children}
    </Component>
  );
}
