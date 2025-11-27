# Core Logic Improvements - Design Document

## Overview

This design document outlines the technical approach for improving Tracky's core business logic. The improvements address critical workflow gaps including first-time user onboarding, goal-bill propagation, recurring bill templates, transaction safety, and enhanced user experience features. The design maintains backward compatibility with existing data while introducing new data structures and workflows.

### Design Philosophy

1. **Data Integrity First**: All changes must preserve existing user data and prevent data loss
2. **Progressive Enhancement**: New features should enhance existing workflows without breaking them
3. **User-Centric**: Every change should make the user's financial management easier
4. **Backward Compatible**: Existing data structures should be migrated gracefully
5. **Fail-Safe**: Operations should have confirmations and undo capabilities

## Architecture

### System Components

```
┌─────────────────────────────────────────────────────────┐
│                     Application Layer                    │
├─────────────────────────────────────────────────────────┤
│  Onboarding Flow  │  Dashboard  │  Settings  │  Archive │
├─────────────────────────────────────────────────────────┤
│                    Business Logic Layer                  │
├─────────────────────────────────────────────────────────┤
│  Goal Manager  │  Bill Manager  │  Transaction Manager  │
│  Template Mgr  │  Undo Manager  │  Validation Service   │
├─────────────────────────────────────────────────────────┤
│                      Data Layer                          │
├─────────────────────────────────────────────────────────┤
│  Settings Store  │  Monthly Data Store  │  Archive Store│
└─────────────────────────────────────────────────────────┘
```

### Data Flow

1. **Onboarding Flow**: User Input → Validation → Settings Store → Month Initialization
2. **Month Creation**: Template Store → Bill Generator → Goal Processor → New Month Data
3. **Transaction Flow**: User Action → Validation → State Update → Transaction Log → Undo Stack
4. **Goal Completion**: Payment → Goal Update → Completion Check → Archive → Notification

## Components and Interfaces

### 1. Enhanced Data Models

#### GlobalSettings (Extended)

```typescript
interface GlobalSettings {
  defaultSalary: number;
  payday: number; // Day of month (1-31)
  totalSavings: number;
  goals: Goal[];
  archivedGoals: ArchivedGoal[];
  recurringBillTemplates: BillTemplate[];
  onboardingCompleted: boolean;
  quickAddAmounts: number[]; // Customizable quick-add buttons
}
```

#### BillTemplate

```typescript
interface BillTemplate {
  id: string;
  name: string;
  budget: number;
  isActive: boolean; // Can be paused
  createdDate: string;
  linkedGoalId?: string; // For goal-linked bills
}
```

#### ArchivedGoal

```typescript
interface ArchivedGoal {
  id: string;
  name: string;
  totalAmount: number;
  finalAmount: number;
  monthlyPayment: number;
  completedDate: string;
  transactionHistory: Transaction[];
}
```

#### MonthlyBillItem (Extended)

```typescript
interface MonthlyBillItem {
  id: string;
  name: string;
  budget: number;
  spent: number;
  isPaid: boolean;
  paidManually: boolean; // Track manual vs auto-paid
  linkedGoalId?: string;
  isRecurring: boolean;
  templateId?: string; // Link to template
  dueDate?: number; // Day of month (optional future feature)
}
```

#### Transaction (Extended)

```typescript
interface Transaction {
  id: string;
  date: string;
  type: 'expense' | 'bill' | 'savings' | 'goal' | 'extra-funds' | 'savings-to-goal';
  category: string;
  amount: number;
  note?: string;
  itemId: string;
  isLocked: boolean; // Locked after 60 days
  goalId?: string; // For savings-to-goal transactions
}
```

#### UndoAction

```typescript
interface UndoAction {
  id: string;
  timestamp: string;
  type: 'add-transaction' | 'delete-transaction' | 'update-bill' | 'add-goal' | 'delete-goal';
  description: string;
  revertData: any; // Data needed to undo the action
}
```

### 2. Onboarding Component

#### OnboardingWizard Component

```typescript
interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  component: React.ComponentType<StepProps>;
  isOptional: boolean;
  validation?: (data: any) => boolean;
}

interface OnboardingWizardProps {
  onComplete: (data: OnboardingData) => void;
}

interface OnboardingData {
  salary: number;
  payday: number;
  goals: Array<{name: string; totalAmount: number; monthlyPayment: number}>;
  recurringBills: Array<{name: string; budget: number}>;
}
```

