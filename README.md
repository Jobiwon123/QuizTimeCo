# Quiz Time Co - Admin Dashboard

A modern quiz creation and management platform with AI-powered quiz generation and comprehensive admin tools.

## 🚀 Features

- **Admin Dashboard**: Complete quiz management with CRUD operations
- **Quiz Builder**: Interactive editor for questions, options, and outcomes
- **User Interface**: TikTok-style modern design with responsive layout
- **Authentication**: Secure admin login with session management
- **Analytics**: Track quiz performance and user engagement
- **Email Integration**: Share quizzes via email (configurable)

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite (development) / PostgreSQL (production)
- **Authentication**: Iron Session
- **Deployment**: Vercel

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables (create `.env.local`):
   ```env
   DATABASE_URL="file:./dev.db"
   SESSION_PASSWORD="your-32-character-secret-key-here"
   ADMIN_EMAIL="your-admin@email.com"
   ADMIN_PASSWORD="your-secure-password"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. Set up the database:
   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

## 🌐 Deployment to Vercel

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/quiz-time-admin)

### Manual Deployment

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Set Environment Variables** in Vercel Dashboard:
   - `DATABASE_URL`: Your production database URL
   - `SESSION_PASSWORD`: 32-character secret key
   - `ADMIN_EMAIL`: Admin login email
   - `ADMIN_PASSWORD`: Admin login password
   - `NEXTAUTH_URL`: Your production URL (e.g., https://your-app.vercel.app)

### Database Setup for Production

For production, you'll need a PostgreSQL database. Free options:
- **Neon**: https://neon.tech (Recommended)
- **Supabase**: https://supabase.com
- **Railway**: https://railway.app

Update your `DATABASE_URL` to point to your production database.

## 🔐 Admin Access

1. Navigate to `/admin/login`
2. Use the credentials set in your environment variables
3. Access the admin dashboard at `/admin/quizzes`

## 📁 Project Structure

```
quiz-time-admin/
├── components/          # Reusable UI components
├── lib/                # Utility functions and configurations
├── pages/              # Next.js pages and API routes
│   ├── admin/          # Admin dashboard pages
│   ├── api/            # API endpoints
│   └── quiz/           # Public quiz pages
├── prisma/             # Database schema and migrations
├── public/             # Static assets
└── styles/             # Global styles
```

## 🎯 Usage

### Creating Quizzes
1. Log into admin dashboard
2. Click "Create New Quiz"
3. Fill in quiz details
4. Add questions and options
5. Configure outcomes
6. Publish when ready

### Managing Quizzes
- View all quizzes with status indicators
- Edit existing quizzes
- Delete unwanted quizzes
- Toggle between draft and published status

## 🤝 Contributing

This project is set up for collaboration:

1. **Admin Access**: Share admin credentials with team members
2. **Development**: Each contributor can run locally with `npm run dev`
3. **Deployment**: Changes pushed to main branch auto-deploy on Vercel

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `postgresql://user:pass@host:5432/db` |
| `SESSION_PASSWORD` | 32-char secret for sessions | `your-32-character-secret-key-here` |
| `ADMIN_EMAIL` | Admin login email | `admin@example.com` |
| `ADMIN_PASSWORD` | Admin login password | `secure-password-123` |
| `NEXTAUTH_URL` | Application URL | `https://your-app.vercel.app` |

## 🚀 Next Steps

- [ ] Add AI integration for quiz generation
- [ ] Set up email service for quiz sharing
- [ ] Implement analytics dashboard
- [ ] Add user management system
- [ ] Create quiz templates

## 📄 License

MIT License - feel free to use this project for your own quiz applications!# Quiz Time Co - Live!
Deploy trigger
# Ready for production deployment!
