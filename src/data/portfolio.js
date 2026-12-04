export const profile = {
  name: 'Rishabh Mishra',
  title: 'AI Engineer',
  email: 'rish.mishra130801@gmail.com',
  phone: '+91-9650411517',
  location: 'Gurugram / Faridabad, India',
  cvUrl: '/Rishabh_Mishra_CV.pdf',
  cvPreviewUrl: '/Rishabh_Mishra_CV.pdf',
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
      label: 'AutoRater Precision',
      sublabel: 'Evaluating 1,000+ Google AI Mode responses per day with semantic similarity and LLM-as-a-Judge',
      highlight: 'AI Evaluation at Google xWS',
    },
    {
      value: 90,
      suffix: '%',
      label: 'Routine QA Automated',
      sublabel: 'Automated 90% of routine quality reviews with an ML AutoRater',
      highlight: 'Automated Evaluation',
    },
    {
      value: 10,
      suffix: 'K+',
      label: 'Weekly AI Answers Audited',
      sublabel: '5+ Python and SQL workflows supporting evaluation across 3M+ search queries',
      highlight: 'Production Data Pipeline',
    },
    {
      value: 95,
      suffix: '%',
      label: 'Script Completion',
      sublabel: 'Measured across 10,000+ simulated CloserX.ai calls with confidence-aware retrieval',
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
    companyLogoClassName: 'bg-black',
    companyLogoFrameClassName: 'h-10 w-28',
    companyWebsite: 'https://www.highspring.com',
    companyDescription:
      'AI evaluation and analytics work at HighSpring for the Google xWS Search Program.',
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
      'At HighSpring, I help test Google Search AI answers, find common errors, and build Python and SQL workflows that make reviews faster.',
    highlights: [
      'Automated 90% of routine QA reviews with an ML AutoRater combining semantic similarity and LLM-as-a-Judge, evaluating 1,000+ Google AI Mode responses per day at 90% precision.',
      'Improved a prompt-tuned Gemini intent and modality classifier from 76% to 92% F1 on a 500-query human-labeled test set; labeled 25,000+ queries and reduced manual labeling from 16 to 3 hours per week.',
      'Developed 5+ Python/SQL ETL and entity-extraction workflows processing 10,000+ AI responses per week and supporting evaluation and knowledge-coverage analysis across 3M+ search queries.',
      'Created GoogleSQL dashboards tracking 40+ performance metrics across Google AI Mode, ChatGPT, and Perplexity to identify response-quality gaps and prioritize investigations.',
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
      'Engineered document-to-dialogue flows, confidence-aware retrieval, and streaming with under 400 ms time-to-first-audio for CloserX.ai voice agents.',
    role: 'AI Engineer Intern — Conversational Voice AI',
    location: 'New Delhi, India',
    period: 'May 2024 - Sep 2024',
    type: 'Internship',
    summary:
      'At CloserX.ai, I built phone agents that turn business instructions into guided conversations, use tools when needed, and respond quickly.',
    highlights: [
      'Built a document-to-dialogue workflow extracting 30+ entities in under 5 seconds from uploaded SOPs to generate eight-state dialogue flows.',
      'Integrated four function-calling tools for calendar booking, call transfer, termination, and knowledge-base search with state-aware routing.',
      'Implemented FAISS retrieval with cosine-similarity confidence routing above 0.82, achieving 95% script completion across 10,000+ simulated calls.',
      'Reduced time-to-first-audio by 30% to under 400 ms using asynchronous FastAPI streaming and Coqui XTTS-v2.',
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
    title: 'DataSentinel: An Evidence-Based Framework for Automated Trust Assessment of Public Machine Learning Datasets',
    venue: 'Technical Report · Zenodo',
    year: '2026',
    doi: '10.5281/zenodo.22163208',
    doiUrl: 'https://doi.org/10.5281/zenodo.22163208',
    description:
      'An eight-dimensional audit framework with a deterministic 0–100 trust score, keeping statistical scoring separate from LLM-generated explanations.',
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
      'Gemma',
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
      'SciPy',
      'Plotly',
      'Excel',
      'ETL Data Pipelines',
      'Statistical Analysis',
    ],
  },
  {
    category: 'LLMOps & Evaluation',
    summary: 'Building automated grading harnesses, vector retrieval, and accuracy benchmarks.',
    items: [
      'RAG Systems',
      'LLM-as-a-Judge',
      'FAISS Vector Search',
      'Pydantic',
      'Precision & Recall Monitoring',
      'Evaluation Rubrics',
    ],
  },
  {
    category: 'Backend & Cloud Deployment',
    summary: 'Fast APIs, containerization, and production cloud infrastructure.',
    items: [
      'FastAPI',
      'Docker',
      'Streamlit',
      'REST APIs & SSE',
      'Google Cloud (Vertex AI, BigQuery)',
      'CI/CD Workflows',
    ],
  },
  {
    category: 'Knowledge Graphs',
    summary: 'Finding gaps and resolving entities across multilingual knowledge systems.',
    items: ['SPARQL', 'Freebase', 'Entity Linking', 'Entity Resolution', 'Ontology Modeling', 'Taxonomy Design'],
  },
];

