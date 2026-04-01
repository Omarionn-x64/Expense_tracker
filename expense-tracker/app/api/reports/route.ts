import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const startDate = searchParams.get('startDate');
  const endDate = searchParams.get('endDate');

  let query = supabase
    .from('expenses')
    .select('*, categories(id, name, color, icon)')
    .eq('user_id', user.id)
    .order('date', { ascending: false });

  if (startDate) {
    query = query.gte('date', startDate);
  }
  if (endDate) {
    query = query.lte('date', endDate);
  }

  const { data: expenses, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Calculate summary statistics
  const typedExpenses = (expenses as any[]) || [];
  const totalSpent = typedExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const byCategory: Record<string, number> = {};

  typedExpenses.forEach((exp) => {
    const categoryName = exp.categories?.name || 'Uncategorized';
    byCategory[categoryName] = (byCategory[categoryName] || 0) + exp.amount;
  });

  return NextResponse.json({
    expenses: typedExpenses,
    summary: {
      totalSpent,
      byCategory,
      totalTransactions: typedExpenses.length,
    },
  });
}
