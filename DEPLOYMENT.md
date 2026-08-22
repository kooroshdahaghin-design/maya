# راهنمای Deploy کردن MAYA

این راهنما نحوه Deploy کردن MAYA در production را توضیح می‌دهد.

## معماری Production

```
┌─────────────────────┐
│   Static Hosting    │  ← Frontend (Vercel, Netlify, etc.)
│   (dist/ files)     │
└──────────┬──────────┘
           │
           │ API calls to Backend
           ▼
┌─────────────────────┐
│   Node.js Server    │  ← Backend (Railway, Render, Heroku, etc.)
│   (server/)         │
└─────────────────────┘
```

## Frontend Deployment

### گام 1: Build کردن

```bash
npm run build
```

فایل‌های build شده در `dist/` قرار می‌گیرند.

### گام 2: Deploy به Static Hosting

#### Vercel

```bash
# نصب Vercel CLI
npm i -g vercel

# Deploy
cd dist
vercel --prod
```

یا از Vercel Dashboard:
1. Import repository
2. Build command: `npm run build`
3. Output directory: `dist`

#### Netlify

```bash
# نصب Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

یا:
1. Drag & drop پوشه `dist/` به Netlify
2. یا از Git integration استفاده کنید

#### GitHub Pages

```bash
# نصب gh-pages
npm install -D gh-pages

# اضافه کردن script به package.json:
# "deploy:gh": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy:gh
```

### گام 3: تنظیم Backend URL

بعد از deploy کردن Backend، URL آن را در Frontend تنظیم کنید:

**روش 1: Environment Variables (پیشنهادی)**

در Vercel/Netlify، environment variable اضافه کنید:
```
VITE_API_URL=https://your-backend.railway.app
```

سپس در `src/App.tsx`:
```typescript
const MAYA_API = {
  endpoint: import.meta.env.VITE_API_URL 
    ? `${import.meta.env.VITE_API_URL}/api/chat`
    : '/api/chat',
  // ...
};
```

**روش 2: Hard-code (موقت)**

در `src/App.tsx`:
```typescript
const MAYA_API = {
  endpoint: 'https://your-backend.railway.app/api/chat',
  // ...
};
```

---

## Backend Deployment

### Railway (پیشنهادی - رایگان)

#### گام 1: آماده‌سازی

در ریشه پروژه، فایل `railway.json` ایجاد کنید:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "node server/server.js",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

#### گام 2: Deploy

1. به [railway.app](https://railway.app) بروید
2. "New Project" → "Deploy from GitHub repo"
3. Repository خود را انتخاب کنید
4. Environment Variables را تنظیم کنید:
   - `GEMINI_API_KEY`: your-api-key
   - `GEMINI_MODEL`: gemini-2.0-flash-exp
   - `PORT`: 3001
5. Deploy!

#### گام 3: دریافت URL

بعد از deploy، Railway یک URL عمومی می‌دهد:
```
https://maya-backend-production.up.railway.app
```

---

### Render

#### گام 1: آماده‌سازی

فایل `render.yaml` ایجاد کنید:

```yaml
services:
  - type: web
    name: maya-backend
    env: node
    buildCommand: npm install
    startCommand: node server/server.js
    envVars:
      - key: GEMINI_API_KEY
        sync: false
      - key: GEMINI_MODEL
        value: gemini-2.0-flash-exp
      - key: PORT
        value: 3001
```

#### گام 2: Deploy

1. به [render.com](https://render.com) بروید
2. "New +" → "Web Service"
3. Connect repository
4. Environment را Node انتخاب کنید
5. Environment Variables را تنظیم کنید
6. Deploy

---

### Heroku

```bash
# نصب Heroku CLI
npm install -g heroku

# Login
heroku login

# ایجاد app
heroku create maya-backend

# تنظیم environment variables
heroku config:set GEMINI_API_KEY=your-key
heroku config:set GEMINI_MODEL=gemini-2.0-flash-exp

# Deploy
git push heroku main
```

---

### VPS (Ubuntu/Debian)

#### گام 1: نصب Node.js

```bash
# Update
sudo apt update

# نصب Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# بررسی نصب
node --version
npm --version
```

#### گام 2: Clone و Setup

```bash
# Clone repository
git clone https://github.com/your-username/maya.git
cd maya

