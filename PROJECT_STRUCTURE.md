# ساختار پروژه MAYA

این سند ساختار کامل پروژه را توضیح می‌دهد.

## ساختار کلی

```
maya/
│
├── 📁 src/                          # Frontend Source Code
│   ├── App.tsx                      # کامپوننت اصلی React + SPA logic
│   ├── index.css                    # Premium dark theme + animations
│   ├── main.tsx                     # نقطه ورود React
│   └── utils/
│       └── cn.ts                    # Utility functions
│
├── 📁 server/                       # Backend Source Code
│   ├── config/
│   │   └── mayaPrompt.js           # ⭐ شخصیت MAYA (System Prompt)
│   ├── server.js                   # ⭐ Express API Server + Gemini integration
│   ├── checkSetup.js               # ابزار بررسی setup
│   └── testConnection.js           # ابزار تست Gemini API
│
├── 📁 dist/                         # Build output (generated)
│   └── index.html                   # Single-file production build
│
├── 📄 index.html                    # HTML template
├── 📄 package.json                  # Dependencies + Scripts
├── 📄 vite.config.ts                # Vite configuration + API proxy
├── 📄 tsconfig.json                 # TypeScript configuration
│
├── 📄 .env.example                  # نمونه environment variables
├── 📄 .gitignore                    # Git ignore rules (شامل .env)
│
├── 📖 README.md                     # مستندات اصلی
├── 📖 QUICKSTART.md                 # شروع سریع (3 مرحله)
├── 📖 SETUP.md                      # راهنمای نصب فارسی
├── 📖 ARCHITECTURE.md               # معماری سیستم
├── 📖 TROUBLESHOOTING.md            # رفع مشکلات
├── 📖 CONTRIBUTING.md               # راهنمای مشارکت
├── 📖 CHANGELOG.md                  # تاریخچه تغییرات
├── 📖 COMMANDS.md                   # خلاصه دستورات
├── 📖 DEPLOYMENT.md                 # راهنمای deploy
├── 📖 PROJECT_STRUCTURE.md          # این فایل
│
└── 📄 LICENSE                       # MIT License
```

---

## فایل‌های کلیدی

### ⭐ Frontend

#### `src/App.tsx`
- **نقش:** کامپوننت اصلی React
- **شامل:**
  - State management (conversations, messages, UI states)
  - SPA routing (landing ↔ chat)
  - Streaming API client
  - localStorage persistence
  - Memory sidebar logic
  - Animations & transitions
- **خط‌های کد:** ~814
- **وابستگی‌ها:** React hooks, fetch API

