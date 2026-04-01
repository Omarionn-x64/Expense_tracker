# ExpenseTrack Pro - Setup Guide

## Quick Start

### 1. Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- A Supabase account (free tier available at https://supabase.com)

### 2. Installation

```bash
# Clone or extract the project
cd expense-tracker

# Install dependencies
npm install

# Create .env.local from template
cp .env.local.example .env.local
```

### 3. Setup Supabase

#### Create a Supabase Project
1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Fill in:
   - Project Name: expense-tracker
   - Database Password: (save securely)
   - Region: closest to your users
4. Wait for provisioning (~2 minutes)

#### Get Your API Keys
1. Go to Settings > API in your Supabase project
2. Copy and paste into .env.local:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-side only)

#### Create Database Schema
1. In Supabase, go to SQL Editor
2. Create a new query and paste the following SQL:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table
CREATE TABLE public.profiles (
  id           UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name    TEXT,
  avatar_url   TEXT,
  currency     TEXT DEFAULT 'USD',
  timezone     TEXT DEFAULT 'UTC',
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Categories table
CREATE TABLE public.categories (
  id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id      UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name         TEXT NOT NULL,
  icon         TEXT DEFAULT 'tag',
  color        TEXT DEFAULT '#6366F1',
  is_default   BOOLEAN DEFAULT FALSE,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Expenses table
CREATE TABLE public.expenses (
  id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id      UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  category_id  UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  amount       NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  description  TEXT NOT NULL,
  date         DATE NOT NULL,
  tags         TEXT[] DEFAULT '{}',
  receipt_url  TEXT,
  is_recurring BOOLEAN DEFAULT FALSE,
  recur_freq   TEXT CHECK (recur_freq IN ('weekly','monthly','yearly')),
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Budgets table
CREATE TABLE public.budgets (
  id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id      UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  category_id  UUID REFERENCES public.categories(id) ON DELETE CASCADE NOT NULL,
  amount       NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  month        INTEGER NOT NULL CHECK (month BETWEEN 1 AND 12),
  year         INTEGER NOT NULL,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, category_id, month, year)
);

-- Indexes
CREATE INDEX idx_expenses_user_date ON public.expenses(user_id, date DESC);
CREATE INDEX idx_expenses_category   ON public.expenses(category_id);
CREATE INDEX idx_budgets_user_month  ON public.budgets(user_id, year, month);

-- Enable RLS
ALTER TABLE public.profiles  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.budgets    ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users manage own categories"
  ON categories FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own expenses"
  ON expenses FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own budgets"
  ON budgets FOR ALL USING (auth.uid() = user_id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name',
                 NEW.raw_user_meta_data->>'avatar_url');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

3. Execute the query

### 4. Configure Authentication

#### Email/Password (Enabled by Default)
1. Go to Authentication > Providers > Email
2. Enable "Confirm email" for email verification

#### OAuth (Optional)
For Google OAuth:
1. Go to Google Cloud Console > APIs & Services
2. Create OAuth 2.0 Client ID (Web Application)
3. Add redirect URI: `https://<your-project-ref>.supabase.co/auth/v1/callback`
4. Copy Client ID and Secret
5. In Supabase: Authentication > Providers > Google - paste credentials

### 5. Run Locally

```bash
npm run dev
```

Visit http://localhost:3000 and create an account!

## Features

### Current Features
- ✅ User authentication (email/password)
- ✅ Add, edit, delete expenses
- ✅ Expense categorization
- ✅ Dashboard with analytics charts
- ✅ Budget management
- ✅ CSV export
- ✅ Monthly spending reports
- ✅ Responsive mobile design

### Responsive Design
The app is fully responsive with:
- Mobile-first approach (320px+)
- Tailored navigation for phones (bottom menu)
- Sidebar navigation for tablets/desktop
- Optimized charts for small screens
- Touch-friendly buttons and inputs

### Future Enhancements
- Recurring expenses
- Receipt image uploads
- Budget email alerts
- Multiple currency support
- Dark mode
- E2E tests
- Sentry error tracking

## Deployment

### Deploy to Vercel

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <github-repo-url>
git push -u origin main
```

2. Go to https://vercel.com
3. Click "Add New > Project"
4. Select your GitHub repo
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_APP_URL` (your Vercel URL)

6. Deploy!

After deployment, update Supabase:
1. Go to Authentication > URL Configuration
2. Set Site URL to your Vercel URL
3. Add Redirect URLs with your deployment URL pattern

## File Structure

```
expense-tracker/
├── app/
│   ├── (auth)/              # Auth pages
│   ├── (dashboard)/         # Protected dashboard pages
│   ├── api/                 # API routes
│   ├── auth/callback/       # OAuth callback
│   ├── globals.css          # Global styles
│   └── layout.tsx           # Root layout
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── expenses/            # Expense-specific components
│   ├── charts/              # Analytics charts
│   └── layout/              # Layout components (sidebar)
├── lib/
│   ├── supabase/            # Supabase clients
│   ├── validations/         # Zod schemas
│   └── utils.ts             # Utilities
├── types/                   # TypeScript types
└── public/                  # Static assets
```

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth with JWT
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **Icons**: Lucide React
- **Deployment**: Vercel

## Key Security Features

- JWT verification on every request
- Row Level Security (RLS) on all tables
- CORS and CSP headers configured
- Input validation with Zod
- Secure cookies for session management
- Service role key never exposed to client

## Troubleshooting

### "Unauthorized" errors
- Check that JWT token is in cookies
- Verify RLS policies are enabled
- Ensure middleware.ts is configured

### Database connection issues
- Verify Supabase URL and keys in .env.local
- Check that RLS policies aren't blocking queries
- Ensure user is authenticated

### Build errors
- Clear .next folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version (18+ required)

## Support & Questions

Refer to the ExpenseTrack Pro blueprint document for comprehensive documentation.

Happy expense tracking! 💰
