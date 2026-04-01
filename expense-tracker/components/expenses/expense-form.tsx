'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { formatCurrency, DEFAULT_CATEGORIES } from '@/lib/utils';
import { expenseSchema, type ExpenseInput } from '@/lib/validations/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { TextArea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Modal } from '@/components/ui/modal';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Expense } from '@/types/database';
import axios from 'axios';

interface ExpenseFormProps {
  onSubmit: (data: ExpenseInput) => Promise<void>;
  isLoading?: boolean;
  defaultValues?: Partial<ExpenseInput>;
}

export function ExpenseForm({ onSubmit, isLoading, defaultValues }: ExpenseFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ExpenseInput>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Amount"
        type="number"
        step="0.01"
        min="0"
        placeholder="0.00"
        {...register('amount', { valueAsNumber: true })}
        error={errors.amount?.message}
        disabled={isLoading}
      />

      <Input
        label="Description"
        type="text"
        placeholder="Lunch, Gas, etc."
        {...register('description')}
        error={errors.description?.message}
        disabled={isLoading}
      />

      <Input
        label="Date"
        type="date"
        {...register('date')}
        error={errors.date?.message}
        disabled={isLoading}
      />

      <Select
        label="Category"
        {...register('category_id')}
        options={DEFAULT_CATEGORIES.map((cat) => ({
          value: cat.name.toLowerCase(),
          label: cat.name,
        }))}
        error={errors.category_id?.message}
      />

      <TextArea
        label="Tags (comma-separated, optional)"
        placeholder="food, restaurant, lunch"
        {...register('tags')}
        error={errors.tags?.message}
        disabled={isLoading}
      />

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Saving...' : 'Add Expense'}
      </Button>
    </form>
  );
}

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (expenseId: string) => Promise<void>;
  isDeleting?: boolean;
  currency?: string;
}

export function ExpenseList({
  expenses,
  onEdit,
  onDelete,
  isDeleting,
  currency = 'USD',
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>No expenses yet. Start tracking your spending!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
        >
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 truncate">{expense.description}</p>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-600 flex-wrap">
              <span>{format(new Date(expense.date), 'MMM d, yyyy')}</span>
              {expense.category && (
                <Badge variant="secondary">{expense.category.name}</Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-semibold">{formatCurrency(expense.amount, currency)}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(expense)}
                className="p-2 text-gray-500 hover:text-primary"
                title="Edit"
              >
                <Edit2 size={18} />
              </button>
              <button
                onClick={() => onDelete(expense.id)}
                disabled={isDeleting}
                className="p-2 text-gray-500 hover:text-danger disabled:opacity-50"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ExpenseFilters() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base md:text-lg">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input
          label="Start Date"
          type="date"
        />
        <Input
          label="End Date"
          type="date"
        />
        <Select
          label="Category"
          options={DEFAULT_CATEGORIES.map((cat) => ({
            value: cat.name.toLowerCase(),
            label: cat.name,
          }))}
        />
      </CardContent>
    </Card>
  );
}
