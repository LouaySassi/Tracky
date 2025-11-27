import { GlobalSettings } from '../types';

export interface DataMigration {
  version: number;
  description: string;
  migrate: (data: any) => any;
}

/**
 * Current data version
 */
export const CURRENT_DATA_VERSION = 5;

/**
 * All data migrations in order
 */
export const migrations: DataMigration[] = [
  {
    version: 1,
    description: 'Add onboardingCompleted flag',
    migrate: (data) => {
      if (!data.settings) {
        data.settings = {};
      }
      
      // Existing users skip onboarding
      if (data.settings.onboardingCompleted === undefined) {
        data.settings.onboardingCompleted = true;
      }
      
      if (data.settings.dataVersion === undefined) {
        data.settings.dataVersion = 1;
      }
      
      return data;
    }
  },
  {
    version: 2,
    description: 'Add payday to settings',
    migrate: (data) => {
      if (!data.settings.payday) {
        // Default to 1st of month
        data.settings.payday = 1;
      }
      
      data.settings.dataVersion = 2;
      return data;
    }
  },
  {
    version: 3,
    description: 'Add recurring bill templates',
    migrate: (data) => {
      if (!data.settings.recurringBillTemplates) {
        data.settings.recurringBillTemplates = [];
        
        // Convert existing non-goal bills to templates
        if (data.months) {
          const monthKeys = Object.keys(data.months);
          if (monthKeys.length > 0) {
            const currentMonth = data.months[monthKeys[0]];
            if (currentMonth && currentMonth.monthlyBills) {
              currentMonth.monthlyBills.forEach((bill: any) => {
                // Only create templates for non-goal-linked bills
                if (!bill.linkedGoalId) {
                  data.settings.recurringBillTemplates.push({
                    id: `template-${bill.id}`,
                    name: bill.name,
                    budget: bill.budget,
                    isActive: true,
                    createdDate: new Date().toISOString()
                  });
                }
              });
            }
          }
        }
      }
      
      // Add new fields to existing bills
      if (data.months) {
        Object.values(data.months).forEach((month: any) => {
          if (month.monthlyBills) {
            month.monthlyBills.forEach((bill: any) => {
              if (bill.paidManually === undefined) {
                bill.paidManually = false;
              }
              if (bill.isRecurring === undefined) {
                bill.isRecurring = !bill.linkedGoalId;
              }
            });
          }
        });
      }
      
      data.settings.dataVersion = 3;
      return data;
    }
  },
  {
    version: 4,
    description: 'Add archived goals',
    migrate: (data) => {
      if (!data.settings.archivedGoals) {
        data.settings.archivedGoals = [];
      }
      
      data.settings.dataVersion = 4;
      return data;
    }
  },
  {
    version: 5,
    description: 'Add transaction locking and quick-add amounts',
    migrate: (data) => {
      // Add quick-add amounts
      if (!data.settings.quickAddAmounts) {
        data.settings.quickAddAmounts = [10, 20, 30, 50];
      }
      
      // Add isLocked to transactions
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - 60);
      
      if (data.months) {
        Object.values(data.months).forEach((month: any) => {
          if (month.transactions) {
            month.transactions.forEach((t: any) => {
              if (t.isLocked === undefined) {
                t.isLocked = new Date(t.date) < cutoffDate;
              }
            });
          }
        });
      }
      
      data.settings.dataVersion = 5;
      return data;
    }
  }
];

/**
 * Run all necessary migrations on data
 */
export function migrateData(data: any): any {
  if (!data) {
    return data;
  }
  
  const currentVersion = data.settings?.dataVersion || 0;
  
  if (currentVersion >= CURRENT_DATA_VERSION) {
    return data;
  }
  
  console.log(`Migrating data from version ${currentVersion} to ${CURRENT_DATA_VERSION}`);
  
  let migratedData = { ...data };
  
  // Run all migrations that haven't been applied yet
  for (const migration of migrations) {
    if (migration.version > currentVersion) {
      console.log(`Running migration ${migration.version}: ${migration.description}`);
      try {
        migratedData = migration.migrate(migratedData);
      } catch (error) {
        console.error(`Migration ${migration.version} failed:`, error);
        throw new Error(`Data migration failed at version ${migration.version}`);
      }
    }
  }
  
  return migratedData;
}

/**
 * Initialize default settings for new users
 */
export function getDefaultSettings(): GlobalSettings {
  return {
    defaultSalary: 0,
    payday: 1,
    totalSavings: 0,
    goals: [],
    archivedGoals: [],
    recurringBillTemplates: [],
    onboardingCompleted: false,
    quickAddAmounts: [10, 20, 30, 50],
    dataVersion: CURRENT_DATA_VERSION
  };
}

/**
 * Lock old transactions (older than 60 days)
 */
export function lockOldTransactions(data: any): any {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - 60);
  
  if (data.months) {
    Object.values(data.months).forEach((month: any) => {
      if (month.transactions) {
        month.transactions.forEach((t: any) => {
          if (new Date(t.date) < cutoffDate) {
            t.isLocked = true;
          }
        });
      }
    });
  }
  
  return data;
}
