# Quick Start Guide

Get the Mr. Glimpse system running in 15 minutes.

## Prerequisites

- PHP 8.2+ with Composer
- Node.js 18+ with npm
- yt-dlp: `pip install yt-dlp`
- FFmpeg: `brew install ffmpeg` or `apt install ffmpeg`
- API Keys: Google Gemini, OpenAI
- Supabase Project

## 5-Minute Backend Setup

### 1. Clone & Install
```bash
cd mr-glimpse-backend
composer install
php artisan key:generate
```

### 2. Configure .env
```bash
cat > .env <<EOF
APP_ENV=local
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_anon_key
SUPABASE_SERVICE_KEY=your_service_role_key
GOOGLE_API_KEY=your_google_key
OPENAI_API_KEY=your_openai_key
FRONTEND_URL=http://localhost:5173
EOF
```

### 3. Create Tables (Supabase SQL Editor)
Paste each migration file from `backend/migrations/` into Supabase SQL editor and execute:
- `001_create_users_table.sql`
- `002_create_jobs_table.sql`
- `003_create_job_results_table.sql`
- `004_create_job_assets_table.sql`
- `005_create_api_keys_table.sql`

### 4. Start Backend
```bash
php artisan serve
# Backend at http://localhost:8000
```

## 5-Minute Frontend Setup

### 1. Configure .env
```bash
cat > .env <<EOF
VITE_API_URL=http://localhost:8000/api
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
EOF
```

### 2. Create API Service
Create `src/services/apiService.ts` - copy from [FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md)

### 3. Update App.tsx
Replace functions in App.tsx as shown in [FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md):
- `handleLogin()`
- `handleStartWorkflow()`
- `handleLogout()`

### 4. Start Frontend
```bash
npm install
npm run dev
# Frontend at http://localhost:5173
```

## Test It

1. **Signup**: Navigate to frontend, create account
2. **Login**: Use credentials
3. **Submit Video**: Paste YouTube URL
4. **Wait**: Watch status updates
5. **Download**: Get generated files

## Troubleshooting

### Backend won't start
```bash
php artisan config:clear
php artisan cache:clear
php artisan serve
```

### Supabase connection fails
- Check `.env` credentials
- Verify network allows connections
- Check Supabase project is active

### YouTube download fails
```bash
pip install --upgrade yt-dlp
# Verify FFmpeg installed
ffmpeg -version
```

### Frontend shows API errors
- Check backend is running on `http://localhost:8000`
- Check `VITE_API_URL` in frontend `.env`
- Check browser console for details

## Full Documentation

- **API Reference**: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- **Backend Setup**: [BACKEND_SETUP.md](./BACKEND_SETUP.md)
- **Frontend Integration**: [FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md)
- **Deployment**: [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- **Complete Guide**: [INTEGRATION_SUMMARY.md](./INTEGRATION_SUMMARY.md)

## Useful Commands

### Backend
```bash
# View logs
tail -f storage/logs/laravel.log

# Test API call
curl http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test"}'

# Database shell
php artisan tinker
```

### Frontend
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Next Steps

1. Create admin user for API key management
2. Upload production API keys via admin panel
3. Configure error tracking (Sentry)
4. Setup monitoring (New Relic)
5. Deploy to production (see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md))

## Support

Refer to appropriate documentation file for detailed guidance on any component.
