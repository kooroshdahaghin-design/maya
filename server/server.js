/**
 * MAYA Backend Server
 * 
 * این سرور API endpoint برای اتصال به Google Gemini فراهم می‌کند.
 * 
 * IMPORTANT SECURITY:
 * - API Key را فقط در .env قرار دهید
 * - هرگز API Key را به Frontend ارسال نکنید
 * - هرگز API Key را در Git commit نکنید
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MAYA_SYSTEM_PROMPT } from './config/mayaPrompt.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configuration
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp';

// Initialize Gemini AI
let genAI = null;
let model = null;

if (GEMINI_API_KEY) {
  try {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    model = genAI.getGenerativeModel({
      model: GEMINI_MODEL,
      systemInstruction: MAYA_SYSTEM_PROMPT,
    });
    console.log(`✓ Gemini initialized with model: ${GEMINI_MODEL}`);
  } catch (error) {
    console.error('✗ Failed to initialize Gemini:', error.message);
  }
} else {
  console.warn('⚠ GEMINI_API_KEY not found in .env - Running in demo mode');
}

// In-memory conversation storage (for context management)
// In production, consider using Redis or a database
const conversations = new Map();

/**
 * Clean up old conversations to prevent memory leak
 */
setInterval(() => {
  const ONE_HOUR = 60 * 60 * 1000;
  const now = Date.now();
  for (const [id, conv] of conversations.entries()) {
    if (now - conv.lastAccess > ONE_HOUR) {
      conversations.delete(id);
    }
  }
}, 10 * 60 * 1000); // Clean every 10 minutes

/**
 * Get or create conversation context
 */
function getConversation(conversationId) {
  if (!conversations.has(conversationId)) {
    conversations.set(conversationId, {
      history: [],
      lastAccess: Date.now(),
    });
  }
  const conv = conversations.get(conversationId);
  conv.lastAccess = Date.now();
  return conv;
}

/**
 * Limit conversation history to prevent context overflow
 */
function limitHistory(history, maxMessages = 20) {
  if (history.length <= maxMessages) {
    return history;
  }
  // Keep the most recent messages
  return history.slice(-maxMessages);
}

/**
 * Demo response generator (fallback when API key is not configured)
 */
async function* generateDemoResponse(message) {
  const response = `سلام! من MAYA هستم، یک دستیار هوش مصنوعی که توسط کوروش دهاقین ساخته شده است.

شما پیام زیر را فرستادید:
"${message}"

در حال حاضر، اتصال به Gemini API تنظیم نشده است. برای فعال‌سازی:

1. فایل \`.env\` را در ریشه پروژه ایجاد کنید
2. کلید API خود را اضافه کنید:
   \`GEMINI_API_KEY=YOUR_API_KEY_HERE\`
3. سرور را مجدداً راه‌اندازی کنید

این یک پاسخ آزمایشی است که فقط برای توسعه استفاده می‌شود.`;

  // Simulate streaming
  for (const char of response) {
    yield char;
    await new Promise(resolve => setTimeout(resolve, 15 + Math.random() * 20));
  }
}

/**
 * POST /api/chat
 * Main chat endpoint with streaming support
 */
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Invalid message' });
    }

    if (!conversationId || typeof conversationId !== 'string') {
      return res.status(400).json({ error: 'Invalid conversationId' });
    }

    // Set headers for streaming
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Demo mode (no API key)
    if (!model) {
      console.log('📝 Demo mode - generating test response');
      for await (const chunk of generateDemoResponse(message)) {
        res.write(chunk);
      }
      res.end();
      return;
    }

    // Get conversation context
    const conversation = getConversation(conversationId);

    // Build chat history for Gemini
    const history = limitHistory(conversation.history);

    // Start chat session with history
    const chat = model.startChat({
      history: history.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      })),
      generationConfig: {
        temperature: 0.9,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      },
    });

    console.log(`💬 Processing message for conversation: ${conversationId.slice(0, 8)}...`);

    // Send message and stream response
    const result = await chat.sendMessageStream(message);

    let fullResponse = '';

    // Stream chunks to client
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullResponse += chunkText;
      res.write(chunkText);
    }

    // Update conversation history
    conversation.history.push({
      role: 'user',
      content: message,
    });

    conversation.history.push({
      role: 'assistant',
      content: fullResponse,
    });

    console.log(`✓ Response sent (${fullResponse.length} chars)`);

    res.end();

  } catch (error) {
    console.error('✗ Error in /api/chat:', error.message);

    // Handle rate limit errors
    if (error.message.includes('429') || error.message.includes('quota')) {
      res.write('\n\n[خطا: سهمیه API به پایان رسیده است. لطفاً کمی بعد دوباره امتحان کنید.]');
    } else {
      res.write('\n\n[خطا: در پردازش درخواست مشکلی پیش آمد. لطفاً دوباره تلاش کنید.]');
    }

    res.end();
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    geminiConfigured: !!GEMINI_API_KEY,
    model: GEMINI_MODEL,
    activeConversations: conversations.size,
  });
});

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log('');
  console.log('═══════════════════════════════════════════');
  console.log('  MAYA Backend Server');
  console.log('═══════════════════════════════════════════');
  console.log(`  Port: ${PORT}`);
  console.log(`  API: http://localhost:${PORT}/api/chat`);
  console.log(`  Gemini: ${GEMINI_API_KEY ? '✓ Configured' : '✗ Not configured (demo mode)'}`);
  console.log(`  Model: ${GEMINI_MODEL}`);
  console.log('═══════════════════════════════════════════');
  console.log('');
});
