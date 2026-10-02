export const profile = {
  name: 'Rishabh Mishra',
  title: 'AI Engineer & Data Analyst',
  email: 'rish.mishra130801@gmail.com',
  phone: '+91-9650411517',
  location: 'Gurugram / Faridabad, India',
  cvUrl: 'https://drive.google.com/file/d/1nof1qCZEbznEaUdwiXV41xYcjRcWsQvh/view?usp=sharing',
  cvPreviewUrl: 'https://drive.google.com/file/d/1nof1qCZEbznEaUdwiXV41xYcjRcWsQvh/preview',
  social: {
    linkedin: 'https://www.linkedin.com/in/rishabhh-mishra/',
    github: 'https://github.com/m-rishab',
  },
  roles: [
    'AI Engineer',
    'Data Analyst (Google xWS)',
    'LLM Evaluation Specialist',
    'Conversational AI Builder',
  ],
  headlineMetrics: [
    {
      value: 90,
      suffix: '%',
      label: 'Human Agreement Rate',
      sublabel: 'Automated AI grading matched expert human reviewers across 1,000+ daily search answers',
      highlight: 'AI Evaluation at Google xWS',
    },
    {
      value: 90,
      suffix: '%',
      label: 'Manual Review Time Saved',
      sublabel: 'Replaced slow manual quality checks with an automated evaluation pipeline',
      highlight: 'Quality Review Cut',
    },
    {
      value: 10,
      suffix: 'K+',
      label: 'Weekly AI Answers Audited',
      sublabel: 'Automated data pipelines collecting and checking Google AI Mode answers across millions of queries',
      highlight: 'Production Data Pipeline',
    },
    {
      value: 95,
      suffix: '%',
      label: 'Voice Call Success Rate',
      sublabel: 'Completed phone calls without hallucination on CloserX.ai voice agents with sub-400ms audio latency',
      highlight: 'Real-Time Voice AI',
    },
  ],
};

export const experience = [
  {
    id: 'google-xws',
    company: 'HighSpring (Client: Google xWS Search Program)',
    companyDisplay: 'HighSpring · Google xWS Search Program',
    companyLogo: 'https://www.highspring.com/wp-content/uploads/sites/2/2026/01/logo-highspring-agility-at-work.svg',
    companyLogoClassName: 'bg-[#062238]',
    companyLogoFrameClassName: 'h-10 w-28',
    companyWebsite: 'https://www.highspring.com',
    companyDescription:
      'HighSpring (formerly Vaco Holdings) supports Google extended workforce operations across search quality, model evaluation, and analytics.',
    companyContext:
      'Google extended workforce program focused on grading AI search responses, catching content errors, and tracking model benchmarks.',
    roles: [
      { title: 'AI/ML Data Analyst', period: 'Dec 2024 - Present' },
    ],
    role: 'AI/ML Data Analyst',
    location: 'Gurugram, Haryana, India',
    period: 'Dec 2024 - Present',
    type: 'Full-time',
    summary:
      'I evaluate AI search answers for Google Search programs. I build automated scoring systems that check answer accuracy, create data pipelines that pull 10,000+ answers a week to spot bugs early, and build dashboards that compare Google AI Mode with ChatGPT and Perplexity.',
    highlights: [
      'Built an automated scoring system that rates AI search answers on helpfulness, accuracy, and safety—matching senior human reviewers 90% of the time and cutting manual QA review time by 90%.',
      'Built automated data extraction pipelines that collect and clean 10,000+ Google AI Mode answers every week across 3M+ queries, alerting the team whenever tables, cards, or citations fail to render.',
      'Automated Wikipedia content gap audits across 5 global languages using a Gemini Search Grounding pipeline, cutting research turnaround time from days to minutes (90% faster).',
      'Created executive dashboards in GoogleSQL tracking 40+ key quality metrics comparing Google AI Mode against ChatGPT and Perplexity for weekly leadership reviews.',
      'Served as lead technical point of contact across a 15-person analyst team, maintaining a 95% quality rating across all client deliverables.',
    ],
    tags: ['AI Evaluation', 'GoogleSQL', 'Python', 'Gemini API', 'BigQuery', 'Dashboards'],
  },
  {
    id: 'thefinansol',
    company: 'TheFinansol (CloserX.ai)',
    companyDisplay: 'TheFinansol · CloserX.ai',
    companyLogo: '/thefinansol-round-logo.svg',
    companyLogoClassName: 'bg-white',
    companyLogoFrameClassName: 'h-11 w-11 p-1',
    companyWebsite: 'https://www.closerx.ai',
    companyDescription:
      'TheFinansol develops enterprise conversational AI tools, including CloserX.ai for automated customer support and sales phone calls.',
    companyContext:
      'Engineered the conversation state machine, document retrieval, and sub-400ms audio streaming for CloserX.ai voice agents.',
    role: 'AI Engineer Intern — Conversational Voice AI',
    location: 'New Delhi, India',
    period: 'May 2024 - Sep 2024',
    type: 'Internship',
    summary:
      'Helped build CloserX.ai, an enterprise platform for autonomous AI phone agents. I designed conversation flows that stay strictly on script, connected live tools like calendar booking, and cut voice reply delay down to under 400 milliseconds so calls feel completely natural.',
    highlights: [
      'Architected the conversation flow for CloserX.ai autonomous phone agents, allowing businesses to turn standard operating procedures into voice bots in seconds.',
      'Built a document parser that extracts key rules and business policies from uploaded PDFs in under 5 seconds to configure new agent dialogue trees in Claude.',
      'Connected 4 real-time tools—calendar slot booking, live call transfer, knowledge search, and call wrap-up—keeping conversations on track without crashing or repeating.',
      'Integrated vector search (FAISS) with strict confidence checks (>0.82 similarity), ensuring the bot only answers from verified company documents and never guesses.',
      'Optimized the streaming text-to-speech pipeline (FastAPI + Coqui XTTS-v2), cutting voice latency by 30% to achieve sub-400ms response time for natural back-and-forth conversation.',
    ],
    tags: ['Voice AI', 'Claude 3.5', 'FastAPI', 'Vector Search (FAISS)', 'Tool Calling', 'Streaming TTS'],
  },
];

