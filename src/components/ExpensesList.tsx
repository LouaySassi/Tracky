import { useState } from 'react';
import { Plus, Trash2, ShoppingBag, Package } from 'lucide-react';
import { Expense } from '../types';
import { Button } from './Button';
import { Input } from './Input';
interface ExpensesListProps {
  expenses: Expense[];
  onAddExpense: (name: string, amount: number) => void;
  onRemoveExpense: (id: string) => void;
}
export function ExpensesList({
  expenses,
  onAddExpense,
  onRemoveExpense
}: ExpensesListProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const handleAdd = () => {
    const amount = parseFloat(expenseAmount);
    if (expenseName.trim() && amount > 0) {
      onAddExpense(expenseName.trim(), amount);
      setExpenseName('');
      setExpenseAmount('');
      setIsAdding(false);
    }
  };
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };
  return (
    <div className="bg-background-secondary border border-border rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-warning-bg rounded-lg">
            <ShoppingBag className="w-5 h-5 text-warning" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary">
            One-Time Expenses
          </h2>
        </div>
        <Button
          onClick={() => setIsAdding(!isAdding)}
          variant="ghost"
          size="sm"
          icon={<Plus className="w-4 h-4" />}
        >
          {isAdding ? 'Cancel' : 'Add'}
        </Button>
      </div>

      {/* Total Display */}
      <div className="mb-6 p-4 bg-background-tertiary border border-border rounded-lg">
        <div className="text-3xl font-bold text-text-primary mb-1">
          ${totalExpenses.toFixed(2)}
        </div>
        <div className="text-sm text-text-tertiary">Total Expenses This Month</div>
      </div>

      {/* Add Expense Form */}
      {isAdding && (
        <div className="mb-6 p-4 bg-background-tertiary border-2 border-brand-primary rounded-lg space-y-3 animate-slide-up">
          <Input
            type="text"
            value={expenseName}
            onChange={setExpenseName}
            placeholder="What did you buy? (e.g., Shoes)"
            label="Expense Name"
            fullWidth
            autoFocus
          />
          <Input
            type="number"
            value={expenseAmount}
            onChange={setExpenseAmount}
            placeholder="Amount"
            label="Amount"
            fullWidth
            min={0}
            step={0.01}
          />
          <div className="flex gap-2 pt-2">
            <Button onClick={handleAdd} size="md" fullWidth>
              Add Expense
            </Button>
            <Button
              onClick={() => {
                setIsAdding(false);
                setExpenseName('');
                setExpenseAmount('');
              }}
              variant="ghost"
              size="md"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Expenses List */}
      <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-thin">
        {expenses
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .map((expense) => (
            <div
              key={expense.id}
              className="
                flex items-center justify-between p-4
                bg-background-tertiary hover:bg-background-hover
                border border-border
                rounded-lg
                transition-all duration-200
                group
              "
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <span className="text-base font-medium text-text-primary">
                    {expense.name}
                  </span>
                  <span className="text-xs text-text-tertiary">
                    {formatDate(expense.date)}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-error">
                  -${expense.amount.toFixed(2)}
                </span>
                <button
                  onClick={() => onRemoveExpense(expense.id)}
                  className="
                    opacity-0 group-hover:opacity-100
                    p-1.5 hover:bg-error-bg
                    rounded-lg transition-all duration-200
                  "
                  aria-label="Remove expense"
                >
                  <Trash2 className="w-4 h-4 text-error" />
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Empty State */}
      {expenses.length === 0 && !isAdding && (
        <div className="text-center py-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-background-tertiary rounded-full mb-4">
            <Package className="w-8 h-8 text-text-tertiary" />
          </div>
          <p className="text-text-tertiary text-sm mb-2">
            No expenses yet
          </p>
          <p className="text-text-tertiary text-xs">
            Click "Add" to track one-time purchases
          </p>
        </div>
      )}
    </div>
  );
}