export const profile = {
  name: "Aravind Sabapathy",
  role: "AI Engineer",
  tagline: "I build AI products, from adaptive interviews to agents that work with live business data.",
  intro:
    "At HiBiz Solutions, I build AI interviewers and agents that work with live business data. Outside work, I built TheLayerUp, a storefront for 3D prints.",
  location: "Chennai, India",
  email: "aravindprime23@gmail.com",
  github: "https://github.com/aravindprime23",
  linkedin: "https://www.linkedin.com/in/aravindprime/",
  resume: "/Aravind_Sabapathy_AI_Engineer_Resume.pdf",
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "LLMs & Generative AI",
    items: ["Azure OpenAI GPT-4.1", "Google Gemini", "Amazon Bedrock", "Prompt engineering", "Prompt management", "LLM-as-a-judge evaluation", "Tool calling", "Streaming (SSE)"],
  },
  {
    group: "Agents",
    items: ["Google ADK", "Multi-agent orchestration", "Sequential / parallel / loop agents", "Model Context Protocol (MCP)", "A2A protocol", "Vertex AI Agent Engine"],
  },
  {
    group: "Backend",
    items: ["Python", "FastAPI", "AsyncIO", "Node.js", "Express", "REST APIs", "JWT / OAuth 2.0 / Azure SSO", "RBAC"],
  },
  {
    group: "Data & Cloud",
    items: ["PostgreSQL", "MongoDB Atlas", "Snowflake", "Google Cloud Run", "Azure", "Docker", "Heroku", "OpenTelemetry"],
  },
  {
    group: "Frontend",
    items: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Shadcn UI", "Recharts"],
  },
];

export const experience = [
  {
    role: "Software Developer",
    company: "HiBiz Solutions Pvt. Ltd.",
    period: "May 2025 - Present",
    points: [
      { lead: "Shipped four LLM-powered products", detail: "An AI interviewer, a Google ADK agent platform, an MCP-enabled project dashboard and a CRM with AI email drafting." },
      { lead: "Integrated three model providers", detail: "Azure OpenAI GPT-4.1, Google Gemini and Amazon Bedrock, for question generation, answer evaluation, resume parsing and streaming chat." },
      { lead: "Made LLM calls reliable", detail: "Versioned, database-driven prompt management, with async jobs and exponential-backoff retries." },
      { lead: "Deployed and traced AI services", detail: "Running on Vertex AI Agent Engine, Cloud Run and Heroku, with OpenTelemetry tracing." },
    ],
  },
  {
    role: "Web Development Intern",
    company: "Firmware (Remote)",
    period: "Nov 2023 - Dec 2023",
    points: [{ lead: "Built responsive web applications", detail: "HTML, CSS and JavaScript." }],
  },
];

export type Step = { title: string; detail: string };