export const education = {
  school: 'J.C. Bose University of Science and Technology, YMCA',
  location: 'Faridabad, Haryana, India',
  degree: 'Bachelor of Technology (B.Tech) — Computer Science & Engineering (AI & ML)',
  gpa: '8.00 / 10.0',
  period: '2020 - 2024',
  courses: [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Natural Language Processing',
    'Data Structures & Algorithms',
    'Data Mining & Warehousing',
    'Cloud Computing',
  ],
};

export const publications = [
  {
    title: 'Trust-scoring methodology for the Dataset Auditor',
    venue: 'Independent Research · Zenodo',
    year: '2025',
    doi: '10.5281/zenodo.22163208',
    doiUrl: 'https://doi.org/10.5281/zenodo.22163208',
    description:
      'A deterministic 8-dimensional audit framework that inspects open-source training datasets for copyright licenses, quality defects, duplicate rows, and personal data leaks, producing a simple 0–100 trust score.',
  },
];

export const skills = [
  {
    category: 'Languages & Core',
    summary: 'Core programming and database tools used every day in production.',
    items: ['Python', 'SQL (GoogleSQL, BigQuery, PostgreSQL, SQLite)', 'TypeScript', 'Bash', 'Git'],
  },
  {
    category: 'Generative AI & LLMs',
    summary: 'Integrating foundation models, building multi-agent workflows, and connecting live tools.',
    items: [
      'Claude 3.5',
      'Google Gemini',
      'OpenAI GPT-4o',
      'LLaMA',
      'LangChain',
      'LangGraph',
      'Tool Calling & Function Calling',
      'Prompt Engineering',
    ],
  },
  {
    category: 'Machine Learning & Deep Learning',
    summary: 'Practical machine learning models for classification, prediction, and explainability.',
    items: [
      'Scikit-learn',
      'XGBoost',
      'SHAP (Model Explainability)',
      'PyTorch',
      'Transformers (Hugging Face)',
      'Model Evaluation',
    ],
  },
  {
    category: 'Data Science & Dashboards',
    summary: 'Transforming high-volume data into automated pipelines, benchmarks, and clear reports.',
    items: [
      'Pandas',
      'NumPy',
      'GoogleSQL',
      'Power BI',
      'Tableau',
      'ETL Data Pipelines',
      'A/B Testing',
    ],
  },
  {
    category: 'LLMOps & Evaluation',
    summary: 'Building automated grading harnesses, vector retrieval, and accuracy benchmarks.',
    items: [
      'RAG Systems',
      'LLM-as-a-Judge',
      'FAISS Vector Search',
      'Chroma DB',
      'pgvector',
      'Evaluation Rubrics',
    ],
  },
  {
    category: 'Backend & Cloud Deployment',
    summary: 'Fast APIs, containerization, and production cloud infrastructure.',
    items: [
      'FastAPI',
      'Docker',
      'Kubernetes (K8s)',
      'Google Cloud (Vertex AI, BigQuery)',
      'CI/CD Workflows',
    ],
  },
];