export const keyProjects = [
  {
    id: 'ai-rating-engine',
    title: 'AI Response Quality AutoRater',
    company: 'HighSpring (Client: Google xWS)',
    category: 'Company Project',
    badge: 'Production Grader',
    metric: '90% Precision · 90% Routine QA Automated',
    problem:
      'Grading thousands of AI search answers by hand was slow, costly, and different human reviewers often scored the exact same answer differently.',
    approach:
      'Built an automated grading system using Python and Gemini. It scores each answer against Google\'s helpfulness guidelines—measuring intent match, readability, factual accuracy, and safety—using semantic similarity and structured LLM-as-a-Judge evaluation.',
    outcome:
      'The system evaluates 1,000+ Google AI Mode responses daily at 90% precision and automates 90% of routine QA reviews.',
    tech: ['Python', 'Gemini API', 'Semantic Similarity', 'LLM-as-a-Judge', 'GoogleSQL', 'Scikit-learn'],
  },
  {
    id: 'multimodal-ai-evaluator',
    title: 'Multimodal AI Quality & Triggering Evaluator',
    company: 'HighSpring (Client: Google xWS)',
    category: 'AI Evaluation',
    badge: 'Multimodal Quality',
    metric: 'Intent · Retrieval · Rendering',
    problem:
      'Visual AI responses can fail through incorrect image-tool triggering, retrieval, or rendering.',
    approach:
      'Designed automated checks against labeled query intent, parsing image-tool calls and UI metadata. Defined precision, recall and false-negative monitoring for regression analysis.',
    outcome:
      'Deployed a Streamlit dashboard and REST audit endpoint in a containerized GCP application with CI/CD testing gates and weekly regression runs.',
    tech: ['Python', 'SQL', 'Pandas', 'Pydantic', 'Streamlit', 'Docker', 'GCP'],
  },
  {
    id: 'closerx-voice-engine',
    title: 'CloserX.ai Conversational Voice Engine',
    company: 'TheFinansol',
    category: 'Conversational Voice AI',
    badge: 'Fast First Audio',
    metric: '95% Script Completion · Under 400ms to First Audio',
    problem:
      'Customer service phone bots often sound robotic, hallucinate false promises, or take 2+ seconds to reply, making callers hang up.',
    approach:
      'Engineered a predictable conversation engine using Claude with an 8-stage state machine, connected real-time calendar and transfer tools, and set up a low-latency audio streaming pipeline.',
    outcome:
      'Achieved 95% script completion across 10,000+ simulated calls and reduced time-to-first-audio by 30% to under 400 ms.',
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
      'Built a multi-agent LangGraph application auditing 500+ datasets across eight quality dimensions, with a deterministic 0–100 trust score separate from LLM explanations.',
    outcome:
      'Created a web app with SSE progress streaming, SQLite report storage and a configurable CI quality gate. Published the methodology as a technical report.',
    tech: ['FastAPI', 'LangGraph', 'NVIDIA Nemotron', 'Docker', 'React', 'SQLite'],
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
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  summary:
    'I’m an AI engineer building evaluation systems for Google Search AI Mode through HighSpring and conversational voice agents at TheFinansol. I focus on measurable model quality, clear data pipelines and reliable products.',
  story:
    'I started out in college building practical machine learning models for loan approvals and sentiment analysis. That curiosity grew into building low-latency conversational voice agents at TheFinansol and automated evaluation systems for Google Search at HighSpring. Across response evaluation and multi-agent dataset audits, my goal is to make AI practical, measurable, and reliable for real users.',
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
    date: '2026',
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
