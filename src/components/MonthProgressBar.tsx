import { Calendar, TrendingUp } from 'lucide-react';

export function MonthProgressBar() {
  const now = new Date();
  const currentDay = now.getDate();
  const payday = 25;
  
  // Calculate progress (1st to 25th)
  const progress = Math.min((currentDay / payday) * 100, 100);
  
  // Format date
  const formattedDate = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  
  // Days until payday
  const daysUntilPayday =
    currentDay <= payday
      ? payday - currentDay
      : payday +
        (new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() -
          currentDay);

  return (
    <div className="bg-background-secondary border border-border rounded-lg shadow-md p-6 mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-primary/10 rounded-lg">
            <Calendar className="w-5 h-5 text-brand-primary" />
          </div>
          <div>
            <p className="text-sm text-text-tertiary">Today</p>
            <p className="text-lg font-bold text-text-primary">
              {formattedDate}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-success-bg border border-success/30 rounded-lg">
          <TrendingUp className="w-5 h-5 text-success" />
          <div className="text-right">
            <p className="text-sm text-text-tertiary">Days until payday</p>
            <p className="text-2xl font-bold text-success">{daysUntilPayday}</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="w-full bg-background-tertiary rounded-full h-3 overflow-hidden">
          <div
            className="gradient-brand h-3 rounded-full transition-all duration-500 animate-shimmer"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-3 text-xs text-text-tertiary">
          <span>1st</span>
          <span className="text-brand-primary font-semibold">
            Day {currentDay}
          </span>
          <span>25th (Payday)</span>
        </div>
      </div>
    </div>
  );
}