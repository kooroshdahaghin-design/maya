<div align="center">

# MAYA

### دستیار هوش مصنوعی فارسی‌زبان

**ساخته شده توسط [کوروش دهاقین](https://github.com/kourosh) (Kourosh Dahaghin)**

یک تجربه‌ی مدرن، طبیعی و فارسی‌محور برای تعامل با هوش مصنوعی

[شروع سریع](#نصب-و-راه‌اندازی) • [مستندات](#مستندات) • [API](#api) • [مشارکت](CONTRIBUTING.md)

</div>

---

## ویژگی‌های MAYA

✨ **طراحی پرمیوم و سینمایی** - رابط کاربری تیره، مینیمال و آینده‌نگر

🇮🇷 **فارسی‌محور** - پشتیبانی کامل از زبان فارسی با RTL

💬 **گفتگوی Streaming** - پاسخ‌ها به صورت زنده و توکن به توکن نمایش داده می‌شوند

💾 **حافظه محلی** - تمام گفتگوها در مرورگر ذخیره می‌شوند

🔍 **جستجوی گفتگو** - جستجوی سریع در تاریخچه گفتگوها

🎯 **شخصیت اختصاصی** - MAYA با هویت و شخصیت مشخص پاسخ می‌دهد

## نصب و راه‌اندازی

### 1. نصب وابستگی‌ها

```bash
npm install
```

### 2. تنظیم API Key

فایل `.env` را در ریشه پروژه ایجاد کنید:

```bash
cp .env.example .env
```

سپس API Key خود را از [Google AI Studio](https://aistudio.google.com/app/apikey) دریافت کنید و در فایل `.env` قرار دهید:

```env
GEMINI_API_KEY=YOUR_ACTUAL_API_KEY_HERE
GEMINI_MODEL=gemini-2.0-flash-exp
PORT=3001
```

**⚠️ هشدار امنیتی:**
- هرگز فایل `.env` را commit نکنید
- هرگز API Key را در کد frontend قرار ندهید
- هرگز API Key را با دیگران به اشتراک نگذارید

### 3. اجرای پروژه

**روش 1: اجرای همزمان Frontend و Backend**

```bash
npm run dev:all
```

**روش 2: اجرای جداگانه**

Terminal 1 (Frontend):
```bash
npm run dev
```

Terminal 2 (Backend):
```bash
npm run dev:server
```

### 4. باز کردن MAYA

مرورگر خود را باز کرده و به آدرس زیر بروید:

```
http://localhost:5173
```

## ساختار پروژه

```
maya/
│
├── src/                    # Frontend (React + Vite)
│   ├── App.tsx            # کامپوننت اصلی MAYA
│   ├── index.css          # استایل‌های پرمیوم
│   └── main.tsx           # نقطه ورود React
│
├── server/                 # Backend (Node.js + Express)
│   ├── config/
│   │   └── mayaPrompt.js  # شخصیت MAYA (System Prompt)
│   └── server.js          # API Server
│
├── .env.example           # نمونه تنظیمات محیطی
├── .env                   # تنظیمات واقعی (ایجاد کنید)
└── .gitignore             # فایل‌های نادیده گرفته شده توسط Git
```

## API

### Endpoint: `/api/chat`

**Request:**

```json
{
  "message": "سلام MAYA",
  "conversationId": "unique-conversation-id"
}
```

**Response:**

پاسخ به صورت text/plain streaming ارسال می‌شود.

### Endpoint: `/api/health`

بررسی وضعیت سرور:

```bash
curl http://localhost:3001/api/health
```

## تغییر شخصیت MAYA

برای تغییر رفتار و شخصیت MAYA، فایل زیر را ویرایش کنید:

```
server/config/mayaPrompt.js
```

متغیر `MAYA_SYSTEM_PROMPT` را مطابق با نیاز خود تغییر دهید.

## تغییر مدل Gemini

در فایل `.env`:

```env
# مدل‌های موجود:
GEMINI_MODEL=gemini-2.0-flash-exp    # پیشنهادی (سریع و قدرتمند)
GEMINI_MODEL=gemini-1.5-pro          # قدرتمندتر
GEMINI_MODEL=gemini-1.5-flash        # سریعتر
```

## حالت Demo

اگر `GEMINI_API_KEY` تنظیم نشده باشد، MAYA به صورت خودکار وارد حالت Demo می‌شود و یک پاسخ آزمایشی نمایش می‌دهد.

این حالت فقط برای Development است.

## Build برای Production

```bash
npm run build
```

فایل‌های نهایی در پوشه `dist/` قرار می‌گیرند.

**نکته:** برای production باید Backend را در یک سرویس جداگانه deploy کنید.

## امنیت

✅ **انجام شده:**
- API Key فقط در Backend قرار دارد
- Frontend هیچ دسترسی مستقیمی به Gemini ندارد
- فایل `.env` در `.gitignore` قرار دارد
- CORS برای امنیت تنظیم شده است

❌ **ممنوعیت‌ها:**
- API Key را در Frontend قرار ندهید
- فایل `.env` را commit نکنید
- API Key را در پیام‌های خطا نمایش ندهید

## مشکلات رایج

### Backend اجرا نمی‌شود

بررسی کنید که `node_modules` نصب شده باشد:

```bash
npm install
```

### پاسخ Demo نمایش داده می‌شود

مطمئن شوید که:
1. فایل `.env` ایجاد شده است
2. `GEMINI_API_KEY` تنظیم شده است
3. Backend اجرا شده است (`npm run dev:server`)
4. Frontend به Backend متصل است

### خطای CORS

مطمئن شوید که Frontend و Backend هر دو در حال اجرا هستند و پورت‌های صحیح استفاده می‌شوند.

## مستندات کامل

- 📖 [README](README.md) - مستندات اصلی
- 🚀 [QUICKSTART](QUICKSTART.md) - شروع سریع (3 مرحله)
- 🔧 [SETUP](SETUP.md) - راهنمای نصب فارسی
- 🏗️ [ARCHITECTURE](ARCHITECTURE.md) - معماری سیستم
- 🐛 [TROUBLESHOOTING](TROUBLESHOOTING.md) - رفع مشکلات
- 🤝 [CONTRIBUTING](CONTRIBUTING.md) - راهنمای مشارکت
- 📝 [CHANGELOG](CHANGELOG.md) - تاریخچه تغییرات

## لایسنس

این پروژه تحت لایسنس MIT منتشر شده است - فایل [LICENSE](LICENSE) را برای جزئیات ببینید.

© 2026 کوروش دهاقین (Kourosh Dahaghin)

## تشکر ویژه

- 🧠 [Google Gemini API](https://ai.google.dev/) - قدرت هوش مصنوعی
- ⚛️ [React](https://react.dev/) - فریمورک UI
- ⚡ [Vite](https://vitejs.dev/) - Build tool سریع
- 🎨 [Tailwind CSS](https://tailwindcss.com/) - Styling

---

<div align="center">

**ساخته شده با ❤️ توسط کوروش دهاقین**

**MAYA** • 2026

</div>
