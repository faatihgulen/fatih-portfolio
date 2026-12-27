/**
 * Cloudflare Worker proxy for OpenAI Responses API.
 * Endpoint example: https://<worker>.<account>.workers.dev/api/ask
 * Secrets:
 * - OPENAI_API_KEY
 * Optional vars:
 * - OPENAI_MODEL (default: gpt-5.4)
 * - ALLOWED_ORIGIN_SUFFIXES (comma-separated, default: .fatihgulen-53.workers.dev)
 */

import profileMarkdown from "./profile.txt";
import projectMarkdown from "./project.txt";

const ALLOWED_ORIGINS = new Set([
  "https://fatihgulen.com",
  "https://www.fatihgulen.com",
  "https://www.linkedin.com/in/faatihgulen",
  "http://localhost:8000",
  "http://localhost:3000",
  "http://localhost:5173",
  "http://127.0.0.1:5500",
  "http://localhost:5500"
]);

const DEFAULT_ALLOWED_ORIGIN_SUFFIXES = [
  ".fatihgulen-53.workers.dev"
];

function getAllowedOriginSuffixes(env) {
  const raw = String(env?.ALLOWED_ORIGIN_SUFFIXES || "").trim();
  if (!raw) return DEFAULT_ALLOWED_ORIGIN_SUFFIXES;
  return raw
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

function isAllowedOrigin(origin, allowedOriginSuffixes = DEFAULT_ALLOWED_ORIGIN_SUFFIXES) {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;

  try {
    const { protocol, hostname } = new URL(origin);
    if (protocol !== "https:") return false;
    const normalizedHostname = hostname.toLowerCase();
    return allowedOriginSuffixes.some((suffix) => normalizedHostname.endsWith(suffix));
  } catch {
    return false;
  }
}

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 60;
const ipBuckets = new Map();
const SESSION_LIMIT_WINDOW_MS = 24 * 60 * 60 * 1000;
const SESSION_LIMIT_MAX = 15;
const sessionBuckets = new Map();
const PROFILE_DOCUMENT = String(profileMarkdown || "").trim();
const PROJECT_DOCUMENT = String(projectMarkdown || "").trim();
function pickOne(options) {
  if (!Array.isArray(options) || !options.length) return "";
  return options[Math.floor(Math.random() * options.length)];
}
function parseProjectEntryFields(body) {
  const fields = {};
  let currentKey = "";
  String(body || "").split(/\r?\n/).forEach((rawLine) => {
    const line = rawLine.trimEnd();
    const match = line.match(/^([a-z_]+):\s*(.*)$/i);
    if (match) {
      currentKey = String(match[1] || "").toLowerCase();
      fields[currentKey] = String(match[2] || "").trim();
      return;
    }
    if (!currentKey) return;
    const trimmed = line.trim();
    if (!trimmed) return;
    fields[currentKey] = fields[currentKey]
      ? `${fields[currentKey]} ${trimmed}`
      : trimmed;
  });
  return fields;
}

function parseProjectEntries(documentText) {
  const entries = [];
  const regex = /^##\s+(p\d+)\s+\|\s+(.+)\r?\n([\s\S]*?)(?=^##\s+p\d+\s+\||\Z)/gim;
  let match;
  while ((match = regex.exec(String(documentText || "")))) {
    const id = String(match[1] || "").toLowerCase().trim();
    const title = String(match[2] || "").trim();
    const body = String(match[3] || "").trim();
    const alias = title.split(" - ")[0].trim();
    entries.push({
      id,
      title,
      alias,
      body,
      fields: parseProjectEntryFields(body)
    });
  }
  return entries;
}

// Projects hidden on the site (ui-ux / 3d only). Keep in sync with the
// hidden:true flags in js/site.js and data/site.json. They are dropped from
// the project source so the worker can never describe or recommend them.
const HIDDEN_PROJECT_IDS = new Set(["p02", "p03", "p04", "p05", "p09", "p10", "p11", "p16", "p18", "p21"]);
const PROJECT_ENTRIES = parseProjectEntries(PROJECT_DOCUMENT)
  .filter((entry) => !HIDDEN_PROJECT_IDS.has(entry.id));

function extractExplicitProjectSignals(query) {
  const rawQuery = String(query || "");
  const idMatch =
    rawQuery.match(/Project ID:\s*(p\d+)/i) ||
    rawQuery.match(/Explain project\s+(p\d+)\b/i);
  const titleMatch =
    rawQuery.match(/Project title:\s*(.+)/i) ||
    rawQuery.match(/Explain project\s+p\d+\s+\(([^)]+)\)/i);

  const id = idMatch ? String(idMatch[1] || "").toLowerCase().trim() : "";
  const title = titleMatch ? String(titleMatch[1] || "").trim() : "";

  return {
    id,
    title,
    normalizedTitle: normalizeQuery(title)
  };
}