**Steps:**
1. Welcome Screen (informational)
2. Salary Input (required)
3. Payday Selection (required)
4. Goals Setup (optional, can add multiple)
5. Recurring Bills Setup (optional, can add multiple)
6. Confirmation Summary

**UI Pattern:**
- Modal overlay with step indicator
- Progress bar showing completion
- Back/Next/Skip buttons
- Form validation on each step
- Summary review before completion

### 3. Bill Template Manager

```typescript
class BillTemplateManager {
  createTemplate(name: string, budget: number, linkedGoalId?: string): BillTemplate;
  updateTemplate(id: string, updates: Partial<BillTemplate>): void;
  deleteTemplate(id: string): void;
  pauseTemplate(id: string): void;
  resumeTemplate(id: string): void;
  getActiveTemplates(): BillTemplate[];
  generateBillsFromTemplates(monthKey: string): MonthlyBillItem[];
}
```

**Logic:**
- Templates are stored in GlobalSettings
- When a new month is created, active templates generate bills
- Goal-linked templates are automatically created when goals are added
- Deleting a template prompts whether to remove existing bills

### 4. Goal Manager

```typescript
class GoalManager {
  createGoal(name: string, totalAmount: number, monthlyPayment: number): Goal;
  updateGoalProgress(goalId: string, amount: number): void;
  checkGoalCompletion(goalId: string): boolean;
  archiveGoal(goalId: string): void;
  allocateSavingsToGoal(goalId: string, amount: number): void;
  getActiveGoals(): Goal[];
  getArchivedGoals(): ArchivedGoal[];
}
```

**Goal Completion Flow:**
1. Payment is made to goal-linked bill
2. Goal progress is updated
3. Check if currentAmount >= totalAmount
4. If complete:
   - Show celebration animation
   - Archive goal with completion date
   - Remove linked bill from current month
   - Mark template as inactive
   - Add to archived goals list

**Savings to Goal Allocation:**
1. User selects goal and amount
2. Validate amount <= totalSavings
3. Validate goal is not complete
4. Reduce totalSavings
5. Increase goal currentAmount
6. Create 'savings-to-goal' transaction
7. Update UI with animation

### 5. Transaction Manager with Undo

```typescript
class TransactionManager {
  private undoStack: UndoAction[] = [];
  private maxUndoActions = 10;

  addTransaction(transaction: Transaction): void;
  deleteTransaction(transactionId: string, skipConfirmation?: boolean): Promise<boolean>;
  undo(): boolean;
  canUndo(): boolean;
  lockOldTransactions(cutoffDate: Date): void;
  isTransactionLocked(transaction: Transaction): boolean;
}
```

**Undo Stack Logic:**
- Maintains last 10 actions
- Each action stores revert data
- Undo reverses the most recent action
- Undo stack is cleared on month navigation
- Undo is available via button or Ctrl+Z

**Transaction Locking:**
- Transactions older than 60 days are locked
- Locked transactions cannot be deleted
- Lock check runs on app load and daily
- Visual indicator for locked transactions

**Delete Confirmation:**
```typescript
interface DeleteConfirmationProps {
  transaction: Transaction;
  onConfirm: () => void;
  onCancel: () => void;
}
```

### 6. Month Navigation Controller

```typescript
class MonthNavigationController {
  getCurrentMonthKey(): string;
  canNavigateNext(): boolean; // Always false
  canNavigatePrevious(): boolean; // Always true
  navigatePrevious(): string;
  isCurrentMonth(monthKey: string): boolean;
  initializeMonth(monthKey: string): FinancialData;
}
```

**Navigation Rules:**
- Next button is always disabled when viewing current month
- Previous button is always enabled
- Visual indicator shows "Current Month" badge
- Historical months show "Past Month" badge
- Attempting to navigate forward shows tooltip: "Cannot view future months"

### 7. Bill Payment Manager

```typescript
class BillPaymentManager {
  addPayment(billId: string, amount: number, note?: string): void;
  payFully(billId: string): void;
  markAsPaid(billId: string, manual: boolean): void;
  checkAutoPaid(bill: MonthlyBillItem): boolean;
  calculateRemaining(bill: MonthlyBillItem): number;
}
```

**Auto-Paid Logic:**
```typescript
function checkAutoPaid(bill: MonthlyBillItem): boolean {
  return bill.spent >= bill.budget;
}
```

**Pay Fully Logic:**
```typescript
function payFully(billId: string): void {
  const bill = getBill(billId);
  const remaining = bill.budget - bill.spent;
  
  if (remaining <= 0) {
    showMessage("Bill is already fully paid!");
    return;
  }
  
  addPayment(billId, remaining, "Full payment");
  markAsPaid(billId, false);
}
```