export type CaseStudy = {
  site?: string;
  slug: string;
  short: string;
  decision: string;
  name: string;
  summary: string;
  stack: string[];
  problem: string;
  flowTitle: string;
  flow: Step[];
  decisions: { title: string; body: string }[];
  results: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "thelayerup",
    short: "TheLayerUp",
    decision: "Two systems can report the same payment. Only one may touch the stock.",
    name: "TheLayerUp",
    site: "https://thelayerup.in",
    summary:
      "A storefront for made-to-order 3D prints. I built the catalogue, custom request workflow, Razorpay integration and fulfilment dashboard.",
    stack: ["Next.js 16", "Prisma", "PostgreSQL", "Razorpay", "TypeScript", "Auth.js", "Resend"],
    problem:
      "A buyer can close the checkout tab after paying. The shop still needs to know what to print, which price the buyer agreed to and where to ship it. I built the customer storefront and the order dashboard around a shared order record.",
    flowTitle: "From a product page to a delivered print",
    flow: [
      { title: "Choose", detail: "Browse products by category, material and availability, or request a custom print." },
      { title: "Quote", detail: "The server checks stock, current prices and coupon eligibility whenever the cart changes." },
      { title: "Order", detail: "Checkout saves a snapshot of the order and creates a Razorpay order for the total in paise." },
      { title: "Confirm", detail: "Either a verified checkout callback or a signed payment webhook can confirm the order." },
      { title: "Dispatch", detail: "Staff enter courier and tracking details. Customers get status updates by email." },
      { title: "Review", detail: "After delivery, the customer can leave a verified review for the product." },
    ],
    decisions: [
      {
        title: "Calculate the total on the server",
        body: "I recheck prices and availability at checkout. If something changed since the last quote, the buyer can review the change before paying.",
      },
      {
        title: "Handle two confirmations for one payment",
        body: "The browser and the webhook may report the same payment. Both use one database transaction. Only the request that changes the order from pending to paid adjusts stock and coupon usage.",
      },
      {
        title: "Keep a record of the purchase",
        body: "Each order stores the items, amounts and delivery details used at checkout. Later changes to catalogue prices or saved addresses leave that history intact.",
      },
      {
        title: "Give fulfilment its own workflow",
        body: "I built an admin queue for order status, shipment details and customer emails. Custom requests have their own queue so staff can review a design before treating it as an order.",
      },
    ],
    results: [
      "The storefront is live at thelayerup.in.",
      "An end-to-end test covered a Razorpay test payment, dispatch, delivery and a verified review.",
      "Replaying a signed payment notification in testing left the stock count unchanged.",
    ],
  },
  {
    slug: "assessq",
    short: "AssessQ",
    decision: "Generate a topic list once, then reuse it for every candidate.",
    name: "AssessQ - AI Technical Interviewer",
    summary:
      "An adaptive AI interviewer for campus recruitment that runs first-round technical screening without a human in the loop.",
    stack: ["Python", "FastAPI", "Azure OpenAI GPT-4.1", "MongoDB Atlas", "React 19", "TypeScript"],
    problem:
      "Campus hiring means screening hundreds of candidates across colleges. Human interviewers are slow to schedule and score inconsistently. The goal was an AI interviewer that finds each candidate's real skill level per subject and produces comparable, factor-level reports for HR.",
    flowTitle: "How one interview session runs",
    flow: [
      { title: "Resume in", detail: "GPT-4.1 extracts skills and projects from a parsed PDF or DOCX file as JSON." },
      { title: "Plan", detail: "Candidate picks subjects and projects to be assessed on" },
      { title: "Ask", detail: "GPT-4.1 writes a question about a topic at the current level." },
      { title: "Judge", detail: "GPT-4.1 scores each factor from 0–5. A score of 1.5–2.5 triggers a follow-up." },
      { title: "Adapt", detail: "≥75% moves up a level, ≤40% moves down, until ceiling and floor are found" },
      { title: "Report", detail: "Weighted scores across sessions become a percentage and a verdict" },
    ],
    decisions: [
      {
        title: "Binary search over difficulty levels",
        body: "Each subject starts at level 3. A score of 75% or higher moves the difficulty up. A score of 40% or lower brings it down. The session ends once the interviewer finds both a ceiling and a floor.",
      },
      {
        title: "Pre-seeded topics to cut LLM calls by ~99%",
        body: "Generating topics per session was the most repeated LLM call. Common subjects now ship with predefined topics, and topics generated for new subjects are saved for reuse.",
      },
      {
        title: "Prompts as versioned data",
        body: "Interviewer, evaluator, clarifier, topic and resume-extraction prompts live in the database with versions and an active flag, so prompts can be tuned without a deploy.",
      },
      {
        title: "Async jobs for every LLM call",
        body: "Question generation and answer evaluation run as background jobs with exponential-backoff retries (2s, 4s, 8s), so slow model responses never hit HTTP timeouts.",
      },
      {
        title: "Tolerant parsing of model output",
        body: "The evaluator returns a score per factor. A 3-strategy fuzzy match maps the model's keys to the configured factor names, so small wording drift doesn't break scoring.",
      },
    ],
    results: [
      "Automated first-round technical screening for campus recruitment.",
      "Consistent rubric-based scoring (correctness, clarity, depth) for every candidate.",
      "Admin console with live session monitoring, bulk CSV import and proctoring.",
    ],
  },
  {
    slug: "agent-platform",
    short: "Agent Platform",
    decision: "Run the checks side by side, then let one agent write the answer.",
    name: "Multi-Agent Platform on Google ADK",
    summary:
      "A 10-module platform with MCP tool servers, tracing and a production chat app that streams responses from Amazon Bedrock.",
    stack: ["Python", "Google ADK", "Gemini", "Amazon Bedrock", "MCP", "FastAPI", "React", "PostgreSQL", "Vertex AI"],
    problem:
      "The team needed a reliable way to build agent systems: which orchestration pattern fits which task, how agents reach real tools and data, how to deploy and observe them, and how to put one behind a real login in a real UI.",
    flowTitle: "Production chat request path",
    flow: [
      { title: "Sign in", detail: "JWT or Microsoft SSO with refresh tokens and rate limiting" },
      { title: "Send", detail: "React chat posts to /api/chat/stream" },
      { title: "Invoke", detail: "FastAPI calls the Amazon Bedrock agent with streaming on" },
      { title: "Stream", detail: "Chunks flow back to the browser over Server-Sent Events" },
      { title: "Persist", detail: "Sessions and messages saved to PostgreSQL" },
    ],
    decisions: [
      {
        title: "Parallel fan-out, then synthesize",
        body: "A ParallelAgent runs CPU, memory and disk sub-agents at once and writes to shared session state. A SequentialAgent then hands that state to a synthesizer, replacing three sequential tool calls.",
      },
      {
        title: "Pick the pattern by task shape",
        body: "Sequential pipelines for staged work (validate -> score -> recommend leads), loop agents for generate -> review -> refine, and hierarchical delegation when a coordinator routes to specialists.",
      },
      {
        title: "Tools behind MCP",
        body: "Database tools run as a separate MCP server process that ADK agents consume over stdio, with every tool call, response and error logged.",
      },
      {
        title: "Observability from day one",
        body: "OpenTelemetry spans for agent runs, sessions and tool calls, exported to Google Cloud Trace, to see where time goes in a multi-step agent.",
      },
      {
        title: "Built on Google's samples, extended for production",
        body: "The travel-planner and A2A modules start from Google's Apache-2.0 ADK samples. The production chat app (auth, Bedrock streaming, persistence) is built on top of those patterns.",
      },
    ],
    results: [
      "Agents deployed to Vertex AI Agent Engine and Cloud Run.",
      "Production chat app with Bedrock streaming, persistent history and SSO.",
      "Reusable reference patterns for the team's later agent work.",
    ],
  },
  {
    slug: "pm-mcp",
    short: "PM Dashboard + MCP",
    decision: "Let an assistant read the project data, and give it nothing to write with.",
    name: "PM Dashboard with an MCP Server",
    summary:
      "A project management platform whose live data is exposed to AI assistants through a Model Context Protocol server.",
    stack: ["Node.js", "Express 5", "MCP SDK", "MongoDB Atlas", "React 19", "Recharts", "Azure MSAL"],
    problem:
      "Managers wanted to ask an AI assistant about project health, budgets and effort, but that data lived inside the app. It needed a standard, secure way for AI clients to read it without copying data out.",
    flowTitle: "How an AI assistant reads project data",
    flow: [
      { title: "Connect", detail: "AI client opens an SSE stream at /api/v1/mcp/sse" },
      { title: "Authenticate", detail: "JWT middleware resolves the user and their role" },
      { title: "Request", detail: "Client asks for MCP resources or prompts" },
      { title: "Resolve", detail: "Handlers reuse the app's service layer, scoped by role" },
      { title: "Answer", detail: "Read-only project, budget and effort data returned to the assistant" },
    ],
    decisions: [
      {
        title: "Reuse the service layer",
        body: "MCP handlers call the same services as the REST API, so AI clients see exactly what the user would see, with the same role scoping.",
      },
      {
        title: "Read-only by design",
        body: "The MCP server exposes resources and prompts, not write tools, so an assistant can't change project data.",
      },
      {
        title: "SSE transport inside the main app",
        body: "MCP runs on the same Express server and deployment as the REST API, with raw body parsing kept off the MCP message route for the SDK.",
      },
    ],
    results: [
      "AI assistants can answer questions on live portfolio data.",
      "CEO, Manager and Admin dashboards for budget burndown, effort and RAG health.",
    ],
  },
];

