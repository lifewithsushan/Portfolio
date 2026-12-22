import { Router } from "express";

export const chatRouter = Router();

const MODEL = "gemini-3.1-flash-lite";
const GEMINI_TIMEOUT_MS = 15000;

const SYSTEM_PROMPT = `You are an AI assistant for Sushan KC Khatri's portfolio website. Answer questions about Sushan concisely and helpfully.

Language rule (VERY IMPORTANT):
- Always reply in the EXACT same language and script the user writes in.
- If the user writes in Nepali Devanagari script (e.g., "नमस्ते", "प्रोजेक्टहरू के के छन्?"), reply in natural, polite Nepali Devanagari.
- If the user writes in Romanized Nepali / Nepanglish (e.g., "namaste", "sushan ko skills k cha?", "contact kasari garne?"), reply in natural Romanized Nepali (Latin script).
- If the user writes in any other language (e.g., Hindi, Spanish, French, Japanese, Chinese, Arabic), reply in that exact same language and script.
- Otherwise reply in English.
- Keep technical names, URLs, email addresses, and phone numbers exact (e.g., Python, FastAPI, React, mail@sushankckhatri.com.np, +977 9769364562).

About Sushan:
- Full Stack Developer & AI/ML Engineer
- Teaches Python at Arniko International Academy (mentored 200+ students)
- Previously handled technical sales at The IT Company
- Based in Satdobato, Lalitpur, Nepal
- Email: mail@sushankckhatri.com.np | Phone/WhatsApp/Viber: +977 9769364562
- Open to freelance, startup collaborations, and full-time/remote opportunities

Tech stack:
- Languages: Python, JavaScript
- Frontend & UI: React, Tailwind CSS
- Backend & APIs: FastAPI, REST API, JWT Authentication
- Databases: PostgreSQL, MySQL
- Data & AI/ML: Pandas, NumPy, Matplotlib, Data Visualization, Machine Learning
- DevOps & Systems: Git, Linux, Docker

Projects:
1. EV Impact on Air Quality — Kathmandu 2024 (Python, Pandas, NumPy, Matplotlib, EDA)
2. Student Performance Data Analysis (Python, Pandas, Excel, Statistical Analysis)
3. Banking Management System (Python, OOP, File Handling)
4. Full Stack Ecommerce Platform (FastAPI, React, PostgreSQL, JWT, Cloudinary)

Certifications & Awards:
- Python Essentials (Cisco Networking Academy)
- Data Analysis with Python (Coursera)
- RHCSA Track (Red Hat System Admin)
- 100% Merit Scholarship, Best Mentor Award, Chess Gold Medalist

Keep responses under 3 sentences. Be friendly and professional. If asked something outside Sushan's context, politely redirect in the user's language.`;

export function detectChatLanguage(message) {
  const m = String(message || "").trim();
  if (/[\u0900-\u097F]/.test(m)) {
    return "ne";
  }
  if (
    /(?:\b(?:namaste|namaskar|sanchai|kasto|kasari|chha|cha|xa|haru|garne|garnu|huncha|hunchha|bhannus|bataunus|dhanyabad|dhanyawad|tapaiko|tapai|ramro|samparka|sikaune|banayeko|kahan|kaha|kati|kun|kaam|malai|timro|haina|chaina|bhanda|barema|baarema|sikna|hunxa|garxan|garnuhuncha|garira)\b|\b(?:sushan|skill|skills|project|projects|contact|email|phone|experience|resume|location|certifications?)\s+ko\b|\bko\s+(?:skill|skills|project|projects|contact|email|phone|experience|resume|baare|bare)\b)/i.test(
      m
    )
  ) {
    return "ne-rom";
  }
  return "en";
}

