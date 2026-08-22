# راهنمای سریع راه‌اندازی MAYA

## گام ۱: نصب وابستگی‌ها

```bash
npm install
```

## گام ۲: دریافت API Key

1. به [Google AI Studio](https://aistudio.google.com/app/apikey) بروید
2. روی **"Get API key"** کلیک کنید
3. یک API key جدید ایجاد کنید
4. کلید را کپی کنید

## گام ۳: ایجاد فایل .env

در ریشه پروژه یک فایل به نام `.env` ایجاد کنید:

```env
GEMINI_API_KEY=YOUR_API_KEY_HERE
GEMINI_MODEL=gemini-2.0-flash-exp
PORT=3001
```

**جایگزین کنید:**
- `YOUR_API_KEY_HERE` را با API Key واقعی خود جایگزین کنید

## گام ۴: اجرای پروژه

### روش ساده (یک دستور):

```bash
npm run dev:all
```

این دستور هم Frontend و هم Backend را اجرا می‌کند.

### روش جداگانه:

**Terminal اول - Frontend:**
```bash
npm run dev
```

**Terminal دوم - Backend:**
```bash
npm run dev:server
```

## گام ۵: باز کردن MAYA

مرورگر خود را باز کرده و به این آدرس بروید:

```
http://localhost:5173
```

## بررسی اتصال

اگر همه چیز درست کار کند، باید این پیام‌ها را در Terminal ببینید:

**Backend:**
```
═══════════════════════════════════════════
  MAYA Backend Server
═══════════════════════════════════════════
  Port: 3001
  API: http://localhost:3001/api/chat
  Gemini: ✓ Configured
  Model: gemini-2.0-flash-exp
═══════════════════════════════════════════
```

**Frontend:**
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

## تست کردن

1. روی **"شروع گفتگو"** کلیک کنید
2. یک پیام بفرستید (مثلاً: "سلام")
3. MAYA باید با Gemini پاسخ دهد

## رفع مشکل

### پاسخ Demo نمایش داده می‌شود

✗ **مشکل:** Backend اجرا نشده یا API Key اشتباه است

✓ **راه‌حل:**
1. مطمئن شوید Backend اجرا شده است
2. فایل `.env` را بررسی کنید
3. API Key را دوباره چک کنید

### خطای "Failed to fetch"

✗ **مشکل:** Backend در حال اجرا نیست

✓ **راه‌حل:**
```bash
npm run dev:server
```

### خطای "GEMINI_API_KEY not found"

✗ **مشکل:** فایل `.env` وجود ندارد یا خالی است

✓ **راه‌حل:**
1. فایل `.env` را در ریشه پروژه ایجاد کنید
2. API Key را داخل آن قرار دهید
3. Backend را restart کنید

## تغییر شخصیت MAYA

فایل زیر را ویرایش کنید:

```
server/config/mayaPrompt.js
```

متغیر `MAYA_SYSTEM_PROMPT` شخصیت MAYA را کنترل می‌کند.

## امنیت

⚠️ **هرگز این کارها را نکنید:**
- فایل `.env` را commit نکنید
- API Key را با دیگران share نکنید
- API Key را در Frontend قرار ندهید

✓ **همیشه:**
- `.env` را در `.gitignore` نگه دارید
- API Key را فقط در Backend استفاده کنید

---

موفق باشید! 🚀
