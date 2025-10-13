# 🔧 Fix Google Authentication - Quick Guide

## ⚠️ Current Status
Your Google OAuth is **NOT CONFIGURED** yet. You need to set it up with real credentials from Google Cloud Console.

## 🚀 Quick Setup (5 minutes)

### Option 1: Automatic Setup (Recommended)
Run this command in PowerShell:
```powershell
.\setup-google-auth.ps1
```

### Option 2: Manual Setup

#### Step 1: Go to Google Cloud Console
👉 Open: https://console.cloud.google.com/

#### Step 2: Create a New Project
1. Click "Select a project" dropdown (top bar)
2. Click "NEW PROJECT"
3. Name: `LibreLinks` or any name
4. Click "CREATE"

#### Step 3: Enable Google+ API
1. Go to "APIs & Services" → "Library"
2. Search: "Google+ API" or "People API"
3. Click and ENABLE it

#### Step 4: Configure OAuth Consent Screen
1. Go to "APIs & Services" → "OAuth consent screen"
2. Choose "External" user type
3. Fill in:
   - App name: `LibreLinks`
   - User support email: Your email
   - Developer email: Your email
4. Add scopes: `email`, `profile`, `openid`
5. Save and continue

#### Step 5: Create OAuth Credentials
1. Go to "APIs & Services" → "Credentials"
2. Click "CREATE CREDENTIALS" → "OAuth client ID"
3. Application type: **Web application**
4. Name: `LibreLinks Web`
5. Add these EXACT URLs:

**Authorized JavaScript origins:**
```
http://localhost:3000
```

**Authorized redirect URIs:**
```
http://localhost:3000/api/auth/callback/google
```

6. Click "CREATE"

#### Step 6: Copy Credentials
You'll get:
- **Client ID**: Something like `123456789-abcdefg.apps.googleusercontent.com`
- **Client Secret**: Something like `GOCSPX-xxxxxxxxxxxxx`

#### Step 7: Update Your .env File
Open `.env` file and replace these lines:

```env
GOOGLE_CLIENT_ID="YOUR_ACTUAL_CLIENT_ID_HERE.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="YOUR_ACTUAL_CLIENT_SECRET_HERE"
```

## 🧪 Test Your Setup

1. **Restart the server:**
```bash
npm run dev
```

2. **Open browser:**
http://localhost:3000/login

3. **Click "Continue with Google"**

You should see Google's login page!

## 🐛 Troubleshooting

### Error: "redirect_uri_mismatch"
- Make sure the redirect URI in Google Console is EXACTLY:
  `http://localhost:3000/api/auth/callback/google`
- No trailing slash!
- Check http vs https

### Error: "Access blocked"
- Make sure OAuth consent screen is configured
- Check all required fields are filled

### Error: "Invalid client"
- Check your Client ID and Secret are copied correctly
- No extra spaces or quotes
- Restart server after updating .env

## 📝 Important Notes

⚠️ **NEVER** share or commit your actual Google Client Secret!
✅ Keep it in `.env` file only
✅ `.env` is already in `.gitignore`

## Need Help?
If you're stuck, double-check:
1. ✅ Project created in Google Cloud Console
2. ✅ Google+ API or People API enabled
3. ✅ OAuth consent screen configured
4. ✅ Correct redirect URI added
5. ✅ Credentials copied correctly to .env
6. ✅ Server restarted after changes
