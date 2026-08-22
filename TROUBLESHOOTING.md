# رفع مشکلات رایج MAYA

## مشکل: پاسخ Demo نمایش داده می‌شود

### علائم
- MAYA پاسخ آزمایشی می‌دهد
- پیام "اتصال API هنوز تنظیم نشده است" نمایش داده می‌شود

### راه‌حل‌ها

#### 1. بررسی Backend
```bash
# آیا Backend اجرا شده است؟
# باید این خط را ببینید:
# Gemini: ✓ Configured
```

اگر Backend اجرا نشده:
```bash
npm run dev:server
```

#### 2. بررسی .env
```bash
# آیا فایل .env وجود دارد؟
ls -la .env

# اگر وجود ندارد:
cp .env.example .env
```

سپس فایل `.env` را باز کرده و API Key را اضافه کنید.

#### 3. بررسی API Key
```bash
npm run check
```

اگر خطا داد، API Key را دوباره بررسی کنید.

#### 4. تست اتصال
```bash
npm run test:api
```

اگر موفق بود، سپس:
```bash
npm run dev:all
```

---

## مشکل: خطای "Failed to fetch"

### علائم
```
Failed to fetch
TypeError: Failed to fetch
```

### راه‌حل‌ها

#### 1. Backend اجرا نیست
```bash
# Terminal جداگانه
npm run dev:server
```

#### 2. پورت اشتباه است
بررسی کنید که Backend روی پورت 3001 اجرا شده باشد.

#### 3. CORS مشکل دارد
در `server/server.js` بررسی کنید که:
```javascript
app.use(cors());
```

وجود دارد.

---

## مشکل: "GEMINI_API_KEY not found"

### راه‌حل

```bash
# 1. ایجاد .env
cp .env.example .env

# 2. ویرایش .env
# GEMINI_API_KEY=your-actual-key

# 3. Restart Backend
npm run dev:server
```

---

## مشکل: "API key not valid"

### علائم
```
Error: API key not valid
```

### راه‌حل‌ها

#### 1. بررسی API Key
- به [Google AI Studio](https://aistudio.google.com/app/apikey) بروید
- API Key جدید ایجاد کنید
- کپی کنید و در `.env` قرار دهید

#### 2. فرمت صحیح
مطمئن شوید که API Key به این شکل است:
```
GEMINI_API_KEY=AIza...
```

بدون:
- فاصله قبل یا بعد
- علامت نقل قول ("...")
- کاراکتر اضافی

---

## مشکل: "429 - Quota exceeded"

### علائم
```
[خطا: سهمیه API به پایان رسیده است]
```

### راه‌حل‌ها

#### 1. صبر کنید
- سهمیه رایگان محدود است
- چند دقیقه صبر کنید و دوباره امتحان کنید

#### 2. بررسی Quota
- به [Google AI Studio](https://aistudio.google.com/) بروید
- Quota خود را بررسی کنید

#### 3. Upgrade
- اگر نیاز دارید، به نسخه پولی ارتقا دهید

---

## مشکل: "Model not found"

### علائم
```
Error: Model gemini-xxx not found
```

### راه‌حل

در `.env`:
```env
# مدل معتبر استفاده کنید:
GEMINI_MODEL=gemini-2.0-flash-exp

# یا:
GEMINI_MODEL=gemini-1.5-pro
GEMINI_MODEL=gemini-1.5-flash
```

سپس Backend را restart کنید.

---

## مشکل: پورت مشغول است

### علائم
```
Error: listen EADDRINUSE: address already in use :::3001
```

### راه‌حل‌ها

#### 1. تغییر پورت
در `.env`:
```env
PORT=3002
```

#### 2. Kill process
```bash
# macOS/Linux
lsof -ti:3001 | xargs kill -9

# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

---

## مشکل: Memory/Conversation از بین می‌رود

### علائم
- بعد از refresh گفتگوها پاک می‌شوند

### راه‌حل‌ها

#### 1. بررسی localStorage
```javascript
// در Console مرورگر:
localStorage.getItem('maya_chats_v1')
```

#### 2. بررسی Incognito Mode
- localStorage در Incognito mode ذخیره نمی‌شود
- از Normal mode استفاده کنید

#### 3. بررسی Browser Settings
- مطمئن شوید که Browser مجاز به ذخیره localStorage است

---

## مشکل: Streaming کار نمی‌کند

### راه‌حل‌ها

#### 1. بررسی Browser
- از مرورگر مدرن استفاده کنید (Chrome, Firefox, Edge)

#### 2. بررسی Network
- DevTools → Network → بررسی request به /api/chat

#### 3. بررسی Console
- آیا خطایی در Console است؟

---

## مشکل: UI خراب است

### راه‌حل‌ها

#### 1. Clear Cache
```bash
# Hard refresh:
# Chrome/Firefox: Ctrl+Shift+R (Windows)
# Chrome/Firefox: Cmd+Shift+R (macOS)
```

#### 2. Rebuild
```bash
npm run build
```

#### 3. Reinstall
```bash
rm -rf node_modules
npm install
```

---

## مشکل: concurrently کار نمی‌کند

### راه‌حل

#### اجرای جداگانه:

**Terminal 1:**
```bash
npm run dev
```

**Terminal 2:**
```bash
npm run dev:server
```

---

## هنوز مشکل دارید؟

### Checklist کامل

```bash
# 1. Dependencies
npm install

# 2. Setup check
npm run check

# 3. API test
npm run test:api

# 4. اجرا
npm run dev:all

# 5. باز کردن مرورگر
# http://localhost:5173
```

### اطلاعات Debug

وقتی مشکل دارید، این اطلاعات را جمع‌آوری کنید:

1. **نسخه Node:**
   ```bash
   node --version
   ```

2. **نسخه npm:**
   ```bash
   npm --version
   ```

3. **سیستم عامل:**
   - Windows / macOS / Linux

4. **خطای دقیق:**
   - کپی کامل error message

5. **Browser Console:**
   - F12 → Console → کپی خطاها

---

**نکته:** بیشتر مشکلات مربوط به تنظیم نشدن API Key یا اجرا نشدن Backend است.