export const keyProjects = [
  {
    id: 'ai-rating-engine',
    title: 'AI Response Quality AutoRater',
    company: 'HighSpring (Client: Google xWS)',
    category: 'Company Project',
    badge: 'Production Grader',
    metric: '90% Human Agreement · 90% Review Time Saved',
    problem:
      'Grading thousands of AI search answers by hand was slow, costly, and different human reviewers often scored the exact same answer differently.',
    approach:
      'Built an automated grading system using Python and Gemini. It scores each answer against Google\'s helpfulness guidelines—measuring intent match, readability, factual accuracy, and safety—using semantic similarity and structured LLM-as-a-Judge evaluation.',
    outcome:
      'The system grades 1,000+ answers daily with 90% agreement to senior human reviewers, cutting manual review time by 90% and reducing turnaround from days to minutes.',
    tech: ['Python', 'Gemini API', 'Semantic Similarity', 'LLM-as-a-Judge', 'GoogleSQL', 'Scikit-learn'],
  },
  {
    id: 'ai-mode-extraction',
    title: 'Google AI Mode & Knowledge Gap Pipeline',
    company: 'HighSpring (Client: Google xWS)',
    category: 'Analytics & Pipelines',
    badge: 'Billion-Scale Ingestion',
    metric: '10,000+ Answers / Week · 5M+ Records Ingested',
    problem:
      'Google AI Mode answers were sometimes missing tables, cards, or citations, and regional search results lacked local Wikipedia information across global languages.',
    approach:
      'Built a fast, lightweight Python data pipeline that pulls structured AI answer data directly over HTTP (without slow headless browsers) and ran automated AI search queries to detect missing regional Wikipedia topics.',
    outcome:
      'Extracted and audited 10,000+ AI Mode links every week across 3M+ query batches, identifying a 35% cross-lingual content gap and cutting audit time by 90%.',
    tech: ['Python', 'GoogleSQL', 'Gemini API', 'XGBoost', 'HTTP Pipelines', 'Dashboards'],
  },
  {
    id: 'closerx-voice-engine',
    title: 'CloserX.ai Conversational Voice Engine',
    company: 'TheFinansol',
    category: 'Conversational Voice AI',
    badge: 'Sub-400ms Voice',
    metric: '95% Call Success · Sub-400ms Voice Latency',
    problem:
      'Customer service phone bots often sound robotic, hallucinate false promises, or take 2+ seconds to reply, making callers hang up.',
    approach:
      'Engineered a predictable conversation engine using Claude with an 8-stage state machine, connected real-time calendar and transfer tools, and set up a low-latency audio streaming pipeline.',
    outcome:
      'Achieved sub-400ms voice response time and a 95% successful completion rate across 10,000+ simulated phone calls, with zero off-script hallucinations.',
    tech: ['Claude 3.5', 'FastAPI', 'Coqui XTTS-v2', 'FAISS', 'State Machines', 'Tool Calling'],
  },
];