#### `src/index.css`
- **نقش:** Premium visual system
- **شامل:**
  - Dark theme (#030303 base)
  - Glassmorphism effects
  - Cinematic animations
  - Particle background
  - Responsive design
  - RTL support
- **خط‌های کد:** ~1400+
- **ویژگی:** Zero external CSS libraries

#### `index.html`
- **نقش:** HTML template
- **تنظیمات:**
  - `lang="fa"` برای فارسی
  - `dir="rtl"` برای RTL
  - Meta tags برای SEO
  - Title: "MAYA - دستیار هوش مصنوعی"

---

### ⭐ Backend

#### `server/server.js`
- **نقش:** API server اصلی
- **شامل:**
  - Express server setup
  - CORS configuration
  - Gemini API integration
  - Streaming endpoint (`/api/chat`)
  - Context management
  - Error handling
  - Demo mode fallback
  - Health check endpoint
- **خط‌های کد:** ~220
- **پورت:** 3001 (قابل تنظیم)

#### `server/config/mayaPrompt.js`
- **نقش:** شخصیت و هویت MAYA
- **شامل:**
  - System instruction برای Gemini
  - قوانین هویتی
  - سبک پاسخ
  - راهنماهای برنامه‌نویسی
- **قابلیت:** تغییر آسان شخصیت بدون دست زدن به کد اصلی

#### `server/checkSetup.js`
- **نقش:** بررسی تنظیمات قبل از اجرا
- **کاربرد:** `npm run check`
- **بررسی:**
  - وجود `.env`
  - وجود `GEMINI_API_KEY`
  - اعتبار API Key
  - تنظیمات مدل و پورت

#### `server/testConnection.js`
- **نقش:** تست اتصال واقعی به Gemini
- **کاربرد:** `npm run test:api`
- **عملیات:**
  - ارسال پیام تست
  - دریافت پاسخ از Gemini
  - نمایش نتیجه
  - Error handling دقیق

---

### ⚙️ Configuration

#### `package.json`
```json
{
  "name": "maya",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",                           // Frontend dev server
    "dev:server": "node server/server.js",   // Backend dev server
    "dev:all": "concurrently \"...\"",       // Both simultaneously
    "check": "node server/checkSetup.js",    // Setup checker
    "test:api": "node server/testConnection.js", // API test
    "build": "vite build",                   // Production build
    "preview": "vite preview"                // Preview build
  }
}
```

#### `vite.config.ts`
```typescript
{
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',  // API proxy
        changeOrigin: true,
      },
    },
  },
}
```

#### `.env.example`
```env
GEMINI_API_KEY=YOUR_API_KEY_HERE
GEMINI_MODEL=gemini-2.0-flash-exp
PORT=3001
```

#### `.gitignore`
```
.env              # ⚠️ مهم: API keys
node_modules/
dist/
```

---

## 📖 Documentation Files

### README.md
- مستندات اصلی و جامع
- نصب، راه‌اندازی، استفاده
- API reference
- امنیت و troubleshooting

### QUICKSTART.md
- فقط 3 مرحله برای شروع
- برای کسانی که عجله دارند

### SETUP.md
- راهنمای کامل فارسی
- مرحله به مرحله
- بررسی اتصال

### ARCHITECTURE.md
- توضیح معماری سیستم
- جریان داده
- امنیت
- Context management
- Streaming pipeline

### TROUBLESHOOTING.md
- مشکلات رایج
- راه‌حل‌ها
- Checklist کامل

### CONTRIBUTING.md
- راهنمای مشارکت
- Style guide
- Commit conventions
- Community guidelines

### CHANGELOG.md
- تاریخچه تغییرات
- نسخه 1.0.0: اتصال Gemini
- فایل‌های جدید
- Dependencies

### COMMANDS.md
- خلاصه تمام دستورات
- Development
- Testing
- Build
- Debug

### DEPLOYMENT.md
- راهنمای deploy
- Railway, Render, Heroku
- VPS setup
- CORS & SSL
- Production checklist

### LICENSE
- MIT License
- © 2026 Kourosh Dahaghin

---

## Dependencies

### Frontend
```json
{
  "react": "19.2.6",
  "react-dom": "19.2.6",
  "vite": "7.3.2",
  "tailwindcss": "4.1.17",
  "typescript": "5.9.3"
}
```

### Backend
```json
{
  "express": "^4.x.x",
  "cors": "^2.x.x",
  "dotenv": "^16.x.x",
  "@google/generative-ai": "^0.x.x",
  "concurrently": "^8.x.x"
}
```

---

## Ports

- **Frontend (Vite):** 5173
- **Backend (Express):** 3001

---

## API Endpoints

### `POST /api/chat`
- **Request:**
  ```json
  {
    "message": "سلام MAYA",
    "conversationId": "uuid"
  }
  ```
- **Response:** text/plain streaming

### `GET /api/health`
- **Response:**
  ```json
  {
    "status": "ok",
    "geminiConfigured": true,
    "model": "gemini-2.0-flash-exp",
    "activeConversations": 5
  }
  ```

---

## Data Flow

```
کاربر
  ↓ تایپ پیام
Frontend (React)
  ↓ POST /api/chat
Vite Proxy
  ↓ forward to localhost:3001
Backend (Express)
  ↓ + System Prompt + Context
Gemini API
  ↓ streaming response
Backend
  ↓ forward chunks
Frontend
  ↓ token-by-token rendering
کاربر (می‌بیند پاسخ را)
```

---

## Storage

### localStorage
- **Key:** `maya_chats_v1`
- **Structure:**
  ```json
  [
    {
      "id": "uuid",
      "title": "گفتگوی جدید",
      "createdAt": 1234567890,
      "updatedAt": 1234567890,
      "messages": [
        {
          "id": "uuid",
          "role": "user",
          "content": "...",
          "createdAt": 1234567890
        }
      ]
    }
  ]
  ```

### Backend Memory
- **In-memory Map:** `conversations`
- **Cleanup:** هر 10 دقیقه (گفتگوهای 1 ساعته+)
- **Limit:** 20 پیام آخر برای context

---

## Security

✅ **انجام شده:**
- API Key فقط در `.env` (server-side)
- `.env` در `.gitignore`
- CORS configuration
- Input validation
- Error messages بدون sensitive data

❌ **ممنوع:**
- Hard-coded API keys
- API keys در frontend
- Commit کردن `.env`

---

## Build Output

```bash
npm run build
```

تولید می‌کند:
```
dist/
└── index.html    # Single-file SPA (~233 KB, gzip: ~72 KB)
```

این فایل شامل:
- HTML
- Inlined CSS
- Inlined JavaScript
- Ready to deploy

---

## Scripts راهنما

```bash
# Development
npm run dev:all          # 👈 پیشنهادی

# Testing
npm run check            # بررسی setup
npm run test:api         # تست Gemini

# Production
npm run build            # Build برای deploy
```

---

## نکات مهم

1. **API Key:** فقط در `.env`
2. **System Prompt:** `server/config/mayaPrompt.js`
3. **Streaming:** از `response.body.getReader()` استفاده می‌شود
4. **Context:** محدود به 20 پیام
5. **Fallback:** Demo mode وقتی API key نیست

---

**این پروژه با دقت و توجه به امنیت، مقیاس‌پذیری و قابلیت نگهداری طراحی شده است.**

**توسعه‌دهنده:** کوروش دهاقین (Kourosh Dahaghin)
