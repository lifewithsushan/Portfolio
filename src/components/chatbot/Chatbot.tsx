import { type KeyboardEvent, useState, useRef, useEffect } from "react";
import { FiMessageSquare, FiRotateCcw, FiSend, FiX } from "react-icons/fi";
import { CONTACT_INFO } from "@/data/contact";

type Message = {
  from: "bot" | "user";
  text: string;
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";

const INITIAL_MESSAGE: Message = {
  from: "bot",
  text: "Hey there! I manage everything about Sushan — skills, projects, experience, certifications, and contact. Ask in English, नेपाली, 日本語, or any language!",
};

const quickPrompts = [
  { label: "Skills", query: "What are his skills?" },
  { label: "Projects", query: "Tell me about his projects" },
  { label: "Experience", query: "What is his experience?" },
  { label: "Contact", query: "How can I contact him?" },
  { label: "नेपाली", query: "नमस्ते, सुशनको सीप र प्रोजेक्टहरू के के छन्?" },
  { label: "日本語", query: "こんにちは。スシャンについて教えてください。" },
];

type ChatLang = "ne" | "ne-rom" | "ja" | "ko" | "zh" | "ar" | "hi" | "es" | "fr" | "en";

function detectChatLanguage(message: string): ChatLang {
  if (/[\u3040-\u30FF]/.test(message)) return "ja";
  if (/[\uAC00-\uD7AF\u1100-\u11FF]/.test(message)) return "ko";
  if (/[\u4E00-\u9FFF]/.test(message)) return "zh";
  if (/[\u0600-\u06FF]/.test(message)) return "ar";
  if (/[\u0900-\u097F]/.test(message)) {
    const isNepaliSpecific = /हुनुहुन्छ|गर्नुहुन्छ|गर्नुहोस्|सक्नुहुन्छ|तपाईं|तपाईको|सम्पर्क|प्रोजेक्टहरू|छन्|छैन|मेरो|हाम्रो|कसरी|कहाँ/.test(message);
    const isHindiSpecific = /क्या|कैसे|आपका|आपकी|आपके|बताइए|बताओ|चाहिए|संपर्क|मेरा|मेरी|कहां|कहाँ\s+रहते|हैं|(?<!\S)है(?!\S)/.test(message);
    if (isHindiSpecific && !isNepaliSpecific) return "hi";
    return "ne";
  }
  if (
    /(?:\b(?:namaste|namaskar|sanchai|kasto|kasari|chha|cha|xa|haru|garne|garnu|huncha|hunchha|bhannus|bataunus|dhanyabad|dhanyawad|tapaiko|tapai|ramro|samparka|sikaune|banayeko|kahan|kaha|kati|kun|kaam|malai|timro|haina|chaina|bhanda|barema|baarema|sikna|hunxa|garxan|garnuhuncha|garira)\b|\b(?:sushan|skill|skills|project|projects|contact|email|phone|experience|resume|location|certifications?)\s+ko\b|\bko\s+(?:skill|skills|project|projects|contact|email|phone|experience|resume|baare|bare)\b)/i.test(
      message
    )
  ) {
    return "ne-rom";
  }
  if (/[¿¡]|\b(hola|gracias|sobre|proyecto|proyectos|habilidades|experiencia|contacto|cómo|qué|dónde|puedo|trabajar)\b/i.test(message)) {
    return "es";
  }
  if (/\b(bonjour|salut|merci|comment|projet|projets|compétences|expérience|contacter|travailler|avec|pourquoi)\b/i.test(message)) {
    return "fr";
  }
  return "en";
}

function getLocalFallbackReply(message: string): string {
  const lang = detectChatLanguage(message);
  const m = message.toLowerCase();

  if (lang === "ja") {
    return `スシャン（Sushan KC Khatri）はネパール拠点のフルスタック開発者・AI/MLエンジニアです。詳細は ${CONTACT_INFO.email} または ${CONTACT_INFO.phoneDisplay} までお問い合わせください。`;
  }
  if (lang === "ko") {
    return `수샨(Sushan KC Khatri)은 네팔 기반의 풀스택 개발자 겸 AI/ML 엔지니어입니다. 문의는 ${CONTACT_INFO.email} 또는 ${CONTACT_INFO.phoneDisplay} 로 연락해 주세요.`;
  }
  if (lang === "zh") {
    return `Sushan KC Khatri 是一位来自尼泊尔的全栈开发工程师兼 AI/ML 工程师。欢迎通过 ${CONTACT_INFO.email} 或 ${CONTACT_INFO.phoneDisplay} 联系他。`;
  }
  if (lang === "ar") {
    return `سوشان (Sushan KC Khatri) مطور Full Stack ومهندس AI/ML مقيم في نيبال. للتواصل: ${CONTACT_INFO.email} أو ${CONTACT_INFO.phoneDisplay}.`;
  }
  if (lang === "hi") {
    return `सुशन (Sushan KC Khatri) नेपाल स्थित Full Stack Developer और AI/ML Engineer हैं। संपर्क करें: ${CONTACT_INFO.email} या ${CONTACT_INFO.phoneDisplay}.`;
  }
  if (lang === "es") {
    return `Sushan KC Khatri es desarrollador Full Stack e ingeniero de AI/ML en Nepal. Contáctalo en ${CONTACT_INFO.email} o ${CONTACT_INFO.phoneDisplay}.`;
  }
  if (lang === "fr") {
    return `Sushan KC Khatri est développeur Full Stack et ingénieur AI/ML au Népal. Contact : ${CONTACT_INFO.email} ou ${CONTACT_INFO.phoneDisplay}.`;
  }

  if (lang === "ne") {
    if (/नमस्ते|नमस्कार|हेलो|हाई|सञ्चै|कस्तो/.test(m)) {
      return "नमस्ते! म सुशन केसी खत्रीको बारेमा सीप, प्रोजेक्ट, अनुभव, प्रमाणपत्र, र सम्पर्क जानकारी दिन सक्छु। तपाईं के जान्न चाहनुहुन्छ?";
    }
    if (/सीप|स्किल|टेक|प्रविधि|पाइथन|रियाक्ट|skill|tech|python|react|fastapi|docker/i.test(m)) {
      return "सुशनले Python, JavaScript, React, Tailwind CSS, FastAPI, REST API, JWT, PostgreSQL, MySQL, Pandas, NumPy, Matplotlib, Machine Learning, Git, Linux र Docker सँग काम गर्नुहुन्छ।";
    }
    if (/प्रोजेक्ट|परियोजना|काम|बनाएको|project|ecommerce|banking/i.test(m)) {
      return "सुशनका प्रमुख प्रोजेक्टहरू: १) EV Air Quality Analysis (काठमाडौं), २) Student Performance Data Analysis, ३) Python Banking Management System, र ४) Full Stack Ecommerce Platform (FastAPI + React)।";
    }
    if (/अनुभव|शिक्षक|पढाउने|अर्निको|सेल्स|experience|teach|arniko/i.test(m)) {
      return "सुशन Full Stack Developer & AI/ML Engineer हुनुहुन्छ। उहाँ Arniko International Academy मा Python पढाउनुहुन्छ र पहिले The IT Company मा टेक्निकल सेल्समा काम गर्नुहुन्थ्यो।";
    }
    if (/प्रमाणपत्र|सर्टिफिकेट|पुरस्कार|अवार्ड|चेस|certif|award/i.test(m)) {
      return "सुशनसँग Python Essentials (Cisco), Data Analysis with Python (Coursera), र RHCSA Track (Red Hat) प्रमाणपत्र छन्, साथै 100% Merit Scholarship, Best Mentor Award र Chess Gold Medal।";
    }
    if (/सम्पर्क|इमेल|फोन|नम्बर|ह्वाट्सएप|भाइबर|contact|email|phone|whatsapp|viber/i.test(m)) {
      return `सुशनलाई ${CONTACT_INFO.email} मा इमेल वा WhatsApp / Viber मा ${CONTACT_INFO.phoneDisplay} मा सम्पर्क गर्न सक्नुहुन्छ।`;
    }
    if (/कहाँ|ठाउँ|बस्ने|ललितपुर|सातदोबाटो|नेपाल|location/i.test(m)) {
      return `सुशन ${CONTACT_INFO.location} मा बस्नुहुन्छ र रिमोट अवसरहरूका लागि खुला हुनुहुन्छ।`;
    }
    if (/बायोडाटा|रिज्युम|सिभी|resume|cv/i.test(m)) {
      return "तपाईंले Hero वा Experience सेक्सनको Resume बटनबाट सुशनको रिज्युम डाउनलोड गर्न सक्नुहुन्छ।";
    }
    if (/धन्यवाद|थ्याङ्क्स|राम्रो|thank/i.test(m)) {
      return "तपाईंलाई पनि धन्यवाद! अरू केही जान्न मन भए सोध्नुहोस्।";
    }
    return "म सुशनको सीप, प्रोजेक्ट, अनुभव, प्रमाणपत्र वा सम्पर्कबारे मद्दत गर्न सक्छु। नेपाली, English वा जुनसुकै भाषामा सोध्नुहोस्!";
  }

  if (lang === "ne-rom") {
    if (/\b(namaste|namaskar|hello|hi|hey|sanchai|kasto)\b/i.test(m)) {
      return "Namaste! Ma Sushan ko skills, projects, experience, certifications, ra contact bare jankari dina sakchu. Tapai k janna chahanuhuncha?";
    }
    if (/\b(skill|skills|stack|tech|python|react|fastapi|docker|postgres|kaam)\b/i.test(m)) {
      return "Sushan le Python, JavaScript, React, Tailwind CSS, FastAPI, REST API, JWT, PostgreSQL, MySQL, Pandas, NumPy, Matplotlib, Machine Learning, Git, Linux, ra Docker sanga kaam garnuhuncha.";
    }
    if (/\b(project|projects|banayeko|ecommerce|ev|student|banking)\b/i.test(m)) {
      return "Sushan ko pramukh projects: 1) EV Air Quality Analysis (Kathmandu), 2) Student Performance Data Analysis, 3) Python Banking Management System, ra 4) Full Stack Ecommerce Platform (FastAPI + React).";
    }
    if (/\b(experience|teach|teacher|arniko|sales|company|job|sikaune)\b/i.test(m)) {
      return "Sushan Full Stack Developer & AI/ML Engineer hunuhuncha. Uhale Arniko International Academy ma Python sikaunuhuncha ra pahile The IT Company ma technical sales garnuhunthyo.";
    }
    if (/\b(certif|certificate|certifications|award|merit|chess|mentor)\b/i.test(m)) {
      return "Sushan sanga Python Essentials (Cisco), Data Analysis with Python (Coursera), ra RHCSA Track (Red Hat) certifications chan, sathai 100% Merit Scholarship, Best Mentor Award, ra Chess Gold Medal.";
    }
    if (/\b(contact|samparka|email|phone|call|whatsapp|viber|hire|freelance|number)\b/i.test(m)) {
      return `Sushan lai ${CONTACT_INFO.email} ma email wa WhatsApp / Viber ma ${CONTACT_INFO.phoneDisplay} ma samparka garna saknuhuncha.`;
    }
    if (/\b(location|kahan|kaha|where|live|satdobato|lalitpur|nepal)\b/i.test(m)) {
      return `Sushan ${CONTACT_INFO.location} ma basnuhuncha ra worldwide remote opportunities ko lagi khula hunuhuncha.`;
    }
    if (/\b(resume|cv|download)\b/i.test(m)) {
      return "Tapai le Hero wa Experience section ko Resume button bata Sushan ko resume download garna saknuhuncha.";
    }
    if (/\b(dhanyabad|dhanyawad|thank|thanks|ramro)\b/i.test(m)) {
      return "Tapai lai pani dhanyabad! Aru kehi janna man bhaye sodhnuhos.";
    }
    return "Ma Sushan ko skills, projects, experience, certifications, wa contact bare sahayog garna sakchu. Nepali, Roman Nepali, English, wa jun sukai bhasha ma sodhnuhos!";
  }

  if (/^(hello|hi|hey|yo|howdy|good morning|good evening)\b/i.test(m)) {
    return "Hey! I can tell you about Sushan's skills, projects, experience, certifications, resume, or how to reach him — in English, नेपाली, or any language!";
  }
  if (/skill|stack|tech|python|react|fastapi|docker|postgres/i.test(m)) {
    return "Sushan works with Python, JavaScript, FastAPI, React, Tailwind CSS, PostgreSQL, MySQL, Pandas, NumPy, Matplotlib, Git, Linux, Docker, and ML fundamentals.";
  }
  if (/project|work|built|ecommerce|ev|student|banking/i.test(m)) {
    return "Featured projects include an EV Air-Quality Analysis (Kathmandu), Student Performance Analytics, a Python Banking System, and a Full Stack Ecommerce Platform (FastAPI + React).";
  }
  if (/experience|teach|arniko|sales|job|career/i.test(m)) {
    return "Sushan is a Full Stack Developer & AI/ML Engineer who teaches Python at Arniko International Academy and previously handled technical sales at The IT Company.";
  }
  if (/certif|award|merit|chess|mentor/i.test(m)) {
    return "Certifications include Python Essentials (Cisco), Data Analysis with Python (Coursera), and RHCSA Track (Red Hat), alongside a 100% Merit Scholarship, Best Mentor Award, and Chess Gold Medal.";
  }
  if (/resume|cv|download/i.test(m)) {
    return "You can download Sushan's resume directly from the Resume button in the Hero or Experience section.";
  }
  if (/location|where|live|nepal|lalitpur|satdobato/i.test(m)) {
    return `Sushan is based in ${CONTACT_INFO.location} and is open to remote opportunities worldwide.`;
  }
  if (/contact|reach|email|phone|whatsapp|viber|linkedin|github|hire|freelance/i.test(m)) {
    return `You can reach Sushan via the Contact form below, by email at ${CONTACT_INFO.email}, or on WhatsApp / Viber at ${CONTACT_INFO.phoneDisplay}.`;
  }
  if (/thank|thanks|awesome|great|nice/i.test(m)) {
    return "You're welcome! Let me know if you want to explore anything else on Sushan's portfolio.";
  }
  return `Ask me about Sushan's skills, projects, experience, certifications, or reach him via ${CONTACT_INFO.email} — in English, नेपाली, or any language!`;
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-label="Typing">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--text)]/50" style={{ animationDelay: "0ms" }} />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--text)]/50" style={{ animationDelay: "150ms" }} />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--text)]/50" style={{ animationDelay: "300ms" }} />
    </span>
  );
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const [showWakeHint, setShowWakeHint] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!loading) {
      setShowWakeHint(false);
      return;
    }
    const timer = window.setTimeout(() => setShowWakeHint(true), 4000);
    return () => window.clearTimeout(timer);
  }, [loading]);

  const clearChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setShowWakeHint(false);
    inputRef.current?.focus();
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const sendMessage = async (textToSend: string) => {
    const t = textToSend.trim();
    if (!t || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { from: "user", text: t }]);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: t }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setMessages((prev) => [...prev, { from: "bot", text: data.reply || getLocalFallbackReply(t) }]);
    } catch {
      setMessages((prev) => [...prev, { from: "bot", text: getLocalFallbackReply(t) }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="AI Assistant chat"
          className="w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[var(--border)] shadow-2xl bg-[var(--surface-elevated)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[var(--primary)]">AI Assistant</p>
              <p className="mt-1 text-sm font-medium text-[var(--text)]">Ask in any language</p>
            </div>
            <div className="flex items-center gap-2">
              {messages.length > 1 && (
                <button
                  type="button"
                  aria-label="Clear chat"
                  title="Clear chat"
                  onClick={clearChat}
                  disabled={loading}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-[var(--primary)]/30 hover:text-[var(--primary)] disabled:opacity-40"
                >
                  <FiRotateCcw size={13} />
                </button>
              )}
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-[var(--primary)]/30 hover:text-[var(--text)]"
              >
                <FiX size={14} />
              </button>
            </div>
          </div>

          <div className="max-h-[min(320px,50dvh)] space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-6 ${
                  msg.from === "bot"
                    ? "border border-[var(--border)] bg-[var(--card-bg)] text-[var(--text)]/85"
                    : "ml-auto bg-[var(--primary)]/15 text-[var(--primary)]"
                }`}
              >
                {msg.text}
              </div>
            ))}
            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickPrompts.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => sendMessage(item.query)}
                    className="rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1 text-xs text-[var(--muted)] transition hover:border-[var(--primary)]/40 hover:text-[var(--primary)]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
            {loading && (
              <div className="max-w-[88%] space-y-1.5 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-4 py-3 text-sm text-[var(--text)]/80">
                <TypingDots />
                {showWakeHint && (
                  <p className="text-[11px] leading-snug text-[var(--muted)]">
                    Waking up AI server&hellip; first reply after idle time may take ~30&ndash;50s.
                  </p>
                )}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-[var(--border)] p-4">
            <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-1.5 focus-within:border-[var(--primary)]/40">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    sendMessage(input);
                  }
                }}
                aria-label="Ask a question about Sushan"
                placeholder="Ask in English, नेपाली, or any language..."
                disabled={loading}
                className="w-full bg-transparent px-3 py-2 text-sm outline-none text-[var(--text)] placeholder:text-[var(--text)]/45 disabled:opacity-50"
              />
              <button
                type="button"
                aria-label="Send message"
                onClick={() => sendMessage(input)}
                disabled={loading || !input.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)] text-[#0a0a0a] transition hover:brightness-110 disabled:opacity-50"
              >
                <FiSend size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? "Close AI assistant chat" : "Open AI assistant chat"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flip-btn group"
        style={{ perspective: "600px" }}
      >
        <div
          className="flip-btn-inner relative"
          style={{ transformStyle: "preserve-3d", transition: "transform 0.5s" }}
        >
          <div
            className="flip-btn-front flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-medium text-[#0a0a0a] shadow-lg"
            style={{ backfaceVisibility: "hidden" }}
          >
            <FiMessageSquare />
            {open ? "Close" : "Chat"}
          </div>
          <div
            aria-hidden="true"
            className="flip-btn-back absolute inset-0 flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-control)] px-5 py-3 text-sm font-medium text-[var(--text)]"
            style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}
          >
            {open ? "Hide" : "Ask me"}
          </div>
        </div>
      </button>
    </div>
  );
}
