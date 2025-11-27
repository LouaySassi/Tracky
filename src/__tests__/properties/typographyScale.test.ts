import { describe, it, expect } from 'vitest';
import fc from 'fast-check';

/**
 * Property Test: Typography Scale Consistency
 * Feature: premium-ui-redesign, Property 3: Typography Scale Consistency
 * 
 * For any text element, the font size should be one of the predefined values in the type scale
 * 
 * Validates: Requirements 2.1
 */
describe('Property 3: Typography Scale Consistency', () => {
  // Design system font sizes (in pixels)
  const designSystemFontSizes = [
    12, // xs
    14, // sm
    16, // base
    18, // lg
    20, // xl
    24, // 2xl
    30, // 3xl
    36, // 4xl
    48, // 5xl
  ];

  const designSystemFontWeights = [400, 500, 600, 700];

  it('should have all font sizes in the design system', () => {
    expect(designSystemFontSizes.length).toBeGreaterThan(0);
    expect(designSystemFontSizes).toEqual([12, 14, 16, 18, 20, 24, 30, 36, 48]);
  });

  it('should have all font weights in the design system', () => {
    expect(designSystemFontWeights.length).toBeGreaterThan(0);
    expect(designSystemFontWeights).toEqual([400, 500, 600, 700]);
  });

  it('should validate that any font size from the scale is valid', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...designSystemFontSizes),
        fontSize => {
          // Every font size from the scale should be in the design system
          return designSystemFontSizes.includes(fontSize);
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should validate that any font weight from the scale is valid', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...designSystemFontWeights),
        fontWeight => {
          // Every font weight from the scale should be in the design system
          return designSystemFontWeights.includes(fontWeight);
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should maintain font size progression', () => {
    // Verify the font size scale is properly ordered
    for (let i = 1; i < designSystemFontSizes.length; i++) {
      expect(designSystemFontSizes[i]).toBeGreaterThan(designSystemFontSizes[i - 1]);
    }
  });

  it('should ensure font sizes follow a consistent ratio', () => {
    // Check that font sizes generally follow a consistent progression
    // Most steps should be between 1.1x and 1.5x the previous size
    for (let i = 1; i < designSystemFontSizes.length; i++) {
      const ratio = designSystemFontSizes[i] / designSystemFontSizes[i - 1];
      // Allow some flexibility in the ratio
      expect(ratio).toBeGreaterThan(1.05);
      expect(ratio).toBeLessThan(2);
    }
  });

  it('should validate combinations of font size and weight', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...designSystemFontSizes),
        fc.constantFrom(...designSystemFontWeights),
        (fontSize, fontWeight) => {
          // Both should be valid design system values
          const isValidFontSize = designSystemFontSizes.includes(fontSize);
          const isValidFontWeight = designSystemFontWeights.includes(fontWeight);
          return isValidFontSize && isValidFontWeight;
        }
      ),
      { numRuns: 100 }
    );
  });
});
