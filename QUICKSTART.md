# شروع سریع MAYA

## ۳ مرحله برای اجرای MAYA

### 1️⃣ نصب

```bash
npm install
```

### 2️⃣ تنظیم API Key

```bash
# کپی کردن فایل نمونه
cp .env.example .env

# ویرایش فایل .env و اضافه کردن API Key
# GEMINI_API_KEY=your-actual-key-here
```

**دریافت API Key:**  
👉 [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

### 3️⃣ اجرا

```bash
npm run dev:all
```

سپس:  
👉 [http://localhost:5173](http://localhost:5173)

---

## بررسی تنظیمات

قبل از اجرا می‌توانید تنظیمات را بررسی کنید:

```bash
# بررسی .env
npm run check

# تست اتصال Gemini
npm run test:api
```

---

## حالت Demo

اگر API Key ندارید، MAYA به صورت خودکار وارد حالت Demo می‌شود.

---

**موفق باشید!** 🚀