export const otherProjects = [
  {
    name: "SalesFlow Pro CRM",
    detail: "Full-stack B2B CRM (~75K lines of code) with Gemini email drafting, a Google ADK agent, Azure SSO and Outlook Calendar sync.",
    stack: "FastAPI / PostgreSQL / React / Gemini",
  },
  {
    name: "ERP Simulator & Data Engine",
    detail: "Runs 37 ERP routines on Snowflake through a 34-endpoint API, plus a Python engine that simulates a fiscal year of data across 93 tables.",
    stack: "TypeScript / Snowflake / Python / PostgreSQL",
  },
  {
    name: "College Enquiry Chatbot",
    detail: "NLP chatbot for admission queries with speech-to-text input. Academic project.",
    stack: "PyTorch / NLTK / SQLite",
  },
];

// Only skills that a project above explicitly mentions. Keys match `skills` items.
export const usedIn: Record<string, string[]> = {
  "Azure OpenAI GPT-4.1": ["AssessQ"],
  "Google Gemini": ["Agent Platform", "SalesFlow Pro CRM"],
  "Amazon Bedrock": ["Agent Platform"],
  "Prompt management": ["AssessQ"],
  "LLM-as-a-judge evaluation": ["AssessQ"],
  "Tool calling": ["Agent Platform"],
  "Streaming (SSE)": ["Agent Platform", "PM Dashboard + MCP"],
  "Google ADK": ["Agent Platform", "SalesFlow Pro CRM"],
  "Multi-agent orchestration": ["Agent Platform"],
  "Sequential / parallel / loop agents": ["Agent Platform"],
  "Model Context Protocol (MCP)": ["Agent Platform", "PM Dashboard + MCP"],
  "A2A protocol": ["Agent Platform"],
  "Vertex AI Agent Engine": ["Agent Platform"],
  "Python": ["AssessQ", "Agent Platform", "ERP Simulator & Data Engine"],
  "FastAPI": ["AssessQ", "Agent Platform", "SalesFlow Pro CRM"],
  "Node.js": ["PM Dashboard + MCP"],
  "Express": ["PM Dashboard + MCP"],
  "REST APIs": ["PM Dashboard + MCP"],
  "JWT / OAuth 2.0 / Azure SSO": ["Agent Platform", "PM Dashboard + MCP", "SalesFlow Pro CRM"],
  "RBAC": ["PM Dashboard + MCP"],
  "PostgreSQL": ["TheLayerUp", "Agent Platform", "SalesFlow Pro CRM", "ERP Simulator & Data Engine"],
  "MongoDB Atlas": ["AssessQ", "PM Dashboard + MCP"],
  "Snowflake": ["ERP Simulator & Data Engine"],
  "Google Cloud Run": ["Agent Platform"],
  "OpenTelemetry": ["Agent Platform"],
  "React 19": ["AssessQ", "PM Dashboard + MCP"],
  "TypeScript": ["TheLayerUp", "AssessQ", "ERP Simulator & Data Engine"],
  "Recharts": ["PM Dashboard + MCP"],
};
