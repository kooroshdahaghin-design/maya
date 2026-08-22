import { FormEvent, KeyboardEvent as ReactKeyboardEvent, MouseEvent, useEffect, useMemo, useRef, useState } from "react";

type ViewMode = "landing" | "chat";
type ModalState = { type: "delete-chat"; chatId: string } | { type: "delete-all" } | null;

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
};

type Conversation = {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: Message[];
};

const STORAGE_KEY = "maya_chats_v1";

const MAYA_CONTENT = {
  brand: {
    name: "MAYA",
    creator: "Kourosh Dahaghin",
    creatorFa: "کوروش دهاقین",
    tagline: "هوش مصنوعی، به زبان انسان.",
    description:
      "یک تجربه‌ی هوش مصنوعی برای گفتگو، یادگیری، حل مسئله، برنامه‌نویسی و خلق ایده‌های جدید.",
  },
  hero: {
    eyebrow: "Independent Persian-First Intelligence",
    title: "هوش مصنوعی، به زبان انسان.",
    description:
      "یک تجربه‌ی هوش مصنوعی برای گفتگو، یادگیری، حل مسئله، برنامه‌نویسی و خلق ایده‌های جدید.",
    primaryButton: "شروع گفتگو",
    secondaryButton: "درباره MAYA",
  },
  about: {
    title: "MAYA چیست؟",
    description:
      "MAYA یک پروژه‌ی مستقل هوش مصنوعی است که توسط کوروش دهاقین توسعه داده شده است.",
    description2:
      "هدف MAYA ساخت یک تجربه‌ی مدرن، طبیعی و فارسی‌محور برای تعامل با هوش مصنوعی است.",
  },
  philosophy: {
    title: "Think. Create. Evolve.",
    titleFa: "فکر کن. بساز. تکامل بده.",
    description: "MAYA برای ایده‌هایی ساخته شده است که هنوز ساخته نشده‌اند.",
  },
  model: {
    title: "MAYA LANGUAGE MODEL",
    description:
      "MAYA حول تعامل طبیعی انسان با هوش مصنوعی طراحی شده است و معماری آن برای یکپارچه‌سازی با زیرساخت‌های مختلف آماده است.",
    stats: [
      { label: "Model", value: "MAYA" },
      { label: "Focus", value: "Persian-first AI" },
      { label: "Interaction", value: "Natural Language" },
      { label: "Architecture", value: "Configurable" },
      { label: "Generation", value: "Streaming" },
      { label: "Memory", value: "Local Conversation Memory" },
    ],
  },
  capabilities: [
    {
      number: "01",
      title: "Natural Language",
      description: "درک زبان طبیعی",
    },
    {
      number: "02",
      title: "Reasoning",
      description: "استدلال و حل مسئله",
    },
    {
      number: "03",
      title: "Programming",
      description: "برنامه‌نویسی",
    },
    {
      number: "04",
      title: "Learning",
      description: "یادگیری",
    },
    {
      number: "05",
      title: "Creative Intelligence",
      description: "خلق و ایده‌پردازی",
    },
    {
      number: "06",
      title: "Memory",
      description: "حافظه گفتگو",
    },
  ],
  technology: {
    title: "Technology",
    description:
      "MAYA به شکلی طراحی شده که با زیرساخت‌های متنوع از FastAPI تا Node.js، Ollama، vLLM و APIهای سازگار با OpenAI به سادگی متصل شود.",
  },
  cta: {
    title: "Talk to MAYA.",
    titleFa: "با MAYA صحبت کنید.",
    description: "یک گفتگو را شروع کنید.",
    button: "شروع گفتگو",
  },
  chat: {
    welcomeTitle: "MAYA",
    welcomeMessage: "سلام، من MAYA هستم.",
    welcomeSubtitle: "چه چیزی در ذهن شماست؟",
    inputPlaceholder: "از MAYA چیزی بپرس...",
    status: "ONLINE",
  },
  footer: {
    text: "© 2026 MAYA",
    builtFa: "ساخته شده توسط کوروش دهاقین",
    builtEn: "Built by Kourosh Dahaghin",
  },
};

