import { NEON } from "../theme/palette";

// Status badge labels rendered on category rows and project detail heroes.
export const STATUS_LABELS = {
  live: "LIVE",
  source: "SOURCE",
  private: "PRIVATE · IN DEVELOPMENT",
  demo: "DEMO · NOT A CLIENT PROJECT",
};

// Categories shown on the home page and as index routes.
export const categories = {
  "hackathon-builds": {
    key: "hackathon-builds",
    title: "Hackathon Builds",
    lines: ["Hackathon", "Builds"],
    crumb: "Hackathon Builds",
    path: "/projects/hackathon-builds",
    intro:
      "Fast prototypes built under hackathon deadlines across cloud workflows, voice tools, and AI agent security.",
  },
  "freelance-work": {
    key: "freelance-work",
    title: "Freelance & Client Work",
    lines: ["Freelance &", "Client Work"],
    crumb: "Freelance & Client Work",
    path: "/projects/freelance-work",
    intro:
      "Client websites, automation spreadsheets, structured documents, and presentations. Real client builds stay private under NDA.",
    privateNote:
      "Private by default: real client repositories, data, and deliverables are client-owned and under NDA. Below are the services offered, sanitized case-note outlines, and a separate demo build.",
  },
  "cloud-devops": {
    key: "cloud-devops",
    title: "Cloud & DevOps",
    lines: ["Cloud &", "DevOps"],
    crumb: "Cloud & DevOps",
    path: "/projects/cloud-devops",
    intro:
      "AWS monitoring setups and CI/CD pipelines. Detailed write-ups and architecture diagrams are being added.",
  },
  "academic-projects": {
    key: "academic-projects",
    title: "Academic Projects",
    lines: ["Academic", "Projects"],
    crumb: "Academic Projects",
    path: "/projects/academic-projects",
    intro:
      "Coursework and engineering builds spanning LLM web apps, IoT hardware billing, and full-stack software.",
  },
};

