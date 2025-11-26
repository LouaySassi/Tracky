import { useState } from 'react';
import { Plus, Trash2, Target, Trophy, Zap } from 'lucide-react';
import { Goal } from '../types';
import { EditableNumber } from './EditableNumber';
import { Button } from './Button';
import { Input } from './Input';
import { ProgressBar } from './ProgressBar';
interface GoalsSectionProps {
  goals: Goal[];
  onAddGoal: (name: string, totalAmount: number, monthlyPayment: number) => void;
  onRemoveGoal: (id: string) => void;
  onUpdateMonthlyPayment: (id: string, payment: number) => void;
}
export function GoalsSection({
  goals,
  onAddGoal,
  onRemoveGoal,
  onUpdateMonthlyPayment
}: GoalsSectionProps) {
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [newGoalName, setNewGoalName] = useState('');
  const [newGoalTotal, setNewGoalTotal] = useState('');
  const [newGoalMonthly, setNewGoalMonthly] = useState('');
  const handleAddGoal = () => {
    const total = parseFloat(newGoalTotal);
    const monthly = parseFloat(newGoalMonthly);
    if (newGoalName.trim() && total > 0 && monthly > 0) {
      onAddGoal(newGoalName.trim(), total, monthly);
      setNewGoalName('');
      setNewGoalTotal('');
      setNewGoalMonthly('');
      setIsAddingGoal(false);
    }
  };
  return (
    <div className="bg-background-secondary border border-border rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-primary/10 rounded-lg">
            <Target className="w-5 h-5 text-brand-primary" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary">Goals</h2>
        </div>
        <Button
          onClick={() => setIsAddingGoal(!isAddingGoal)}
          variant="ghost"
          size="sm"
          icon={<Plus className="w-4 h-4" />}
        >
          {isAddingGoal ? 'Cancel' : 'Add'}
        </Button>
      </div>

      {/* Add Goal Form */}
      {isAddingGoal && (
        <div className="mb-6 p-4 bg-background-tertiary border-2 border-brand-primary rounded-lg space-y-3 animate-slide-up">
          <Input
            type="text"
            value={newGoalName}
            onChange={setNewGoalName}
            placeholder="Goal name (e.g., Car Payment)"
            label="Goal Name"
            fullWidth
            autoFocus
          />
          <Input
            type="number"
            value={newGoalTotal}
            onChange={setNewGoalTotal}
            placeholder="Total amount"
            label="Total Amount"
            fullWidth
            min={0}
            step={0.01}
          />
          <Input
            type="number"
            value={newGoalMonthly}
            onChange={setNewGoalMonthly}
            placeholder="Monthly payment"
            label="Monthly Payment"
            fullWidth
            min={0}
            step={0.01}
          />
          <div className="flex gap-2 pt-2">
            <Button onClick={handleAddGoal} size="md" fullWidth>
              Add Goal
            </Button>
            <Button
              onClick={() => {
                setIsAddingGoal(false);
                setNewGoalName('');
                setNewGoalTotal('');
                setNewGoalMonthly('');
              }}
              variant="ghost"
              size="md"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Goals List */}
      <div className="space-y-4">
        {goals.map((goal) => {
          const remaining = goal.totalAmount - goal.currentAmount;
          const isComplete = goal.currentAmount >= goal.totalAmount;

          return (
            <div
              key={goal.id}
              className={`
                p-5 border-2 rounded-lg
                transition-all duration-200
                group
                ${
                  isComplete
                    ? 'border-success bg-success-bg'
                    : 'border-border hover:border-brand-primary bg-background-tertiary'
                }
              `}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-text-primary">
                      {goal.name}
                    </h3>
                    {isComplete && (
                      <Trophy className="w-5 h-5 text-success animate-bounce" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-tertiary">
                    <Zap className="w-4 h-4" />
                    <span>Monthly Payment:</span>
                    <EditableNumber
                      value={goal.monthlyPayment}
                      onSave={(value) => onUpdateMonthlyPayment(goal.id, value)}
                      className="text-sm font-medium text-brand-primary hover:text-brand-secondary"
                    />
                  </div>
                </div>
                <button
                  onClick={() => onRemoveGoal(goal.id)}
                  className="
                    opacity-0 group-hover:opacity-100
                    p-1.5 hover:bg-error-bg
                    rounded-lg transition-all duration-200
                  "
                  aria-label="Remove goal"
                >
                  <Trash2 className="w-4 h-4 text-error" />
                </button>
              </div>

              {/* Progress */}
              <div className="mb-3">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-text-primary">
                    ${goal.currentAmount.toFixed(2)}
                  </span>
                  <span className="text-sm text-text-tertiary">
                    of ${goal.totalAmount.toFixed(2)}
                  </span>
                </div>

                <ProgressBar
                  value={goal.currentAmount}
                  max={goal.totalAmount}
                  variant={isComplete ? 'success' : 'default'}
                  size="lg"
                  showPercentage={true}
                  animated={true}
                />

                <div className="text-sm mt-2">
                  {isComplete ? (
                    <div className="flex items-center gap-2 text-success font-medium">
                      <Trophy className="w-4 h-4" />
                      <span>Goal Complete! 🎉</span>
                    </div>
                  ) : (
                    <span className="text-text-tertiary">
                      ${remaining.toFixed(2)} remaining
                    </span>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="flex items-start gap-2 text-xs text-text-tertiary bg-background-secondary p-3 rounded-lg border border-border">
                <Zap className="w-3 h-3 mt-0.5 flex-shrink-0" />
                <span>Progress updates automatically from monthly bill payments</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {goals.length === 0 && !isAddingGoal && (
        <div className="text-center py-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-background-tertiary rounded-full mb-4">
            <Target className="w-8 h-8 text-text-tertiary" />
          </div>
          <p className="text-text-tertiary text-sm mb-2">
            No goals added yet
          </p>
          <p className="text-text-tertiary text-xs">
            Goals automatically create monthly bill items
          </p>
        </div>
      )}
    </div>
  );
}