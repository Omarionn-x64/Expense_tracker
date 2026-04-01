# ExpenseTrack Pro 💰

A modern, fully-featured personal finance management application built with Next.js 14, React, Supabase, and Tailwind CSS. Track, categorize, and analyze your daily expenses with beautiful charts and smart budget management.

## ✨ Features

### Core Functionality
- 👤 **User Authentication**: Secure email/password registration & login powered by Supabase
- 💸 **Expense Management**: Add, edit, delete, and filter expenses with ease
- 🏷️ **Smart Categorization**: Pre-built 10 default categories + custom categories
- 📊 **Advanced Analytics**: Visual spending trends with pie charts and bar graphs
- 💰 **Budget Tracking**: Set monthly budgets per category with progress tracking
- 📈 **Monthly Reports**: Detailed spending summaries and CSV export
- 📱 **Fully Responsive**: Mobile-first design that works on all devices

### Security & Performance
- 🔐 **JWT-Protected Routes**: Secure authentication on every request
- 🔒 **Row Level Security**: Database policies ensure users see only their data
- ⚡ **Fast Performance**: Optimized load times <2.5 seconds
- 🛡️ **Security Headers**: CORS, CSP, and other headers configured

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account (free tier available)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd expense-tracker

# Install dependencies
npm install

# Copy environment template
cp .env.local.example .env.local

# Add your Supabase credentials to .env.local
```

### Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Copy your project URL and API keys to `.env.local`
3. Run the database schema SQL in Supabase SQL Editor (see SETUP_GUIDE.md)
4. Enable Row Level Security (RLS) on all tables

### Run Locally

```bash
npm run dev
```

Visit http://localhost:3000 and create an account!

## 📁 Project Structure

```
expense-tracker/
├── app/
│   ├── (auth)/              # Authentication pages
│   ├── (dashboard)/         # Protected dashboard
│   ├── api/                 # Backend API routes
│   ├── globals.css          # Global styles
│   └── layout.tsx           # Root layout
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── expenses/            # Expense components
│   ├── charts/              # Chart components
│   └── layout/              # Layout components
├── lib/
│   ├── supabase/            # Supabase clients
│   ├── validations/         # Validation schemas
│   ├── cn.ts                # Classname utility
│   └── utils.ts             # Helper functions
├── types/                   # TypeScript types
└── middleware.ts            # JWT verification
```

## 🎨 Responsive Design

The app is built mobile-first and fully responsive:

### Mobile (320px - 768px)
- Bottom sticky navigation menu
- Full-width forms and cards
- Simplified charts optimized for small screens
- Floating action button for adding expenses

### Tablet/Desktop (768px+)
- Side navigation sidebar
- Multi-column grid layouts
- Enhanced charts with legends
- Optimized spacing and typography

## 🔧 Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, TypeScript |
| **Styling** | Tailwind CSS |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth (JWT) |
| **Forms** | React Hook Form + Zod |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **HTTP Client** | Axios |
| **Notifications** | Sonner |
| **Deployment** | Vercel |

## 📖 Documentation

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Detailed setup instructions
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) - Development guidelines and architecture

## 🔐 Security Features

- ✅ JWT verification on every request via middleware
- ✅ Row Level Security (RLS) on all database tables
- ✅ Secure httpOnly cookies for session storage
- ✅ Input validation with Zod schemas
- ✅ CORS and Content Security Policy headers
- ✅ Service role key never exposed to client

## 📸 Screenshots

### Dashboard
![dashboard](https://via.placeholder.com/500x300?text=Dashboard)

### Mobile View
![mobile](https://via.placeholder.com/200x400?text=Mobile)

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy!

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions.

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login with credentials
- `POST /api/auth/logout` - Logout and clear session

### Expense Endpoints
- `GET /api/expenses` - Get all expenses (with filters)
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/[id]` - Update expense
- `DELETE /api/expenses/[id]` - Delete expense

### Budget Endpoints
- `GET /api/budgets` - Get all budgets
- `POST /api/budgets` - Create budget

### Report Endpoints
- `GET /api/reports` - Generate spending report

All endpoints require JWT authentication.

## 🎯 Roadmap

### Phase 1 ✅
- [x] Core expense CRUD operations
- [x] Authentication system
- [x] Dashboard with charts
- [x] Responsive design

### Phase 2 🔄
- [ ] Recurring expenses
- [ ] Receipt image uploads
- [ ] Multiple currencies
- [ ] Email budget alerts

### Phase 3 📋
- [ ] Dark mode
- [ ] Export to PDF
- [ ] Expense sharing
- [ ] Advanced filters

### Phase 4 🚀
- [ ] Mobile app (React Native)
- [ ] Sentry error tracking
- [ ] Advanced AI insights
- [ ] Custom rules engine

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 💬 Support

For issues and questions:
1. Check [SETUP_GUIDE.md](./SETUP_GUIDE.md) for common issues
2. Review [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) for architecture questions
3. Open an issue on GitHub

## 🙏 Acknowledgments

- Built with the [ExpenseTrack Pro Blueprint](./expense-tracker-blueprint.txt)
- UI components inspired by shadcn/ui patterns
- Charts powered by Recharts
- Database and auth by Supabase

---

**Made with ❤️ for better expense tracking**

[Live Demo](https://expense-tracker-demo.vercel.app) • [Report Issue](https://github.com/yourusername/expense-tracker/issues) • [Request Feature](https://github.com/yourusername/expense-tracker/discussions)
