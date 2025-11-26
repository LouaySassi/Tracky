import React, { useMemo, useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUpIcon, TrendingDownIcon, DollarSignIcon, CalendarIcon, PiggyBankIcon, AlertCircleIcon } from 'lucide-react';
import { FinancialData, GlobalSettings } from '../types';
import { MonthlyAnalytics } from '../components/MonthlyAnalytics';
interface MonthlyDataStore {
  [monthKey: string]: FinancialData;
}
interface AnalyticsProps {
  allMonthsData: MonthlyDataStore;
  settings: GlobalSettings;
}
const COLORS = ['#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#EC4899', '#14B8A6'];
export function Analytics({
  allMonthsData,
  settings
}: AnalyticsProps) {
  const [timeRange, setTimeRange] = useState<'3' | '6' | '12' | 'all'>('6');
  const monthKeys = useMemo(() => {
    return Object.keys(allMonthsData).sort();
  }, [allMonthsData]);
  const filteredMonthKeys = useMemo(() => {
    if (timeRange === 'all') return monthKeys;
    const count = parseInt(timeRange);
    return monthKeys.slice(-count);
  }, [monthKeys, timeRange]);
  // Spending Trends Over Time
  const spendingTrends = useMemo(() => {
    return filteredMonthKeys.map(key => {
      const data = allMonthsData[key];
      const totalBills = data.monthlyBills.reduce((sum, b) => sum + b.spent, 0);
      const totalExpenses = data.expenses.reduce((sum, e) => sum + e.amount, 0);
      const totalSavings = data.transactions.filter(t => t.type === 'savings').reduce((sum, t) => sum + t.amount, 0);
      const [year, month] = key.split('-');
      const date = new Date(parseInt(year), parseInt(month) - 1);
      const monthName = date.toLocaleDateString('en-US', {
        month: 'short'
      });
      return {
        month: monthName,
        bills: totalBills,
        expenses: totalExpenses,
        savings: totalSavings,
        total: totalBills + totalExpenses
      };
    });
  }, [filteredMonthKeys, allMonthsData]);
  // Category Breakdown
  const categoryBreakdown = useMemo(() => {
    const categories: {
      [key: string]: number;
    } = {};
    filteredMonthKeys.forEach(key => {
      const data = allMonthsData[key];
      data.monthlyBills.forEach(bill => {
        categories[bill.name] = (categories[bill.name] || 0) + bill.spent;
      });
      data.expenses.forEach(expense => {
        categories[expense.name] = (categories[expense.name] || 0) + expense.amount;
      });
    });
    return Object.entries(categories).map(([name, value]) => ({
      name,
      value
    })).sort((a, b) => b.value - a.value).slice(0, 6);
  }, [filteredMonthKeys, allMonthsData]);
  // Key Metrics
  const metrics = useMemo(() => {
    const latestKey = filteredMonthKeys[filteredMonthKeys.length - 1];
    const previousKey = filteredMonthKeys[filteredMonthKeys.length - 2];
    if (!latestKey) {
      return {
        avgMonthlySpending: 0,
        totalSavings: 0,
        savingsRate: 0,
        budgetAdherence: 0,
        latestSpending: 0,
        previousSpending: 0
      };
    }
    const latestData = allMonthsData[latestKey];
    const totalSpending = filteredMonthKeys.reduce((sum, key) => {
      const data = allMonthsData[key];
      const bills = data.monthlyBills.reduce((s, b) => s + b.spent, 0);
      const expenses = data.expenses.reduce((s, e) => s + e.amount, 0);
      return sum + bills + expenses;
    }, 0);
    const avgMonthlySpending = totalSpending / filteredMonthKeys.length;
    const totalSavings = settings.totalSavings;
    const latestBills = latestData.monthlyBills.reduce((s, b) => s + b.spent, 0);
    const latestExpenses = latestData.expenses.reduce((s, e) => s + e.amount, 0);
    const latestSpending = latestBills + latestExpenses;
    const latestIncome = latestData.monthlySalary || settings.defaultSalary;
    const savingsRate = latestIncome > 0 ? (latestIncome - latestSpending) / latestIncome * 100 : 0;
    const budgetTotal = latestData.monthlyBills.reduce((s, b) => s + b.budget, 0);
    const spentTotal = latestData.monthlyBills.reduce((s, b) => s + b.spent, 0);
    const budgetAdherence = budgetTotal > 0 ? (budgetTotal - spentTotal) / budgetTotal * 100 : 0;
    let previousSpending = 0;
    if (previousKey) {
      const prevData = allMonthsData[previousKey];
      const prevBills = prevData.monthlyBills.reduce((s, b) => s + b.spent, 0);
      const prevExpenses = prevData.expenses.reduce((s, e) => s + e.amount, 0);
      previousSpending = prevBills + prevExpenses;
    }
    return {
      avgMonthlySpending,
      totalSavings,
      savingsRate,
      budgetAdherence,
      latestSpending,
      previousSpending
    };
  }, [filteredMonthKeys, allMonthsData, settings]);
  const spendingChange = metrics.previousSpending > 0 ? (metrics.latestSpending - metrics.previousSpending) / metrics.previousSpending * 100 : 0;
  // Top Spending Categories
  const topCategories = useMemo(() => {
    return categoryBreakdown.slice(0, 5);
  }, [categoryBreakdown]);
  // Insights
  const insights = useMemo(() => {
    const tips: Array<{
      type: 'success' | 'warning' | 'info';
      message: string;
    }> = [];
    if (metrics.savingsRate > 20) {
      tips.push({
        type: 'success',
        message: `Great job! You're saving ${metrics.savingsRate.toFixed(1)}% of your income.`
      });
    } else if (metrics.savingsRate < 10) {
      tips.push({
        type: 'warning',
        message: `Your savings rate is ${metrics.savingsRate.toFixed(1)}%. Try to increase it to at least 20%.`
      });
    }
    if (metrics.budgetAdherence < 0) {
      tips.push({
        type: 'warning',
        message: `You're over budget by ${Math.abs(metrics.budgetAdherence).toFixed(1)}%. Review your spending habits.`
      });
    } else if (metrics.budgetAdherence > 20) {
      tips.push({
        type: 'success',
        message: `You're ${metrics.budgetAdherence.toFixed(1)}% under budget! Consider saving the difference.`
      });
    }
    if (spendingChange > 10) {
      tips.push({
        type: 'warning',
        message: `Your spending increased by ${spendingChange.toFixed(1)}% this month.`
      });
    } else if (spendingChange < -10) {
      tips.push({
        type: 'success',
        message: `Excellent! You reduced spending by ${Math.abs(spendingChange).toFixed(1)}% this month.`
      });
    }
    if (topCategories.length > 0) {
      tips.push({
        type: 'info',
        message: `Your top expense is "${topCategories[0].name}" at $${topCategories[0].value.toFixed(2)}.`
      });
    }
    return tips;
  }, [metrics, spendingChange, topCategories]);
  // Get current and previous month data for overview
  const currentMonthKey = monthKeys[monthKeys.length - 1];
  const previousMonthKey = monthKeys[monthKeys.length - 2];
  const currentMonthData = currentMonthKey ? allMonthsData[currentMonthKey] : null;
  const previousMonthData = previousMonthKey ? allMonthsData[previousMonthKey] : null;

  return <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-text-primary">
          Financial Analytics
        </h1>
        <div className="flex gap-2">
          {(['3', '6', '12', 'all'] as const).map(range => <button key={range} onClick={() => setTimeRange(range)} className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${timeRange === range ? 'bg-brand-primary text-white shadow-md' : 'bg-background-secondary text-text-secondary hover:bg-background-hover border border-border'}`}>
              {range === 'all' ? 'All Time' : `${range} Months`}
            </button>)}
        </div>
      </div>

      {/* Monthly Overview */}
      {currentMonthData && (
        <MonthlyAnalytics
          currentMonthData={currentMonthData}
          previousMonthData={previousMonthData || undefined}
        />
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-background-secondary border border-border rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-tertiary">
              Avg Monthly Spending
            </span>
            <DollarSignIcon className="w-5 h-5 text-brand-primary" />
          </div>
          <div className="text-3xl font-bold text-text-primary">
            ${metrics.avgMonthlySpending.toFixed(2)}
          </div>
        </div>
        <div className="bg-background-secondary border border-border rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-tertiary">Total Savings</span>
            <PiggyBankIcon className="w-5 h-5 text-success" />
          </div>
          <div className="text-3xl font-bold text-text-primary">
            ${metrics.totalSavings.toFixed(2)}
          </div>
        </div>
        <div className="bg-background-secondary border border-border rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-tertiary">Savings Rate</span>
            <TrendingUpIcon className="w-5 h-5 text-success" />
          </div>
          <div className="text-3xl font-bold text-text-primary">
            {metrics.savingsRate.toFixed(1)}%
          </div>
        </div>
        <div className="bg-background-secondary border border-border rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-tertiary">Budget Status</span>
            {metrics.budgetAdherence >= 0 ? <TrendingUpIcon className="w-5 h-5 text-success" /> : <TrendingDownIcon className="w-5 h-5 text-error" />}
          </div>
          <div className={`text-3xl font-bold ${metrics.budgetAdherence >= 0 ? 'text-success' : 'text-error'}`}>
            {metrics.budgetAdherence >= 0 ? 'Under' : 'Over'}
          </div>
          <div className="text-sm text-text-tertiary mt-1">
            {Math.abs(metrics.budgetAdherence).toFixed(1)}%
          </div>
        </div>
      </div>
      {/* Insights */}
      {insights.length > 0 && <div className="bg-background-secondary border border-border rounded-lg p-6 mb-8 shadow-md">
          <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
            <AlertCircleIcon className="w-5 h-5 text-brand-primary" />
            Insights & Recommendations
          </h2>
          <div className="space-y-3">
            {insights.map((insight, index) => <div key={index} className={`p-4 rounded-lg border ${insight.type === 'success' ? 'bg-success-bg border-success/30' : insight.type === 'warning' ? 'bg-warning-bg border-warning/30' : 'bg-info-bg border-info/30'}`}>
                <p className={`text-sm ${insight.type === 'success' ? 'text-success' : insight.type === 'warning' ? 'text-warning' : 'text-info'}`}>
                  {insight.message}
                </p>
              </div>)}
          </div>
        </div>}
      {/* Spending Trends Chart */}
      <div className="bg-background-secondary border border-border rounded-lg p-6 mb-8 shadow-md">
        <h2 className="text-xl font-bold text-text-primary mb-6">
          Spending Trends
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={spendingTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="#252D3F" />
            <XAxis dataKey="month" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
            <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#131825',
                border: '1px solid #252D3F',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
              }}
              labelStyle={{ color: '#F9FAFB' }}
            />
            <Legend wrapperStyle={{ fontSize: '14px' }} />
            <Line
              type="monotone"
              dataKey="bills"
              stroke="#6366F1"
              strokeWidth={3}
              name="Bills"
              dot={{ fill: '#6366F1', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke="#F59E0B"
              strokeWidth={3}
              name="Expenses"
              dot={{ fill: '#F59E0B', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="savings"
              stroke="#10B981"
              strokeWidth={3}
              name="Savings"
              dot={{ fill: '#10B981', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Monthly Comparison */}
        <div className="bg-background-secondary border border-border rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-bold text-text-primary mb-6">
            Monthly Comparison
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={spendingTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#252D3F" />
              <XAxis dataKey="month" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#131825',
                  border: '1px solid #252D3F',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
                }}
                labelStyle={{ color: '#F9FAFB' }}
              />
              <Legend wrapperStyle={{ fontSize: '14px' }} />
              <Bar
                dataKey="total"
                fill="url(#colorGradient)"
                name="Total Spending"
                radius={[8, 8, 0, 0]}
              />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity={1} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={1} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Category Breakdown */}
        <div className="bg-background-secondary border border-border rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-bold text-text-primary mb-6">
            Top Spending Categories
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
                paddingAngle={2}
              >
                {categoryBreakdown.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#131825',
                  border: '1px solid #252D3F',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
                }}
                labelStyle={{ color: '#F9FAFB' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Top Categories List */}
      <div className="bg-background-secondary border border-border rounded-lg p-6 shadow-md">
        <h2 className="text-xl font-bold text-text-primary mb-6">
          Spending Breakdown
        </h2>
        <div className="space-y-4">
          {topCategories.map((category, index) => {
          const total = topCategories.reduce((sum, c) => sum + c.value, 0);
          const percentage = category.value / total * 100;
          return <div key={category.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary">
                    {category.name}
                  </span>
                  <span className="text-sm font-bold text-sage">
                    ${category.value.toFixed(2)}
                  </span>
                </div>
                <div className="w-full bg-background-tertiary rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-2.5 rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      background: `linear-gradient(90deg, ${
                        COLORS[index % COLORS.length]
                      }, ${COLORS[(index + 1) % COLORS.length]})`,
                    }}
                  />
                </div>
              </div>;
        })}
        </div>
      </div>
    </div>;
}