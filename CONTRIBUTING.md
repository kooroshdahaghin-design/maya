# مشارکت در MAYA

از اینکه به بهبود MAYA کمک می‌کنید متشکریم! 🎉

## نحوه مشارکت

### 1. Fork کردن پروژه

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/maya.git
cd maya
```

### 2. نصب Dependencies

```bash
npm install
```

### 3. تنظیم Development Environment

```bash
# کپی .env.example
cp .env.example .env

# اضافه کردن API Key خود
# GEMINI_API_KEY=your-key
```

### 4. ایجاد Branch جدید

```bash
git checkout -b feature/your-feature-name
```

### 5. توسعه

```bash
# اجرای development server
npm run dev:all
```

### 6. Commit کردن تغییرات

```bash
git add .
git commit -m "feat: توضیح واضح تغییرات"
```

### 7. Push و Pull Request

```bash
git push origin feature/your-feature-name
```

سپس یک Pull Request در GitHub ایجاد کنید.

---

## راهنمای کد

### ساختار پروژه

```
maya/
├── src/                    # Frontend
│   ├── App.tsx            # Main React component
│   └── index.css          # Styles
│
├── server/                 # Backend
│   ├── config/
│   │   └── mayaPrompt.js  # MAYA personality
│   └── server.js          # Express server
│
└── docs/                   # Documentation
```

### استایل کد

#### TypeScript/JavaScript

```javascript
// ✓ Good
const functionName = (param: string) => {
  return param.trim();
};

// ✗ Bad
function functionName(param){
  return param.trim()
}
```

#### React Components

```tsx
// ✓ Good - Functional components
const MyComponent = () => {
  const [state, setState] = useState(false);
  
  return <div>...</div>;
};

// ✗ Bad - Class components (avoid)
class MyComponent extends React.Component {
  render() {
    return <div>...</div>;
  }
}
```

#### CSS

```css
/* ✓ Good - kebab-case */
.my-component {
  background-color: #030303;
}

/* ✗ Bad - camelCase in CSS */
.myComponent {
  backgroundColor: #030303;
}
```

### Naming Conventions

- **Components:** PascalCase (`MyComponent`)
- **Functions:** camelCase (`myFunction`)
- **Constants:** UPPER_SNAKE_CASE (`MY_CONSTANT`)
- **Files:** camelCase (`myFile.ts`)
- **CSS Classes:** kebab-case (`.my-class`)

---

## انواع مشارکت

### 🐛 گزارش باگ

اگر باگی پیدا کردید:

1. بررسی کنید که قبلاً گزارش نشده باشد
2. یک Issue جدید ایجاد کنید
3. شامل:
   - توضیح مشکل
   - مراحل بازتولید
   - رفتار مورد انتظار
   - رفتار واقعی
   - اسکرین‌شات (اختیاری)

### ✨ پیشنهاد قابلیت جدید

1. یک Issue با برچسب "feature request" ایجاد کنید
2. توضیح دهید:
   - چرا این قابلیت مفید است
   - چگونه باید کار کند
   - مثال کاربردی

### 📝 بهبود مستندات

- اصلاح اشتباهات تایپی
- اضافه کردن مثال‌های بیشتر
- ترجمه به زبان‌های دیگر
- بهبود توضیحات

### 🎨 بهبود UI/UX

- طراحی بهتر
- بهبود animations
- افزایش قابلیت دسترسی (a11y)
- بهبود responsive design

---

## قوانین مهم

### ❌ ممنوعیت‌ها

1. **API Keys در کد:**
   ```javascript
   // ✗ NEVER
   const API_KEY = "AIza...";
   ```

2. **Hard-coded Secrets:**
   ```javascript
   // ✗ NEVER
   const password = "12345";
   ```

3. **Commit کردن .env:**
   - `.env` باید در `.gitignore` باشد

4. **Breaking Changes بدون توضیح:**
   - تغییرات بزرگ باید مستند شوند

### ✅ الزامات

1. **Security First:**
   - هرگز secrets را expose نکنید
   - Input validation
   - Error handling مناسب

2. **Code Quality:**
   - کد تمیز و خوانا
   - Comments برای بخش‌های پیچیده
   - استفاده از TypeScript types

3. **Testing:**
   - تست کردن تغییرات خود
   - مطمئن شدن که چیزی خراب نشده

4. **Documentation:**
   - اگر API تغییر کرد، مستندات را update کنید
   - اگر قابلیت جدید اضافه کردید، راهنما بنویسید

---

## راهنمای توسعه

### تغییر شخصیت MAYA

فایل: `server/config/mayaPrompt.js`

```javascript
export const MAYA_SYSTEM_PROMPT = `
  تو MAYA هستی...
  // شخصیت جدید
`;
```

### اضافه کردن Endpoint جدید

فایل: `server/server.js`

```javascript
app.post('/api/new-feature', async (req, res) => {
  // Implementation
});
```

### اضافه کردن Component جدید

فایل: `src/components/NewComponent.tsx`

```tsx
export const NewComponent = () => {
  return <div>...</div>;
};
```

### اضافه کردن Animation

فایل: `src/index.css`

```css
@keyframes myAnimation {
  from { opacity: 0; }
  to { opacity: 1; }
}

.my-element {
  animation: myAnimation 0.5s ease;
}
```

---

## Commit Messages

از Conventional Commits استفاده کنید:

```
feat: اضافه کردن قابلیت جدید
fix: رفع باگ مشخص
docs: بهبود مستندات
style: تغییرات ظاهری
refactor: بازنویسی کد
test: اضافه کردن تست
chore: تغییرات build/tools
```

مثال:
```bash
git commit -m "feat: add image upload support"
git commit -m "fix: resolve streaming timeout issue"
git commit -m "docs: update API documentation"
```

---

## Review Process

1. Pull Request شما review می‌شود
2. ممکن است تغییراتی درخواست شود
3. بعد از تایید، merge می‌شود

---

## Community Guidelines

### رفتار محترمانه

- با احترام با دیگران برخورد کنید
- از زبان توهین‌آمیز خودداری کنید
- به نظرات سازنده احترام بگذارید

### کمک به یکدیگر

- به سؤالات دیگران پاسخ دهید
- تجربیات خود را به اشتراک بگذارید
- یکدیگر را راهنمایی کنید

---

## سؤالات؟

اگر سؤالی دارید:
- یک Issue ایجاد کنید
- در Discussions شرکت کنید

---

**از مشارکت شما متشکریم!** ❤️

**ساخته شده توسط کوروش دهاقین**
