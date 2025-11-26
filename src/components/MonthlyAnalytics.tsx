import { TrendingUp, TrendingDown, DollarSign, Receipt, ShoppingBag } from 'lucide-react';
import { FinancialData } from '../types';
interface MonthlyAnalyticsProps {
  currentMonthData: FinancialData;
  previousMonthData?: FinancialData;
}
export function MonthlyAnalytics({
  currentMonthData,
  previousMonthData
}: MonthlyAnalyticsProps) {
  const calculateTotals = (data: FinancialData) => {
    const totalBills = data.monthlyBills.reduce((sum, b) => sum + b.spent, 0);
    const totalExpenses = data.expenses.reduce((sum, e) => sum + e.amount, 0);
    const totalSpent = totalBills + totalExpenses;
    return {
      totalBills,
      totalExpenses,
      totalSpent
    };
  };
  const current = calculateTotals(currentMonthData);
  const previous = previousMonthData ? calculateTotals(previousMonthData) : null;
  const getChange = (currentVal: number, previousVal: number | null) => {
    if (!previousVal) return null;
    const change = (currentVal - previousVal) / previousVal * 100;
    return change;
  };
  const renderStat = (
    label: string,
    value: number,
    previousValue: number | null,
    icon: React.ReactNode,
    color: string
  ) => {
    const change = getChange(value, previousValue);
    const isIncrease = change !== null && change > 0;

    return (
      <div className="bg-background-tertiary border border-border rounded-lg p-4 hover:border-border-strong transition-all duration-200">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-text-tertiary font-medium">{label}</span>
          <div className={`p-2 ${color} rounded-lg`}>{icon}</div>
        </div>
        <div className="text-2xl font-bold text-text-primary mb-2">
          ${value.toFixed(2)}
        </div>
        {change !== null && (
          <div
            className={`flex items-center gap-1 text-xs font-medium ${
              isIncrease ? 'text-error' : 'text-success'
            }`}
          >
            {isIncrease ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{Math.abs(change).toFixed(1)}% vs last month</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-background-secondary border border-border rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
        <DollarSign className="w-5 h-5 text-brand-primary" />
        Monthly Overview
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {renderStat(
          'Total Spent',
          current.totalSpent,
          previous?.totalSpent || null,
          <DollarSign className="w-5 h-5 text-brand-primary" />,
          'bg-brand-primary/10'
        )}
        {renderStat(
          'Bills',
          current.totalBills,
          previous?.totalBills || null,
          <Receipt className="w-5 h-5 text-info" />,
          'bg-info-bg'
        )}
        {renderStat(
          'Expenses',
          current.totalExpenses,
          previous?.totalExpenses || null,
          <ShoppingBag className="w-5 h-5 text-warning" />,
          'bg-warning-bg'
        )}
      </div>
    </div>
  );
}