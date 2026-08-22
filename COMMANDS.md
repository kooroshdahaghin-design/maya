# دستورات MAYA

خلاصه‌ای از تمام دستورات مفید برای کار با MAYA

## نصب و راه‌اندازی

```bash
# نصب وابستگی‌ها
npm install

# کپی کردن .env نمونه
cp .env.example .env

# (سپس API Key خود را در .env قرار دهید)
```

## Development

```bash
# اجرای همزمان Frontend + Backend (پیشنهادی)
npm run dev:all

# یا به صورت جداگانه:

# Frontend only
npm run dev

# Backend only
npm run dev:server
```

## Testing & Validation

```bash
# بررسی تنظیمات .env
npm run check

# تست اتصال Gemini API
npm run test:api
```

## Build

```bash
# Build برای production
npm run build

# Preview نسخه build شده
npm run preview
```

## دستورات کاربردی

### پاک کردن و نصب مجدد

```bash
# حذف node_modules
rm -rf node_modules

# حذف package-lock
rm package-lock.json

# نصب مجدد
npm install
```

### بررسی وضعیت Backend

```bash
# Health check
curl http://localhost:3001/api/health
```

### مشاهده Logs

```bash
# در Terminal که Backend اجرا می‌شود،
# تمام requests و responses را می‌بینید
```

## Git

```bash
# اضافه کردن تغییرات
git add .

# Commit
git commit -m "feat: توضیح تغییرات"

# Push
git push origin main
```

**نکته:** هرگز `.env` را commit نکنید!

## Debug

```bash
# بررسی نسخه Node.js
node --version

# بررسی نسخه npm
npm --version

# لیست پورت‌های استفاده شده
# macOS/Linux:
lsof -i :3001
lsof -i :5173

# Windows:
netstat -ano | findstr :3001
netstat -ano | findstr :5173
```

## Environment Variables

```bash
# مشاهده متغیرهای محیطی (در server)
# در server/server.js به console نگاه کنید

# تنظیم متغیرها:
# .env را ویرایش کنید و server را restart کنید
```

## پورت‌های پیش‌فرض

- Frontend (Vite): `5173`
- Backend (Express): `3001`

برای تغییر پورت Backend، در `.env`:
```env
PORT=3002
```

## مشکلات رایج

```bash
# "command not found: npm"
# Node.js را نصب کنید: https://nodejs.org

# "EADDRINUSE: port already in use"
# پورت مشغول است - آن را kill کنید یا پورت دیگری انتخاب کنید

# "GEMINI_API_KEY not found"
# فایل .env را ایجاد کرده و API Key را اضافه کنید
```

## دستورات مفید npm

```bash
# نمایش outdated packages
npm outdated

# update کردن packages
npm update

# بررسی vulnerability
npm audit

# رفع vulnerability‌های automatic
npm audit fix
```

---

**💡 نکته:** برای اطلاعات بیشتر، [README.md](README.md) را بخوانید.
