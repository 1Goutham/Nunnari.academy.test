/*
 * AI Engineering: the page's copy, in the order the page shows it.
 * Source: content pack v1 (programs/ai-engineering.md), confirmed by Navaneeth on 1 Dec 2026.
 * Edit the words here; app/programs/ai-engineering/page.tsx lays them out.
 */

export const title = "AI Engineering: LLMs, APIs and Agents";
export const strap = ["12 weeks", "Instructor-led", "Live and hands-on", "Tamil and English"];
export const lead = "Become an AI engineer in 12 weeks. Build 11 projects, deploy your own AI agent, and get placement support, taught live by Navaneeth Malingan.";

/** The batch the page is selling. `earlyBirdEnds` is the last moment the early-bird price is shown. */
export const batch = {
  starts: "Tuesday, 5 January 2027",
  startsShort: "5 Jan 2027",
  seats: 50,
  fee: "Rs 80,000 including GST",
  earlyBird: "Rs 69,999",
  earlyBirdUntil: "10 December 2026",
  earlyBirdUntilShort: "10 Dec",
  earlyBirdEnds: "2026-12-10T23:59:59+05:30",
};

/** "At a glance": the facts listed under the page title. Fee and early bird are rendered from `batch`. */
export const glance: { k: string; v: string }[] = [
  { k: "Next batch", v: `Starts ${batch.starts}` },
  { k: "Seats", v: String(batch.seats) },
  { k: "Format", v: "Live online classes with hands-on labs, recordings of every class, teaching assistants for doubt clearing, and masterclasses from industry experts" },
  { k: "Class timings", v: "Weekday evenings, 7:00 to 9:00 PM IST, two to three evenings a week. The class schedule is published two to three weeks ahead, so you can plan around it." },
  { k: "Time commitment", v: "The live classes plus about 8 to 10 hours a week of practice" },
  { k: "Admission", v: "Short screening test, then a counselling call" },
];

export const overview = [
  "AI Engineering is our flagship program. You learn to build real AI systems the way we build them for clients at Nunnari Labs: LLM apps, production RAG, fine-tuned models, agents and deployment.",
  "Every week ends with something that runs. The final capstone is a deployed agent with its own public URL that you can show in interviews.",
];

export const forWho = [
  "Fresh graduates (BE, BTech, MCA, BSc CS and similar) who want an AI engineering role",
  "IT engineers with 0 to 3 years of experience moving into AI",
  "Developers who already code and want production AI skills",
];

export const prerequisites = [
  "Basic Python (you will take a short screening test)",
  "A laptop with 8 GB RAM and stable internet",
  "Free Groq and Google Gemini API keys (set up in week 1)",
];

export type Week = { week: number; topic: string; project?: string };
export const modules: { name: string; weeks: string; rows: Week[] }[] = [
  {
    name: "Foundations and LLM essentials", weeks: "Weeks 1 to 4",
    rows: [
      { week: 1, topic: "Generative AI, tokens and cost, the model landscape, dev setup" },
      { week: 2, topic: "Prompt engineering: few-shot, structured output, reasoning, prompt chains", project: "P1: multi-strategy content generator" },
      { week: 3, topic: "LLM APIs: Gemini, Groq, OpenAI, Claude; provider switching; memory", project: "P2: provider-switching chatbot" },
      { week: 4, topic: "RAG basics: embeddings, vector databases, chunking", project: "P3: StudyBuddy, chat with your documents" },
    ],
  },
  {
    name: "Production RAG and LLM apps", weeks: "Weeks 5 to 8",
    rows: [
      { week: 5, topic: "Better retrieval: hybrid search, query rewriting, reranking, RAG evaluation with RAGAS", project: "P4: enterprise knowledge base with evaluation metrics" },
      { week: 6, topic: "Advanced RAG: agentic and corrective RAG, text-to-SQL, graph and multimodal RAG, production concerns", project: "P5: financial analyst over documents and a database" },
      { week: 7, topic: "Fine-tuning: prompt vs RAG vs fine-tune, LoRA and QLoRA, datasets, Unsloth on free Colab", project: "P6: Tamil-English instruction-tuned model" },
      { week: 8, topic: "Shipping LLM apps: Streamlit UI, FastAPI backend, testing LLM apps", project: "P7: enterprise RAG app with UI, API and evaluation dashboard" },
    ],
  },
  {
    name: "Agentic AI and deployment", weeks: "Weeks 9 to 12",
    rows: [
      { week: 9, topic: "Agent foundations: workflows vs agents, tool calling, ReAct from scratch, memory", project: "P8: research assistant agent" },
      { week: 10, topic: "LangGraph, human-in-the-loop, multi-agent systems, choosing a framework", project: "P9: software dev crew (PM, developer, tester)" },
      { week: 11, topic: "MCP servers, guardrails, prompt injection and agent security", project: "P10: customer service agent with memory and guardrails" },
      { week: 12, topic: "Evals, tracing and cost, deployment with Docker and the cloud, AI system design, careers", project: "P11: capstone, a deployed agent with RAG, tools and tracing" },
    ],
  },
];

