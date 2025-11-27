export interface MonthlyBillItem {
  id: string;
  name: string;
  budget: number;
  spent: number;
  isPaid: boolean;
  paidManually: boolean; // Track manual vs auto-paid
  linkedGoalId?: string;
  isRecurring: boolean;
  templateId?: string; // Link to template
  pinned?: boolean;
  dueDate?: number; // Day of month (optional future feature)
}

export interface BillTemplate {
  id: string;
  name: string;
  budget: number;
  isActive: boolean; // Can be paused
  createdDate: string;
  linkedGoalId?: string; // For goal-linked bills
}

export interface Goal {
  id: string;
  name: string;
  totalAmount: number;
  currentAmount: number;
  monthlyPayment: number;
}

export interface ArchivedGoal {
  id: string;
  name: string;
  totalAmount: number;
  finalAmount: number;
  monthlyPayment: number;
  completedDate: string;
  transactionHistory: Transaction[];
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  date: string;
}

export interface Transaction {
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

export interface UndoAction {
  id: string;
  timestamp: string;
  type: 'add-transaction' | 'delete-transaction' | 'update-bill' | 'add-goal' | 'delete-goal' | 'add-expense' | 'delete-expense';
  description: string;
  revertData: any; // Data needed to undo the action
}

export interface FinancialData {
  monthlySalary: number | null;
  extraFunds: number;
  monthlyBills: MonthlyBillItem[];
  expenses: Expense[];
  transactions: Transaction[];
  lastPayday?: string;
  lastPaydayConfirmed?: string; // Only set when user confirms payday
}

export interface GlobalSettings {
  defaultSalary: number;
  payday: number; // Day of month (1-31)
  totalSavings: number; // Global savings across all periods
  goals: Goal[]; // Global goals across all periods
  archivedGoals: ArchivedGoal[];
  recurringBillTemplates: BillTemplate[];
  onboardingCompleted: boolean;
  quickAddAmounts: number[]; // Customizable quick-add buttons
  dataVersion: number; // For migration tracking
}

export interface OnboardingData {
  salary: number;
  payday: number;
  goals: Array<{name: string; totalAmount: number; monthlyPayment: number}>;
  recurringBills: Array<{name: string; budget: number}>;
}