import { useState } from 'react';
import { AlertCircle } from 'lucide-react';

export interface InputProps {
  type?: 'text' | 'number' | 'email' | 'password';
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  autoFocus?: boolean;
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
}

export function Input({
  type = 'text',
  value,
  onChange,
  placeholder,
  label,
  error,
  helperText,
  fullWidth = false,
  autoFocus = false,
  disabled = false,
  min,
  max,
  step,
  required = false,
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasError = Boolean(error);

  const containerClasses = fullWidth ? 'w-full' : '';

  // Design spec: Height 44px, Padding 12px 16px, Border radius md (10px)
  const inputClasses = `
    w-full h-11 px-4 py-3
    text-base text-text-primary
    bg-background-tertiary
    border rounded-md
    transition-all duration-200
    placeholder:text-text-tertiary
    disabled:opacity-50 disabled:cursor-not-allowed
    ${hasError
      ? 'border-error focus:border-error focus:shadow-glow-error'
      : isFocused
      ? 'border-brand-primary shadow-glow'
      : 'border-border hover:border-border-strong'
    }
    focus:outline-none
  `.trim().replace(/\s+/g, ' ');

  // Design spec: Font size sm (14px), Font weight medium, Color text-secondary, Margin bottom 8px
  const labelClasses = `
    block text-sm font-medium mb-2
    ${hasError ? 'text-error' : 'text-text-secondary'}
  `;

  // Design spec: Font size xs (12px), Margin top 6px
  const helperClasses = `
    mt-1.5 text-xs flex items-center gap-1
    ${hasError ? 'text-error' : 'text-text-tertiary'}
  `;

  return (
    <div className={containerClasses}>
      {label && (
        <label className={labelClasses}>
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => !disabled && onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        required={required}
        className={inputClasses}
        aria-invalid={hasError}
        aria-describedby={
          error ? `${label}-error` : helperText ? `${label}-helper` : undefined
        }
      />
      {(error || helperText) && (
        <div 
          className={helperClasses}
          id={error ? `${label}-error` : `${label}-helper`}
          role={error ? 'alert' : undefined}
        >
          {hasError && <AlertCircle className="w-3 h-3" />}
          <span>{error || helperText}</span>
        </div>
      )}
    </div>
  );
}