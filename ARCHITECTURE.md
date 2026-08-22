# معماری MAYA

این سند ساختار فنی پروژه MAYA را توضیح می‌دهد.

## نمودار جریان

```
┌─────────────┐
│   کاربر     │
└──────┬──────┘
       │
       │ تعامل با UI
       ▼
┌─────────────────────────────────────────┐
│         MAYA Frontend                   │
│  (React + Vite + TypeScript)           │
│                                         │
│  • Landing Page                         │
│  • Chat Interface                       │
│  • Memory Sidebar                       │
│  • Local Storage (localStorage)         │
└──────┬──────────────────────────────────┘
       │
       │ HTTP POST /api/chat
       │ { message, conversationId }
       ▼
┌─────────────────────────────────────────┐
│        Vite Dev Proxy                   │
│  localhost:5173 → localhost:3001        │
└──────┬──────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────┐
│       MAYA Backend Server               │
│  (Node.js + Express)                    │
│                                         │
│  • Endpoint: /api/chat                  │
│  • CORS enabled                         │
│  • Conversation context management      │
│  • System Prompt injection              │
└──────┬──────────────────────────────────┘
       │
       │ با استفاده از @google/generative-ai
       │ + MAYA_SYSTEM_PROMPT
       ▼
┌─────────────────────────────────────────┐
│       Google Gemini API                 │
│                                         │
│  • Model: gemini-2.0-flash-exp         │
│  • Streaming response                   │
│  • Context-aware conversation           │
└──────┬──────────────────────────────────┘
       │
       │ Token-by-token streaming
       ▼
┌─────────────────────────────────────────┐
│        MAYA Backend                     │
│  • دریافت chunks                        │
│  • ذخیره context                        │
│  • ارسال streaming به Frontend          │
└──────┬──────────────────────────────────┘
       │
       │ text/plain streaming
       ▼
┌─────────────────────────────────────────┐
│        MAYA Frontend                    │
│  • دریافت هر token                      │
│  • نمایش تدریجی در UI                  │
│  • ذخیره در localStorage                │
└─────────────────────────────────────────┘
```

## لایه‌های امنیتی

### 🔒 Backend Only

```javascript
// server/server.js

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;  // ✓ امن
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
```

این اطلاعات هرگز به Frontend ارسال نمی‌شوند.

### ❌ Frontend (هرگز)

```javascript
// ✗ WRONG - هرگز این کار را نکنید
const API_KEY = "AIza...";
fetch("https://generativelanguage.googleapis.com/...?key=" + API_KEY);
```

## System Prompt

شخصیت MAYA از طریق `systemInstruction` در Gemini تزریق می‌شود:

```javascript
// server/config/mayaPrompt.js

export const MAYA_SYSTEM_PROMPT = `تو MAYA هستی...`;
```

سپس در Backend:

```javascript
// server/server.js

const model = genAI.getGenerativeModel({
  model: GEMINI_MODEL,
  systemInstruction: MAYA_SYSTEM_PROMPT,  // ✓ شخصیت MAYA
});
```

این باعث می‌شود که Gemini با هویت MAYA پاسخ دهد.

## Context Management

### ذخیره Context در Backend

```javascript
const conversations = new Map();

function getConversation(conversationId) {
  if (!conversations.has(conversationId)) {
    conversations.set(conversationId, {
      history: [],
      lastAccess: Date.now(),
    });
  }
  return conversations.get(conversationId);
}
```

### محدود کردن History

```javascript
function limitHistory(history, maxMessages = 20) {
  if (history.length <= maxMessages) {
    return history;
  }
  return history.slice(-maxMessages);
}
```

این از overflow کردن context جلوگیری می‌کند.

### ارسال Context به Gemini

```javascript
const chat = model.startChat({
  history: history.map(msg => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }],
  })),
});
```

## Streaming

### Backend Streaming

```javascript
const result = await chat.sendMessageStream(message);

for await (const chunk of result.stream) {
  const chunkText = chunk.text();
  res.write(chunkText);  // ارسال token به Frontend
}

res.end();
```

