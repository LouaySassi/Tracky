import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { migrateData, getDefaultSettings } from '../../utils/migrations';
import { GlobalSettings, OnboardingData } from '../../types';

/**
 * Property Test: Onboarding Completion Persistence
 * Feature: core-logic-improvements, Property 1: Onboarding Completion Persistence
 * 
 * For any user who completes onboarding, the onboarding completion flag
 * should remain true across all app sessions until manually reset
 * 
 * Validates: Requirements 1.9, 16.1, 16.2
 */
describe('Property 1: Onboarding Completion Persistence', () => {
  it('should persist onboarding completion flag after completion', () => {
    fc.assert(
      fc.property(
        fc.record({
          salary: fc.integer({ min: 1000, max: 10000 }),
          payday: fc.integer({ min: 1, max: 31 }),
          goals: fc.array(
            fc.record({
              name: fc.string({ minLength: 1, maxLength: 50 }),
              totalAmount: fc.integer({ min: 100, max: 50000 }),
              monthlyPayment: fc.integer({ min: 10, max: 5000 })
            }),
            { maxLength: 5 }
          ),
          recurringBills: fc.array(
            fc.record({
              name: fc.string({ minLength: 1, maxLength: 50 }),
              budget: fc.integer({ min: 10, max: 5000 })
            }),
            { maxLength: 10 }
          )
        }),
        (onboardingData: OnboardingData) => {
          // Simulate completing onboarding
          const settings: GlobalSettings = {
            ...getDefaultSettings(),
            defaultSalary: onboardingData.salary,
            payday: onboardingData.payday,
            onboardingCompleted: true
          };
          
          // Simulate saving and reloading (like app restart)
          const savedData = { settings };
          const reloadedData = migrateData(savedData);
          
          // The flag should still be true
          return reloadedData.settings.onboardingCompleted === true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should not show onboarding for users who have completed it', () => {
    const settings: GlobalSettings = {
      ...getDefaultSettings(),
      onboardingCompleted: true
    };
    
    // Simulate multiple app sessions
    for (let i = 0; i < 10; i++) {
      const data = migrateData({ settings });
      expect(data.settings.onboardingCompleted).toBe(true);
    }
  });

  it('should show onboarding for new users', () => {
    const settings: GlobalSettings = getDefaultSettings();
    
    expect(settings.onboardingCompleted).toBe(false);
  });

  it('should preserve onboarding flag through migrations', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        (completionStatus: boolean) => {
          const settings: GlobalSettings = {
            ...getDefaultSettings(),
            onboardingCompleted: completionStatus,
            dataVersion: 0 // Old version to trigger migrations
          };
          
          const migratedData = migrateData({ settings });
          
          // The flag should be preserved through migrations
          return migratedData.settings.onboardingCompleted === completionStatus;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should default existing users to onboarding completed', () => {
    // Simulate old data without onboarding flag
    const oldData = {
      settings: {
        defaultSalary: 2000,
        totalSavings: 1000,
        goals: []
      }
    };
    
    const migratedData = migrateData(oldData);
    
    // Existing users should skip onboarding
    expect(migratedData.settings.onboardingCompleted).toBe(true);
  });
});
