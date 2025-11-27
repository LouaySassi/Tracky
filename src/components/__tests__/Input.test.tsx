import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from '../Input';

/**
 * Unit Tests for Input Component
 * 
 * Tests all input types, focus/blur states, error states,
 * label and helper text rendering, auto-focus behavior, and disabled state.
 * 
 * Requirements: 8.1, 8.2, 8.3, 8.4, 8.5
 */
describe('Input Component', () => {
  describe('Input Types', () => {
    it('should render text input by default', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} />);
      
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('type', 'text');
    });

    it('should render number input when type is number', () => {
      const onChange = vi.fn();
      render(<Input type="number" value="" onChange={onChange} />);
      
      const input = screen.getByRole('spinbutton');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('type', 'number');
    });

    it('should render email input when type is email', () => {
      const onChange = vi.fn();
      render(<Input type="email" value="" onChange={onChange} />);
      
      const input = document.querySelector('input[type="email"]');
      expect(input).toBeInTheDocument();
    });

    it('should render password input when type is password', () => {
      const onChange = vi.fn();
      render(<Input type="password" value="" onChange={onChange} />);
      
      const input = document.querySelector('input[type="password"]');
      expect(input).toBeInTheDocument();
    });
  });

  describe('Focus and Blur States', () => {
    it('should apply focus styles when input is focused', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} />);
      
      const input = screen.getByRole('textbox');
      fireEvent.focus(input);
      
      expect(input).toHaveClass('border-brand-primary');
      expect(input).toHaveClass('shadow-glow');
    });

    it('should remove focus styles when input is blurred', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} />);
      
      const input = screen.getByRole('textbox');
      fireEvent.focus(input);
      fireEvent.blur(input);
      
      expect(input).toHaveClass('border-border');
      expect(input).not.toHaveClass('border-brand-primary');
    });
  });

  describe('Error State', () => {
    it('should display error message when error prop is provided', () => {
      const onChange = vi.fn();
      const errorMessage = 'This field is required';
      render(<Input value="" onChange={onChange} error={errorMessage} />);
      
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });

    it('should apply error styles when error prop is provided', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} error="Error message" />);
      
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('border-error');
      expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('should display error icon when error is present', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} error="Error message" />);
      
      const errorContainer = screen.getByRole('alert');
      expect(errorContainer).toBeInTheDocument();
    });

    it('should apply error color to label when error is present', () => {
      const onChange = vi.fn();
      render(
        <Input 
          value="" 
          onChange={onChange} 
          label="Email" 
          error="Invalid email" 
        />
      );
      
      const label = screen.getByText('Email');
      expect(label).toHaveClass('text-error');
    });
  });

  describe('Label and Helper Text', () => {
    it('should render label when label prop is provided', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} label="Username" />);
      
      expect(screen.getByText('Username')).toBeInTheDocument();
    });

    it('should render helper text when helperText prop is provided', () => {
      const onChange = vi.fn();
      const helperText = 'Enter your email address';
      render(<Input value="" onChange={onChange} helperText={helperText} />);
      
      expect(screen.getByText(helperText)).toBeInTheDocument();
    });

    it('should render required indicator when required prop is true', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} label="Email" required />);
      
      expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('should prioritize error message over helper text', () => {
      const onChange = vi.fn();
      const helperText = 'Helper text';
      const errorMessage = 'Error message';
      render(
        <Input 
          value="" 
          onChange={onChange} 
          helperText={helperText}
          error={errorMessage}
        />
      );
      
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
      expect(screen.queryByText(helperText)).not.toBeInTheDocument();
    });
  });

  describe('Auto-focus Behavior', () => {
    it('should auto-focus input when autoFocus prop is true', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} autoFocus />);
      
      const input = screen.getByRole('textbox');
      expect(document.activeElement).toBe(input);
    });

    it('should not auto-focus input when autoFocus prop is false', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} autoFocus={false} />);
      
      const input = screen.getByRole('textbox');
      expect(document.activeElement).not.toBe(input);
    });
  });

  describe('Disabled State', () => {
    it('should apply disabled styles when disabled prop is true', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} disabled />);
      
      const input = screen.getByRole('textbox');
      expect(input).toBeDisabled();
      expect(input).toHaveClass('disabled:opacity-50');
      expect(input).toHaveClass('disabled:cursor-not-allowed');
    });

    it('should not call onChange when disabled', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} disabled />);
      
      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: 'test' } });
      
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('Value and onChange', () => {
    it('should display the provided value', () => {
      const onChange = vi.fn();
      render(<Input value="test value" onChange={onChange} />);
      
      const input = screen.getByRole('textbox') as HTMLInputElement;
      expect(input.value).toBe('test value');
    });

    it('should call onChange when input value changes', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} />);
      
      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: 'new value' } });
      
      expect(onChange).toHaveBeenCalledWith('new value');
    });
  });

  describe('Placeholder', () => {
    it('should display placeholder text', () => {
      const onChange = vi.fn();
      const placeholder = 'Enter your name';
      render(<Input value="" onChange={onChange} placeholder={placeholder} />);
      
      const input = screen.getByPlaceholderText(placeholder);
      expect(input).toBeInTheDocument();
    });
  });

  describe('Full Width', () => {
    it('should apply full width class when fullWidth prop is true', () => {
      const onChange = vi.fn();
      const { container } = render(<Input value="" onChange={onChange} fullWidth />);
      
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('w-full');
    });

    it('should not apply full width class when fullWidth prop is false', () => {
      const onChange = vi.fn();
      const { container } = render(<Input value="" onChange={onChange} fullWidth={false} />);
      
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).not.toHaveClass('w-full');
    });
  });

  describe('Number Input Props', () => {
    it('should apply min, max, and step attributes for number inputs', () => {
      const onChange = vi.fn();
      render(
        <Input 
          type="number" 
          value="5" 
          onChange={onChange} 
          min={0}
          max={10}
          step={1}
        />
      );
      
      const input = screen.getByRole('spinbutton');
      expect(input).toHaveAttribute('min', '0');
      expect(input).toHaveAttribute('max', '10');
      expect(input).toHaveAttribute('step', '1');
    });
  });

  describe('Accessibility', () => {
    it('should have aria-invalid when error is present', () => {
      const onChange = vi.fn();
      render(<Input value="" onChange={onChange} error="Error" />);
      
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('should have aria-describedby linking to error message', () => {
      const onChange = vi.fn();
      render(
        <Input 
          value="" 
          onChange={onChange} 
          label="Email"
          error="Invalid email" 
        />
      );
      
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-describedby', 'Email-error');
    });

    it('should have aria-describedby linking to helper text', () => {
      const onChange = vi.fn();
      render(
        <Input 
          value="" 
          onChange={onChange} 
          label="Email"
          helperText="Enter your email" 
        />
      );
      
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-describedby', 'Email-helper');
    });
  });
});
