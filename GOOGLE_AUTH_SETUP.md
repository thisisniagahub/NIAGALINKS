# Google OAuth Setup Guide for LibreLinks

## Prerequisites
- Google Account
- Access to Google Cloud Console

## Step-by-Step Setup

### 1. Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Enter project name: `LibreLinks` or `NiagaLinks`
4. Click "Create"

### 2. Enable Google+ API
1. In the Google Cloud Console, go to "APIs & Services" → "Library"
2. Search for "Google+ API" or "Google Identity"
3. Click on "Google+ API" and click "Enable"

### 3. Create OAuth 2.0 Credentials
1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth client ID"
3. If prompted, configure OAuth consent screen first:
   - Choose "External" for user type
   - Fill in App information:
     - App name: `LibreLinks`
     - User support email: Your email
     - Developer contact: Your email
   - Add scopes: `email`, `profile`, `openid`
   - Save and continue

### 4. Configure OAuth Client
1. Application type: **Web application**
2. Name: `LibreLinks Web Client`
3. Authorized JavaScript origins:
   ```
   http://localhost:3000
   ```
   For production, add:
   ```
   https://yourdomain.com
   ```

4. Authorized redirect URIs:
   ```
   http://localhost:3000/api/auth/callback/google
   ```
   For production, add:
   ```
   https://yourdomain.com/api/auth/callback/google
   ```

5. Click "Create"

### 5. Copy Credentials
After creation, you'll get:
- **Client ID**: Copy this value
- **Client Secret**: Copy this value

### 6. Update .env File
Replace the placeholder values in your `.env` file:
```env
GOOGLE_CLIENT_ID="your-actual-client-id-here.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-actual-client-secret-here"
```

### 7. Verify NextAuth Configuration
The NextAuth configuration is already set up correctly in `/pages/api/auth/[...nextauth].js`

### 8. Test the Setup
1. Restart your development server:
   ```bash
   npm run dev
   ```
2. Go to http://localhost:3000/login
3. Click on "Continue with Google"
4. You should be redirected to Google's OAuth consent screen

## Troubleshooting

### Common Issues:

1. **"Error 400: redirect_uri_mismatch"**
   - Make sure the redirect URI in Google Console exactly matches: `http://localhost:3000/api/auth/callback/google`
   - Check for trailing slashes or https vs http

2. **"Access blocked: This app's request is invalid"**
   - Ensure OAuth consent screen is properly configured
   - Check that all required fields are filled

3. **"The client ID or secret is missing"**
   - Verify .env file has the correct values
   - Restart the development server after updating .env

4. **Session not persisting**
   - Check MongoDB connection
   - Ensure Prisma schema is synced with database

## Production Deployment

For production deployment on Vercel:

1. Add production domain to Google Console:
   - JavaScript origins: `https://yourdomain.vercel.app`
   - Redirect URI: `https://yourdomain.vercel.app/api/auth/callback/google`

2. Set environment variables in Vercel:
   - Go to Vercel Dashboard → Settings → Environment Variables
   - Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
   - Add `NEXTAUTH_URL` with your production URL
   - Add `NEXTAUTH_SECRET` (generate with: `openssl rand -base64 32`)

## Security Notes
- Never commit actual credentials to git
- Use environment variables for all sensitive data
- Regularly rotate client secrets
- Review OAuth consent screen permissions