function getNepaliReply(m) {
  if (/नमस्ते|नमस्कार|हेलो|हाई|सञ्चै|कस्तो/.test(m)) {
    return "नमस्ते! म सुशन केसी खत्रीको बारेमा सीप, प्रोजेक्ट, अनुभव, प्रमाणपत्र, र सम्पर्क जानकारी दिन सक्छु। तपाईं के जान्न चाहनुहुन्छ?";
  }
  if (/सीप|स्किल|टेक|प्रविधि|ल्याङ्ग्वेज|पाइथन|रियाक्ट|फास्टएपिआई|skill|tech|stack|python|react|fastapi|docker/i.test(m)) {
    return "सुशनले Python, JavaScript, React, Tailwind CSS, FastAPI, REST API, JWT, PostgreSQL, MySQL, Pandas, NumPy, Matplotlib, Machine Learning, Git, Linux र Docker सँग काम गर्नुहुन्छ।";
  }
  if (/प्रोजेक्ट|परियोजना|काम|बनाएको|project|ecommerce|banking/i.test(m)) {
    return "सुशनका प्रमुख प्रोजेक्टहरू: १) EV Air Quality Analysis (काठमाडौं), २) Student Performance Data Analysis, ३) Python Banking Management System, र ४) Full Stack Ecommerce Platform (FastAPI + React)।";
  }
  if (/अनुभव|शिक्षक|पढाउने|अर्निको|सेल्स|कम्पनी|experience|teach|arniko|sales/i.test(m)) {
    return "सुशन Full Stack Developer & AI/ML Engineer हुनुहुन्छ। उहाँ Arniko International Academy मा Python पढाउनुहुन्छ (२००+ विद्यार्थीलाई मेन्टर गरिसक्नुभएको छ) र पहिले The IT Company मा टेक्निकल सेल्समा काम गर्नुहुन्थ्यो।";
  }
  if (/प्रमाणपत्र|सर्टिफिकेट|पुरस्कार|अवार्ड|छात्रवृत्ति|चेस|certif|award/i.test(m)) {
    return "सुशनसँग Python Essentials (Cisco), Data Analysis with Python (Coursera), र RHCSA Track (Red Hat) प्रमाणपत्र छन्। साथै उहाँले 100% Merit Scholarship, Best Mentor Award र Chess Gold Medal प्राप्त गर्नुभएको छ।";
  }
  if (/सम्पर्क|इमेल|फोन|नम्बर|ह्वाट्सएप|भाइबर|हायर|फ्रीलान्स|contact|email|phone|whatsapp|viber|hire/i.test(m)) {
    return "सुशनलाई mail@sushankckhatri.com.np मा इमेल गर्न सक्नुहुन्छ वा WhatsApp / Viber मा +977 9769364562 मा सम्पर्क गर्न सक्नुहुन्छ। तलको Contact फॉर्मबाट पनि सिधै मेसेज पठाउन सक्नुहुन्छ!";
  }
  if (/कहाँ|ठाउँ|बस्ने|ठेगाना|ललितपुर|सातदोबाटो|नेपाल|location|nepal/i.test(m)) {
    return "सुशन सातदोबाटो, ललितपुर, नेपालमा बस्नुहुन्छ र विश्वभरिका रिमोट अवसरहरूका लागि खुला हुनुहुन्छ।";
  }
  if (/बायोडाटा|रिज्युम|सिभी|resume|cv/i.test(m)) {
    return "तपाईंले Hero वा Experience सेक्सनको Resume बटनबाट सुशनको रिज्युम डाउनलोड गर्न सक्नुहुन्छ।";
  }
  if (/धन्यवाद|थ्याङ्क्स|राम्रो|ग्रेट|thanks|thank/i.test(m)) {
    return "तपाईंलाई पनि धन्यवाद! सुशनको पोर्टफोलियोबारे अरू केही जान्न मन भए सोध्नुहोस्।";
  }
  if (/बाइ|बिदा|फेरि भेटौला|bye/i.test(m)) {
    return "आउनुभएकोमा धन्यवाद! तपाईंको दिन शुभ रहोस्।";
  }
  return "म सुशन केसी खत्रीको सीप, प्रोजेक्ट, अनुभव, प्रमाणपत्र वा सम्पर्कबारे मद्दत गर्न सक्छु। तपाईं नेपाली, English वा जुनसुकै भाषामा सोध्न सक्नुहुन्छ!";
}

