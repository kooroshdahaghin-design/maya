/**
 * MAYA Gemini Connection Test
 * 
 * این اسکریپت اتصال به Gemini API را تست می‌کند
 */

import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp';

console.log('');
console.log('═══════════════════════════════════════════');
console.log('  MAYA Gemini Connection Test');
console.log('═══════════════════════════════════════════');
console.log('');

if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
  console.log('✗ API Key یافت نشد!');
  console.log('');
  console.log('لطفاً فایل .env را ایجاد کرده و API Key را تنظیم کنید.');
  console.log('');
  process.exit(1);
}

console.log('🔑 API Key: ✓ Found');
console.log('🤖 Model:', GEMINI_MODEL);
console.log('');
console.log('در حال اتصال به Gemini...');
console.log('');

try {
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });

  const testMessage = 'سلام! لطفاً فقط بگو "اتصال موفقیت‌آمیز بود"';

  console.log('📤 ارسال پیام تست...');
  
  const result = await model.generateContent(testMessage);
  const response = await result.response;
  const text = response.text();

  console.log('');
  console.log('📥 پاسخ دریافت شد:');
  console.log('─'.repeat(43));
  console.log(text);
  console.log('─'.repeat(43));
  console.log('');
  console.log('✓ اتصال موفقیت‌آمیز بود!');
  console.log('');
  console.log('MAYA آماده استفاده است.');
  console.log('برای اجرا:');
  console.log('  npm run dev:all');
  console.log('');
  
} catch (error) {
  console.log('');
  console.log('✗ خطا در اتصال:');
  console.log('');
  console.error(error.message);
  console.log('');
  
  if (error.message.includes('API key')) {
    console.log('💡 راهنمایی:');
    console.log('  - API Key را بررسی کنید');
    console.log('  - مطمئن شوید که کلید معتبر است');
    console.log('  - به https://aistudio.google.com/app/apikey بروید');
  } else if (error.message.includes('quota')) {
    console.log('💡 راهنمایی:');
    console.log('  - سهمیه API به پایان رسیده است');
    console.log('  - کمی صبر کنید و دوباره امتحان کنید');
  } else if (error.message.includes('model')) {
    console.log('💡 راهنمایی:');
    console.log('  - مدل ' + GEMINI_MODEL + ' ممکن است در دسترس نباشد');
    console.log('  - مدل دیگری را در .env امتحان کنید');
    console.log('  - مدل‌های موجود: gemini-2.0-flash-exp, gemini-1.5-pro');
  }
  
  console.log('');
  process.exit(1);
}
