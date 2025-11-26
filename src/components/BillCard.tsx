import { useState } from 'react';
import { ChevronDown, ChevronUp, Trash2, Target } from 'lucide-react';
import { MonthlyBillItem, Transaction } from '../types';
import { EditableNumber } from './EditableNumber';
import { Input } from './Input';
import { Button } from './Button';
import { TransactionList } from './TransactionList';
import { ProgressBar } from './ProgressBar';
interface BillCardProps {
  bill: MonthlyBillItem;
  transactions: Transaction[];
  onUpdateBudget: (budget: number) => void;
  onAddPayment: (amount: number, note?: string) => void;
  onDeleteTransaction: (transactionId: string) => void;
  onRemove: () => void;
}
export function BillCard({
  bill,
  transactions,
  onUpdateBudget,
  onAddPayment,
  onDeleteTransaction,
  onRemove
}: BillCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const isOverBudget = bill.spent > bill.budget;
  const handleAdd = () => {
    const paymentAmount = parseFloat(amount);
    if (paymentAmount > 0) {
      onAddPayment(paymentAmount, note.trim() || undefined);
      setAmount('');
      setNote('');
      setIsAdding(false);
    }
  };
  const handleQuickAdd = (quickAmount: number) => {
    onAddPayment(quickAmount);
  };
  const handleCardClick = () => {
    if (!isAdding && !showHistory) {
      setIsAdding(true);
    }
  };
  return (
    <div className="relative group">
      <div
        className={`
          bg-background-secondary
          border rounded-lg
          shadow-md
          transition-all duration-200
          hover:shadow-lg hover:-translate-y-0.5
          ${isAdding ? 'border-brand-primary shadow-glow' : 'border-border hover:border-border-strong'}
        `.trim().replace(/\s+/g, ' ')}
      >
        <div
          onClick={handleCardClick}
          className={`p-6 cursor-pointer ${isAdding ? '' : 'hover:bg-background-hover/50'}`}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-text-primary">
                  {bill.name}
                </h3>
                {bill.linkedGoalId && (
                  <span className="flex items-center gap-1 text-xs bg-brand-primary/20 text-brand-primary px-2 py-1 rounded-md font-medium">
                    <Target className="w-3 h-3" />
                    Goal
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              className="
                p-1.5 opacity-0 group-hover:opacity-100
                hover:bg-error-bg rounded-lg
                transition-all duration-200
              "
              aria-label="Remove bill"
            >
              <Trash2 className="w-4 h-4 text-error" />
            </button>
          </div>

          {!isAdding ? (
            <>
              {/* Amount Display */}
              <div className="mb-4">
                <div className="flex items-baseline gap-2 mb-2">
                  <div
                    className={`
                      text-4xl font-bold transition-colors
                      ${isOverBudget ? 'text-error' : 'text-text-primary'}
                    `}
                  >
                    ${bill.spent.toFixed(2)}
                  </div>
                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-sm text-text-tertiary">of</span>
                    <EditableNumber
                      value={bill.budget}
                      onSave={onUpdateBudget}
                      className="text-lg text-text-tertiary hover:text-text-secondary"
                    />
                  </div>
                </div>

                {/* Status Text */}
                <div className="text-sm font-medium">
                  {isOverBudget ? (
                    <span className="text-error">
                      ${(bill.spent - bill.budget).toFixed(2)} over budget
                    </span>
                  ) : (
                    <span className="text-text-tertiary">
                      ${(bill.budget - bill.spent).toFixed(2)} remaining
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <ProgressBar
                  value={bill.spent}
                  max={bill.budget}
                  variant={isOverBudget ? 'error' : 'default'}
                  size="md"
                  showPercentage={false}
                  animated={true}
                />
              </div>

              {/* Quick Add Buttons */}
              <div className="grid grid-cols-4 gap-2">
                {[10, 20, 30, 50].map((quickAmount) => (
                  <button
                    key={quickAmount}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleQuickAdd(quickAmount);
                    }}
                    className="
                      px-3 py-2
                      bg-brand-primary/10 text-brand-primary
                      hover:bg-brand-primary hover:text-white
                      rounded-lg
                      transition-all duration-200
                      text-sm font-medium
                      active:scale-95
                    "
                  >
                    +${quickAmount}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
              <Input
                type="number"
                value={amount}
                onChange={setAmount}
                placeholder="Amount"
                label="Payment Amount"
                fullWidth
                autoFocus
                min={0}
                step={0.01}
              />
              <Input
                type="text"
                value={note}
                onChange={setNote}
                placeholder="Note (optional)"
                label="Note"
                fullWidth
              />
              <div className="flex gap-2">
                <Button onClick={handleAdd} size="md" fullWidth>
                  Add Payment
                </Button>
                <Button
                  onClick={() => {
                    setIsAdding(false);
                    setAmount('');
                    setNote('');
                  }}
                  variant="ghost"
                  size="md"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* History Toggle Button */}
          {transactions.length > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowHistory(!showHistory);
              }}
              className="
                w-full mt-4 px-4 py-2
                flex items-center justify-between
                bg-background-tertiary hover:bg-background-hover
                border border-border
                rounded-lg
                transition-all duration-200
              "
            >
              <span className="text-sm font-medium text-text-secondary">
                History ({transactions.length})
              </span>
              {showHistory ? (
                <ChevronUp className="w-4 h-4 text-text-tertiary" />
              ) : (
                <ChevronDown className="w-4 h-4 text-text-tertiary" />
              )}
            </button>
          )}
        </div>

        {/* Transaction History Overlay */}
        {showHistory && transactions.length > 0 && (
          <div
            className="
              absolute top-full left-0 right-0 mt-2
              bg-background-secondary
              border-2 border-border-strong
              rounded-xl shadow-xl
              z-50 max-h-96 overflow-y-auto
              scrollbar-thin
              animate-slide-up
            "
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-bold text-text-primary">
                  Transaction History
                </h4>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowHistory(false);
                  }}
                  className="text-xs text-text-tertiary hover:text-text-secondary transition-colors"
                >
                  Close
                </button>
              </div>
              <TransactionList
                transactions={transactions}
                onDelete={onDeleteTransaction}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}