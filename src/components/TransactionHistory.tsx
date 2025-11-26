import { X, Receipt, TrendingDown, DollarSign, PiggyBank, Plus } from 'lucide-react';
import { Transaction } from '../types';
interface TransactionHistoryProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: Transaction[];
}
export function TransactionHistory({
  isOpen,
  onClose,
  transactions
}: TransactionHistoryProps) {
  if (!isOpen) return null;
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  const getTypeInfo = (type: string) => {
    switch (type) {
      case 'expense':
        return {
          color: 'text-error',
          bgColor: 'bg-error-bg',
          borderColor: 'border-error/30',
          label: 'Expense',
          icon: <TrendingDown className="w-3 h-3" />,
        };
      case 'bill':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning-bg',
          borderColor: 'border-warning/30',
          label: 'Bill Payment',
          icon: <Receipt className="w-3 h-3" />,
        };
      case 'savings':
        return {
          color: 'text-success',
          bgColor: 'bg-success-bg',
          borderColor: 'border-success/30',
          label: 'Savings',
          icon: <PiggyBank className="w-3 h-3" />,
        };
      case 'extra-funds':
        return {
          color: 'text-info',
          bgColor: 'bg-info-bg',
          borderColor: 'border-info/30',
          label: 'Extra Funds',
          icon: <Plus className="w-3 h-3" />,
        };
      default:
        return {
          color: 'text-text-tertiary',
          bgColor: 'bg-background-tertiary',
          borderColor: 'border-border',
          label: type,
          icon: <DollarSign className="w-3 h-3" />,
        };
    }
  };
  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-md animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative bg-background-secondary rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col border border-border-strong animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <Receipt className="w-6 h-6 text-brand-primary" />
            Transaction History
          </h2>
          <button
            onClick={onClose}
            className="
              p-2 hover:bg-background-hover
              rounded-lg transition-colors duration-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary
            "
            aria-label="Close"
          >
            <X className="w-5 h-5 text-text-tertiary" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 scrollbar-thin">
          {sortedTransactions.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-background-tertiary rounded-full mb-4">
                <Receipt className="w-8 h-8 text-text-tertiary" />
              </div>
              <p className="text-text-tertiary text-sm">
                No transactions yet
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedTransactions.map((transaction) => {
                const typeInfo = getTypeInfo(transaction.type);
                const isPositive = transaction.type === 'extra-funds';

                return (
                  <div
                    key={transaction.id}
                    className="
                      flex items-center justify-between p-4
                      bg-background-tertiary hover:bg-background-hover
                      border border-border
                      rounded-lg
                      transition-all duration-200
                    "
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-medium text-text-primary">
                          {transaction.category}
                        </span>
                        <span
                          className={`
                            flex items-center gap-1
                            text-xs uppercase font-medium
                            px-2 py-1 rounded-md
                            ${typeInfo.color} ${typeInfo.bgColor}
                            border ${typeInfo.borderColor}
                          `}
                        >
                          {typeInfo.icon}
                          {typeInfo.label}
                        </span>
                      </div>
                      {transaction.note && (
                        <p className="text-sm text-text-secondary mb-1">
                          {transaction.note}
                        </p>
                      )}
                      <p className="text-xs text-text-tertiary">
                        {formatDate(transaction.date)}
                      </p>
                    </div>
                    <div
                      className={`
                        text-lg font-bold
                        ${isPositive ? 'text-info' : typeInfo.color}
                      `}
                    >
                      {isPositive ? '+' : '-'}$
                      {transaction.amount.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}