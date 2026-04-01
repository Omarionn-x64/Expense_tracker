import { createClient } from '@/lib/supabase/server';
import { budgetSchema } from '@/lib/validations/schemas';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const month = searchParams.get('month');
  const year = searchParams.get('year');

  let query = supabase
    .from('budgets')
    .select('*, categories(id, name, color, icon)')
    .eq('user_id', user.id);

  if (month) query = query.eq('month', parseInt(month));
  if (year) query = query.eq('year', parseInt(year));

  const { data: budgets, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ budgets });
}

export async function POST(request: Request) {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validatedData = budgetSchema.parse(body);

    const { data: budget, error } = await (supabase
      .from('budgets') as any)
      .insert([{
        ...validatedData,
        user_id: user.id,
      }])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ budget }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Invalid request' },
      { status: 400 }
    );
  }
}
