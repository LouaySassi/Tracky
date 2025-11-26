import { Edit2, Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from './Button';

interface RemainingFundsProps {
  amount: number;
  salary: number;
  extraFunds: number;
  onUpdateSalary: () => void;
  onAddExtraFunds: () => void;
}

export function RemainingFunds({
  amount,
  salary,
  extraFunds,
  onUpdateSalary,
  onAddExtraFunds,
}: RemainingFundsProps) {
  const isNegative = amount < 0;
  const isLow = amount > 0 && amount < salary * 0.1;

  return (
    <div className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-transparent to-brand-secondary/10 pointer-events-none" />
      
      <div className="relative bg-background-secondary border border-border rounded-xl shadow-lg p-4 md:p-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={onUpdateSalary}
              className="
                flex items-center gap-2 px-4 py-2
                bg-background-tertiary hover:bg-background-hover
                border border-border hover:border-border-strong
                rounded-lg transition-all duration-200
                text-sm text-text-secondary hover:text-text-primary
                group
              "
            >
              <span className="font-medium">Monthly Salary: ${salary.toFixed(2)}</span>
              <Edit2 className="w-4 h-4 text-brand-primary group-hover:scale-110 transition-transform" />
            </button>
          </div>

          {extraFunds > 0 && (
            <div className="flex items-center gap-2 px-4 py-2 bg-info-bg border border-info/30 rounded-lg">
              <TrendingUp className="w-4 h-4 text-info" />
              <span className="text-sm font-medium text-info">
                +${extraFunds.toFixed(2)} extra funds
              </span>
            </div>
          )}
        </div>

        {/* Main Amount Display */}
        <div className="text-center mb-8">
          <h2 className="text-lg font-medium text-text-tertiary mb-4">
            Remaining This Period
          </h2>
          
          <div className="relative inline-block">
            {/* Amount */}
            <div
              className={`
                text-6xl md:text-7xl lg:text-8xl font-bold mb-2
                transition-all duration-300
                ${isNegative ? 'text-error' : isLow ? 'text-warning' : 'text-text-primary'}
              `}
            >
              ${Math.abs(amount).toFixed(2)}
            </div>

            {/* Status Indicator */}
            {isNegative && (
              <div className="flex items-center justify-center gap-2 text-error animate-fade-in">
                <TrendingDown className="w-5 h-5" />
                <span className="text-sm font-semibold">Over Budget</span>
              </div>
            )}
            {isLow && !isNegative && (
              <div className="flex items-center justify-center gap-2 text-warning animate-fade-in">
                <span className="text-sm font-semibold">Running Low</span>
              </div>
            )}
            {!isNegative && !isLow && (
              <div className="flex items-center justify-center gap-2 text-success animate-fade-in">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-semibold">On Track</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <Button
            onClick={onAddExtraFunds}
            variant="secondary"
            size="lg"
            icon={<Plus className="w-5 h-5" />}
          >
            Add Extra Funds
          </Button>
        </div>
      </div>
    </div>
  );
}