// Each project gets one unique neon from NEON (palette.js).
// Detail fields are populated strictly from PROFILE.md; unknown fields are left
// empty with TODO comments so the UI renders nothing instead of inventing facts.
export const projects = [
  // ---- Hackathon Builds ----
  {
    slug: "aquatwin",
    name: "AquaTwin",
    category: "hackathon-builds",
    neon: NEON.cyan,
    kind: "AWS Bharat Build Tour Hackathon",
    event: "AWS Bharat Build Tour Hackathon",
    status: "live",
    summary:
      "Radar-confirmed flood emergency digital twin on AWS with deterministic safe routing and a Cedar policy gate for public alerts.",
    stack: [
      "AWS Lambda",
      "S3",
      "API Gateway",
      "SNS",
      "CloudWatch",
      "AWS Amplify",
      "AWS Cedar",
      "NetworkX",
      "React",
      "MapLibre",
      "Three.js",
      "Groq",
      "Gemini",
    ],
    repo: "https://github.com/omjee45/AquaTwin",
    live: "https://main.d2qogaiupnpnbe.amplifyapp.com/",
    video: "https://youtu.be/PBfshHz1JFk?si=iylk8Wl41uEDjaGW",
    deploymentNote:
      "Note: The live AquaTwin deployment may be taken down later due to AI API and AWS resource costs. If the demo is offline, you can run it locally by following the README guide in the GitHub repository.",
    tagline:
      "Radar sees the flood. Code finds the route. A Cedar policy decides what the public hears.",
    overview:
      "Replay of the July 2023 Delhi Yamuna flood (78.04 km² area). AquaTwin pairs Sentinel-1 C-band radar flood evidence with deterministic NetworkX routing and an external AWS Cedar policy gate so an AI dispatcher agent can explain results and draft alerts without ever inventing flood data or bypassing evacuation safeguards.",
    problem:
      "Monsoon clouds blind optical satellites, streets and underpasses flood within hours, and sending ambulances down impassable roads wastes critical time. Letting an AI issue public evacuation alerts directly risks hallucinated broadcasts, panic, and gridlock.",
    solution:
      "Sentinel-1 RTC radar detects flood extent, Copernicus DEM GLO-30 and Open-Meteo rainfall score every road segment, NetworkX computes safe routes deterministically (blocking segments ≥ 0.50 and penalizing 0.40–0.50 by 4×), and an external Cedar policy allows Amazon SNS alerts only when stored radar data confirms flood_pct > 85.",
    architecture: {
      viewBox: "0 0 760 120",
      nodes: [
        { id: "s3", label: "Amazon S3", detail: "Flood & road graph", x: 10, y: 26 },
        { id: "lambda", label: "AWS Lambda", detail: "/chat /route /state", x: 206, y: 26 },
        { id: "cedar", label: "AWS Cedar", detail: "Alert policy gate", x: 402, y: 26 },
        { id: "sns", label: "Amazon SNS", detail: "Email alerts", x: 598, y: 26 },
      ],
      links: [
        { from: "s3", to: "lambda", label: "stored data" },
        { from: "lambda", to: "cedar", label: "check" },
        { from: "cedar", to: "sns", label: "if allowed" },
      ],
    },
    flow: [
      { label: "Sentinel-1 SAR", detail: "Pre/event VV radar detects flood polygons" },
      { label: "Road Scoring", detail: "0.5×SAR + 0.3×HAND + 0.2×rain per edge" },
      { label: "NetworkX Router", detail: "Blocks ≥ 0.50; 4× cost on 0.40–0.50 band" },
      { label: "Cedar Gate & SNS", detail: "Reads stored JSON only; sends if > 85% radar" },
    ],
    decisions: [
      {
        title: "Policy outside the model",
        body: "AWS Cedar evaluates flood_pct and validation_source directly from stored roads_scored.json, never from LLM text, with default-deny.",
      },
      {
        title: "No LLM in routing",
        body: "Safe routes are computed purely with NetworkX. In the demo corridor, the safe route (6.962 km) avoids 93 at-risk edges vs. the direct 5.386 km route.",
      },
      {
        title: "Provider fallback chain",
        body: "Runs Groq openai/gpt-oss-120b first with Google gemini-2.5-flash fallback; returns llm_unavailable instead of faking answers (Bedrock was unavailable on the free-plan account).",
      },
    ],
    impact: [
      { label: "Roads scored", value: 15738 },
      { label: "Flood polygons", value: 82 },
      { label: "Rainfall (Jul 8–14)", value: 118.2, suffix: "mm", format: "decimal" },
      { label: "Radar-confirmed edges", value: 24 },
    ],
    learned: [
      "Deterministic policy gates (Cedar) must read trusted stored state rather than model-supplied parameters.",
      "Sentinel-1 6–12 day revisit and urban double-bounce limit real-time street-level coverage — this build is explicitly a replay, not a live warning system.",
      "Simplified Euclidean HAND and 0.40–0.50 pooling bands should always be labelled as estimates rather than confirmed water.",
    ],
  },
  {
    slug: "vocaldesk",
    name: "VocalDesk",
    category: "hackathon-builds",
    neon: NEON.lime,
    kind: "Hackathon Build",
    status: "live",
    summary:
      "Closed-loop multilingual voice reporting and SLA escalation console for facility operations (Hindi, English, Hinglish).",
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "Deepgram Nova-3",
      "Gemini 2.5 Flash",
      "ElevenLabs",
      "Web Audio API",
      "Tailwind CSS",
      "Vercel",
    ],
    repo: "https://github.com/omjee45/VocalDesk",
    live: "https://vocaldesk-six.vercel.app/",
    tagline:
      "Voice agents shouldn't just take complaints. They should make sure someone acts on them.",
    overview:
      "VocalDesk turns hands-free voice reporting in Hindi, English, or Hinglish into a closed-loop operational workflow. It transcribes and triages issues, deduplicates repeat reports, notifies the right department, speaks back confirmations, tracks response SLAs, and escalates overdue critical tickets by voice to the on-duty supervisor console.",
    problem:
      "Field and facility staff do not have time for clunky mobile forms, and most voice bots just dump messages into an unmonitored backlog — delaying urgent issues like water leaks above server rooms.",
    solution:
      "A 1.5s VAD recorder streams Opus audio to Deepgram Nova-3, Gemini 2.5 Flash extracts structured department/location/urgency JSON (with a local rule-based fallback), ElevenLabs speaks confirmation (with browser speech fallback), and atomic SLA checks escalate overdue critical tickets to a voice-command supervisor desk.",
    flow: [
      { label: "Voice Capture", detail: "Web Audio VAD captures HI/EN/Hinglish" },
      { label: "Deepgram STT", detail: "Streams raw audio to Nova-3 (multi)" },
      { label: "Gemini Triage", detail: "Extracts dept, location, urgency + dedupes" },
      { label: "SLA & Escalation", detail: "Voice confirmation + supervisor escalation" },
    ],
    decisions: [
      {
        title: "Split Express app for local & serverless",
        body: "Separating src/app.js, src/server.js, and api/index.js lets the same codebase run as a continuous local daemon or a Vercel serverless function.",
      },
      {
        title: "On-demand atomic SLA evaluation",
        body: "Locally a 5s interval checks SLAs; on Vercel, atomic findOneAndUpdate runs on every 2s dashboard/supervisor poll with MongoDB TTL follow-up sessions.",
      },
      {
        title: "Graceful fallbacks everywhere",
        body: "Includes a local rule-based fallback parser when AI APIs fail and window.speechSynthesis fallback when ElevenLabs is unavailable.",
      },
    ],
    learned: [
      "Serverless deployments require cached Mongoose connections (globalThis), 4 MB body limits, and awaited email dispatch before responding.",
      "Documenting what is real (STT, LLM, TTS, MongoDB Atlas, SLA logic) vs. simulated (Ethereal email previews, browser supervisor desk, 45s demo SLA) keeps evaluation transparent.",
    ],
  },
  {
    slug: "agentshield",
    name: "AgentShield",
    category: "hackathon-builds",
    neon: NEON.magenta,
    kind: "AWS First Commit Hackathon — Build It Track",
    event: "AWS First Commit Hackathon (Build It Track)",
    status: "source",
    summary:
      "Agentic Zero-Trust BYOD Firewall: offline behavioral threat detection where a local LLM drafts AWS Cedar rules verified twice before touching iptables.",
    stack: [
      "Python",
      "OpenSearch",
      "Random Cut Forest",
      "Ollama",
      "llama3.2:1b",
      "AWS Cedar",
      "cedarpy",
      "Scapy",
      "MCP",
      "iptables",
      "Docker Compose",
    ],
    repo: "https://github.com/omjee45/agentic-firewall",
    tagline:
      "An AI writes your firewall rules. A formal verification engine makes sure it can't be trusted — and blocks it anyway if it tries anything stupid.",
    overview:
      "Fully offline behavioral threat detection and response for a single laptop on Linux/WSL2. Scapy captures traffic into OpenSearch where Random Cut Forest detects anomalies with pure math. Only high-grade anomalies reach llama3.2:1b via Ollama to draft an AWS Cedar forbid policy, which is independently verified for syntax and semantic safety before MCP applies an auto-expiring iptables DROP rule.",
    problem:
      "Static laptop firewalls cannot distinguish a legitimate SSH session from a brute-force attack, while enterprise XDR tools require cloud connectivity and expensive licenses.",
    solution:
      "Keep detection deterministic (OpenSearch RCF), short-circuit low-grade anomalies in plain Python, let a local LLM draft untrusted Cedar policy only for confirmed threats, and verify every policy twice with cedarpy (syntax + protected-IP semantic check) before applying TTL-scoped iptables rules.",
    architecture: {
      viewBox: "0 0 760 120",
      nodes: [
        { id: "rcf", label: "OpenSearch RCF", detail: "Pure math detection", x: 10, y: 26 },
        { id: "llm", label: "Ollama LLM", detail: "Drafts Cedar policy", x: 206, y: 26 },
        { id: "cedar", label: "Cedar Sandbox", detail: "Syntax + semantic", x: 402, y: 26 },
        { id: "mcp", label: "MCP + iptables", detail: "TTL self-heal", x: 598, y: 26 },
      ],
      links: [
        { from: "rcf", to: "llm", label: "grade ≥ 0.5" },
        { from: "llm", to: "cedar", label: "untrusted" },
        { from: "cedar", to: "mcp", label: "validated" },
      ],
    },
    flow: [
      { label: "Scapy → OpenSearch", detail: "5s bulk indexing, 1-min RCF windows" },
      { label: "Hybrid Router", detail: "Short-circuits grade < 0.5 in Python" },
      { label: "Cedar Sandbox", detail: "Syntax compile + protected-IP check" },
      { label: "MCP Enforce & Heal", detail: "Re-validates, DRY_RUN default, TTL revert" },
    ],
    decisions: [
      {
        title: "Hybrid Router Pattern",
        body: "Putting numeric thresholds in the system prompt caused llama3.2:1b to collapse to BENIGN on every input. Moving grade < 0.5 filtering into Python fixed it.",
      },
      {
        title: "Never trust the LLM for the IP",
        body: "A hardcoded example IP caused anchoring hallucinations. Replaced with a placeholder plus a Python-level override that re-extracts the real src_ip.",
      },
      {
        title: "Baseline permit in Cedar testing",
        body: "Testing a lone forbid policy returned default-deny for every IP. Prepending a baseline permit accurately models default-allow with AI-authored forbid overrides.",
      },
    ],
    learned: [
      "The AI must never be trusted with execution — deterministic verification before kernel writes is mandatory.",
      "WSL2 capture is scoped to VM traffic, and full end-to-end 3-terminal live verification is documented plainly as a human checklist alongside isolated layer tests.",
      "Every applied rule needs a TTL and SIGINT/SIGTERM cleanup so false positives self-heal instead of locking the user out.",
    ],
  },

  // ---- Freelance Work ----
  {
    slug: "ecomm-ai",
    name: "EcommAI",
    category: "freelance-work",
    neon: NEON.ember,
    kind: "Demo E-Commerce Build · Not a Client Project",
    status: "demo",
    summary:
      "Full-stack AI-powered demo e-commerce store with PostgreSQL/Prisma, Redis caching, Cloudinary uploads, and a Gemini shopping assistant. Not a real client project.",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Cloudinary",
      "Google Gemini",
      "Zod",
    ],
    repo: "https://github.com/omjee45/EcommAI",
    live: "https://ecomm-ai-3nsz.vercel.app/",
    tagline:
      "A public demo e-commerce build with an AI shopping assistant. Not a real client project — the client version is private and client-owned.",
    overview:
      "Production-structured demo storefront built with React (Vite), Express, PostgreSQL + Prisma, Redis caching, signed Cloudinary uploads, and a tool-calling Gemini shopping assistant. All money values are stored as integer paise (100 paise = Rs. 1) to avoid floating-point rounding errors.",
    problem:
      "Showcase full-stack e-commerce engineering — security, caching, media optimization, and AI tool calling — without exposing any private client code, branding, or data.",
    solution:
      "Layered Express architecture (routes → controllers → services → Prisma) reused by both REST endpoints and 6 Zod-validated Gemini function calls, with graceful in-memory/DB fallbacks when Redis is offline.",
    flow: [
      { label: "Auth & Rate Limit", detail: "httpOnly JWT cookie + Redis limiter" },
      { label: "Cached Catalog", detail: "Redis TTL cache with SCAN invalidation" },
      { label: "Cloudinary Media", detail: "Signed direct upload + f_auto/q_auto" },
      { label: "Gemini Tool Loop", detail: "6 Zod-checked tools, confirmed orders" },
    ],
    decisions: [
      {
        title: "Hardened auth & validation",
        body: "helmet(), strict CORS, bcryptjs (cost 12), httpOnly sameSite=strict JWT cookies, generic login errors, Zod validation on every route and AI tool call, and rate limits (5/15m auth, 20/m AI chat).",
      },
      {
        title: "Redis caching with graceful fallback",
        body: "Caches product lists (5m), slugs (10m), and categories (1h) using cursor-based SCAN invalidation; never caches cart/orders/profiles/AI chat; falls back cleanly to PostgreSQL if Redis is down.",
      },
      {
        title: "Signed Cloudinary pipeline",
        body: "Browser requests a short-lived signature from an admin-only endpoint and uploads directly to Cloudinary, keeping CLOUDINARY_API_SECRET on the server.",
      },
    ],
    learned: [
      "Reusing service functions across REST APIs and Gemini tool declarations keeps business rules and transaction checks in one place.",
      "Requiring confirmed: true inside a Prisma transaction prevents accidental AI-triggered order placement.",
    ],
  },

  // ---- Academic Projects ----
  {
    slug: "qraftai",
    name: "QraftAI",
    category: "academic-projects",
    neon: NEON.aqua,
    kind: "AI Interview Preparation Platform",
    status: "live",
    summary:
      "Parses resumes and job descriptions to generate skill-gap radars, targeted technical/behavioral drills, study roadmaps, and ATS-tailored PDF resumes.",
    stack: [
      "React 19",
      "Vite",
      "SCSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Google Gemini API",
      "Puppeteer",
      "pdf-parse",
      "Zod",
    ],
    repo: "https://github.com/omjee45/QraftAI",
    live: "https://qraft-ai-lovat.vercel.app/",
    tagline:
      "From target job spec to interview-ready: AI strategy, targeted problem drills, and ATS-tailored resume generation.",
    overview:
      "QraftAI is a developer interview preparation workspace. It parses target job descriptions alongside candidate resumes or profiles to synthesize targeted technical problems, STAR-method behavioral scenarios, a day-by-day prep roadmap, match scores with skill-gap severity, and one-click ATS-tailored resume PDFs.",
    problem:
      "Generic interview question lists ignore what a candidate already knows and what a specific role actually asks for.",
    solution:
      "Structured Zod + zod-to-json-schema analysis powered by Google Gemini (with automatic multi-model failover) grounds every score, skill gap, question set, and Puppeteer-rendered PDF in the real job description and candidate profile.",
    flow: [
      { label: "Parse Resume & JD", detail: "pdf-parse extracts candidate dossier" },
      { label: "Gemini Analysis", detail: "Structured Zod output + model failover" },
      { label: "Prep Workspace", detail: "Match score, gaps, STAR & tech drills" },
      { label: "ATS Resume PDF", detail: "Puppeteer renders tailored PDF export" },
    ],
    decisions: [
      {
        title: "Multi-model Gemini failover",
        body: "Uses @google/genai with automatic multi-model failover and strict Zod/JSON-schema validation so responses stay reliable and structured.",
      },
      {
        title: "Server-side PDF generation",
        body: "Puppeteer produces ATS-compliant tailored resume PDFs aligned directly to the target job requirements.",
      },
    ],
    learned: [], // TODO: add personal reflections or takeaways
  },
  {
    slug: "smartcart",
    name: "SmartCart",
    category: "academic-projects",
    neon: NEON.yellow,
    kind: "IoT Automated Retail Billing System",
    status: "source",
    summary:
      "Autonomous Arduino Uno retail cart with dual RFID & barcode scanning, HX711 anti-theft weight validation, LCD billing, and buzzer alerts.",
    stack: [
      "Arduino Uno",
      "Embedded C++",
      "MFRC522 RFID",
      "Barcode Scanner",
      "HX711 Load Cell",
      "I2C LCD",
    ],
    repo: "https://github.com/omjee45/SmartCart-Using-Ardiuno",
    tagline:
      "Dual-input RFID & barcode item recognition with dynamic HX711 anti-theft weight verification and live on-cart billing.",
    overview:
      "SmartCart turns a shopping cart into an autonomous point-of-sale kiosk using an Arduino Uno, MFRC522 RFID reader (SPI), UART barcode scanner, 1–5 kg load cell with HX711 24-bit ADC, 20x4 I2C LCD, and 5V active buzzer. It supports bi-directional item additions/removals and continuously monitors for unscanned items.",
    problem:
      "Traditional supermarket checkout creates long queues and depends on manual scanning, leaving gaps for missed or mismatched items.",
    solution:
      "Instantaneous load-cell weight deltas validate every scan (±20g threshold) before updating the bill, while idle checks flag unscanned additions (>40g after 5s idle) with a 10-second alarm.",
    flow: [
      { label: "RFID / Barcode Scan", detail: "MFRC522 (SPI) or UART scanner reads ID" },
      { label: "HX711 Weight Delta", detail: "Verifies ±20g placement or removal" },
      { label: "Anti-Theft Gate", detail: "10s siren if >40g added while idle" },
      { label: "I2C LCD Billing", detail: "Item view flips to total after 3s idle" },
    ],
    decisions: [
      {
        title: "Bi-directional weight validation",
        body: "Delta W > +20g adds an item, Delta W < −20g deducts it, and scanning without a weight change triggers 3 alert beeps instead of modifying the bill.",
      },
      {
        title: "Calibrated hardware loop",
        body: "Load cell preset with calibration factor 445.03 achieved ±3.5g deviation across trials, with a 3-second dynamic LCD flip between item details and bill summary.",
      },
    ],
    impact: [
      { label: "RFID read accuracy", value: 95, suffix: "% (19/20)" },
      { label: "Barcode accuracy", value: 100, suffix: "% (15/15)" },
      { label: "Load cell precision", value: 3.5, prefix: "±", suffix: "g", format: "decimal" },
      { label: "Avg response time", value: 1.65, suffix: "s", format: "decimal" },
    ],
    learned: [], // TODO: add personal reflections or takeaways
  },
];

