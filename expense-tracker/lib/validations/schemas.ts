import { z } from 'zod';

export const expenseSchema = z.object({
  amount: z.number().min(0.01, 'Amount must be greater than 0'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(255, 'Description must be less than 255 characters'),
  date: z.string().refine((date: string) => !isNaN(Date.parse(date)), {
    message: 'Invalid date',
  }),
  category_id: z.string().uuid('Invalid category').optional().nullable(),
  tags: z.array(z.string()).default([]),
  receipt_url: z.string().url().optional().nullable(),
  is_recurring: z.boolean().default(false),
  recur_freq: z.enum(['weekly', 'monthly', 'yearly']).optional().nullable(),
});

export const categorySchema = z.object({
  name: z
    .string()
    .min(1, 'Category name is required')
    .max(50, 'Category name must be less than 50 characters'),
  icon: z.string().default('tag'),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color').default('#6366F1'),
});

export const budgetSchema = z.object({
  amount: z.number().min(0.01, 'Budget amount must be greater than 0'),
  category_id: z.string().uuid('Invalid category'),
  month: z.number().min(1).max(12, 'Month must be between 1 and 12'),
  year: z.number().min(2000).max(2100),
});

export const profileSchema = z.object({
  full_name: z.string().max(100).optional(),
  avatar_url: z.string().url().optional(),
  currency: z.string().default('USD'),
  timezone: z.string().default('UTC'),
});

export type ExpenseInput = z.infer<typeof expenseSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type BudgetInput = z.infer<typeof budgetSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
