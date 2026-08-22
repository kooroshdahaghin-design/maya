/**
 * MAYA Setup Checker
 * 
 * این اسکریپت تنظیمات پروژه را بررسی می‌کند
 */

import dotenv from 'dotenv';
import { existsSync } from 'fs';
import { resolve } from 'path';

dotenv.config();

console.log('');
console.log('═══════════════════════════════════════════');
console.log('  MAYA Setup Checker');
console.log('═══════════════════════════════════════════');
console.log('');

// Check .env file
const envPath = resolve(process.cwd(), '.env');
const envExists = existsSync(envPath);

console.log('📁 .env file:', envExists ? '✓ Found' : '✗ Not found');

if (!envExists) {
  console.log('');
  console.log('⚠️  فایل .env یافت نشد!');
  console.log('');
  console.log('لطفاً این مراحل را انجام دهید:');
  console.log('1. فایل .env.example را کپی کنید');
  console.log('2. نام آن را به .env تغییر دهید');
  console.log('3. API Key خود را داخل آن قرار دهید');
  console.log('');
  console.log('دستور:');
  console.log('  cp .env.example .env');
  console.log('');
  process.exit(1);
}

// Check API Key
const apiKey = process.env.GEMINI_API_KEY;
const hasApiKey = apiKey && apiKey !== 'YOUR_API_KEY_HERE';

console.log('🔑 API Key:', hasApiKey ? '✓ Configured' : '✗ Not configured');

if (!hasApiKey) {
  console.log('');
  console.log('⚠️  GEMINI_API_KEY تنظیم نشده است!');
  console.log('');
  console.log('لطفاً این مراحل را انجام دهید:');
  console.log('1. به https://aistudio.google.com/app/apikey بروید');
  console.log('2. یک API key ایجاد کنید');
  console.log('3. کلید را در فایل .env قرار دهید:');
  console.log('   GEMINI_API_KEY=your-actual-key-here');
  console.log('');
  process.exit(1);
}

// Check API Key format (basic validation)
if (apiKey.length < 30) {
  console.log('');
  console.log('⚠️  API Key کوتاه به نظر می‌رسد!');
  console.log('لطفاً مطمئن شوید که کلید صحیح را وارد کرده‌اید.');
  console.log('');
}

// Check Model
const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp';
console.log('🤖 Model:', model);

// Check Port
const port = process.env.PORT || 3001;
console.log('🌐 Port:', port);

console.log('');
console.log('═══════════════════════════════════════════');
console.log('✓ Setup is complete!');
console.log('═══════════════════════════════════════════');
console.log('');
console.log('برای اجرای MAYA:');
console.log('  npm run dev:all');
console.log('');
console.log('یا به صورت جداگانه:');
console.log('  Terminal 1: npm run dev');
console.log('  Terminal 2: npm run dev:server');
console.log('');
