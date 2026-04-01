# Deployment Configuration for Vercel

This project is configured to deploy to Vercel with automatic deployments on Git push.

## Environment Variables Required

Make sure these are set in your Vercel project settings:

### Production
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### Preview
```
NEXT_PUBLIC_SUPABASE_URL=https://staging-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=staging_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=staging_service_role_key_here
NEXT_PUBLIC_APP_URL=https://your-app-preview.vercel.app
```

## Deploy Strategy

### Automatic Deployment
- Every push to `main` branch → Production
- Every push to `develop` branch → Staging
- Pull requests → Preview deployments

### Manual Deployment
```bash
vercel --prod
```

## Post-Deployment Configuration

After deploying, update Supabase:

1. Go to Supabase Dashboard > Authentication > URL Configuration
2. Set Site URL to your Vercel production URL
3. Add Redirect URLs:
   - `https://your-app.vercel.app/**`
   - `https://*.vercel.app/**` (for preview deployments)

## Monitoring

- View logs: Vercel Dashboard > Deployments > Functions
- Monitor errors: Sentry (when configured)
- Database: Supabase Dashboard > Logs

## Rollback Strategy

If something goes wrong:

```bash
# Revert to previous deployment
vercel promote <deployment-url>
```

Or simply push to main with a fix.
