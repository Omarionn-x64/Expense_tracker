'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendChart, CategoryChart } from '@/components/charts/charts';
import axios from 'axios';
import { toast } from 'sonner';
import { Expense } from '@/types/database';
import { formatCurrency } from '@/lib/utils';
import { Download } from 'lucide-react';

export default function ReportsPage() {
  const [startDate, setStartDate] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      .toISOString()
      .split('T')[0]
  );
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReport();
  }, [startDate, endDate]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        startDate,
        endDate,
      });
      const res = await axios.get(`/api/reports?${params}`);
      setExpenses(res.data.expenses);
    } catch (error) {
      toast.error('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    const csv = [
      ['Date', 'Description', 'Category', 'Amount'],
      ...expenses.map((e) => [
        e.date,
        e.description,
        e.category?.name || 'Uncategorized',
        e.amount,
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses-${startDate}-to-${endDate}.csv`;
    a.click();
    toast.success('Exported to CSV!');
  };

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

  const dailyData = expenses.reduce(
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

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const avgTransaction = expenses.length > 0 ? totalSpent / expenses.length : 0;

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">Reports</h1>
        <Button onClick={handleExportCSV} variant="outline" className="gap-2 md:w-auto w-full">
          <Download size={20} /> Export CSV
        </Button>
      </div>

      {/* Date Range */}
      <Card>
        <CardContent className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="From"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <Input
              label="To"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <Card>
          <CardContent className="p-4 md:p-6">
            <p className="text-sm text-gray-600 font-medium">Total Spent</p>
            <p className="text-2xl md:text-3xl font-bold mt-2">{formatCurrency(totalSpent)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 md:p-6">
            <p className="text-sm text-gray-600 font-medium">Transactions</p>
            <p className="text-2xl md:text-3xl font-bold mt-2">{expenses.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 md:p-6">
            <p className="text-sm text-gray-600 font-medium">Avg Transaction</p>
            <p className="text-2xl md:text-3xl font-bold mt-2">{formatCurrency(avgTransaction)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <CategoryChart data={categoryData} />
          <TrendChart data={dailyData} title="Spending Trend" />
        </div>
      )}
    </div>
  );
}
