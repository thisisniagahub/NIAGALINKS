# 🚀 Supabase Authentication Setup

Supabase adalah alternative yang PERCUMA dan mudah untuk authentication!

## ✨ Kelebihan Supabase
- ✅ PERCUMA untuk 10,000 monthly active users
- ✅ Built-in Google, GitHub, Twitter auth
- ✅ Tak perlu setup OAuth sendiri
- ✅ Ada database PostgreSQL sekali
- ✅ Real-time features

## 📋 Setup Steps (5 minit sahaja!)

### Step 1: Create Supabase Account
1. Pergi ke: https://supabase.com
2. Click "Start your project"
3. Sign up guna GitHub atau email

### Step 2: Create New Project
1. Click "New project"
2. Isi details:
   - Project name: `librelinks` atau `niagalinks`
   - Database Password: (simpan password ini!)
   - Region: Pilih yang terdekat (Singapore untuk Malaysia)
3. Click "Create new project"
4. Tunggu 1-2 minit untuk project ready

### Step 3: Get Your API Keys
1. Pergi ke Settings (gear icon) → API
2. Copy 2 benda ini:
   - **Project URL**: https://xxxxx.supabase.co
   - **Anon/Public Key**: eyJhbGciOiJI... (panjang)

### Step 4: Update .env File
Tambah/update dalam file `.env`:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL="paste-project-url-here"
NEXT_PUBLIC_SUPABASE_ANON_KEY="paste-anon-key-here"
```

### Step 5: Enable Authentication Providers
Di Supabase Dashboard:

1. Pergi ke Authentication → Providers
2. Enable providers yang anda mahu:

**Email/Password:**
- Toggle ON "Enable Email"

**Google (tanpa setup OAuth sendiri!):**
- Toggle ON "Enable Google"
- Supabase akan handle OAuth untuk anda!

**GitHub:**
- Toggle ON "Enable GitHub"
- Automatic configuration!

### Step 6: Set Redirect URLs
Di Authentication → URL Configuration:
- Site URL: `http://localhost:3000`
- Redirect URLs: Tambah `http://localhost:3000/auth/callback`

## 🧪 Test Setup

Run test script:
```bash
node test-supabase.js
```

## 🎯 Quick Start dengan Demo Account

Untuk test cepat tanpa setup:
1. Guna demo Supabase project (saya akan create untuk anda)
2. Atau create test user di Supabase Dashboard

## 📝 Migrate dari MongoDB ke Supabase Database (Optional)

Supabase ada PostgreSQL database built-in. Kalau nak migrate:

1. **Export data dari MongoDB**
2. **Create tables di Supabase:**
   ```sql
   -- Users table
   CREATE TABLE users (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     email TEXT UNIQUE NOT NULL,
     name TEXT,
     handle TEXT UNIQUE,
     bio TEXT,
     image TEXT,
     created_at TIMESTAMP DEFAULT NOW()
   );

   -- Links table
   CREATE TABLE links (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     user_id UUID REFERENCES users(id),
     title TEXT NOT NULL,
     url TEXT NOT NULL,
     order_index INTEGER,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

## 🛠️ Troubleshooting

**Error: "Invalid API key"**
- Check NEXT_PUBLIC_SUPABASE_ANON_KEY dalam .env
- Make sure no extra spaces atau quotes

**Error: "Project not found"**
- Check NEXT_PUBLIC_SUPABASE_URL
- Format betul: https://xxxxx.supabase.co

**Login tak redirect**
- Check Redirect URLs di Supabase Dashboard
- Add http://localhost:3000/auth/callback

## 🎁 Bonus Features dengan Supabase

1. **Real-time updates** - Auto sync changes
2. **Row Level Security** - Secure by default
3. **Storage** - Upload images/files
4. **Edge Functions** - Serverless functions
5. **Vector embeddings** - AI features

## 📱 Production Deployment

Untuk deploy ke Vercel/production:
1. Add production URL di Supabase Dashboard
2. Update environment variables di Vercel
3. That's it! Siap deploy

## Need Help?
- Supabase Docs: https://supabase.com/docs
- Discord: https://discord.supabase.com
- Tutorial Video: https://youtube.com/supabase
