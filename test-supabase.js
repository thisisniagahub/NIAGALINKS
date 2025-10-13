// Supabase Configuration Test Script
require('dotenv').config();

console.log('🔍 Checking Supabase Configuration...\n');

// Check required environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('📋 Environment Variables Check:');
console.log('================================');

let hasErrors = false;

// Check Supabase URL
if (!supabaseUrl || supabaseUrl.includes('your-')) {
  console.log('❌ NEXT_PUBLIC_SUPABASE_URL: NOT CONFIGURED');
  hasErrors = true;
} else if (!supabaseUrl.includes('.supabase.co')) {
  console.log('⚠️  NEXT_PUBLIC_SUPABASE_URL: Invalid format (should be https://xxxxx.supabase.co)');
  hasErrors = true;
} else {
  console.log(`✅ NEXT_PUBLIC_SUPABASE_URL: ${supabaseUrl}`);
}

// Check Supabase Anon Key
if (!supabaseAnonKey || supabaseAnonKey.includes('your-')) {
  console.log('❌ NEXT_PUBLIC_SUPABASE_ANON_KEY: NOT CONFIGURED');
  hasErrors = true;
} else if (supabaseAnonKey.length < 50) {
  console.log('⚠️  NEXT_PUBLIC_SUPABASE_ANON_KEY: Key seems too short');
  hasErrors = true;
} else {
  console.log(`✅ NEXT_PUBLIC_SUPABASE_ANON_KEY: ${supabaseAnonKey.substring(0, 20)}...`);
}

console.log('\n📋 Supabase Features:');
console.log('================================');
console.log('🔐 Authentication: Email, Google, GitHub, Twitter');
console.log('💾 Database: PostgreSQL with real-time');
console.log('📁 Storage: File uploads');
console.log('⚡ Edge Functions: Serverless');

if (hasErrors) {
  console.log('\n⚠️  SETUP REQUIRED:');
  console.log('================================');
  console.log('1. Create account at: https://supabase.com');
  console.log('2. Create new project (FREE)');
  console.log('3. Get your API keys from Settings → API');
  console.log('4. Update .env file with:');
  console.log('   NEXT_PUBLIC_SUPABASE_URL="your-project-url"');
  console.log('   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"');
  console.log('\nOr run: notepad SUPABASE_SETUP.md for full guide');
} else {
  console.log('\n✅ Supabase Configuration looks good!');
  console.log('================================');
  console.log('Next steps:');
  console.log('1. Enable auth providers in Supabase Dashboard');
  console.log('2. Add redirect URLs in Authentication settings');
  console.log('3. Restart dev server: npm run dev');
  console.log('4. Test login at: http://localhost:3000/login');
  
  // Test connection if configured
  console.log('\n🧪 Testing Supabase connection...');
  testConnection();
}

async function testConnection() {
  try {
    const { createClient } = require('@supabase/supabase-js');
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    
    // Test auth
    const { data, error } = await supabase.auth.getSession();
    
    if (!error) {
      console.log('✅ Successfully connected to Supabase!');
    } else {
      console.log('❌ Connection error:', error.message);
    }
  } catch (err) {
    console.log('❌ Failed to connect:', err.message);
  }
}