# نصب dependencies
npm install

# ایجاد .env
nano .env
# (API Key را اضافه کنید)
```

#### گام 3: اجرا با PM2

```bash
# نصب PM2
npm install -g pm2

# اجرای Backend
pm2 start server/server.js --name maya-backend

# ذخیره process list
pm2 save

# راه‌اندازی خودکار در startup
pm2 startup
```

#### گام 4: Nginx Reverse Proxy

```bash
# نصب Nginx
sudo apt install nginx

# تنظیم config
sudo nano /etc/nginx/sites-available/maya
```

محتوای فایل:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

فعال‌سازی:

```bash
sudo ln -s /etc/nginx/sites-available/maya /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## CORS در Production

در `server/server.js`:

```javascript
// Development
if (process.env.NODE_ENV === 'development') {
  app.use(cors());
} else {
  // Production
  app.use(cors({
    origin: [
      'https://your-frontend-domain.com',
      'https://www.your-frontend-domain.com'
    ],
    credentials: true
  }));
}
```

---

## Environment Variables در Production

### Backend

الزامی:
```
GEMINI_API_KEY=your-actual-key
```

اختیاری:
```
GEMINI_MODEL=gemini-2.0-flash-exp
PORT=3001
NODE_ENV=production
```

### Frontend

اختیاری:
```
VITE_API_URL=https://your-backend.railway.app
```

---

## SSL/HTTPS

### Railway/Render/Heroku
- به صورت خودکار SSL فراهم می‌کنند

### VPS (با Let's Encrypt)

```bash
# نصب Certbot
sudo apt install certbot python3-certbot-nginx

# دریافت certificate
sudo certbot --nginx -d your-domain.com

# Renewal خودکار
sudo certbot renew --dry-run
```

---

## Monitoring

### Health Check

```bash
# بررسی Backend
curl https://your-backend.com/api/health
```

پاسخ:
```json
{
  "status": "ok",
  "geminiConfigured": true,
  "model": "gemini-2.0-flash-exp",
  "activeConversations": 5
}
```

### Logs

**Railway:**
- Dashboard → Deployments → View logs

**Render:**
- Dashboard → Logs

**VPS (PM2):**
```bash
pm2 logs maya-backend
pm2 monit
```

---

## Checklist قبل از Production

### Security
- [ ] API Keys در .env هستند (نه در کد)
- [ ] .env در .gitignore است
- [ ] CORS برای domain مشخص تنظیم شده
- [ ] HTTPS فعال است
- [ ] Rate limiting در نظر گرفته شده

### Performance
- [ ] Frontend build شده (dist/)
- [ ] Compression فعال است
- [ ] Caching تنظیم شده

### Reliability
- [ ] Error handling مناسب
- [ ] Health check endpoint
- [ ] Logging فعال است
- [ ] Auto-restart (PM2 یا equivalent)

### Testing
- [ ] Frontend روی backend production تست شده
- [ ] API endpoints کار می‌کنند
- [ ] Streaming کار می‌کند
- [ ] Mobile responsive است

---

## Cost Estimates

### Free Tier (برای شروع)

**Frontend:**
- Vercel: رایگان
- Netlify: رایگان
- GitHub Pages: رایگان

**Backend:**
- Railway: $5 credit رایگان/ماه
- Render: 750 ساعت رایگان/ماه
- Fly.io: limited free tier

**API:**
- Gemini: Free tier با محدودیت

### Paid (برای scale)

- Railway: ~$5-20/ماه
- Render: ~$7-25/ماه
- VPS: ~$5-10/ماه
- Gemini API: متغیر (pay-per-use)

---

## بعد از Deploy

### تست کامل

```bash
# Frontend
https://your-frontend.vercel.app

# Health check
https://your-backend.railway.app/api/health

# تست Chat
# از UI استفاده کنید و یک پیام بفرستید
```

### Domain سفارشی (اختیاری)

1. یک domain بخرید (namecheap, etc.)
2. DNS را به Vercel/Netlify point کنید
3. SSL خودکار فعال می‌شود

---

**موفق باشید!** 🚀

اگر مشکلی پیش آمد، [TROUBLESHOOTING.md](TROUBLESHOOTING.md) را ببینید.
