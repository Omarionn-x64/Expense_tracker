'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Modal } from '@/components/ui/modal';
import { ExpenseForm, ExpenseList } from '@/components/expenses/expense-form';
import { Plus } from 'lucide-react';
import { Expense } from '@/types/database';
import axios from 'axios';
import { toast } from 'sonner';
import { ExpenseInput } from '@/lib/validations/schemas';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    fetchExpenses();
  }, [startDate, endDate]);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);

      const res = await axios.get(`/api/expenses?${params}`);
      setExpenses(res.data.expenses);
    } catch (error) {
      toast.error('Failed to load expenses');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (data: ExpenseInput) => {
    setSubmitting(true);
    try {
      if (editingId) {
        await axios.put(`/api/expenses/${editingId}`, data);
        setExpenses(
          expenses.map((e) =>
            e.id === editingId ? { ...e, ...data } : e
          )
        );
        toast.success('Expense updated!');
        setEditingId(null);
      } else {
        const res = await axios.post('/api/expenses', data);
        setExpenses([res.data.expense, ...expenses]);
        toast.success('Expense added!');
      }
      setShowAdd(false);
    } catch (error) {
      toast.error('Failed to save expense');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (expenseId: string) => {
    if (!confirm('Are you sure?')) return;
    setDeleting(true);
    try {
      await axios.delete(`/api/expenses/${expenseId}`);
      setExpenses(expenses.filter((e) => e.id !== expenseId));
      toast.success('Deleted!');
    } catch (error) {
      toast.error('Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">All Expenses</h1>
        <Button onClick={() => setShowAdd(true)} className="gap-2 md:w-auto w-full">
          <Plus size={20} /> Add Expense
        </Button>
      </div>

      {/* Filters */}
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

      {/* Expenses List */}
      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <ExpenseList
          expenses={expenses}
          onEdit={(expense) => {
            setEditingId(expense.id);
            setShowAdd(true);
          }}
          onDelete={handleDelete}
          isDeleting={deleting}
        />
      )}

      {/* Modal */}
      <Modal
        open={showAdd}
        onClose={() => {
          setShowAdd(false);
          setEditingId(null);
        }}
        title={editingId ? 'Edit Expense' : 'Add New Expense'}
      >
        <ExpenseForm
          onSubmit={handleAdd}
          isLoading={submitting}
          defaultValues={
            editingId
              ? (() => {
                  const expense = expenses.find((e) => e.id === editingId);
                  return expense ? {
                    amount: expense.amount,
                    description: expense.description,
                    date: expense.date,
                    tags: expense.tags,
                    receipt_url: expense.receipt_url,
                    is_recurring: expense.is_recurring,
                    category_id: expense.category_id,
                    recur_freq: expense.recur_freq as 'weekly' | 'monthly' | 'yearly' | null | undefined,
                  } : undefined;
                })()
              : undefined
          }
        />
      </Modal>
    </div>
  );
}
