export interface ProjectItem {
  name: string;
  summary: string;
  detail: string;
  stack?: string;
  href?: string;
  featured?: boolean;
  hidden?: boolean;
}

export interface WebsiteItem {
  name: string;
  description: string;
  href: string;
}

export const projects: ProjectItem[] = [
  {
    name: "Platonic Graph JEPA",
    summary:
      "Cold-start inductive link prediction by aligning a topology-only good-view JEPA and frozen text encoders through one semi-orthogonal projection.",
    detail:
      "Decoupled graph alignment framework that trains a pure-topology good-view Structural JEPA without negative edge sampling and aligns it to frozen text encoders via one closed-form semi-orthogonal projection Q, with signed predictors for heterophilic graphs.",
    stack: "Python, PyTorch, PyG, SciPy",
    href: "/blog/platonic-graph-jepa/",
    featured: true,
    hidden: true,
  },
  {
    name: "Aegis",
    summary:
      "RL post-trained Ministral-3-8B defending robots against physical prompt injections, visual hazards, and tampered camera streams.",
    detail:
      "Post-trained Ministral-3-8B with reinforcement learning to detect physical prompt injections, visual hazards, and tampered camera feeds on embodied robot pipelines.",
    stack: "PyTorch, LoRA, Modal, Halo",
    href: "/projects/aegis-vlm",
    featured: true,
  },
  {
    name: "Invaris",
    summary:
      "Deterministic, diff-scoped local verification gateway for AI coding agents across Python, TypeScript, and Rust.",
    detail:
      "Local verification gateway that takes test, lint, coverage, and mutation-testing orchestration out of coding agents' reasoning loops, keeping raw logs on disk and returning compact structured verdicts.",
    stack: "Python, Git, SQLite, MCP",
    href: "/projects/invaris/",
    featured: true,
  },
  {
    name: "Hiumathy",
    summary: "Discord bot for UTA SASE built with TypeScript and Bun.",
    detail:
      "Community automation and officer workflow Discord bot for UTA SASE, built on Bun and discord.js with modular commands and typed persistence.",
    stack: "TypeScript, Bun, discord.js",
    href: "https://github.com/utasase/Hiumathy",
    featured: true,
  },
  {
    name: "AccelServe",
    summary: "LLM inference serving gateway for latency SLOs and admission control.",
    detail:
      "Inference serving gateway and scheduler evaluating admission control, prefill budgets, and tail latency under bursty multi-GPU LLM workloads.",
    stack: "Python, vLLM, FastAPI, SQLite",
    featured: true,
    hidden: true,
  },
  {
    name: "Webring",
    summary: "UT Arlington webring for CS students and alumni.",
    detail:
      "Directory and navigation ring connecting personal sites built by UT Arlington computer science students and alumni.",
    stack: "Rust, Axum, Tokio",
    featured: true,
    hidden: true,
  },
  {
    name: "Asclepius",
    summary: "Local CLI security lab for evaluating LLMs, chatbots, and RAG systems.",
    detail:
      "Personal command-line security testing lab for profiling LLM endpoints, running evaluation suites, comparing findings, and storing results in local SQLite.",
    stack: "Python, Pydantic, httpx, SQLite",
    href: "/pdf/asclepius-design-report.pdf",
    featured: true,
  },
  {
    name: "Fluorescence Microscopy Bench",
    summary: "Multi-channel fluorescence microscopy RL benchmark for vision-language agents.",
    detail:
      "Upcoming multi-turn, Python-sandboxed RL benchmark for morphological cellular phenotyping and multi-channel co-localization (such as micronuclei and mitotic stages) on Broad BBBC fluorescence microscopy plates.",
    stack: "Python, NumPy, PIL, Broad BBBC",
    hidden: true,
  },
  {
    name: "Lou",
    summary: "Evidence-driven software maintenance and regression verification system.",
    detail:
      "Detects technical debt and runtime regressions ordinary CI misses, proposes bounded fixes, and verifies outcomes through repeatable baseline-to-fix checks.",
    stack: "Python, FastAPI, PostgreSQL, OpenTelemetry",
    href: "https://github.com/peterphitran/hackrice26",
  },
  {
    name: "CROHME2019toLatex",
    summary: "Evaluating vision-language models on handwritten math to LaTeX.",
    detail:
      "Controlled evaluation benchmark comparing general vision-language models against specialized handwritten mathematical expression recognition models on CROHME 2019.",
    stack: "Python, PyTorch, QLoRA, Transformers",
    hidden: true,
  },
  {
    name: "Plant-Pal",
    summary: "IoT houseplant sensors paired with gpt-oss-20b.",
    detail:
      "Soil moisture, light, and ambient sensor pipeline paired with gpt-oss-20b for plant care diagnostics and watering reminders.",
    stack: "Python, FastAPI, Modal, Transformers",
    href: "https://github.com/Peter-Phi-Tran/Plant-Pal",
  },
  {
    name: "Serapis",
    summary: "Clinical patient management REST backend.",
    detail:
      "Microservice backend for clinical patient records, billing, authentication, and care workflow management.",
    stack: "Java, Spring Boot, gRPC, Kafka, PostgreSQL",
    href: "https://github.com/peterphitran/serapis",
  },
  {
    name: "Tachyon",
    summary: "Conversational AI agent for comparing vehicle financing.",
    detail:
      "Conversational financing assistant that compares loan and lease scenarios across terms, down payments, and monthly tradeoffs.",
    stack: "Python, FastAPI, PostgreSQL, Google GenAI",
    href: "https://devpost.com/software/tachyon-ruiz5h",
  },
  {
    name: "Hydrate Alert",
    summary: "Pipeline hydrate formation risk predictor built for EOG Resources at HackUTD.",
    detail:
      "Streamlit app built for the EOG Resources challenge at HackUTD (Fall 2024) that predicts gas-injection pipeline hydrate formation risk from time-series CSV sensor data with scikit-learn and Plotly.",
    stack: "Python, Streamlit, scikit-learn, Plotly",
    href: "https://github.com/peterphitran/Hydrate-Alert",
  },
];

export const visibleProjects = projects.filter((p) => !p.hidden);
export const featuredProjects = visibleProjects.filter((p) => p.featured).slice(0, 5);

export const websiteProjects: WebsiteItem[] = [
  {
    name: "AWS-SBG",
    description: "UT Arlington AWS Cloud Club website.",
    href: "https://utarlington-sbg.github.io/",
  },
  {
    name: "Perfect Tailor Arlington",
    description: "Alterations and tailoring shop in Arlington, TX.",
    href: "https://perfecttailorarlington.com",
  },
];
