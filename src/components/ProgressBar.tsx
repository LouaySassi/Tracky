import React from 'react';

export interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  showPercentage?: boolean;
  variant?: 'default' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function ProgressBar({
  value,
  max,
  label,
  showPercentage = true,
  variant = 'default',
  size = 'md',
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const sizeStyles = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  const variantStyles = {
    default: 'gradient-brand',
    success: 'gradient-success',
    warning: 'gradient-warning',
    error: 'gradient-error',
  };

  return (
    <div className="w-full">
      {/* Label and Percentage */}
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm font-medium text-text-secondary">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm font-semibold text-text-primary">
              {percentage.toFixed(0)}%
            </span>
          )}
        </div>
      )}

      {/* Progress Bar Container */}
      <div
        className={`
          w-full
          ${sizeStyles[size]}
          bg-background-tertiary
          rounded-full
          overflow-hidden
        `.trim().replace(/\s+/g, ' ')}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label || 'Progress'}
      >
        {/* Progress Bar Fill */}
        <div
          className={`
            h-full
            ${variantStyles[variant]}
            rounded-full
            transition-all
            ${animated ? 'duration-500 ease-out' : 'duration-200'}
            ${animated ? 'animate-shimmer' : ''}
          `.trim().replace(/\s+/g, ' ')}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
