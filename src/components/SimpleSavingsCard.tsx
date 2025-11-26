import { useState } from 'react';
import { PiggyBank, Plus, Trash2, TrendingUp, Sparkles } from 'lucide-react';
import { Transaction } from '../types';
import { Button } from './Button';
import { Input } from './Input';
interface SimpleSavingsCardProps {
  totalSavings: number;
  allTransactions: Transaction[];
  onAddToSavings: (amount: number) => void;
  onDeleteTransaction: (transactionId: string) => void;
}
export function SimpleSavingsCard({
  totalSavings,
  allTransactions,
  onAddToSavings,
  onDeleteTransaction
}: SimpleSavingsCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [addAmount, setAddAmount] = useState('');
  const handleAdd = () => {
    const amount = parseFloat(addAmount);
    if (amount > 0) {
      onAddToSavings(amount);
      setAddAmount('');
      setIsAdding(false);
    }
  };
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };
  return (
    <div className="bg-background-secondary border border-border rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-success-bg rounded-lg">
            <PiggyBank className="w-5 h-5 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary">
            Personal Savings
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

      {/* Total Savings Display */}
      <div className="relative mb-6 p-6 bg-gradient-to-br from-success/10 via-transparent to-success/5 border border-success/20 rounded-lg overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10">
          <Sparkles className="w-32 h-32 text-success" />
        </div>
        <div className="relative">
          <div className="flex items-baseline gap-2 mb-2">
            <div className="text-5xl font-bold text-success">
              ${totalSavings.toFixed(2)}
            </div>
            <TrendingUp className="w-6 h-6 text-success mb-2" />
          </div>
          <div className="flex items-center gap-2 text-sm text-text-tertiary">
            <Sparkles className="w-4 h-4" />
            <span>Automatically saves leftover money on the 25th (payday)</span>
          </div>
        </div>
      </div>
      {/* Add to Savings Form */}
      {isAdding && (
        <div className="mb-6 p-4 bg-background-tertiary border-2 border-success rounded-lg space-y-3 animate-slide-up">
          <Input
            type="number"
            value={addAmount}
            onChange={setAddAmount}
            placeholder="Amount to add"
            label="Add to Savings"
            fullWidth
            autoFocus
            min={0}
            step={0.01}
          />
          <div className="flex gap-2 pt-2">
            <Button onClick={handleAdd} size="md" fullWidth>
              Add to Savings
            </Button>
            <Button
              onClick={() => {
                setIsAdding(false);
                setAddAmount('');
              }}
              variant="ghost"
              size="md"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
      {/* All-time History */}
      <div className="mt-6">
        <h3 className="text-sm font-bold text-text-primary mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-success" />
          All-Time History
        </h3>
        <div className="space-y-2 max-h-80 overflow-y-auto scrollbar-thin">
          {allTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="
                flex items-center justify-between p-3
                bg-background-tertiary hover:bg-background-hover
                border border-border
                rounded-lg
                transition-all duration-200
                group
              "
            >
              <div>
                <span className="text-sm text-text-secondary font-medium">
                  {formatDate(transaction.date)}
                </span>
                {transaction.note && (
                  <p className="text-xs text-text-tertiary mt-1">
                    {transaction.note}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-base font-bold text-success">
                  +${transaction.amount.toFixed(2)}
                </span>
                <button
                  onClick={() => onDeleteTransaction(transaction.id)}
                  className="
                    opacity-0 group-hover:opacity-100
                    p-1.5 hover:bg-error-bg
                    rounded-lg transition-all duration-200
                  "
                  aria-label="Remove savings transaction"
                >
                  <Trash2 className="w-4 h-4 text-error" />
                </button>
              </div>
            </div>
          ))}
        </div>
        {allTransactions.length === 0 && (
          <div className="text-center py-8 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-background-tertiary rounded-full mb-4">
              <PiggyBank className="w-8 h-8 text-text-tertiary" />
            </div>
            <p className="text-text-tertiary text-sm">
              No savings history yet
            </p>
          </div>
        )}
      </div>
    </div>
  );
}