const MAYA_API = {
  endpoint: "/api/chat",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const defaultChatTitle = "گفتگوی جدید";

const truncateTitle = (text: string) => {
  const normalized = text.trim();
  if (!normalized) return defaultChatTitle;
  return normalized.length > 35 ? `${normalized.slice(0, 35)}...` : normalized;
};

const formatTime = (timestamp: number) =>
  new Intl.DateTimeFormat("fa-IR", { hour: "2-digit", minute: "2-digit" }).format(timestamp);

const demoMayaResponse = (message: string) => {
  const trimmed = message.trim();
  return `متوجه شدم: «${trimmed}»\n\nمن MAYA هستم و می توانم این موضوع را مرحله به مرحله با شما بررسی کنم. اگر بخواهید، پاسخ را با جزئیات عملی، مثال واقعی و مسیر پیشنهادی ادامه می دهم.`;
};

const MayaAPI = {
  async chat(message: string, conversationId: string) {
    const response = await fetch(MAYA_API.endpoint, {
      method: MAYA_API.method,
      headers: MAYA_API.headers,
      body: JSON.stringify({ message, conversationId }),
    });
    if (!response.ok) {
      throw new Error("Request failed");
    }
    return response.json();
  },
  async stream(message: string, conversationId: string, onToken: (token: string) => void) {
    try {
      const response = await fetch(MAYA_API.endpoint, {
        method: MAYA_API.method,
        headers: MAYA_API.headers,
        body: JSON.stringify({ message, conversationId, stream: true }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Streaming unavailable");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let complete = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        complete += chunk;
        onToken(chunk);
      }

      return complete;
    } catch {
      const fallback = demoMayaResponse(message);
      for (const char of fallback) {
        onToken(char);
        await wait(20 + Math.random() * 25);
      }
      return fallback;
    }
  },
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<ViewMode>("landing");
  const [transitioning, setTransitioning] = useState<"to-chat" | "to-landing" | null>(null);
  const [waveOrigin, setWaveOrigin] = useState({ x: 0, y: 0 });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [chats, setChats] = useState<Conversation[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [memoryOpen, setMemoryOpen] = useState(false);
  const [memorySearch, setMemorySearch] = useState("");
  const [modal, setModal] = useState<ModalState>(null);

  const [input, setInput] = useState("");
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const [thinkingMessageId, setThinkingMessageId] = useState<string | null>(null);
  const [composerReady, setComposerReady] = useState(false);

  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const activeChat = useMemo(
    () => chats.find((chat) => chat.id === activeChatId) ?? null,
    [chats, activeChatId],
  );

  const filteredChats = useMemo(() => {
    const q = memorySearch.trim().toLowerCase();
    if (!q) {
      return [...chats].sort((a, b) => b.updatedAt - a.updatedAt);
    }
    return [...chats]
      .filter((chat) => {
        const inTitle = chat.title.toLowerCase().includes(q);
        const inMessages = chat.messages.some((msg) => msg.content.toLowerCase().includes(q));
        return inTitle || inMessages;
      })
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }, [chats, memorySearch]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as Conversation[];
      if (!Array.isArray(parsed)) return;
      setChats(parsed);
      const latest = [...parsed].sort((a, b) => b.updatedAt - a.updatedAt)[0];
      if (latest) setActiveChatId(latest.id);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const container = chatScrollRef.current;
    if (!container || view !== "chat") return;
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [activeChat?.messages, thinkingMessageId, view]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMemoryOpen(false);
        setModal(null);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.15 },
    );
    revealTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    if (view !== "chat") return;
    setComposerReady(false);
    const timer = window.setTimeout(() => setComposerReady(true), 180);
    return () => window.clearTimeout(timer);
  }, [view]);

  const createConversation = () => {
    const timestamp = Date.now();
    const convo: Conversation = {
      id: createId(),
      title: defaultChatTitle,
      createdAt: timestamp,
      updatedAt: timestamp,
      messages: [],
    };
    setChats((prev) => [convo, ...prev]);
    setActiveChatId(convo.id);
    return convo;
  };

  const updateChat = (chatId: string, updater: (chat: Conversation) => Conversation) => {
    setChats((prev) => prev.map((chat) => (chat.id === chatId ? updater(chat) : chat)));
  };

  const openChatExperience = (event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget.getBoundingClientRect();
    setWaveOrigin({ x: target.left + target.width / 2, y: target.top + target.height / 2 });
    setTransitioning("to-chat");
    setMobileNavOpen(false);
    window.setTimeout(() => {
      setView("chat");
      setTransitioning(null);
    }, 860);
  };

  const backToLanding = (event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget.getBoundingClientRect();
    setWaveOrigin({ x: target.left + target.width / 2, y: target.top + target.height / 2 });
    setTransitioning("to-landing");
    setMemoryOpen(false);
    window.setTimeout(() => {
      setView("landing");
      setTransitioning(null);
    }, 820);
  };

  const handleNewChat = () => {
    createConversation();
    setInput("");
    setMemoryOpen(false);
  };

  const removeChat = (chatId: string) => {
    setChats((prev) => {
      const remaining = prev.filter((chat) => chat.id !== chatId).sort((a, b) => b.updatedAt - a.updatedAt);
      if (activeChatId === chatId) {
        setActiveChatId(remaining[0]?.id ?? null);
      }
      return remaining;
    });
    setModal(null);
  };

  const removeAllChats = () => {
    localStorage.removeItem(STORAGE_KEY);
    setChats([]);
    setActiveChatId(null);
    setInput("");
    setModal(null);
    setMemoryOpen(false);
  };

  const autoResizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "0px";
    const next = Math.min(el.scrollHeight, 120);
    el.style.height = `${next}px`;
  };

  useEffect(() => autoResizeTextarea(), [input]);

  const streamMayaResponse = async (conversationId: string, assistantMessageId: string, prompt: string) => {
    setThinkingMessageId(assistantMessageId);
    await wait(700 + Math.random() * 300);
    setThinkingMessageId(null);
    setStreamingMessageId(assistantMessageId);

    let generated = "";
    await MayaAPI.stream(prompt, conversationId, (token) => {
      generated += token;
      updateChat(conversationId, (chat) => ({
        ...chat,
        updatedAt: Date.now(),
        messages: chat.messages.map((msg) =>
          msg.id === assistantMessageId
            ? {
                ...msg,
                content: generated,
              }
            : msg,
        ),
      }));
    });

    setStreamingMessageId(null);
  };

  const sendCurrentMessage = async () => {
    const value = input.trim();
    if (!value || streamingMessageId) return;

    const targetChat = activeChat ?? createConversation();
    const now = Date.now();
    const userMessage: Message = {
      id: createId(),
      role: "user",
      content: value,
      createdAt: now,
    };
    const assistantMessage: Message = {
      id: createId(),
      role: "assistant",
      content: "",
      createdAt: now + 1,
    };

    updateChat(targetChat.id, (chat) => {
      const nextTitle =
        chat.messages.length === 0 && chat.title === defaultChatTitle
          ? truncateTitle(value)
          : chat.title;
      return {
        ...chat,
        title: nextTitle,
        updatedAt: Date.now(),
        messages: [...chat.messages, userMessage, assistantMessage],
      };
    });
    setInput("");
    await streamMayaResponse(targetChat.id, assistantMessage.id, value);
  };

  const handleSend = async (event: FormEvent) => {
    event.preventDefault();
    await sendCurrentMessage();
  };

  const handleComposerEnter = async (event: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      await sendCurrentMessage();
    }
  };

  const showChatWelcome = !activeChat || activeChat.messages.length === 0;

  return (
    <div className="maya-app">
      <div className="maya-bg" aria-hidden="true">
        <div className="bg-radial" />
        <div className="bg-particles">
          {Array.from({ length: 32 }).map((_, index) => (
            <span
              key={`particle-${index}`}
              style={
                {
                  "--x": `${Math.random() * 100}%`,
                  "--y": `${Math.random() * 100}%`,
                  "--d": `${8 + Math.random() * 10}s`,
                  "--s": `${Math.random() * 1.8 + 0.4}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
        <div className="bg-noise" />
      </div>

      {isLoading && (
        <div className="maya-loader" role="status" aria-live="polite">
          <h1>MAYA</h1>
          <div className="loader-line" />
          <p>
            INITIALIZING MAYA
            <span className="loader-dots">...</span>
          </p>
        </div>
      )}

      <div className={`transition-wave ${transitioning ? "is-active" : ""}`} style={{ left: waveOrigin.x, top: waveOrigin.y }} />

      <main className={`main-shell ${isLoading ? "is-blurred" : ""}`}>
        {view === "landing" && (
          <section className={`landing ${transitioning === "to-chat" ? "is-exiting" : ""}`}>
            <header className={`landing-nav ${scrolled ? "is-scrolled" : ""}`}>
              <button className="brand-lockup" aria-label="MAYA Home">
                <span className="brand-dot" />
                {MAYA_CONTENT.brand.name}
              </button>

              <nav className={`nav-links ${mobileNavOpen ? "is-open" : ""}`} aria-label="Main navigation">
                <a href="#model">Model</a>
                <a href="#capabilities">Capabilities</a>
                <a href="#technology">Technology</a>
                <a href="#about">About</a>
                <button className="ghost-btn" onClick={openChatExperience}>
                  Chat with MAYA
                </button>
              </nav>

              <button
                className="mobile-menu-btn"
                aria-label="Toggle menu"
                onClick={() => setMobileNavOpen((prev) => !prev)}
              >
                <span />
                <span />
              </button>
            </header>

            <section className="hero" data-reveal>
              <div className="hero-core" aria-hidden="true">
                <div className="orb-shell" />
                <div className="orb-ring" />
              </div>
              <p className="hero-eyebrow">{MAYA_CONTENT.hero.eyebrow}</p>
              <h1>{MAYA_CONTENT.brand.name}</h1>
              <h2 dir="rtl">{MAYA_CONTENT.hero.title}</h2>
              <p className="hero-desc" dir="rtl">
                {MAYA_CONTENT.hero.description}
              </p>
              <div className="creator-lines" dir="rtl">
                <p>ساخته شده توسط {MAYA_CONTENT.brand.creatorFa}</p>
                <p dir="ltr">Built by {MAYA_CONTENT.brand.creator}</p>
              </div>
              <div className="hero-actions">
                <button className="primary-btn" onClick={openChatExperience}>
                  {MAYA_CONTENT.hero.primaryButton}
                </button>
                <a className="secondary-btn" href="#about">
                  {MAYA_CONTENT.hero.secondaryButton}
                </a>
              </div>
            </section>

            <section id="about" className="editorial" data-reveal>
              <h3>{MAYA_CONTENT.about.title}</h3>
              <p dir="rtl">{MAYA_CONTENT.about.description}</p>
              <p dir="rtl">{MAYA_CONTENT.about.description2}</p>
            </section>

            <section className="philosophy" data-reveal>
              <h3>{MAYA_CONTENT.philosophy.title}</h3>
              <p dir="rtl">{MAYA_CONTENT.philosophy.titleFa}</p>
              <small dir="rtl">{MAYA_CONTENT.philosophy.description}</small>
            </section>

            <section id="model" className="model" data-reveal>
              <div>
                <h3>{MAYA_CONTENT.model.title}</h3>
                <p dir="rtl">{MAYA_CONTENT.model.description}</p>
              </div>
              <div className="model-visual" aria-hidden="true">
                <div className="core-center" />
                <div className="orbit orbit-a" />
                <div className="orbit orbit-b" />
                <div className="orbit orbit-c" />
              </div>
            </section>

            <section className="model-grid" data-reveal>
              {MAYA_CONTENT.model.stats.map((stat) => (
                <div key={stat.label}>
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                </div>
              ))}
            </section>

            <section id="capabilities" className="capabilities" data-reveal>
              <h3>Capabilities</h3>
              <div>
                {MAYA_CONTENT.capabilities.map((capability, index) => (
                  <article key={capability.number} style={{ animationDelay: `${index * 60}ms` }}>
                    <span>{capability.number}</span>
                    <h4>{capability.title}</h4>
                    <p dir="rtl">{capability.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section id="technology" className="technology" data-reveal>
              <h3>{MAYA_CONTENT.technology.title}</h3>
              <p dir="rtl">{MAYA_CONTENT.technology.description}</p>
            </section>

            <section className="cta" data-reveal>
              <h3>{MAYA_CONTENT.cta.title}</h3>
              <p dir="rtl">{MAYA_CONTENT.cta.titleFa}</p>
              <small dir="rtl">{MAYA_CONTENT.cta.description}</small>
              <button className="primary-btn" onClick={openChatExperience}>
                {MAYA_CONTENT.cta.button}
              </button>
            </section>

            <footer className="landing-footer" data-reveal>
              <p>{MAYA_CONTENT.brand.name}</p>
              <p dir="rtl">{MAYA_CONTENT.footer.builtFa}</p>
              <p>{MAYA_CONTENT.footer.builtEn}</p>
              <p>{MAYA_CONTENT.footer.text}</p>
            </footer>
          </section>
        )}

        {view === "chat" && (
          <section className={`chat-shell ${transitioning === "to-landing" ? "is-exiting" : ""}`}>
            <header className="chat-header">
              <div className="chat-brand">
                <span className="brand-dot" />
                <strong>{MAYA_CONTENT.brand.name}</strong>
                <span className="status-pill">
                  <i />
                  {MAYA_CONTENT.chat.status}
                </span>
              </div>
              <div className="chat-controls">
                <button
                  className={`memory-toggle ${memoryOpen ? "is-open" : ""}`}
                  aria-label="Open memory"
                  aria-expanded={memoryOpen}
                  onClick={() => setMemoryOpen((prev) => !prev)}
                >
                  <span />
                  <span />
                </button>
                <button className="back-btn" aria-label="Back to landing" onClick={backToLanding}>
                  Back
                </button>
              </div>
            </header>

            <div className="chat-stream" ref={chatScrollRef}>
              <div className="chat-width">
                {showChatWelcome && (
                  <div className="chat-welcome">
                    <div className="welcome-orb-wrap" aria-hidden="true">
                      <div className="welcome-orb" />
                      <div className="welcome-ring" />
                    </div>
                    <h2>{MAYA_CONTENT.chat.welcomeTitle}</h2>
                    <p dir="rtl">{MAYA_CONTENT.chat.welcomeMessage}</p>
                    <small dir="rtl">{MAYA_CONTENT.chat.welcomeSubtitle}</small>
                  </div>
                )}

                {activeChat?.messages.map((message) => (
                  <article key={message.id} className={`chat-message ${message.role}`}>
                    {message.role === "assistant" && <label>MAYA</label>}
                    {thinkingMessageId === message.id ? (
                      <div className="thinking-dots" aria-label="MAYA is thinking">
                        <span />
                        <span />
                        <span />
                      </div>
                    ) : (
                      <p dir="rtl">
                        {message.content}
                        {streamingMessageId === message.id && <i className="cursor" />}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>

            <form className={`composer ${composerReady ? "is-ready" : ""}`} onSubmit={handleSend}>
              <button type="button" aria-label="Add context" className="add-btn">
                +
              </button>
              <textarea
                ref={textareaRef}
                value={input}
                dir="rtl"
                rows={1}
                maxLength={1200}
                aria-label="Message MAYA"
                placeholder={MAYA_CONTENT.chat.inputPlaceholder}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleComposerEnter}
              />
              <button type="submit" aria-label="Send message" className="send-btn" disabled={!input.trim() || !!streamingMessageId}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 12h13" />
                  <path d="M12 4l8 8-8 8" />
                </svg>
              </button>
            </form>

            <p className="signature">KOOROSH</p>

            <div className={`memory-overlay ${memoryOpen ? "is-open" : ""}`} onClick={() => setMemoryOpen(false)} />
            <aside className={`memory-sidebar ${memoryOpen ? "is-open" : ""}`} aria-label="Memory sidebar">
              <header>
                <div>
                  <h3>Memory</h3>
                  <p>Conversation history</p>
                </div>
                <button aria-label="Close memory" onClick={() => setMemoryOpen(false)}>
                  ×
                </button>
              </header>

              <button className="new-chat" onClick={handleNewChat}>
                + گفتگوی جدید
              </button>

              <label className="search-wrap">
                <input
                  value={memorySearch}
                  onChange={(event) => setMemorySearch(event.target.value)}
                  placeholder="جستجوی گفتگو..."
                  dir="rtl"
                  aria-label="Search chats"
                />
              </label>

              <div className="memory-list">
                {filteredChats.length === 0 ? (
                  <div className="empty-memory">
                    <div className="empty-icon">◌</div>
                    <h4 dir="rtl">هنوز گفتگویی وجود ندارد</h4>
                    <p dir="rtl">یک گفتگوی جدید با MAYA شروع کنید.</p>
                  </div>
                ) : (
                  filteredChats.map((chat) => (
                    <button
                      key={chat.id}
                      className={`memory-item ${chat.id === activeChatId ? "is-active" : ""}`}
                      onClick={() => {
                        setActiveChatId(chat.id);
                        setMemoryOpen(false);
                      }}
                    >
                      <span className="mini-brand">M</span>
                      <div>
                        <strong dir="rtl">{chat.title}</strong>
                        <p dir="rtl">{(chat.messages.at(-1)?.content || "...").slice(0, 52)}</p>
                        <time>{formatTime(chat.updatedAt)}</time>
                      </div>
                      <i
                        role="button"
                        aria-label="Delete chat"
                        tabIndex={0}
                        onClick={(event) => {
                          event.stopPropagation();
                          setModal({ type: "delete-chat", chatId: chat.id });
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            event.stopPropagation();
                            setModal({ type: "delete-chat", chatId: chat.id });
                          }
                        }}
                      >
                        ×
                      </i>
                    </button>
                  ))
                )}
              </div>

              <button className="delete-all" onClick={() => setModal({ type: "delete-all" })}>
                پاک کردن تمام حافظه
              </button>
            </aside>

            {modal && (
              <div className="modal-wrap" role="dialog" aria-modal="true">
                <div className="modal-panel">
                  {modal.type === "delete-chat" ? (
                    <>
                      <h4 dir="rtl">حذف گفتگو</h4>
                      <p dir="rtl">این گفتگو و تمام پیام های ذخیره شده آن حذف خواهد شد.</p>
                      <div>
                        <button onClick={() => setModal(null)}>انصراف</button>
                        <button onClick={() => removeChat(modal.chatId)}>حذف گفتگو</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <h4 dir="rtl">پاک کردن تمام حافظه</h4>
                      <p dir="rtl">تمام گفتگوهای ذخیره شده این مرورگر حذف خواهند شد. این عملیات قابل بازگشت نیست.</p>
                      <div>
                        <button onClick={() => setModal(null)}>انصراف</button>
                        <button onClick={removeAllChats}>پاک کردن همه</button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