### Frontend Streaming

```javascript
const reader = response.body.getReader();
const decoder = new TextDecoder("utf-8");

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  
  const chunk = decoder.decode(value, { stream: true });
  onToken(chunk);  // نمایش هر token در UI
}
```

## حافظه محلی (Local Memory)

```javascript
// Frontend - src/App.tsx

const STORAGE_KEY = "maya_chats_v1";

// ذخیره
localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));

// بازیابی
const saved = localStorage.getItem(STORAGE_KEY);
const chats = JSON.parse(saved);
```

این باعث می‌شود گفتگوها بعد از refresh حفظ شوند.

## Error Handling

### Backend

```javascript
try {
  const result = await chat.sendMessageStream(message);
  // ...
} catch (error) {
  if (error.message.includes('429') || error.message.includes('quota')) {
    res.write('[خطا: سهمیه API به پایان رسیده است]');
  } else {
    res.write('[خطا: در پردازش درخواست مشکلی پیش آمد]');
  }
  res.end();
}
```

### Frontend

```javascript
try {
  await MayaAPI.stream(message, conversationId, onToken);
} catch {
  // Fallback به demo response
  const fallback = demoMayaResponse(message);
  for (const char of fallback) {
    onToken(char);
    await wait(20);
  }
}
```

## Configuration

### Environment Variables (.env)

```env
GEMINI_API_KEY=your-key-here
GEMINI_MODEL=gemini-2.0-flash-exp
PORT=3001
```

### Proxy Configuration (vite.config.ts)

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3001',
      changeOrigin: true,
    },
  },
}
```

این باعث می‌شود که Frontend بتواند به `/api/chat` درخواست بفرستد و Vite آن را به Backend هدایت کند.

## Deployment

### Development

```bash
npm run dev:all
```

این دستور هم Frontend (port 5173) و هم Backend (port 3001) را اجرا می‌کند.

### Production

**Frontend:**
```bash
npm run build
```

فایل‌های استاتیک در `dist/` ایجاد می‌شوند.

**Backend:**

Backend باید در یک سرویس جداگانه (مثلاً Railway, Render, Heroku) deploy شود.

Environment variables باید در سرویس hosting تنظیم شوند.

## Security Checklist

✅ API Key فقط در `.env`  
✅ `.env` در `.gitignore`  
✅ Backend جداگانه از Frontend  
✅ CORS تنظیم شده  
✅ خطاها API Key را expose نمی‌کنند  
✅ Context محدود می‌شود (memory management)  
✅ Input validation انجام می‌شود  

## Performance

### Conversation Cleanup

```javascript
setInterval(() => {
  const ONE_HOUR = 60 * 60 * 1000;
  const now = Date.now();
  for (const [id, conv] of conversations.entries()) {
    if (now - conv.lastAccess > ONE_HOUR) {
      conversations.delete(id);
    }
  }
}, 10 * 60 * 1000);
```

این از memory leak جلوگیری می‌کند.

### History Limiting

```javascript
function limitHistory(history, maxMessages = 20) {
  return history.slice(-maxMessages);
}
```

این از ارسال تاریخچه بیش از حد طولانی جلوگیری می‌کند.

## توسعه آینده

### اضافه کردن قابلیت جدید

1. **تغییر شخصیت:**  
   `server/config/mayaPrompt.js` را ویرایش کنید

2. **تغییر مدل:**  
   در `.env`: `GEMINI_MODEL=gemini-1.5-pro`

3. **اضافه کردن Endpoint جدید:**  
   در `server/server.js` یک route جدید ایجاد کنید

4. **تغییر UI:**  
   `src/App.tsx` و `src/index.css` را ویرایش کنید

### مهاجرت به Production Database

در حال حاضر context در memory ذخیره می‌شود.  
برای production می‌توانید از:
- Redis
- MongoDB
- PostgreSQL

استفاده کنید.

---

**نکته:** این معماری طوری طراحی شده که امنیت، مقیاس‌پذیری و قابلیت نگهداری را در اولویت قرار دهد.