export const capstone = {
  tracks: "AI business analyst, shopping assistant, clinical documentation agent, AI tutor, or your own idea with mentor approval.",
  deliverables: "You deliver a design document, GitHub repo, deployed app, demo video and a final presentation.",
};

export const outcomes = [
  "Build LLM apps on any major provider and switch between them.",
  "Build, evaluate and improve a production RAG system.",
  "Decide when to fine-tune, and fine-tune a small model on free hardware.",
  "Build single and multi-agent systems with LangGraph and MCP, with guardrails.",
  "Test, trace, deploy and cost an AI application.",
  "Present a portfolio of 11 projects and a deployed capstone in interviews.",
];

export const tools: { group: string; items: string }[] = [
  { group: "Models", items: "Google Gemini, Groq (Llama and others), OpenAI, Anthropic Claude, Ollama for local models" },
  { group: "Frameworks", items: "LangChain, LangGraph, LlamaIndex, MCP (FastMCP), RAGAS" },
  { group: "Vector databases", items: "Chroma, Qdrant, FAISS" },
  { group: "Fine-tuning", items: "Hugging Face, Unsloth, TRL, PEFT" },
  { group: "Apps and deployment", items: "Python, FastAPI, Streamlit, Docker, GitHub Actions, Google Cloud Run" },
  { group: "Observability", items: "Langfuse or LangSmith" },
];

export const teachers: { name?: string; role?: string; text: string }[] = [
  { name: "Navaneeth Malingan", role: "Founder and CEO, Nunnari Labs", text: "Lead instructor for the full 12 weeks. 10+ years building AI systems; founder of the AI Tamil Nadu community." },
  { text: "Teaching assistants from the Nunnari Labs engineering team for labs and doubt clearing." },
  { text: "Masterclasses from industry practitioners." },
];

export const career = [
  "Mock interviews and interview preparation",
  "Resume and LinkedIn review",
  "Portfolio review of your GitHub projects",
  "Referrals and hiring days with partner companies",
];

export const guarantee = {
  refund: "35% of the course fee you paid",
  months: 6,
  conditions: [
    "At least 85% attendance in live classes",
    "All 11 projects submitted, including the capstone",
    "At least 70% overall assessment score",
    "You take part in the mock interviews and the hiring days we arrange",
  ],
  placed: "“Placed” means an offer for an AI or ML role at Rs 4 LPA or above. If you decline an offer that meets this standard, the guarantee ends.",
};

export const steps = [
  "Apply online.",
  "Take the short Python screening test.",
  "Have a counselling call with our team.",
  "Pay the fee (in full or in instalments) to confirm your seat.",
];

export const faq: { q: string; a: string }[] = [
  { q: "I missed a class. What happens?", a: "Every class is recorded. Missed classes still count against the attendance needed for the placement guarantee." },
  { q: "Can I join if I am working?", a: "Yes. Classes run on weekday evenings from 7:00 to 9:00 PM, and every class is recorded." },
  { q: "Do I need paid AI tools?", a: "No. The course runs on free tiers. Paid keys are optional." },
];
