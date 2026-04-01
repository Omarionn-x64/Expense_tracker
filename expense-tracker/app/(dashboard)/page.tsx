'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import {
  StatCard,
  BudgetProgress,
  MonthlyComparison,
  RecentTransactions,
} from '@/components/charts/stat-cards';
import { CategoryChart, TrendChart } from '@/components/charts/charts';
import { ExpenseForm, ExpenseList } from '@/components/expenses/expense-form';
import { DollarSign, BarChart3, Target, Plus } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { Expense, Budget } from '@/types/database';
import axios from 'axios';
import { toast } from 'sonner';
import { ExpenseInput } from '@/lib/validations/schemas';

export default function DashboardPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [currency] = useState('USD');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [expensesRes, budgetsRes] = await Promise.all([
        axios.get('/api/expenses'),
        axios.get('/api/budgets'),
      ]);

      setExpenses(expensesRes.data.expenses);
      setBudgets(budgetsRes.data.budgets);
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (data: ExpenseInput) => {
    setSubmitting(true);
    try {
      const res = await axios.post('/api/expenses', data);
      setExpenses([res.data.expense, ...expenses]);
      setShowAddExpense(false);
      toast.success('Expense added successfully!');
    } catch (error) {
      toast.error('Failed to add expense');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteExpense = async (expenseId: string) => {
    try {
      await axios.delete(`/api/expenses/${expenseId}`);
      setExpenses(expenses.filter((e) => e.id !== expenseId));
      toast.success('Expense deleted');
    } catch (error) {
      toast.error('Failed to delete expense');
    }
  };

  // Calculate statistics
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  const thisMonthExpenses = expenses.filter((e) => {
    const date = new Date(e.date);
    return date.getMonth() + 1 === currentMonth && date.getFullYear() === currentYear;
  });

  const lastMonthExpenses = expenses.filter((e) => {
    const date = new Date(e.date);
    return (
      date.getMonth() === currentMonth - 2 && date.getFullYear() === currentYear
    );
  });

  const totalThisMonth = thisMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalLastMonth = lastMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Prepare chart data
  const categoryData = expenses
    .reduce(
      (acc, expense) => {
        const categoryName = expense.category?.name || 'Uncategorized';
        const existing = acc.find((c) => c.name === categoryName);
        if (existing) {
          existing.value += expense.amount;
        } else {
          acc.push({ name: categoryName, value: expense.amount });
        }
        return acc;
      },
      [] as Array<{ name: string; value: number }>
    )
    .sort((a, b) => b.value - a.value);

  const dailyData = thisMonthExpenses.reduce(
    (acc, expense) => {
      const date = new Date(expense.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      const existing = acc.find((d) => d.date === date);
      if (existing) {
        existing.amount += expense.amount;
      } else {
        acc.push({ date, amount: expense.amount });
      }
      return acc;
    },
    [] as Array<{ date: string; amount: number }>
  );

  if (loading) {
    return <div className="p-4 md:p-8 text-center">Loading...</div>;
  }

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your financial overview.</p>
        </div>
        <Button onClick={() => setShowAddExpense(true)} className="gap-2 md:w-auto w-full">
          <Plus size={20} />
          Add Expense
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <MonthlyComparison
          currentMonth={totalThisMonth}
          previousMonth={totalLastMonth}
          currency={currency}
        />
        <StatCard
          title="Total Expenses"
          value={formatCurrency(
            expenses.reduce((sum, e) => sum + e.amount, 0),
            currency
          )}
          icon={<BarChart3 size={32} />}
        />
        <StatCard
          title="Active Budgets"
          value={budgets.length.toString()}
          icon={<Target size={32} />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <CategoryChart data={categoryData} />
        <TrendChart data={dailyData} />
      </div>

      {/* Budgets and Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="space-y-4 md:space-y-6">
          <h2 className="text-lg md:text-xl font-bold text-gray-900">Budgets</h2>
          {budgets.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center text-gray-500">
                No budgets set. Create one to track spending.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {budgets.map((budget) => {
                const spent = thisMonthExpenses
                  .filter((e) => e.category_id === budget.category_id)
                  .reduce((sum, e) => sum + e.amount, 0);
                return (
                  <BudgetProgress
                    key={budget.id}
                    budget={budget}
                    spent={spent}
                    currency={currency}
                  />
                );
              })}
            </div>
          )}
        </div>

        <RecentTransactions
          expenses={expenses}
          limit={10}
          currency={currency}
        />
      </div>

      {/* Add Expense Modal */}
      <Modal
        open={showAddExpense}
        onClose={() => setShowAddExpense(false)}
        title="Add New Expense"
      >
        <ExpenseForm
          onSubmit={handleAddExpense}
          isLoading={submitting}
        />
      </Modal>
    </div>
  );
}
