// Auto GitHub Integration Deploy Script
const { execSync } = require('child_process');

console.log('🚀 NIAGALINKS - GitHub Auto Deploy Setup');

try {
  // Check git status
  console.log('✅ Checking git status...');
  const status = execSync('git status --porcelain', { encoding: 'utf8' });
  if (status) {
    console.log('📝 Pushing latest changes...');
    execSync('git add .', { stdio: 'inherit' });
    execSync('git commit -m "Auto deploy: GitHub integration setup"', {
      stdio: 'inherit',
    });
    execSync('git push', { stdio: 'inherit' });
  }

  console.log('\n🔗 GitHub Integration Ready!');
  console.log('Next Steps:');
  console.log('1. Go to: https://vercel.com');
  console.log('2. Login with GitHub (thisisniagahub@gmail.com)');
  console.log('3. Click "Add New" → "Project"');
  console.log('4. Import: thisisniagahub/NIAGALINKS');
  console.log('5. Set Environment Variables:');
  console.log('   - NEXTAUTH_URL=https://niagalinks.vercel.app');
  console.log('   - NEXTAUTH_SECRET=niagalinks_super_secret_key_32_chars_2025');
  console.log(
    '   - DATABASE_URL=mongodb+srv://niagauser:NiagaPass2025@cluster0.xwqmz.mongodb.net/niagalinks'
  );
  console.log('   - NODE_ENV=production');
  console.log('   - NEXT_PUBLIC_BASE_URL=https://niagalinks.vercel.app');
  console.log('6. Click Deploy! 🚀');

  console.log('\n✨ Auto-deploy akan aktif selepas ini!');
} catch (error) {
  console.error('❌ Error:', error.message);
}
