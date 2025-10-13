// Google Auth Configuration Test Script
const fs = require('fs');
const path = require('path');

console.log('🔍 Checking Google OAuth Configuration...\n');

// Load .env file
require('dotenv').config();

// Check required environment variables
const requiredVars = {
  'GOOGLE_CLIENT_ID': process.env.GOOGLE_CLIENT_ID,
  'GOOGLE_CLIENT_SECRET': process.env.GOOGLE_CLIENT_SECRET,
  'NEXTAUTH_URL': process.env.NEXTAUTH_URL,
  'NEXTAUTH_SECRET': process.env.NEXTAUTH_SECRET,
  'DATABASE_URL': process.env.DATABASE_URL
};

let hasErrors = false;

console.log('📋 Environment Variables Check:');
console.log('================================');

for (const [key, value] of Object.entries(requiredVars)) {
  if (!value || value.includes('your-')) {
    console.log(`❌ ${key}: NOT CONFIGURED (placeholder value)`);
    hasErrors = true;
  } else if (!value) {
    console.log(`❌ ${key}: MISSING`);
    hasErrors = true;
  } else {
    const displayValue = key.includes('SECRET') ? 
      value.substring(0, 4) + '****' : 
      value.substring(0, 20) + (value.length > 20 ? '...' : '');
    console.log(`✅ ${key}: ${displayValue}`);
  }
}

console.log('\n📋 Google OAuth URLs:');
console.log('================================');
console.log(`Callback URL: ${process.env.NEXTAUTH_URL}/api/auth/callback/google`);
console.log(`Sign-in URL: ${process.env.NEXTAUTH_URL}/api/auth/signin`);

if (hasErrors) {
  console.log('\n⚠️  ISSUES FOUND:');
  console.log('================================');
  console.log('1. You need to set up Google OAuth credentials');
  console.log('2. Run: .\\setup-google-auth.ps1');
  console.log('3. Or manually update your .env file with real values\n');
} else {
  console.log('\n✅ Configuration looks good!');
  console.log('================================');
  console.log('Next steps:');
  console.log('1. Make sure MongoDB is running');
  console.log('2. Start the dev server: npm run dev');
  console.log('3. Visit: http://localhost:3000/login');
  console.log('4. Click "Continue with Google"\n');
}

// Check if Google Client ID format is correct
if (process.env.GOOGLE_CLIENT_ID && !process.env.GOOGLE_CLIENT_ID.includes('.apps.googleusercontent.com')) {
  console.log('⚠️  Warning: Google Client ID should end with .apps.googleusercontent.com\n');
}