export const personalProjects = [
  {
    id: 'datasentinel',
    title: 'DataSentinel — AI Dataset Trust Auditor',
    category: 'Generative AI',
    badge: 'Published Research',
    featured: true,
    problem:
      'How can engineering teams verify that an open-source dataset is legal, clean, and safe before using it to train AI models?',
    approach:
      'Built a team of 5 specialized AI agents (using LangGraph) that scan datasets for copyright licenses, quality defects, duplicate rows, and personal data leaks, generating an easy-to-read 0–100 trust score.',
    outcome:
      'Created a full web app and CI/CD audit gate with live streaming results. Published the trust-scoring methodology on Zenodo with a recognized research DOI.',
    tech: ['FastAPI', 'LangGraph', 'Docker', 'Kubernetes', 'React', 'Tailwind', 'SQLite'],
    links: {
      github: 'https://github.com/m-rishab/DataSentinal',
      live: 'https://dataasentinal.onrender.com',
      doi: 'https://doi.org/10.5281/zenodo.22163208',
    },
    metrics: '0–100 Trust Score · 8 Quality Checks · Published Research DOI',
  },
  {
    id: 'credit-risk-stresslab',
    title: 'Credit Risk Analytics Platform',
    category: 'Machine Learning',
    badge: 'Explainable AI',
    problem:
      'How do you make machine learning loan approvals fair, transparent, and resilient when economic conditions change?',
    approach:
      'Trained a loan default model (XGBoost) and used SHAP values to explain every decision in plain English. Added economic stress-testing (inflation spikes, recessions) and automated multilingual report generation with Llama 3.1.',
    outcome:
      'Built an interactive financial simulator achieving 0.88 ROC-AUC and 82% F1 score that explains exactly why any applicant was approved or flagged.',
    tech: ['XGBoost', 'SHAP', 'Llama 3.1', 'NVIDIA NIM', 'Flask', 'React'],
    links: {
      github: 'https://github.com/m-rishab/Credit-Risk-StressLab',
      live: 'https://credit-risk-stresslab-production.up.railway.app',
    },
    metrics: '0.88 ROC-AUC · 82% F1 Score · Plain-English Explanations',
  },
  {
    id: 'modelpilot',
    title: 'ModelPilot — Cost-Smart AI Router',
    category: 'Generative AI',
    badge: 'Cost Optimization',
    problem:
      'Why spend 10x more calling top-tier AI models for simple questions that a fast, lightweight model can answer just as well?',
    approach:
      'Trained a lightweight classifier that grades prompt difficulty in real time, routing easy questions to cheap models and complex reasoning tasks to frontier models.',
    outcome:
      'Cut enterprise AI API costs by 50–87% on daily workloads while maintaining identical accuracy on hard reasoning questions, complete with a live savings dashboard.',
    tech: ['FastAPI', 'XGBoost', 'NVIDIA NIM', 'SSE', 'SQLite', 'Vanilla JS'],
    links: {
      github: 'https://github.com/m-rishab/ModelPilot',
      live: 'https://modelpilo-nv.up.railway.app',
    },
    metrics: '50–87% API Cost Savings · Real-Time Routing · Live Savings UI',
  },
  {
    id: 'diet-workout-gemini',
    title: 'Diet & Workout Recommendation Engine',
    category: 'Generative AI',
    badge: 'Personalized Health',
    problem:
      'Generic workout and meal plans ignore personal food allergies, local regional cuisine, and busy work schedules.',
    approach:
      'Built an intuitive recommendation assistant with Google Gemini and LangChain that parses personal health metrics, medical conditions, and regional tastes into realistic 7-day plans.',
    outcome:
      'Deployed a fast, user-friendly web app that turns personal fitness goals into actionable weekly routines in under 3 seconds.',
    tech: ['Google Gemini', 'LangChain', 'Streamlit', 'Python'],
    links: {
      github: 'https://github.com/m-rishab/Diet-and-workout-Recommendation-using-Google-Gemini-pro',
      live: 'https://diet-and-workout-recommendation-using-app-gemini-pro.streamlit.app/',
    },
    metrics: 'Personalized 7-Day Plans · Allergy & Regional Awareness',
  },
];

// Every href must match an existing section id, otherwise the navbar
// cannot highlight or scroll to it.
export const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Now', href: '#now' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  summary:
    'I’m an AI engineer and data analyst with 2.5+ years of experience building real-world AI systems. At Google xWS via HighSpring, I evaluate AI search answers at massive scale. At TheFinansol, I built low-latency conversational voice bots for phone automation. I focus on production AI: fast response times, measurable accuracy, and clean data pipelines.',
  story:
    'I started out in college building practical machine learning models for loan approvals and sentiment analysis. That curiosity grew into building low-latency conversational voice agents at TheFinansol and automated evaluation systems for Google Search at HighSpring. Whether I\'m grading millions of search queries or building multi-agent audit tools, my goal is always the same: make AI practical, measurable, and reliable for real users.',
  focus: 'AI Engineering · LLM Evaluation · Data Analytics · Voice AI',
};

export const now = [
  {
    label: 'Current Engagement',
    title: 'Google Search Evaluation (HighSpring)',
    detail: 'Building automated rating engines and data pipelines to evaluate Google AI search answers and detect formatting bugs.',
  },
  {
    label: 'What I\'m Exploring',
    title: 'Real-Time Voice AI',
    detail: 'Experimenting with ultra-low latency speech-to-speech models and reliable dialogue guards for phone automation.',
  },
  {
    label: 'Research & Writing',
    title: 'AI Dataset Trust Scoring',
    detail: 'Developing open-source audit methods to check dataset quality and licensing before model training.',
  },
];

export const writing = [
  {
    date: '2025',
    title: 'Trust-scoring methodology for the Dataset Auditor',
    description: 'A practical 8-step audit framework to verify dataset license, quality, and data safety before model training.',
    tech: ['LangGraph', 'FastAPI', 'Docker', 'Zenodo'],
    link: 'https://doi.org/10.5281/zenodo.22163208',
  },
  {
    date: '2026',
    title: 'Credit Risk StressLab: Explainable Underwriting with SHAP',
    description: 'How to make machine learning loan approvals transparent and explainable under economic stress.',
    tech: ['XGBoost', 'SHAP', 'Llama 3.1', 'NVIDIA NIM'],
    link: 'https://github.com/m-rishab/Credit-Risk-StressLab',
  },
  {
    date: '2026',
    title: 'ModelPilot: Cutting AI API Costs Without Hurting Quality',
    description: 'How difficulty-aware routing sends simple prompts to cheaper models, saving 50–87% on API bills.',
    tech: ['FastAPI', 'XGBoost', 'NVIDIA NIM', 'SSE'],
    link: 'https://github.com/m-rishab/ModelPilot',
  },
];
