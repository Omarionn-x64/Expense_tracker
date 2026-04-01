'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, DollarSign, Target, AlertCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { Budget, Category, Expense } from '@/types/database';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  change?: string;
  isPositive?: boolean;
}

export function StatCard({ title, value, icon, change, isPositive }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-4 md:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs md:text-sm text-gray-600 font-medium">{title}</p>
            <p className="text-xl md:text-2xl font-bold mt-2 text-gray-900">{value}</p>
            {change && (
              <p
                className={`text-xs md:text-sm mt-2 ${
                  isPositive ? 'text-success' : 'text-danger'
                }`}
              >
                {change}
              </p>
            )}
          </div>
          <div className="text-primary/20">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}

interface BudgetProgressProps {
  budget: Budget & { category?: Category };
  spent: number;
  currency?: string;
}

export function BudgetProgress({ budget, spent, currency = 'USD' }: BudgetProgressProps) {
  const percentage = Math.min((spent / budget.amount) * 100, 100);
  const remaining = Math.max(budget.amount - spent, 0);
  const isOver = spent > budget.amount;

  const getColor = () => {
    if (isOver) return 'bg-danger';
    if (percentage >= 80) return 'bg-warning';
    return 'bg-success';
  };

  const getStatusText = () => {
    if (isOver) return 'Over budget';
    if (percentage >= 100) return 'Budget reached';
    return `${remaining.toFixed(0)} remaining`;
  };

  return (
    <Card>
      <CardContent className="p-4 md:p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="font-semibold text-gray-900">
              {budget.category?.name || 'Uncategorized'}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              {formatCurrency(spent, currency)} of {formatCurrency(budget.amount, currency)}
            </p>
          </div>
          {isOver && <AlertCircle className="text-danger" size={20} />}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full ${getColor()} transition-all duration-300`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-xs md:text-sm text-gray-600 mt-2">{getStatusText()}</p>
      </CardContent>
    </Card>
  );
}

interface MonthlyComparisonProps {
  currentMonth: number;
  previousMonth: number;
  currency?: string;
}

export function MonthlyComparison({
  currentMonth,
  previousMonth,
  currency = 'USD',
}: MonthlyComparisonProps) {
  const change = currentMonth - previousMonth;
  const percentChange =
    previousMonth > 0 ? ((change / previousMonth) * 100).toFixed(1) : 0;
  const isIncrease = change > 0;

  return (
    <StatCard
      title="This Month"
      value={formatCurrency(currentMonth, currency)}
      icon={<DollarSign size={32} />}
      change={`${isIncrease ? '+' : ''}${percentChange}% vs last month`}
      isPositive={!isIncrease}
    />
  );
}

interface RecentTransactionsProps {
  expenses: Expense[];
  limit?: number;
  currency?: string;
}

export function RecentTransactions({
  expenses,
  limit = 5,
  currency = 'USD',
}: RecentTransactionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base md:text-lg">Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        {expenses.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No transactions yet</p>
        ) : (
          <div className="space-y-3">
            {expenses.slice(0, limit).map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {expense.description}
                  </p>
                  <p className="text-xs text-gray-500">
                    {expense.category?.name || 'Uncategorized'}
                  </p>
                </div>
                <p className="text-sm font-semibold text-gray-900 ml-4">
                  {formatCurrency(expense.amount, currency)}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
