'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Modal } from '@/components/ui/modal';
import { Plus, Trash2 } from 'lucide-react';
import { Budget } from '@/types/database';
import { DEFAULT_CATEGORIES, formatCurrency } from '@/lib/utils';
import axios from 'axios';
import { toast } from 'sonner';

const months = Array.from({ length: 12 }, (_, i) => ({
  value: String(i + 1),
  label: new Date(2024, i).toLocaleString('en-US', { month: 'long' }),
}));

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 5 }, (_, i) => ({
  value: String(currentYear - i),
  label: String(currentYear - i),
}));

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [month, setMonth] = useState(String(new Date().getMonth() + 1).padStart(2, '0'));
  const [year, setYear] = useState(String(currentYear));
  const [formData, setFormData] = useState({
    category_id: '',
    amount: '',
  });

  useEffect(() => {
    fetchBudgets();
  }, [month, year]);

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/budgets', {
        params: { month: parseInt(month), year: parseInt(year) },
      });
      setBudgets(res.data.budgets);
    } catch (error) {
      toast.error('Failed to load budgets');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category_id || !formData.amount) {
      toast.error('Please fill all fields');
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post('/api/budgets', {
        category_id: formData.category_id,
        amount: parseFloat(formData.amount),
        month: parseInt(month),
        year: parseInt(year),
      });
      setBudgets([...budgets, res.data.budget]);
      setFormData({ category_id: '', amount: '' });
      setShowAdd(false);
      toast.success('Budget created!');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to create budget');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteBudget = async (budgetId: string) => {
    if (!confirm('Delete this budget?')) return;
    try {
      // TODO: Implement delete endpoint
      setBudgets(budgets.filter((b) => b.id !== budgetId));
      toast.success('Budget deleted!');
    } catch (error) {
      toast.error('Failed to delete budget');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">Budgets</h1>
        <Button onClick={() => setShowAdd(true)} className="gap-2 md:w-auto w-full">
          <Plus size={20} /> Create Budget
        </Button>
      </div>

      {/* Month/Year Selector */}
      <Card>
        <CardContent className="p-4 md:p-6">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
            <Select
              label="Month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              options={months}
            />
            <Select
              label="Year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              options={years}
            />
          </div>
        </CardContent>
      </Card>

      {/* Budgets List */}
      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : budgets.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-gray-500">
            <p>No budgets for this month. Create one to get started!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {budgets.map((budget) => (
            <Card key={budget.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base md:text-lg">
                    {DEFAULT_CATEGORIES[parseInt(budget.category_id)]?.name || 'Uncategorized'}
                  </CardTitle>
                  <button
                    onClick={() => handleDeleteBudget(budget.id)}
                    className="text-danger hover:text-red-700 p-1"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">
                  {formatCurrency(budget.amount)}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Budget for {months.find((m) => m.value === month)?.label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add Budget Modal */}
      <Modal
        open={showAdd}
        onClose={() => {
          setShowAdd(false);
          setFormData({ category_id: '', amount: '' });
        }}
        title="Create Budget"
      >
        <form onSubmit={handleAddBudget} className="space-y-4">
          <Select
            label="Category"
            value={formData.category_id}
            onChange={(e) =>
              setFormData({ ...formData, category_id: e.target.value })
            }
            options={DEFAULT_CATEGORIES.map((cat) => ({
              value: cat.name.toLowerCase(),
              label: cat.name,
            }))}
          />
          <Input
            label="Budget Amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) =>
              setFormData({ ...formData, amount: e.target.value })
            }
          />
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? 'Creating...' : 'Create Budget'}
          </Button>
        </form>
      </Modal>
    </div>
  );
}