// Notes live inside category index pages without their own detail route.
export const notes = {
  "freelance-work": [
    // Service tracks (5)
    {
      id: "service-web",
      name: "Web Development",
      summary: "Custom web apps and e-commerce builds using React and Node.js.",
      stack: ["React", "Node.js", "E-Commerce", "REST APIs"],
      detail:
        "End-to-end web development including responsive React frontends, Node.js/Express backends, and e-commerce workflows. Client production code remains client-owned.",
    },
    {
      id: "service-wix",
      name: "Wix Website Development",
      summary: "Business and portfolio sites built and handed off on Wix.",
      stack: ["Wix", "Responsive Layout", "CMS"],
      detail:
        "Structured Wix websites designed for fast handoff so clients can edit pages and content directly without touching code.",
    },
    {
      id: "service-excel",
      name: "Excel Automation",
      summary: "Automated spreadsheets, dashboards, and recurring reports.",
      stack: ["Excel", "Automation", "Dashboards", "Reporting"],
      detail:
        "Spreadsheet workflows built to reduce manual tracking, organize operational data, and produce clear reporting dashboards.",
    },
    {
      id: "service-word",
      name: "Word Templates & Reports",
      summary: "Structured document templates and formatted business reports.",
      stack: ["Word", "Templates", "Formatting"],
      detail:
        "Reusable, consistently formatted Word templates and structured reports prepared for client documentation needs.",
    },
    {
      id: "service-ppt",
      name: "PowerPoint Decks",
      summary: "Business presentations and pitch decks built for clarity.",
      stack: ["PowerPoint", "Pitch Decks", "Presentations"],
      detail:
        "Clean business and pitch decks structured around key points, data slides, and audience readability.",
    },
    // Private client case-note placeholders (2)
    {
      id: "case-private-1",
      name: "Client Case Note 01",
      summary: "Sanitized placeholder for a private client engagement.",
      stack: ["Private", "Client-Owned"],
      caseNote: {
        clientType: "Generic client type — TODO: fill without naming client",
        problem: "TODO: describe the business problem in neutral terms",
        built: "TODO: describe what was delivered",
        tools: "TODO: list tools used (e.g., React, Node.js, Wix)",
        outcome: "TODO: add verifiable outcome only",
        visibility: "Private · client-owned",
      },
    },
    {
      id: "case-private-2",
      name: "Client Case Note 02",
      summary: "Sanitized placeholder for a private client engagement.",
      stack: ["Private", "Client-Owned"],
      caseNote: {
        clientType: "Generic client type — TODO: fill without naming client",
        problem: "TODO: describe the business problem in neutral terms",
        built: "TODO: describe what was delivered",
        tools: "TODO: list tools used (e.g., Excel, Word, PowerPoint)",
        outcome: "TODO: add verifiable outcome only",
        visibility: "Private · client-owned",
      },
    },
  ],
  "cloud-devops": [
    {
      id: "aws-monitoring",
      name: "AWS Cloud Monitoring System",
      summary: "Infrastructure monitoring setup on AWS using EC2 and CloudWatch.",
      stack: ["AWS", "EC2", "CloudWatch"],
      detail:
        "Monitoring setup focused on EC2 workloads and CloudWatch metrics. TODO: add exact alarms, dashboard metrics, and setup steps once documented.",
    },
    {
      id: "cicd-pipeline",
      name: "CI/CD Pipeline",
      summary: "Automated build and deployment workflow.",
      stack: ["CI/CD", "Git", "GitHub"],
      detail:
        "TODO: add pipeline tool (e.g., GitHub Actions), stages, target environment, and deployment flow once documented.",
    },
  ],
};

// Helpers used across Home, CategoryIndex, ProjectDetail, and ProjectKit.
export const categoryList = Object.values(categories);

export const projectsIn = (categoryKey) =>
  projects.filter((p) => p.category === categoryKey);

export const projectBySlug = (slug) =>
  projects.find((p) => p.slug === slug);

export const nextProject = (slug) => {
  const current = projectBySlug(slug);
  if (!current) return null;
  const siblings = projectsIn(current.category);
  if (siblings.length <= 1) return null;
  const idx = siblings.findIndex((p) => p.slug === slug);
  return siblings[(idx + 1) % siblings.length];
};
