# ExpenseTrack Pro - Development Guide

## Mobile Responsiveness Strategy

This app uses a **mobile-first** approach with Tailwind CSS breakpoints:

### Breakpoints
- **Mobile** (default): 320px - 768px
- **Tablet/Small Desktop** (md): 768px - 1024px
- **Desktop** (lg): 1024px+

### Key Responsive Features

#### Navigation
- **Mobile**: Bottom sticky navigation menu + floating action button for adding expenses
- **Desktop**: Fixed left sidebar with full labels

#### Layout
- **Mobile**: Single column, full width content
- **Desktop**: Multi-column grids (2-3 columns)

#### Forms & Inputs
- Full width inputs on mobile
- Proper touch targets (min 44px height)
- Vertical label positioning to reduce scrolling

#### Components
- Cards adapt width and padding automatically
- Charts and tables scale to container
- Modal slides up from bottom on mobile, centered dialog on desktop

### Responsive Classes Used

```tsx
// Example responsive text sizing
<h1 className="text-2xl md:text-3xl">
  // 24px on mobile, 30px on desktop
</h1>

// Example responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  // 1 col mobile, 2 col tablet, 3 col desktop
</div>

// Example responsive padding
<div className="p-4 md:p-6 lg:p-8">
  // 16px mobile, 24px tablet, 32px desktop
</div>
```

## Project Architecture

### API Routes `/app/api/`

#### Expenses (`/api/expenses/`)
- **GET**: Fetch expenses with filters (date range, category)
- **POST**: Create new expense with validation
- **PUT** `[id]`: Update specific expense
- **DELETE** `[id]`: Delete expense

All routes verify JWT and enforce RLS policies.

#### Budgets (`/api/budgets/`)
- **GET**: Fetch budgets for specific month/year
- **POST**: Create budget with amount and category

#### Reports (`/api/reports/`)
- **GET**: Generate summary reports with spending breakdown

### Components Architecture

#### UI Components (`/components/ui/`)
Basic, reusable components:
- `Button`: Multiple variants (default, secondary, outline, danger, ghost)
- `Input`: Text inputs with labels and error messages
- `Card`: Container components (Card, CardHeader, CardTitle, CardContent)
- `Select`: Dropdown selects with labels
- `TextArea`: Multi-line text input
- `Badge`: Category badges with color variants
- `Modal`: Bottom sheet on mobile, centered modal on desktop

#### Feature Components
- `ExpenseForm`: Form for adding/editing expenses with Zod validation
- `ExpenseList`: Sortable expense list with edit/delete actions
- `ExpenseFilters`: Date range and category filters
- `CategoryChart`: Pie chart of spending by category
- `TrendChart`: Bar chart of spending trends
- `StatCard`: Dashboard stat cards with icons and changes
- `BudgetProgress`: Budget progress bars with alerts
- `MonthlyComparison`: Month-over-month spending comparison
- `RecentTransactions`: Stream of latest expenses

### Pages

#### Authentication Pages (`/app/(auth)/`)
- `/login` - Email/password login
- `/register` - Sign up with email, password, name
- `/reset-password` - Password recovery
- `/auth/callback` - OAuth callback handler

#### Dashboard Pages (`/app/(dashboard)/`)
- `/` - Main dashboard with overview
- `/expenses` - Full expense management with filters
- `/reports` - Advanced reports and CSV export
- `/budgets` - Budget management and monitoring
- `/settings` - User preferences (currency, timezone)

### Data Flow

1. **User Login**: 
   - Submit credentials → Supabase Auth
   - JWT issued → Stored in httpOnly cookie
   - Redirected to dashboard

2. **Add Expense**:
   - User fills form → Client-side validation (Zod)
   - POST to `/api/expenses` → Server verifies JWT
   - Supabase insert with RLS → Expense added to table
   - UI updates instantly with new expense

3. **View Dashboard**:
   - Middleware verifies JWT on each request
   - Fetch expenses/budgets from API
   - Charts aggregate data client-side
   - Display responsive components

## Validation & Error Handling

### Input Validation (Zod Schemas)
Located in `/lib/validations/schemas.ts`:

```typescript
// Expense validation
amount: number > 0
description: 1-255 chars
date: valid ISO date
category_id: valid UUID (optional)
tags: string array (optional)

// Budget validation
amount: number > 0
month: 1-12
year: valid year
category_id: required UUID
```

### API Error Responses
```json
{
  "error": "Human-readable error message"
}
```

Status codes:
- 401: Unauthorized (no JWT)
- 400: Bad request (validation error)
- 404: Not found
- 500: Server error

## State Management

Currently using **React hooks** for simplicity:
- `useState` for component state
- API calls with `axios`
- Toast notifications with `sonner`

For large apps, consider:
- **Zustand**: Lightweight global state
- **TanStack Query**: Server state management
- **Redux**: Complex state requirements

## Performance Optimizations

### Current Optimizations
- Lazy load API data only when needed
- Memoize expensive computations
- Server components where possible
- Image optimization (Lucide icons)

### Potential Future Optimizations
- Pagination for large expense lists
- Virtual scrolling for long lists
- Caching with TanStack Query
- Code splitting for chart libraries
- Image compression for receipts

## Testing Strategy

### Unit Tests (Vitest)
Test validation schemas and utilities:
```bash
npm run test
```

### E2E Tests (Playwright)
Test user flows end-to-end:
```bash
npm run test:e2e
```

Example E2E flows:
1. Sign up → Login → Add expense → View dashboard
2. Create budget → Exceed budget → See alert
3. Filter expenses → Export to CSV → Download

## Environment Variables

**Public** (exposed to client):
```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Server-only** (never exposed):
```
SUPABASE_SERVICE_ROLE_KEY=xxx
```

Keep `.env.local` in `.gitignore`!

## Common Development Tasks

### Add New Expense Field
1. Add column to Supabase `expenses` table
2. Update `types/database.ts` type
3. Update `lib/validations/schemas.ts` Zod schema
4. Update `ExpenseForm` component to show field
5. Update API route to handle new field

### Add New Chart
1. Create component in `/components/charts/`
2. Use Recharts for visualization
3. Make responsive with ResponsiveContainer
4. Add to appropriate dashboard page

### Add New Page
1. Create folder in `app/(dashboard)/`
2. Create `page.tsx` with 'use client' for interactivity
3. Add to sidebar navigation in `components/layout/sidebar.tsx`
4. Implement responsive design with Tailwind

## Debugging Tips

### Check JWT in Browser
```javascript
// In browser console
document.cookie // Look for 'sb-*' cookies
```

### View Supabase Logs
Supabase Dashboard → Logs → PostgreSQL

### Network Requests
Browser DevTools → Network tab → Look for API responses

### Database Queries
Supabase SQL Editor → Run queries directly

## Git Workflow

```bash
# Feature branch
git checkout -b feature/add-recurring-expenses

# Make changes and commit
git add .
git commit -m "feat: add recurring expense support"

# Push and create PR
git push -u origin feature/add-recurring-expenses

# After merge
git checkout main
git pull origin main
git branch -d feature/add-recurring-expenses
```

## Next Steps

1. **Local Testing**: `npm run dev`
2. **Create Supabase Project**: Follow SETUP_GUIDE.md
3. **Deploy to Vercel**: Push to GitHub and connect
4. **Add OAuth**: Google/GitHub authentication
5. **Implement Receipts**: Add file upload to Supabase Storage
6. **Add Recurring Expenses**: Implement cron job notifications
7. **Email Alerts**: Integrate email service (Resend/SendGrid)
8. **Advanced Analytics**: Add more chart types and filters

Happy coding! 🚀
