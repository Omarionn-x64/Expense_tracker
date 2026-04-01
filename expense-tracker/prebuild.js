const { execSync } = require('child_process');
const fs = require('fs');

// Run linting
console.log('🔍 Running lint checks...');
try {
  execSync('next lint', { stdio: 'inherit' });
} catch (error) {
  console.warn('Lint warnings detected (non-fatal)');
}

// Run type checking
console.log('\n📝 Checking TypeScript...');
try {
  execSync('tsc --noEmit', { stdio: 'inherit' });
  console.log('✅ TypeScript check passed');
} catch (error) {
  console.error('❌ TypeScript errors found');
  process.exit(1);
}

// Check environment
console.log('\n🔐 Checking environment variables...');
if (!fs.existsSync('.env.local')) {
  console.error('❌ .env.local not found. Please create it from .env.local.example');
  process.exit(1);
}

const env = fs.readFileSync('.env.local', 'utf8');
const requiredVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
];

for (const variable of requiredVars) {
  if (!env.includes(variable)) {
    console.error(`❌ Missing environment variable: ${variable}`);
    process.exit(1);
  }
}

console.log('✅ Environment variables configured');

// Check security
console.log('\n🛡️ Checking security...');
if (env.includes('SUPABASE_SERVICE_ROLE_KEY') && 
    fs.readFileSync('next.config.ts', 'utf8').includes('service_role')) {
  console.warn('⚠️ Warning: service_role key might be exposed in client code');
}

console.log('\n✅ Pre-build checks passed!');