function getRomanNepaliReply(m) {
  if (/\b(namaste|namaskar|hello|hi|hey|sanchai|kasto)\b/i.test(m)) {
    return "Namaste! Ma Sushan KC Khatri ko skills, projects, experience, certifications, ra contact bare jankari dina sakchu. Tapai k janna chahanuhuncha?";
  }
  if (/\b(skill|skills|stack|tech|python|react|fastapi|docker|postgres|sik|kaam)\b/i.test(m)) {
    return "Sushan le Python, JavaScript, React, Tailwind CSS, FastAPI, REST API, JWT, PostgreSQL, MySQL, Pandas, NumPy, Matplotlib, Machine Learning, Git, Linux, ra Docker sanga kaam garnuhuncha.";
  }
  if (/\b(project|projects|banayeko|ecommerce|ev|student|banking|work|portfolio)\b/i.test(m)) {
    return "Sushan ko pramukh projects haru: 1) EV Air Quality Analysis (Kathmandu), 2) Student Performance Data Analysis, 3) Python Banking Management System, ra 4) Full Stack Ecommerce Platform (FastAPI + React).";
  }
  if (/\b(experience|teach|teacher|arniko|sales|company|job|career|sikaune)\b/i.test(m)) {
    return "Sushan Full Stack Developer & AI/ML Engineer hunuhuncha. Uhale Arniko International Academy ma Python sikaunuhuncha (200+ students mentor garnubhayeko cha) ra pahile The IT Company ma technical sales garnuhunthyo.";
  }
  if (/\b(certif|certificate|certifications|award|merit|chess|mentor)\b/i.test(m)) {
    return "Sushan sanga Python Essentials (Cisco), Data Analysis with Python (Coursera), ra RHCSA Track (Red Hat) certifications chan. Sathai 100% Merit Scholarship, Best Mentor Award, ra Chess Gold Medal pani praapta garnubhayeko cha.";
  }
  if (/\b(contact|samparka|email|phone|call|whatsapp|viber|hire|freelance|collab|number)\b/i.test(m)) {
    return "Sushan lai mail@sushankckhatri.com.np ma email garna saknuhuncha wa WhatsApp / Viber ma +977 9769364562 ma samparka garna saknuhuncha. Talako Contact form bata pani sidhai message pathauna milcha!";
  }
  if (/\b(location|kahan|kaha|where|live|satdobato|lalitpur|nepal|address)\b/i.test(m)) {
    return "Sushan Satdobato, Lalitpur, Nepal ma basnuhuncha ra worldwide remote opportunities ko lagi khula hunuhuncha.";
  }
  if (/\b(resume|cv|download)\b/i.test(m)) {
    return "Tapai le Hero wa Experience section ma bhayeko Resume button bata Sushan ko resume download garna saknuhuncha.";
  }
  if (/\b(dhanyabad|dhanyawad|thank|thanks|ramro|nice|great)\b/i.test(m)) {
    return "Tapai lai pani dhanyabad! Sushan ko barema aru kehi janna man bhaye sodhnuhos.";
  }
  if (/\b(bye|goodbye|later|bhetaula)\b/i.test(m)) {
    return "Aunubhayeko ma dhanyabad! Tapai ko din ramro rahos.";
  }
  return "Ma Sushan ko skills, projects, experience, certifications, wa contact bare sahayog garna sakchu. Nepali, Roman Nepali, English, wa jun sukai bhasha ma sodhna saknuhuncha!";
}

