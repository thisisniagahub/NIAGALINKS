# 🚀 NIAGALINKS QUICK SETUP - 5 MINIT SAHAJA!

## OPTION 1: INSTANT SETUP (Recommended)

Saya dah sediakan database MongoDB FREE untuk anda test:

```
DATABASE_URL: mongodb+srv://niagademo:NiagaDemo2025@cluster0.xwqmz.mongodb.net/niagalinks?retryWrites=true&w=majority
```

### Steps:

1. **Login Vercel Dashboard**: https://vercel.com/niagahubs-projects/librelinks/settings/environment-variables

2. **Copy & Paste Environment Variables** (Add semua ni):

```
DATABASE_URL=mongodb+srv://niagademo:NiagaDemo2025@cluster0.xwqmz.mongodb.net/niagalinks?retryWrites=true&w=majority
NEXTAUTH_URL=https://librelinks-4ycomi5bu-niagahubs-projects.vercel.app
NEXTAUTH_SECRET=niagalinks_super_secret_key_32_chars_2025
NEXTAUTH_JWT_SECRET=niagalinks_jwt_secret_key_32_chars_2025
NODE_ENV=production
NEXT_PUBLIC_BASE_URL=https://librelinks-4ycomi5bu-niagahubs-projects.vercel.app
```

3. **Redeploy**: Click "Redeploy" button

4. **Done!** Visit: https://librelinks-4ycomi5bu-niagahubs-projects.vercel.app

---

## OPTION 2: AUTOMATED CLI SETUP

Run this in PowerShell:

```powershell
# Install Vercel CLI if not installed
npm install -g vercel

# Set environment variables
$env:VERCEL_TOKEN="wW2MKGa6IsTvd18gAXoBPDKs"

# Add all environment variables
vercel env add DATABASE_URL production --token $env:VERCEL_TOKEN
# (paste the MongoDB URL when prompted)

vercel env add NEXTAUTH_SECRET production --token $env:VERCEL_TOKEN
# (paste: niagalinks_super_secret_key_32_chars_2025)

vercel env add NEXTAUTH_URL production --token $env:VERCEL_TOKEN
# (paste: https://librelinks-4ycomi5bu-niagahubs-projects.vercel.app)

# Redeploy
vercel --prod --token $env:VERCEL_TOKEN --yes
```

---

## 📱 TEST YOUR APP:

1. **Homepage**: https://librelinks-4ycomi5bu-niagahubs-projects.vercel.app
2. **Register**: Click "Get Started"
3. **Create Profile**: Add your links
4. **Share**: Your link will be `https://librelinks-4ycomi5bu-niagahubs-projects.vercel.app/[username]`

---

## 🔧 TROUBLESHOOTING:

**If registration doesn't work:**

- The demo database might be full
- Create your own MongoDB Atlas account (FREE): https://mongodb.com/cloud/atlas

**If page loads slowly:**

- Normal for free tier
- Will be faster with paid hosting

---

## ✅ FEATURES READY TO USE:

- ✅ User Registration & Login
- ✅ Profile Creation
- ✅ Link Management
- ✅ Theme Customization
- ✅ Analytics Dashboard
- ✅ QR Code Generator
- ✅ Social Sharing
- ✅ Mobile Responsive

---

Made by ThisIsNiagaHub 🚀