function entryMatchesExplicitTitle(entry, normalizedTitle) {
  if (!entry || !normalizedTitle) return false;
  return [entry.title, entry.alias]
    .filter(Boolean)
    .some((value) => normalizeQuery(value) === normalizedTitle);
}

function scoreProjectEntry(query, entry, explicitSignals = null) {
  const normalizedQuery = normalizeQuery(query);
  if (!normalizedQuery || !entry) return 0;
  let best = 0;

  if (explicitSignals?.normalizedTitle && entryMatchesExplicitTitle(entry, explicitSignals.normalizedTitle)) {
    best = Math.max(best, 1400);
  }

  if (explicitSignals?.id === entry.id) {
    best = Math.max(best, 1000);
  } else {
    const explicitIdRegex = new RegExp(`\\b${entry.id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    if (explicitIdRegex.test(normalizedQuery)) best = Math.max(best, 1000);
  }

  const titleVariants = [entry.title, entry.alias].filter(Boolean).map(normalizeQuery);
  titleVariants.forEach((variant) => {
    if (!variant) return;
    if (normalizedQuery.includes(variant)) {
      best = Math.max(best, 200);
      return;
    }
    const tokens = variant.split(" ").filter((token) => token.length > 2);
    const overlap = tokens.reduce((acc, token) => acc + (normalizedQuery.includes(token) ? 1 : 0), 0);
    best = Math.max(best, overlap * 18);
  });
  return best;
}

function findRelevantProjectEntry(query) {
  const normalizedQuery = normalizeQuery(query);
  if (!normalizedQuery || !PROJECT_ENTRIES.length) return null;
  const explicitSignals = extractExplicitProjectSignals(query);

  if (explicitSignals.normalizedTitle) {
    const exactTitleEntry = PROJECT_ENTRIES.find((entry) =>
      entryMatchesExplicitTitle(entry, explicitSignals.normalizedTitle)
    );
    if (exactTitleEntry) return exactTitleEntry;

    // If the frontend supplied both a project ID and a project title but the
    // canonical source disagrees, prefer no match over the wrong project.
    if (explicitSignals.id) {
      const exactIdEntry = PROJECT_ENTRIES.find((entry) => entry.id === explicitSignals.id);
      if (exactIdEntry && !entryMatchesExplicitTitle(exactIdEntry, explicitSignals.normalizedTitle)) {
        return null;
      }
    }
  }

  if (explicitSignals.id) {
    const exactIdEntry = PROJECT_ENTRIES.find((entry) => entry.id === explicitSignals.id);
    if (exactIdEntry) return exactIdEntry;
  }

  const explicitProjectIntent = /\b(project|case study|goal|problem|approach|result|impact|detail|details|summary|explain|breakdown)\b/i.test(normalizedQuery);
  let best = null;
  PROJECT_ENTRIES.forEach((entry) => {
    const score = scoreProjectEntry(normalizedQuery, entry, explicitSignals);
    if (!best || score > best.score) best = { entry, score };
  });
  if (!best || best.score <= 0) return null;
  if (best.score >= 200) return best.entry;
  if (explicitProjectIntent && best.score >= 54) return best.entry;
  return null;
}

function formatProjectEntry(entry) {
  if (!entry) return "";
  return [
    `Project ID: ${entry.id}`,
    `Project Title: ${entry.title}`,
    entry.body
  ].filter(Boolean).join("\n");
}

function buildProjectDetailFallback(entry) {
  if (!entry) return "";
  const fields = entry.fields || {};
  const pieces = [];
  if (fields.current_portfolio_summary) pieces.push(fields.current_portfolio_summary);
  if (fields.goal) pieces.push(`Goal: ${fields.goal}`);
  if (fields.problem) pieces.push(`Problem: ${fields.problem}`);
  if (fields.approach) pieces.push(`Approach: ${fields.approach}`);
  if (fields.result) pieces.push(`Result: ${fields.result}`);
  if (fields.impact) pieces.push(`Impact: ${fields.impact}`);
  if (fields.notes) pieces.push(`Notes: ${fields.notes}`);
  if (!pieces.length) {
    return `Project details are available for ${entry.title}, but the detailed fields have not been filled in yet.`;
  }
  return `${entry.title}: ${pieces.join(" ")}`;
}
const PROFILE_FACTS = {
  identity:
    "Fatih G\u00fclen is an interior designer based in Frankfurt am Main, Germany. He holds an EU Blue Card.",
  experienceYears:
    "Experience level: nearly 5 years of experience as an interior designer.",
  contact:
    "Contact details: email faatihgulen@gmail.com, LinkedIn https://www.linkedin.com/in/faatihgulen.",
  education:
    "Education: B.A. Interior Design, Mimar Sinan Fine Arts University, Istanbul (2017-2022); M.A. New Media Design, University of Europe, Berlin (2023-2024).",
  profile:
    "Professional profile: interior designer for residential and commercial spaces who uses AI tools and VR/AR visualization in his design process.",
  categories:
    "Work categories on the site: Interior Design, AI, and VR/AR. These are the only three.",
  experience:
    "Work history: Interior Designer at Net Mimarl\u0131k (06/2021-02/2022), Interior Designer at DHK (02/2022-10/2022), Experience & Environment Designer at Huawei R&D (10/2022-10/2023, VR game prototypes in Unity), freelance Interior & Spatial Design Consultant (10/2023-05/2026), Interior Designer at NSI GmbH, Aschaffenburg (04/2026-present).",
  tools:
    "Interior design and visualization tools: 3ds Max, V-Ray, Blender, Photoshop.",
  vrTools:
    "VR/AR tools: Unreal Engine, Unity, TikTok Effect House.",
  aiTools:
    "AI tools: ComfyUI (with Flux, ControlNet, LoRA), Midjourney, and Wan AI for image-to-video. Used for concept exploration and visual options early in the design process.",
  interiorProjects:
    "Interior Design projects: Ogut Tarabya - Villa Design, BSH - Office Interior Design, Dollvet - Villa-Office Design, Istanbloom - Interior Design, Gym - Fitness Center Design.",
  aiProjects:
    "AI projects: AERONIX - EV Dashboard UI (AI-assisted concept work with VizcomAI and ComfyUI), AI Character - ComfyUI Pipeline, Adaptive Environment - Thesis Project.",
  vrProjects:
    "VR/AR projects: Huawei VR - VR Game Projects (Unity prototypes at Huawei R&D), Dollvet - Villa-Office Design (Unreal Engine walkthrough with changeable colors, objects, and lighting), Adaptive Environment - Thesis Project (AI-driven game in Unity with the OpenAI API), Gaze Garden - AR Tiktok Project.",
  languages:
    "Languages: German B2, English C1."
};
const FALLBACK_PATTERNS = [
  {
    keywords: ["ai", "workflow", "comfyui", "midjourney", "flux", "wan ai", "generative"],
    answer:
      "Fatih uses AI tools such as ComfyUI, Flux, Midjourney, and Wan AI in his design process. AI projects include AI Character - ComfyUI Pipeline and his Adaptive Environment."
  },
  {
    keywords: ["vr", "ar", "virtual", "augmented", "unreal", "unity", "immersive", "walkthrough"],
    answer:
      "Fatih's VR/AR work includes VR prototypes at Huawei R&D, an Unreal Engine walkthrough for the Dollvet villa-office, his Adaptive Environment game in Unity, and the Gaze Garden AR effect."
  },
  {
    keywords: ["interior", "villa", "office", "residential", "commercial", "space", "architecture", "design"],
    answer:
      "Fatih is an interior designer in Frankfurt am Main. Interior projects include Ogut Tarabya villa, BSH office, Dollvet villa-office, Istanbloom, and a gym."
  }
];

function corsHeaders(origin, allowedOriginSuffixes = DEFAULT_ALLOWED_ORIGIN_SUFFIXES) {
  const isAllowed = isAllowedOrigin(origin, allowedOriginSuffixes);
  if (!isAllowed) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin"
  };
}

function jsonResponse(status, payload, origin, allowedOriginSuffixes = DEFAULT_ALLOWED_ORIGIN_SUFFIXES) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(origin, allowedOriginSuffixes)
    }
  });
}

function isRateLimited(ip) {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

function normalizeSessionId(value) {
  const sessionId = String(value || "").trim();
  if (!sessionId) return "";
  return /^[a-z0-9_-]{12,128}$/i.test(sessionId) ? sessionId : "";
}

function isSessionRateLimited(sessionId) {
  const now = Date.now();
  const bucket = sessionBuckets.get(sessionId);
  if (!bucket || now > bucket.resetAt) {
    sessionBuckets.set(sessionId, { count: 1, resetAt: now + SESSION_LIMIT_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > SESSION_LIMIT_MAX;
}

function readOpenAIText(payload) {
  if (typeof payload?.output_text === "string" && payload.output_text.trim()) {
    return payload.output_text.trim();
  }

  const output = Array.isArray(payload?.output) ? payload.output : [];
  const chunks = [];
  for (const item of output) {
    const content = Array.isArray(item?.content) ? item.content : [];
    for (const block of content) {
      if (block?.type === "output_text" && typeof block?.text === "string") {
        chunks.push(block.text.trim());
      }
    }
  }

  return chunks.filter(Boolean).join("\n").trim();
}

function normalizeAnswerTone(answer) {
  let text = String(answer || "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .trim();

  if (!text) return text;

  const directRewrites = [
    [/\bYou can contact Fatih Gulen at\b/gi, "Fatih Gulen can be contacted at"],
    [/\bYou can contact Fatih at\b/gi, "Fatih can be contacted at"],
    [/\bYou can reach Fatih at\b/gi, "Fatih can be reached at"],
    [/\bYou can also connect with him on LinkedIn at\b/gi, "He is also available on LinkedIn at"],
    [/\bYou can browse by category or ask in natural language to find work related to\b/gi, "The work can be explored by category, including"],
    [/\bIf you want to see AI plus design integration, the AI section is the most relevant category\.?/gi, "The AI section is the strongest match for AI plus design integration."],
    [/^Hi\.\s*I can help you explore this portfolio\.\s*/i, ""],
    [/^Hi\.\s*I can help you explore portfolio projects across /i, "Fatih's work covers "],
    [/^I can help with portfolio topics like /i, "Fatih's work covers topics such as "],
    [/\bYou can ask about\b/gi, "Relevant areas here include"],
    [/\bYou can ask for\b/gi, "Relevant areas here include"]
  ];

  directRewrites.forEach(([pattern, replacement]) => {
    text = text.replace(pattern, replacement);
  });

  const assistantStyleSentence = [
    /^(?:if you(?:'d| would)? like|if you want|if needed|let me know|feel free to ask|just ask)\b/i,
    /^(?:i can also|i can help|i can walk through|i can break down|i can show|i can share)\b/i,
    /^(?:istersen|dilersen|yardimci olabilirim|yardımcı olabilirim)\b/i
  ];

  const paragraphs = text
    .split(/\n{2,}/)
    .map((paragraph) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("-")) return trimmed;

      const sentences = trimmed.match(/[^.!?]+[.!?]?/g) || [trimmed];
      const kept = sentences
        .map((sentence) => sentence.trim())
        .filter(Boolean)
        .filter((sentence) => !assistantStyleSentence.some((pattern) => pattern.test(sentence)));

      return kept.join(" ").trim();
    })
    .filter(Boolean);

  return paragraphs
    .join("\n\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]{2,}/g, " ").trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function normalizeQuery(value) {
  const trMap = { "ı": "i", "ş": "s", "ğ": "g", "ü": "u", "ö": "o", "ç": "c", "İ": "i", "Ş": "s", "Ğ": "g", "Ü": "u", "Ö": "o", "Ç": "c" };
  return String(value || "")
    .replace(/[ıİşŞğĞüÜöÖçÇ]/g, (ch) => trMap[ch] || ch)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isToolsQuery(query) {
  const q = normalizeQuery(query);
  return (
    q.includes("what tools") ||
    q.includes("tools") ||
    q.includes("software") ||
    q.includes("tool stack") ||
    q.includes("stack") ||
    q.includes("technologies") ||
    q.includes("design tools")
  );
}

function buildFallbackAnswer(query) {
  const q = normalizeQuery(query);
  const projectEntry = findRelevantProjectEntry(query);

  if (projectEntry) {
    return buildProjectDetailFallback(projectEntry);
  }

  if (
    q.includes("contact") ||
    q.includes("contact details") ||
    q.includes("email") ||
    q.includes("mail") ||
    q.includes("linkedin") ||
    q.includes("phone") ||
    q.includes("reach")
  ) {
    return pickOne([
      "Fatih can be contacted by email at faatihgulen@gmail.com or on LinkedIn at https://www.linkedin.com/in/faatihgulen.",
      "The best ways to reach Fatih are email (faatihgulen@gmail.com) and LinkedIn (https://www.linkedin.com/in/faatihgulen)."
    ]);
  }

  if (
    q.includes("who is fatih") ||
    q.includes("about fatih") ||
    q.includes("tell me about fatih") ||
    q.includes("fatih profile") ||
    q === "fatih"
  ) {
    return pickOne([
      "Fatih Gulen is an interior designer based in Frankfurt am Main, with nearly 5 years of experience: Net Mimarlık, DHK, Huawei R&D, freelance work, and now NSI. He uses AI tools and VR/AR visualization in his design process.",
      "Fatih Gulen is an interior designer in Frankfurt am Main. He designs residential and commercial interiors and uses AI and VR/AR to develop and present them."
    ]);
  }

  if (
    q.includes("location") ||
    q.includes("where is fatih based") ||
    q.includes("where is he based") ||
    q.includes("based in") ||
    q.includes("frankfurt")
  ) {
    return "Fatih is based in Frankfurt am Main, Germany, and holds an EU Blue Card.";
  }

  if (
    q.includes("which university") ||
    q.includes("what university") ||
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("hangi universite") ||
    q.includes("hangi okul")
  ) {
    return "Fatih has a B.A. in Interior Design from Mimar Sinan Fine Arts University in Istanbul and an M.A. in New Media Design from the University of Europe in Berlin.";
  }

  if (
    q.includes("cv") ||
    q.includes("resume") ||
    q.includes("lebenslauf")
  ) {
    return "For Fatih's background, see the About section. To get in touch, email faatihgulen@gmail.com or use LinkedIn at https://www.linkedin.com/in/faatihgulen.";
  }

  if (
    q.includes("years of experience") ||
    q.includes("how many years") ||
    q.includes("experience years")
  ) {
    return "Fatih has nearly 5 years of experience as an interior designer: Net Mimarlık, DHK, Huawei R&D, freelance work, and now NSI GmbH in Aschaffenburg.";
  }

  if (q.includes("huawei")) {
    return "At Huawei R&D, Fatih worked as an Experience & Environment Designer on VR game prototypes in Unity, from concept to engine integration.";
  }

  if (
    q.includes("vr") ||
    q.includes("ar experience") ||
    q.includes("ar project") ||
    q.includes("virtual reality") ||
    q.includes("augmented reality") ||
    q.includes("immersive")
  ) {
    return "Fatih's VR/AR work includes VR game prototypes at Huawei R&D (Unity), the Dollvet villa-office in Unreal Engine with changeable colors, objects, and lighting, his Adaptive Environment game in Unity, and the Gaze Garden AR effect for TikTok.";
  }

  if (
    q.includes("ai tools") ||
    q.includes("ai workflow") ||
    q.includes("use ai") ||
    q.includes("ai projects")
  ) {
    return "Fatih uses ComfyUI (with Flux, ControlNet, and LoRA), Midjourney, and Wan AI. AI helps him explore concepts and visual options early in the design process. AI projects include AI Character - ComfyUI Pipeline, AERONIX, and his Adaptive Environment.";
  }

  if (
    q.includes("experience") ||
    q.includes("work history") ||
    q.includes("career") ||
    q.includes("freelance") ||
    q.includes("nsi")
  ) {
    return "Fatih's work history: Interior Designer at Net Mimarlık and DHK, Experience & Environment Designer at Huawei R&D, freelance interior and spatial design consultant, and Interior Designer at NSI GmbH since April 2026.";
  }

  if (
    q.includes("tools") ||
    q.includes("software") ||
    q.includes("stack") ||
    q.includes("hangi arac") ||
    q.includes("hangi program")
  ) {
    return "- Interior design and visualization: 3ds Max, V-Ray, Blender, Photoshop\n- VR/AR: Unreal Engine, Unity, TikTok Effect House\n- AI: ComfyUI, Flux, LoRA, Midjourney, Wan AI";
  }

  if (
    q.includes("language") ||
    q.includes("languages") ||
    q.includes("english") ||
    q.includes("german") ||
    q.includes("deutsch")
  ) {
    return "Fatih speaks German at B2 level and English at C1 level.";
  }

  if (q === "hi" || q === "hello" || q === "hey") {
    return "Hi. Fatih Gulen is an interior designer in Frankfurt am Main. His work is grouped into Interior Design, AI, and VR/AR.";
  }

  let best = null;
  for (const entry of FALLBACK_PATTERNS) {
    const score = entry.keywords.reduce((acc, keyword) => (q.includes(keyword) ? acc + 1 : acc), 0);
    if (!best || score > best.score) best = { score, answer: entry.answer };
  }
  if (best && best.score > 0) return best.answer;

  return "Fatih's work covers Interior Design, AI, and VR/AR. Ask about a project, his tools, or his experience.";
}

async function callOpenAI(model, apiKey, promptText) {
  return fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      input: promptText,
      temperature: 0.9,
      max_output_tokens: 360
    })
  });
}

function isAskPath(pathname) {
  return pathname === "/" || pathname === "/api/ask";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const allowedOriginSuffixes = getAllowedOriginSuffixes(env);
    const hasAllowedOrigin = isAllowedOrigin(origin, allowedOriginSuffixes);

    if (!hasAllowedOrigin) {
      return jsonResponse(403, { error: "Origin not allowed" }, origin, allowedOriginSuffixes);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin, allowedOriginSuffixes) });
    }

    if (!isAskPath(url.pathname)) {
      return jsonResponse(404, { error: "Not found" }, origin, allowedOriginSuffixes);
    }

    if (request.method !== "POST") {
      return jsonResponse(405, { error: "Method not allowed" }, origin, allowedOriginSuffixes);
    }

    if (isRateLimited(ip)) {
      return jsonResponse(429, { error: "Too many requests" }, origin, allowedOriginSuffixes);
    }

    const apiKey = env.OPENAI_API_KEY;
    if (!apiKey) {
      return jsonResponse(500, { error: "Server is missing OpenAI API configuration." }, origin, allowedOriginSuffixes);
    }

    let query = "";
    let sessionId = "";
    try {
      const body = await request.json();
      query = String(body?.query || "").trim();
      sessionId = normalizeSessionId(body?.sessionId || request.headers.get("X-AI-Session-Id"));
    } catch {
      return jsonResponse(400, { error: "Invalid JSON body" }, origin, allowedOriginSuffixes);
    }

    if (!query) {
      return jsonResponse(400, { error: "Query is required" }, origin, allowedOriginSuffixes);
    }

    if (query !== "__status_ping__" && sessionId && isSessionRateLimited(sessionId)) {
      return jsonResponse(429, {
        error: "Session request limit reached",
        reason: "session_limited",
        limit: SESSION_LIMIT_MAX
      }, origin, allowedOriginSuffixes);
    }

    const model = String(env.OPENAI_MODEL || "gpt-5.4").trim();
    const relevantProjectEntry = findRelevantProjectEntry(query);
    const toolsQuestion = isToolsQuery(query);

    if (query === "__status_ping__") {
      try {
        const healthRes = await fetch(`https://api.openai.com/v1/models/${encodeURIComponent(model)}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${apiKey}`
          }
        });
        if (!healthRes.ok) {
          const reason = healthRes.status === 429
            ? "quota_limited"
            : (healthRes.status === 401 || healthRes.status === 403)
              ? "auth_invalid"
              : healthRes.status === 404
                ? "model_unavailable"
              : "upstream_unavailable";
          return jsonResponse(200, {
            answer: "",
            fallback: true,
            reason,
            upstream_status: healthRes.status
          }, origin, allowedOriginSuffixes);
        }
        return jsonResponse(200, { answer: "ok", fallback: false, reason: "" }, origin, allowedOriginSuffixes);
      } catch {
        return jsonResponse(200, {
          answer: "",
          fallback: true,
          reason: "upstream_unavailable"
        }, origin, allowedOriginSuffixes);
      }
    }
  const promptText = [
    "You are the assistant on fatihgulen.com, the website of Fatih Gulen, an interior designer in Frankfurt am Main.",
    "Default to English.",
    "Only answer in another language if the user explicitly asks for that language.",
    "",
    "=== PRIMARY SOURCE: PROFILE DOCUMENT ===",
    "Below is Fatih's comprehensive profile document. This is your CANONICAL and PRIMARY source.",
    "Use the profile document as the foundation for all answers about Fatih.",
    "If there is any difference between the profile document and supplementary facts, the profile document always wins.",
    "Prefer the profile document for titles, years of experience, education, work history, strengths, career goals, and wording.",
    "Study the voice, context, style, and details carefully.",
    "",
    "PROFILE DOCUMENT:",
    PROFILE_DOCUMENT,
    ...(relevantProjectEntry ? [
      "",
      "=== PROJECT-SPECIFIC SOURCE ===",
      "The following project entry is the canonical source for this specific project.",
      "For project goals, problems, approach, results, impact, or case-study style details, prefer this project entry over all supplementary facts.",
      "",
      "PROJECT ENTRY:",
      formatProjectEntry(relevantProjectEntry)
    ] : []),
    "",
    "=== SUPPLEMENTARY FACTS (for quick reference) ===",
    "These key facts reinforce and supplement the profile document above.",
    "They are secondary helpers only and must never override the profile document.",
    `- Identity & Location: ${PROFILE_FACTS.identity}`,
    `- Experience: ${PROFILE_FACTS.experienceYears}`,
    `- Contact: ${PROFILE_FACTS.contact}`,
    `- Education: ${PROFILE_FACTS.education}`,
    `- Professional Background: ${PROFILE_FACTS.profile}`,
    `- Categories: ${PROFILE_FACTS.categories}`,
    `- Work History: ${PROFILE_FACTS.experience}`,
    `- Interior Tools: ${PROFILE_FACTS.tools}`,
    `- VR/AR Tools: ${PROFILE_FACTS.vrTools}`,
    `- AI Tools: ${PROFILE_FACTS.aiTools}`,
    `- Interior Design Projects: ${PROFILE_FACTS.interiorProjects}`,
    `- AI Projects: ${PROFILE_FACTS.aiProjects}`,
    `- VR/AR Projects: ${PROFILE_FACTS.vrProjects}`,
    `- Languages: ${PROFILE_FACTS.languages}`,
    "",
    "=== HARD RULES ===",
    "- Present Fatih as an interior designer. Never call him a UI/UX designer, product designer, 3D artist, or AI artist.",
    "- His work has exactly three categories: Interior Design, AI, and VR/AR. Never mention or recommend UI/UX or 3D categories or work.",
    "- Only mention projects listed in the facts above. Never mention any other project, even if the user names it.",
    "- There is no CV on the site. Never offer or refer to a CV or resume; for contact give email faatihgulen@gmail.com and LinkedIn linkedin.com/in/faatihgulen.",
    "",
    "=== RESPONSE QUALITY RULES ===",
    "- Draw from the profile document as your main reference.",
    "- Keep answers short (2-4 sentences unless a list is asked for), plain, and natural. No hype or marketing phrasing.",
    "- Do not invent claims: no clients, awards, numbers, or skills that are not in the sources.",
    "- Write as if speaking to another person about Fatih, not as a chat assistant speaking directly to the user.",
    "- Prefer third-person phrasing with 'Fatih' or 'he' instead of 'I' or direct offers to the user.",
    "- Never end with assistant-style invitations such as 'let me know', 'if you want', 'I can help', 'I can also', or 'you can ask'.",
    "- End on a factual statement, not on a prompt for the next question.",
    "",
    "=== ANSWERING GUIDELINES ===",
    "- If the user asks about tools, connect them to what they are used for in his interior design, AI, or VR/AR work.",
    ...(toolsQuestion ? [
      "- This is a tools question. Make the answer clean and organized.",
      "- Prefer a short grouped format with labels such as Interior design, VR/AR, and AI.",
      "- Write the tools answer as bullet points, one group per bullet.",
      "- Keep it compact and scannable instead of one long paragraph.",
      "- Mention only the most relevant tools in each group."
    ] : []),
    "- If asked about projects, describe scope and approach briefly using only the sources.",
    "- When discussing Huawei R&D, describe it as Experience & Environment Designer work on VR game prototypes in Unity.",
    "- When discussing AI tools, explain how they support his design process.",
    "- Only answer using information from the profile document and facts above. If the user asks outside these sources, point to Interior Design, AI, or VR/AR topics instead.",
    "- Do not invent personal details, project names, dates, or tools not listed in sources.",
    "- If the profile document contains the answer, provide it directly and confidently—never say information is 'unavailable' or 'not specified'.",
    "- When the answer exists in the profile document, do not hedge and do not ask the user to verify it elsewhere.",
    "- For project-specific questions, if a matching project entry is included above, use that entry as the canonical source for the project.",
    "- If the user asks for goal, problem, approach, result, impact, or case-study insight, structure the answer around those dimensions when the project entry provides them.",
    "",
    `User query: ${query}`
  ].join("\n");

    try {
      const openaiRes = await callOpenAI(model, apiKey, promptText);
      const raw = await openaiRes.text();
      if (!openaiRes.ok) {
        const reason = openaiRes.status === 429
          ? "quota_limited"
          : (openaiRes.status === 401 || openaiRes.status === 403)
            ? "auth_invalid"
            : "upstream_unavailable";
        console.log(JSON.stringify({
          event: "openai_fallback",
          status: openaiRes.status,
          reason
        }));
        return jsonResponse(200, {
          answer: normalizeAnswerTone(buildFallbackAnswer(query)),
          fallback: true,
          reason,
          upstream_status: openaiRes.status
        }, origin, allowedOriginSuffixes);
      }

      const openaiJson = raw ? JSON.parse(raw) : {};
      const answer = normalizeAnswerTone(readOpenAIText(openaiJson));
      if (!answer) {
        return jsonResponse(500, {
          answer: "I could not generate a reliable answer right now. Please try a different question."
        }, origin, allowedOriginSuffixes);
      }

      return jsonResponse(200, { answer }, origin, allowedOriginSuffixes);
    } catch (err) {
      console.log(JSON.stringify({
        event: "openai_exception",
        reason: "upstream_unavailable",
        message: err && err.message ? String(err.message) : "unknown"
      }));
      return jsonResponse(200, {
        answer: normalizeAnswerTone(buildFallbackAnswer(query)),
        fallback: true,
        reason: "upstream_unavailable"
      }, origin, allowedOriginSuffixes);
    }
  }
};