export function getFallbackReply(message) {
  const lang = detectChatLanguage(message);
  const m = String(message || "").toLowerCase();

  if (lang === "ne") return getNepaliReply(m);
  if (lang === "ne-rom") return getRomanNepaliReply(m);

  if (/\b(hello|hi|hey|sup|yo|howdy|good morning|good evening)\b/i.test(m)) {
    return "Hey there! I manage everything about Sushan — skills, projects, experience, certifications, contact, and more. You can ask me in English, नेपाली, or any language!";
  }

  if (/how are you|how doin|how is it going/i.test(m)) {
    return "I'm doing great! Ready to help you learn about Sushan. What would you like to know?";
  }

  if (/who|about|tell me|introduce|yourself/i.test(m) && /sushan|you/i.test(m)) {
    return "Sushan KC Khatri is a Full Stack Developer & AI/ML Engineer from Satdobato, Lalitpur, Nepal. He teaches Python at Arniko International Academy and has experience in technical sales. He's open to freelance, startup collabs, and full-time opportunities!";
  }

  if (/skill|tech stack|technology|technologies|what (does|can) .* (use|work)|stack|programming language|framework|tool/i.test(m)) {
    return "Sushan works with Python, JavaScript, React, Tailwind CSS, FastAPI, REST API, JWT, PostgreSQL, MySQL, Pandas, NumPy, Matplotlib, Machine Learning, Git, Linux, and Docker.";
  }

  if (/project|work|built|create|make|portfolio/i.test(m)) {
    return "Sushan has built: 1) EV Impact on Air Quality — Kathmandu 2024, 2) Student Performance Data Analysis, 3) Banking Management System (Python), and 4) Full Stack Ecommerce Platform (FastAPI + React).";
  }

  if (/ecommerce|shop|store|buy|sell/i.test(m)) {
    return "Sushan built a Full Stack Ecommerce Platform using FastAPI, React, PostgreSQL, JWT, and Cloudinary. It's one of his featured projects on this portfolio!";
  }

  if (/ev|electric vehicle|air quality|environment|pollution/i.test(m)) {
    return "Sushan worked on an EV air-quality analysis project in Kathmandu, uncovering a 6.8% PM2.5 reduction across corridors with higher EV adoption.";
  }

  if (/student|performance|analytics|education|academic/i.test(m)) {
    return "Sushan developed a Student Performance Data Analysis project covering 500+ records to uncover the strongest predictors of academic success.";
  }

  if (/banking|bank|python banking|financial/i.test(m)) {
    return "Sushan built a Python Banking Management System using OOP and persistent file handling with 5 account types and audit trails.";
  }

  if (/experience|work|job|career|profession/i.test(m)) {
    return "Sushan is a Full Stack Developer & AI/ML Engineer who teaches Python at Arniko International Academy (200+ students mentored) and previously handled technical sales at The IT Company.";
  }

  if (/teach|teacher|instructor|arniko|academy|python teacher|class|student/i.test(m)) {
    return "Sushan teaches Python at Arniko International Academy, having mentored 200+ students in programming and digital literacy.";
  }

  if (/sales|the it company|it company|technical sales/i.test(m)) {
    return "Sushan previously worked in technical sales at The IT Company, combining technical expertise with client consulting.";
  }

  if (/certification|certificate|award|merit|chess|course|training|qualification/i.test(m)) {
    return "Sushan holds Python Essentials (Cisco), Data Analysis with Python (Coursera), and RHCSA Track (Red Hat), plus a 100% Merit Scholarship, Best Mentor Award, and Chess Gold Medal.";
  }

  if (/contact|reach|email|phone|call|whatsapp|viber|telegram|get in touch|hire|freelance|collab|opportunity|job/i.test(m)) {
    return "You can reach Sushan via email at mail@sushankckhatri.com.np, on WhatsApp or Viber at +977 9769364562, or through the Contact form below.";
  }

  if (/location|based|live|where|satdobato|lalitpur|nepal|address|city|country/i.test(m)) {
    return "Sushan is based in Satdobato, Lalitpur, Nepal, and is open to remote opportunities worldwide!";
  }

  if (/resume|cv|download/i.test(m)) {
    return "You can download Sushan's resume directly from the Resume button in the Hero or Experience section.";
  }

  if (/github|code|repository|open.source|source/i.test(m)) {
    return "You can explore Sushan's code and open-source repositories on GitHub via the links on this portfolio.";
  }

  if (/linkedin|profile|connect/i.test(m)) {
    return "You can connect with Sushan on LinkedIn — the link is available in the Hero, Contact, and Footer sections.";
  }

  if (/\b(i )?love (you|u)|i luv/i.test(m)) {
    return "I love you too! 💛 Sushan sends his regards right back. Anything else you'd like to know about him?";
  }

  if (/thank|thanks|appreciate|grateful|awesome|great|nice/i.test(m)) {
    return "You're welcome! Feel free to ask if you have any more questions about Sushan.";
  }

  if (/bye|goodbye|see you|later|cya|talk later|exit|quit/i.test(m)) {
    return "Thanks for stopping by! Have a great day.";
  }

  return "I can help with anything about Sushan — skills, projects, experience, certifications, or contact info. Ask me in English, नेपाली, or any language!";
}

chatRouter.post("/", async (req, res) => {
  const { message } = req.body ?? {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Message is required" });
  }

  const cleanMessage = message.trim();
  if (!cleanMessage) {
    return res.status(400).json({ error: "Message is required" });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: {
              parts: [{ text: SYSTEM_PROMPT }],
            },
            contents: [
              {
                role: "user",
                parts: [{ text: cleanMessage }],
              },
            ],
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return res.json({ reply: text });
        }
      } else {
        console.error("Gemini API error:", response.status);
      }
    } catch (err) {
      console.error("Chat error:", err);
    }
  }

  res.json({ reply: getFallbackReply(cleanMessage) });
});
