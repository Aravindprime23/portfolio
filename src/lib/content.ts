export const profile = {
  name: "Aravind Sabapathy",
  role: "AI Engineer",
  tagline: "I build LLM-powered products and multi-agent systems that run in production.",
  intro:
    "1.5 years at HiBiz Solutions shipping Generative AI applications end to end: an adaptive AI interviewer on Azure OpenAI GPT-4.1, Google ADK agents connected to real tools through MCP, and the FastAPI and React systems around them.",
  location: "Chennai, India",
  email: "aravindprime23@gmail.com",
  github: "https://github.com/aravindprime23",
  linkedin: "", // add your LinkedIn URL here
  resume: "/Aravind_Sabapathy_AI_Engineer_Resume.docx",
};

export const stats = [
  { value: "6", label: "production apps shipped" },
  { value: "3", label: "LLM providers integrated" },
  { value: "~99%", label: "fewer LLM calls for topic generation" },
  { value: "1.5 yrs", label: "building AI in production" },
];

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
      "Built and shipped 4 LLM-powered products: an AI interview platform, a Google ADK agent platform, an MCP-enabled PM dashboard, and a CRM with AI email drafting.",
      "Integrated Azure OpenAI GPT-4.1, Google Gemini, and Amazon Bedrock for question generation, answer evaluation, resume parsing, and streaming chat.",
      "Built versioned, database-driven prompt management and made LLM calls reliable with async jobs and exponential-backoff retries.",
      "Deployed AI services to Vertex AI Agent Engine, Cloud Run, and Heroku with OpenTelemetry tracing.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Firmware (Remote)",
    period: "Nov 2023 - Dec 2023",
    points: ["Built responsive web applications with HTML, CSS, and JavaScript."],
  },
];

export type Step = { title: string; detail: string };

export type CaseStudy = {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  highlights: string[];
  problem: string;
  flowTitle: string;
  flow: Step[];
  decisions: { title: string; body: string }[];
  results: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "assessq",
    name: "AssessQ - AI Technical Interviewer",
    summary:
      "An adaptive AI interviewer for campus recruitment that runs first-round technical screening without a human in the loop.",
    stack: ["Python", "FastAPI", "Azure OpenAI GPT-4.1", "MongoDB Atlas", "React 19", "TypeScript"],
    highlights: ["Adaptive difficulty", "LLM-as-a-judge scoring", "~99% fewer topic-generation calls"],
    problem:
      "Campus hiring means screening hundreds of candidates across colleges. Human interviewers are slow to schedule and score inconsistently. The goal was an AI interviewer that finds each candidate's real skill level per subject and produces comparable, factor-level reports for HR.",
    flowTitle: "How one interview session runs",
    flow: [
      { title: "Resume in", detail: "PDF/DOCX parsed; GPT-4.1 extracts skills and projects as JSON" },
      { title: "Plan", detail: "Candidate picks subjects and projects to be assessed on" },
      { title: "Ask", detail: "Topic picked at the current level; GPT-4.1 writes the question" },
      { title: "Judge", detail: "GPT-4.1 scores the answer 05 per factor; 1.52.5 triggers a follow-up" },
      { title: "Adapt", detail: ">=75% moves up a level, <=40% moves down, until ceiling and floor are found" },
      { title: "Report", detail: "Weighted scores across sessions become a percentage and a verdict" },
    ],
    decisions: [
      {
        title: "Binary search over difficulty, not a fixed question set",
        body: "Each subject starts at level 3 and moves up on mastery (>=75%) or down on failure (<=40%). The session ends once both a ceiling and a floor are confirmed, so strong and weak candidates both finish in few questions.",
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
    name: "Multi-Agent Platform on Google ADK",
    summary:
      "A 10-module agent platform: orchestration patterns, MCP tool servers, cloud deployment, tracing, and a production chat app with streaming.",
    stack: ["Python", "Google ADK", "Gemini", "Amazon Bedrock", "MCP", "FastAPI", "React", "PostgreSQL", "Vertex AI"],
    highlights: ["Parallel fan-out agents", "MCP tool servers", "Streaming chat in production"],
    problem:
      "The team needed a reliable way to build agent systems: which orchestration pattern fits which task, how agents reach real tools and data, how to deploy and observe them, and how to put one behind a real login in a real UI.",
    flowTitle: "Production chat request path",
    flow: [
      { title: "Sign in", detail: "JWT or Microsoft SSO; refresh tokens; rate limiting" },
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
    name: "PM Dashboard with an MCP Server",
    summary:
      "A project management platform whose live data is exposed to AI assistants through a Model Context Protocol server.",
    stack: ["Node.js", "Express 5", "MCP SDK", "MongoDB Atlas", "React 19", "Recharts", "Azure MSAL"],
    highlights: ["MCP over SSE", "JWT-secured AI access", "Role-based dashboards"],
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
