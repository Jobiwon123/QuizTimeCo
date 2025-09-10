# 🚀 Deployment Guide for Quiz Time Co

## Quick Deploy Options

### Option 1: GitHub + Vercel (Recommended)

1. **Create a GitHub Repository**:
   - Go to [GitHub.com](https://github.com) and create a new repository
   - Name it `quiz-time-admin` or similar
   - Don't initialize with README (we already have one)

2. **Push Code to GitHub**:
   ```bash
   cd Projects/quiz-time-admin
   git remote add origin https://github.com/YOUR_USERNAME/quiz-time-admin.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy with Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your `quiz-time-admin` repository
   - Vercel will auto-detect it's a Next.js app

4. **Set Environment Variables in Vercel**:
   - In your Vercel project dashboard, go to Settings → Environment Variables
   - Add these variables:
     ```
     DATABASE_URL = your-production-database-url
     SESSION_PASSWORD = your-32-character-secret-key
     ADMIN_EMAIL = your-admin@email.com
     ADMIN_PASSWORD = your-secure-password
     NEXTAUTH_URL = https://your-app.vercel.app
     ```

### Option 2: Direct Vercel CLI Deploy

If you have Vercel CLI working:
```bash
cd Projects/quiz-time-admin
npx vercel login
npx vercel
```

## Database Setup for Production

### Free PostgreSQL Options:

1. **Neon (Recommended)**:
   - Go to [neon.tech](https://neon.tech)
   - Create free account
   - Create new project
   - Copy connection string to `DATABASE_URL`

2. **Supabase**:
   - Go to [supabase.com](https://supabase.com)
   - Create project
   - Get PostgreSQL connection string

3. **Railway**:
   - Go to [railway.app](https://railway.app)
   - Create PostgreSQL database
   - Get connection string

### Database Migration:
After setting up production database:
```bash
npx prisma migrate deploy
npx prisma db seed
```

## Environment Variables Needed:

```env
DATABASE_URL="postgresql://user:password@host:5432/database"
SESSION_PASSWORD="your-32-character-secret-key-here"
ADMIN_EMAIL="admin@yourdomain.com"
ADMIN_PASSWORD="your-secure-admin-password"
NEXTAUTH_URL="https://your-app.vercel.app"
```

## Post-Deployment Steps:

1. **Test the deployment**:
   - Visit your live URL
   - Test quiz creation and taking
   - Test admin login at `/admin/login`

2. **Share with friends**:
   - Send them the live URL
   - Share admin credentials for collaboration
   - They can access `/admin/quizzes` to manage content

## Troubleshooting:

- **Build fails**: Check environment variables are set
- **Database errors**: Ensure DATABASE_URL is correct and database is accessible
- **Admin login fails**: Verify ADMIN_EMAIL and ADMIN_PASSWORD are set correctly
- **Session issues**: Make sure SESSION_PASSWORD is exactly 32 characters

## Collaboration Setup:

1. **GitHub Access**: Add friends as collaborators to your GitHub repo
2. **Admin Access**: Share admin credentials so friends can manage quizzes
3. **Vercel Access**: Add team members in Vercel project settings (optional)

Your app will be live at: `https://your-project-name.vercel.app`