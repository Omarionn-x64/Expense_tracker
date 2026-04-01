# Getting Started with ExpenseTrack Pro

## 📋 Quick Navigation

| Document | Purpose |
|----------|---------|
| [README.md](./README.md) | Project overview and feature list |
| [SETUP_GUIDE.md](./SETUP_GUIDE.md) | Installation and Supabase configuration |
| [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) | Architecture, patterns, and development workflow |
| [VERCEL.md](./VERCEL.md) | Deployment and production configuration |

## 🚀 First Time Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd expense-tracker
npm install
```

### Step 2: Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your Project URL and API keys

### Step 3: Configure Environment
```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

### Step 4: Setup Database
Copy the SQL from SETUP_GUIDE.md and run in Supabase SQL Editor

### Step 5: Run Locally
```bash
npm run dev
# Visit http://localhost:3000
```

## 📱 Key Features Overview

### Dashboard (`/dashboard`)
- 📊 Overview with monthly spending
- 📈 Charts showing category breakdown
- 💰 Recent transactions
- 📌 Active budgets

### Expenses (`/dashboard/expenses`)
- ➕ Add new expenses
- ✏️ Edit existing expenses
- 🗑️ Delete expenses
- 🔍 Filter by date & category

### Reports (`/dashboard/reports`)
- 📋 Detailed spending summaries
- 📉 Trend analysis charts
- 💾 Export to CSV

### Budgets (`/dashboard/budgets`)
- 🎯 Create monthly budgets
- 📊 Track spending vs budget
- ⚠️ Budget alerts

### Settings (`/dashboard/settings`)
- 👤 User profile
- 💱 Currency preferences
- 🌍 Timezone settings

## 📱 Mobile Responsiveness

The app is fully responsive:
- ✅ Works on all screen sizes (320px - 4K)
- ✅ Touch-optimized navigation
- ✅ Bottom menu on mobile, sidebar on desktop
- ✅ Optimized charts and tables for small screens

## 🔐 Security Overview

- **JWT Authentication**: All requests verified with JWT tokens
- **Row Level Security**: Database policies ensure data isolation
- **Environment Variables**: Sensitive credentials kept server-side
- **Input Validation**: All forms validated with Zod schemas
- **Security Headers**: CORS and CSP configured

## 📊 Understanding the Architecture

### Pages Organization
```
(auth)          - Login, register, password reset
(dashboard)     - Protected pages (expenses, budgets, reports, settings)
api/            - Backend API routes
```

### API Routes Structure
- All routes require JWT authentication
- All queries enforce Row Level Security
- Zod validation on all POST/PUT operations
- Error handling with meaningful messages

### Component Structure
- UI Components: Reusable form elements, buttons, cards, modals
- Feature Components: Expense forms, charts, stat cards, budgets
- Layout Components: Sidebar, navigation

## 🛠️ Common Development Tasks

### Add a New Expense Field
1. Update Supabase table schema
2. Update `types/database.ts`
3. Update `lib/validations/schemas.ts` Zod schema
4. Update form component
5. Update API route

### Add a New Dashboard Chart
1. Create component in `components/charts/`
2. Use Recharts library
3. Add responsive wrapper
4. Integrate into dashboard page

### Create New Budget Category
1. Add to `DEFAULT_CATEGORIES` in `lib/utils.ts`
2. Update Supabase categories table
3. Charts automatically pick it up

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run E2E tests
npm run test:e2e

# Run linting
npm run lint
```

## 🚢 Deployment Checklist

- [ ] Update Supabase redirect URLs
- [ ] Set environment variables in Vercel
- [ ] Test authentication flows
- [ ] Verify all API endpoints
- [ ] Check responsive design on mobile
- [ ] Monitor Vercel logs for errors
- [ ] Set up error tracking (Sentry)

## 🐛 Troubleshooting

### "Unauthorized" errors
→ Check JWT token in cookies, verify RLS policies

### Build errors
→ Clear `.next` folder, reinstall dependencies

### Supabase connection issues
→ Verify credentials in `.env.local`, check RLS policies

### Mobile layout issues
→ Check Tailwind breakpoints in component classes

## 📚 What's Already Done

✅ Complete Next.js 14 app setup with TypeScript
✅ All CSS configured (Tailwind + Dark mode ready)
✅ Authentication pages (login, register, password reset)
✅ Protected routes with JWT middleware
✅ Complete CRUD API for expenses, budgets, reports
✅ Dashboard with charts and analytics
✅ Fully responsive mobile design
✅ Form validation with Zod
✅ Component library (buttons, inputs, cards, etc.)
✅ Database types generated from schema
✅ Error handling and toast notifications
✅ CSV export functionality

## ⚡ What You Need To Do

1. **Create Supabase Project** - Follow SETUP_GUIDE.md
2. **Run Database Schema** - Copy/paste SQL from SETUP_GUIDE.md
3. **Add Credentials** - Update .env.local with API keys
4. **Start Development** - Run `npm run dev`
5. **Test Features** - Create account, add expenses, check charts
6. **Deploy** - Follow VERCEL.md for production deployment

## 📞 Quick Reference

### Package.json Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run test         # Run unit tests
npm run test:e2e     # Run E2E tests
```

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL     # Your Supabase URL
NEXT_PUBLIC_SUPABASE_ANON_KEY # Public API key
SUPABASE_SERVICE_ROLE_KEY    # Server-side only!
NEXT_PUBLIC_APP_URL          # App URL
```

### File Locations
```
Configuration    → tsconfig.json, tailwind.config.ts, next.config.ts
Types           → types/database.ts, types/expense.ts
Validation      → lib/validations/schemas.ts
Components      → components/{ui,expenses,charts,layout}/
Pages           → app/{auth,dashboard}/
API Routes      → app/api/{expenses,budgets,reports}/
```

## 🚀 Next Steps

1. **Immediate** (Today)
   - [ ] Install dependencies
   - [ ] Create Supabase project
   - [ ] Add environment variables
   - [ ] Run database schema

2. **Short Term** (This Week)
   - [ ] Test authentication flows
   - [ ] Add test expenses
   - [ ] Deploy to Vercel
   - [ ] Test on mobile device

3. **Medium Term** (Next Week)
   - [ ] Add recurring expenses
   - [ ] Implement receipt uploads
   - [ ] Set up email notifications
   - [ ] Add more categories

4. **Long Term** (Future)
   - [ ] Mobile app with React Native
   - [ ] AI-powered insights
   - [ ] Advanced reporting
   - [ ] Team collaboration

## 📖 Further Reading

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [React Hook Form](https://react-hook-form.com/)
- [Zod Validation](https://zod.dev/)

---

**Happy Expense Tracking! 💰**

For detailed help, check the specific guides:
- Setup issues? → [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- Development questions? → [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)
- Deployment issues? → [VERCEL.md](./VERCEL.md)