**Overage Display:**
- Bills over budget show green/success colors for goal-linked bills
- Show "+$X.XX over budget" in positive tone
- Progress bar can exceed 100% visually
- Overage contributes to goal progress

## Data Models

### Migration Strategy

```typescript
interface DataMigration {
  version: number;
  migrate: (oldData: any) => any;
}

const migrations: DataMigration[] = [
  {
    version: 1,
    migrate: (data) => {
      // Add onboardingCompleted flag
      if (!data.settings.onboardingCompleted) {
        data.settings.onboardingCompleted = true; // Existing users skip onboarding
      }
      return data;
    }
  },
  {
    version: 2,
    migrate: (data) => {
      // Add payday to settings
      if (!data.settings.payday) {
        data.settings.payday = 1; // Default to 1st of month
      }
      return data;
    }
  },
  {
    version: 3,
    migrate: (data) => {
      // Add recurring bill templates
      if (!data.settings.recurringBillTemplates) {
        data.settings.recurringBillTemplates = [];
        // Convert existing bills to templates
        const currentMonth = getCurrentMonthData(data);
        currentMonth.monthlyBills.forEach(bill => {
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
      return data;
    }
  },
  {
    version: 4,
    migrate: (data) => {
      // Add archived goals
      if (!data.settings.archivedGoals) {
        data.settings.archivedGoals = [];
      }
      return data;
    }
  },
  {
    version: 5,
    migrate: (data) => {
      // Add isLocked to transactions
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - 60);
      
      Object.values(data.months).forEach((month: any) => {
        month.transactions.forEach((t: any) => {
          if (!('isLocked' in t)) {
            t.isLocked = new Date(t.date) < cutoffDate;
          }
        });
      });
      return data;
    }
  }
];
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Onboarding Completion Persistence

*For any* user who completes onboarding, the onboarding completion flag should remain true across all app sessions until manually reset

**Validates: Requirements 1.9, 16.1, 16.2**

### Property 2: Goal-Bill Consistency

*For any* active goal, when a new month is created, a corresponding bill with the goal's monthly payment as budget should exist in that month

**Validates: Requirements 2.1, 2.2, 2.3**

### Property 3: Recurring Bill Propagation

*For any* active recurring bill template, when a new month is created, a corresponding bill should exist in that month with the template's budget

**Validates: Requirements 3.3, 3.4**

### Property 4: Goal Completion Archival

*For any* goal where currentAmount >= totalAmount, the goal should be automatically archived and removed from the active goals list

**Validates: Requirements 4.1, 4.3, 4.4**

### Property 5: Auto-Paid Status

*For any* bill where spent >= budget, the isPaid flag should be automatically set to true

**Validates: Requirements 5.1**

### Property 6: Pay Fully Calculation

*For any* bill, when "Pay Fully" is triggered, the payment amount should equal (budget - spent) and the bill should be marked as paid

**Validates: Requirements 5.3, 17.3**

### Property 7: Transaction Deletion Confirmation

*For any* transaction deletion attempt, a confirmation dialog should be displayed before the deletion occurs

**Validates: Requirements 8.1, 8.2**

### Property 8: Undo Stack Bounds

*For any* sequence of actions, the undo stack should never exceed 10 actions

**Validates: Requirements 8.4**

### Property 9: Transaction Lock Enforcement

*For any* transaction older than 60 days, the isLocked flag should be true and deletion should be prevented

**Validates: Requirements 8.7, 8.8**

### Property 10: Future Month Prevention

*For any* navigation attempt, navigating to a month after the current month should be prevented

**Validates: Requirements 9.1, 9.2**

### Property 11: Savings Allocation Validity

*For any* savings-to-goal allocation, the amount should not exceed totalSavings and the goal should not be complete

**Validates: Requirements 7.3, 7.5**

### Property 12: Bill Overage Display

*For any* bill where spent > budget, the display should use positive/neutral colors, not error colors

**Validates: Requirements 10.1, 10.3, 10.4**

### Property 13: Month Initialization Completeness

*For any* newly created month, it should contain bills from all active recurring templates and all active goals

**Validates: Requirements 20.1, 20.2**

### Property 14: Data Validation Consistency

*For any* monetary input, the value should be non-negative

**Validates: Requirements 14.1**

### Property 15: Onboarding Data Persistence

*For any* completed onboarding session, all entered data (salary, payday, goals, bills) should be saved to settings and the first month

**Validates: Requirements 1.8**

## Error Handling

### Validation Errors

1. **Invalid Monetary Amount**
   - Display: "Please enter a valid positive amount"
   - Action: Prevent submission, highlight field

2. **Missing Required Field**
   - Display: "This field is required"
   - Action: Prevent submission, highlight field

3. **Goal Payment Exceeds Total**
   - Display: "Monthly payment cannot exceed total goal amount"
   - Action: Prevent submission, suggest adjustment

4. **Insufficient Savings**
   - Display: "Cannot allocate more than available savings ($X.XX)"
   - Action: Prevent allocation, show available amount

### System Errors

1. **Data Save Failure**
   - Display: "Failed to save data. Your changes may not be preserved."
   - Action: Retry automatically, show retry button

2. **Data Load Failure**
   - Display: "Failed to load data. Please refresh the page."
   - Action: Show error screen with refresh button

3. **Migration Failure**
   - Display: "Failed to update data format. Please contact support."
   - Action: Preserve old data, prevent app usage

### User Action Errors

1. **Delete Locked Transaction**
   - Display: "This transaction is older than 60 days and cannot be deleted"
   - Action: Show informational dialog, prevent deletion

2. **Navigate to Future Month**
   - Display: "Cannot view future months"
   - Action: Show tooltip, disable button

3. **Allocate to Completed Goal**
   - Display: "This goal is already complete"
   - Action: Prevent allocation, suggest viewing archived goals

## Testing Strategy

### Unit Testing

**Component Testing:**
- OnboardingWizard: Test each step, validation, navigation
- BillCard: Test payment actions, status display, overage handling
- GoalsSection: Test goal creation, progress updates, archival
- ConfirmationDialog: Test display, confirm/cancel actions
- UndoButton: Test undo action, disabled state

**Service Testing:**
- BillTemplateManager: Test CRUD operations, bill generation
- GoalManager: Test goal lifecycle, completion, archival
- TransactionManager: Test undo stack, locking, deletion
- MonthNavigationController: Test navigation rules, month initialization

**Specific Test Cases:**
- Onboarding completion sets flag correctly
- Goal-linked bills appear in new months
- Recurring bills propagate to new months
- Goals archive when complete
- Bills auto-mark as paid when spent >= budget
- Pay Fully calculates correct amount
- Transactions lock after 60 days
- Undo reverses last action
- Cannot navigate to future months
- Savings allocation reduces total savings

### Property-Based Testing

**Testing Framework:** fast-check (for TypeScript/JavaScript)

**Configuration:**
- Minimum 100 iterations per property test
- Use appropriate generators for each data type
- Tag each test with corresponding design property

**Property Test Implementation:**

1. **Onboarding Completion Persistence Test**
   - Generate random onboarding data
   - Complete onboarding
   - Verify flag is set and persists
   - **Feature: core-logic-improvements, Property 1: Onboarding Completion Persistence**

2. **Goal-Bill Consistency Test**
   - Generate random active goals
   - Create new month
   - Verify bills exist for all goals with correct budgets
   - **Feature: core-logic-improvements, Property 2: Goal-Bill Consistency**

3. **Recurring Bill Propagation Test**
   - Generate random recurring templates
   - Create new month
   - Verify bills exist for all active templates
   - **Feature: core-logic-improvements, Property 3: Recurring Bill Propagation**

4. **Goal Completion Archival Test**
   - Generate random goals
   - Set currentAmount >= totalAmount
   - Verify goal is archived and removed from active list
   - **Feature: core-logic-improvements, Property 4: Goal Completion Archival**

5. **Auto-Paid Status Test**
   - Generate random bills
   - Set spent >= budget
   - Verify isPaid is true
   - **Feature: core-logic-improvements, Property 5: Auto-Paid Status**

6. **Pay Fully Calculation Test**
   - Generate random bills with spent < budget
   - Trigger Pay Fully
   - Verify payment amount equals (budget - spent)
   - **Feature: core-logic-improvements, Property 6: Pay Fully Calculation**

7. **Transaction Deletion Confirmation Test**
   - Generate random transactions
   - Attempt deletion
   - Verify confirmation dialog appears
   - **Feature: core-logic-improvements, Property 7: Transaction Deletion Confirmation**

8. **Undo Stack Bounds Test**
   - Perform 20 random actions
   - Verify undo stack contains max 10 actions
   - **Feature: core-logic-improvements, Property 8: Undo Stack Bounds**

9. **Transaction Lock Enforcement Test**
   - Generate transactions with dates > 60 days ago
   - Verify isLocked is true
   - Attempt deletion and verify prevention
   - **Feature: core-logic-improvements, Property 9: Transaction Lock Enforcement**

10. **Future Month Prevention Test**
    - Attempt to navigate to future months
    - Verify navigation is prevented
    - **Feature: core-logic-improvements, Property 10: Future Month Prevention**

### Integration Testing

**User Flow Testing:**
- Complete onboarding flow from start to finish
- Create goal, navigate to next month, verify bill exists
- Make payments to goal-linked bill, verify goal progress
- Complete goal, verify archival and celebration
- Delete transaction, verify confirmation and undo
- Navigate months, verify current month restrictions

**Data Migration Testing:**
- Test each migration version
- Verify data integrity after migration
- Test rollback scenarios

**Cross-Component Testing:**
- Goal creation → Template creation → Bill generation
- Bill payment → Goal progress → Completion → Archival
- Transaction deletion → Undo → Redo
- Settings change → Month recalculation

## Implementation Phases

### Phase 1: Data Model Updates

1. Extend GlobalSettings with new fields
2. Create BillTemplate interface
3. Create ArchivedGoal interface
4. Extend Transaction with isLocked
5. Create UndoAction interface
6. Implement data migrations

### Phase 2: Core Services

1. Implement BillTemplateManager
2. Implement GoalManager with archival
3. Implement TransactionManager with undo
4. Implement MonthNavigationController
5. Implement BillPaymentManager

### Phase 3: Onboarding Flow

1. Create OnboardingWizard component
2. Create individual step components
3. Implement step validation
4. Implement data collection and save
5. Add onboarding completion tracking

### Phase 4: UI Enhancements

1. Add "Pay Fully" button to BillCard
2. Update bill overage display (remove red)
3. Add confirmation dialogs
4. Add undo button/shortcut
5. Disable future month navigation
6. Add locked transaction indicators

### Phase 5: Goal Features

1. Implement goal completion detection
2. Add celebration animation
3. Create archived goals view
4. Implement savings-to-goal allocation
5. Update goal progress displays

### Phase 6: Settings & Management

1. Create settings page
2. Add recurring bill template management
3. Add payday configuration
4. Add data export/import
5. Add onboarding reset option

### Phase 7: Polish & Testing

1. Add visual feedback for all actions
2. Implement toast notifications
3. Add loading states
4. Write comprehensive tests
5. Perform user acceptance testing

## Performance Considerations

### Data Loading

- Lazy load archived goals (only when viewed)
- Index transactions by month for faster filtering
- Cache recurring templates in memory
- Debounce auto-save operations

### Undo Stack

- Limit to 10 actions to prevent memory issues
- Clear stack on month navigation
- Store minimal revert data

### Month Initialization

- Generate bills asynchronously
- Show loading state during generation
- Cache templates for faster generation

### Transaction Locking

- Run lock check on app load only
- Use indexed date field for fast filtering
- Batch lock operations

## Accessibility Considerations

### Onboarding

- Keyboard navigation between steps
- Screen reader announcements for step changes
- Focus management on step transitions
- Clear error messages for validation

### Confirmation Dialogs

- Focus trap within dialog
- Escape key to cancel
- Clear confirm/cancel buttons
- Screen reader announcements

### Undo Feature

- Keyboard shortcut (Ctrl+Z)
- Visual undo button
- Screen reader announcement of undo action
- Clear feedback on undo success

### Navigation

- Disabled state clearly indicated
- Tooltip explains why future navigation is disabled
- Keyboard accessible navigation buttons

## Security Considerations

### Data Validation

- Sanitize all user inputs
- Validate monetary amounts server-side (if applicable)
- Prevent SQL injection in notes/names
- Limit string lengths

### Transaction Locking

- Enforce lock on both client and server
- Prevent tampering with lock status
- Log attempts to delete locked transactions

### Data Export

- Sanitize exported data
- Warn about sensitive information
- Encrypt exported files (optional)

## Browser Support

- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- Mobile browsers: iOS Safari 14+, Chrome Android 90+

## Success Metrics

### Quantitative Metrics

- Onboarding completion rate: > 90%
- Goal completion rate: Track over time
- Undo usage: Track frequency
- Transaction deletion confirmations: Track cancellation rate
- Recurring bill usage: Track adoption rate

### Qualitative Metrics

- User feedback on onboarding experience
- User satisfaction with goal tracking
- Clarity of bill payment status
- Ease of month navigation
- Overall app usability improvement
