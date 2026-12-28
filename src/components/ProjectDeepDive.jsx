'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  Code2,
  FileCode2,
  FolderTree,
  HelpCircle,
  Layers3,
  Radio,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { ArchitectureDiagram } from './ArchitectureDiagram';

const PROJECT_DEEP_DIVES = {
  'neuroguard-ai': {
    verified: true,
    repoLabel: 'Hayat-array/NeuroGuardAI',
    problem:
      'Manual EEG interpretation by neurologists takes hours or days and is mostly limited to inpatient clinical settings. NeuroGuardAI explores an automated, real-time seizure-detection research workflow for EEG signals.',
    solution:
      'A Python backend signal-processing and hybrid deep-learning pipeline combining a Butterworth zero-phase bandpass filter (0.5–40 Hz), 1D-CNN (spatial spike features), Bi-LSTM / GRU (RNN temporal sequence modeling), Multi-Head Self-Attention, a Random Forest + XGBoost hybrid soft-voting ensemble, and an adaptive DRL (DQN) threshold gate — streamed via Flask-SocketIO to a React 19 + Three.js 3D brain dashboard.',
    diagramNodes: [
      { title: 'EEG Input / Bonn Data', subtitle: 'Sets S, F, N, O, Z · TXT / CSV', badge: 'Input' },
      { title: 'Butterworth Filter', subtitle: '0.5–40 Hz zero-phase + Z-score', badge: 'SciPy' },
      { title: '1D-CNN + Bi-LSTM/GRU', subtitle: 'RNN + Multi-Head Attention', badge: 'TensorFlow' },
      { title: 'RF + XGBoost Hybrid', subtitle: 'Soft-voting ensemble + DQN', badge: 'ML + RL' },
      { title: 'Flask-SocketIO + React', subtitle: 'Three.js 3D Brain & Chart.js', badge: 'Realtime UI' },
    ],
    steps: [
      { title: 'EEG Input', label: 'Bonn Dataset / Uploaded EEG', detail: 'Loads Bonn University EEG benchmark sets (S, F, N, O, Z — 500 single-channel recordings @ 173.61 Hz) or uploaded .txt / .csv EEG recordings.' },
      { title: 'Butterworth Filter', label: 'Signal Filtering & Windowing', detail: 'Applies a 0.5–40 Hz Butterworth zero-phase bandpass filter (SciPy) to remove DC offset and high-frequency noise, Z-score scales with train-only stats, and slices 178-sample windows with 25% overlap.' },
      { title: 'Hybrid Model', label: '1D-CNN + Bi-LSTM/GRU (RNN) + RF/XGB', detail: 'Extracts local spike features with 1D-CNN, models temporal sequences with Bi-LSTM/GRU (RNN) + Multi-Head Self-Attention, verifies learned features with Random Forest + XGBoost soft voting, and applies the adaptive DQN threshold gate.' },
      { title: 'Dashboard', label: 'Socket.IO + 3D Brain UI', detail: 'Streams simulated waveforms and probability scores via Flask-SocketIO to the React 19 + Chart.js oscilloscope and Three.js particle brain dashboard.' },
    ],
    codeOverview: {
      file: 'backend/model.py & backend/preprocessing.py',
      label: 'Conceptual Pipeline Outline',
      snippet: `# 1. Split raw recordings BEFORE preprocessing (zero leakage)
X_train, X_test, y_train, y_test = stratified_split(bonn_sets_S_F_N_O_Z, test_size=0.2, random_state=42)

# 2. Butterworth zero-phase bandpass filter (0.5 - 40 Hz) + train-only Z-score
filtered = butter_bandpass_filtfilt(signal, lowcut=0.5, highcut=40.0, fs=173.61)
windowed = segment_windows(zscore_with_train_stats(filtered), size=178, overlap=0.25)

# 3. Hybrid model: 1D-CNN -> Bi-LSTM/GRU (RNN) -> Multi-Head Attention
features = attention(bi_rnn(conv1d_swish(windowed)))
dl_prob  = dense_sigmoid(features)

# 4. Classical ensemble + adaptive DRL (DQN) threshold gate
ens_prob = soft_vote(random_forest(features), xgboost(features), dl_prob)
alert    = ens_prob >= load_dqn_threshold("decision_threshold.npy")`,
    },
    files: [
      ['backend/data_loader.py', 'Loads Bonn EEG sets (S, F, N, O, Z) and prepares labels & stratified splits'],
      ['backend/preprocessing.py', 'Butterworth zero-phase bandpass filter (0.5–40 Hz) & Z-score normalization'],
      ['backend/model.py', 'Defines 1D-CNN, Bi-LSTM/GRU (RNN), Multi-Head Attention, Random Forest & XGBoost hybrid ensemble'],
      ['backend/rl_agent.py', 'Deep Q-Network (DQN) agent tuning decision_threshold.npy'],
      ['backend/train.py', 'Reproducible 80/20 split training & JSON/CSV evaluation pipeline'],
      ['backend/dwt.py', 'Discrete Wavelet Transform signal utilities'],
      ['backend/app.py', 'Flask + Flask-SocketIO streaming & EEG file analysis endpoints'],
      ['frontend/src/App.jsx', 'React 19 + Vite clinical dashboard with Three.js & Chart.js'],
      ['supabase/migrations/', 'Supabase Auth & PostgreSQL Row-Level Security (RLS) policies'],
    ],
    securityAndTests:
      'Stratified 80/20 raw-recording split (random_state=42) is executed strictly before filtering, normalization, or windowing to prevent data leakage. Patient profiles use Supabase Auth + PostgreSQL RLS (auth.uid()).',
    limitations:
      'Experimental research and hackathon prototype — NOT a medical device or diagnostic tool. No unverified accuracy percentages are published here; run python train.py in backend/ to produce versioned JSON/CSV evaluation artifacts.',
    qa: [
      { q: 'Why combine 1D-CNN, Bi-LSTM/GRU (RNN), Attention, Random Forest, and XGBoost?', a: '1D-CNN extracts local spatial spike patterns, Bi-LSTM/GRU (RNN) models forward/backward temporal dependencies, Multi-Head Self-Attention highlights salient windows, and Random Forest + XGBoost provide complementary soft-voting verification over learned feature vectors.' },
      { q: 'What does the Butterworth bandpass filter do in backend/preprocessing.py?', a: 'It applies a 0.5–40 Hz zero-phase bandpass filter to eliminate DC drift and high-frequency muscle/line noise while preserving delta, theta, alpha, beta, and gamma EEG bands without phase distortion.' },
      { q: 'How does the backend prevent data leakage during training?', a: 'backend/train.py splits raw recordings 80/20 (stratified, random_state=42) BEFORE filtering, Z-score normalization, or window segmentation. Normalization stats are learned strictly from training data.' },
      { q: 'What is the role of the DQN (Deep Reinforcement Learning) agent?', a: 'backend/rl_agent.py tunes an adaptive classification cutoff (decision_threshold.npy) based on misclassification penalties instead of relying on a rigid 0.5 threshold.' },
      { q: 'What dataset is used in the repository?', a: 'The Bonn University EEG Dataset (500 single-channel recordings across sets S, F, N, O, and Z, 4,097 samples each at 173.61 Hz).' },
      { q: 'How does real-time streaming reach the React dashboard?', a: 'Flask-SocketIO pushes waveform segments and probability updates over WebSockets to the React 19 frontend, updating Chart.js and the Three.js 3D particle brain.' },
      { q: 'How are patient dossiers secured?', a: 'Supabase Auth issues user tokens validated by the backend and enforced by PostgreSQL Row-Level Security (RLS) scoped to auth.uid().' },
      { q: 'Why are no hardcoded accuracy percentages displayed here?', a: 'Older headline figures lacked versioned run artifacts. Running python train.py writes reproducible JSON and CSV metrics (accuracy, sensitivity, specificity, F1, ROC-AUC, confusion matrix) under backend/saved_models/evaluation/.' },
    ],
  },
  'datapilot-ai': {
    verified: true,
    repoLabel: 'Hayat-array/DataPilot-AI',
    problem:
      'Exploring unfamiliar CSV, JSON, and Excel datasets usually requires repetitive boilerplate scripts just to inspect schema, column types, missing values, and basic quality issues.',
    solution:
      'A browser-first dataset profiling dashboard backed by a lightweight Flask upload, caching, and health API. Structured as a clean backend foundation (Module 0) ready for future modular expansion.',
    diagramNodes: [
      { title: 'CSV / JSON / Excel', subtitle: 'Uploaded raw dataset', badge: 'Input' },
      { title: 'Flask Upload & Health API', subtitle: 'run.py + api/ + app/', badge: 'Python' },
      { title: 'Validation & Cache', subtitle: 'Schema checks & request IDs', badge: 'Middleware' },
      { title: 'Profiling Engine', subtitle: 'Types, nulls & summaries', badge: 'Pandas' },
      { title: 'Browser Dashboard', subtitle: 'Interactive dataset review', badge: 'UI' },
    ],
    steps: [
      { title: 'Upload', label: 'Import CSV / JSON / Excel', detail: 'User provides a structured file through the browser dashboard or Flask upload endpoint.' },
      { title: 'Validate', label: 'Format Check & Request Logging', detail: 'Middleware tracks request IDs, validates payloads, and writes structured logs.' },
      { title: 'Profile', label: 'Schema & Quality Inspection', detail: 'Computes column counts, data types, missing-value ratios, and summary statistics.' },
      { title: 'Review', label: 'Inspect Findings in Browser', detail: 'Presents profiling output interactively so engineers can spot data issues quickly.' },
    ],
    files: [
      ['run.py', 'Local entry point for starting the Flask service'],
      ['app/config.py', 'Environment-based configuration classes'],
      ['app/extensions.py', 'Optional extension wiring (PyMongo, Redis, Celery)'],
      ['app/logger.py', 'Granular multi-file structured logging setup'],
      ['app/middleware/', 'Request ID tracing & global error handlers'],
      ['app/agents/', 'Architectural placeholders for future planner/coder/validator modules'],
      ['app/auth/', 'JWT, roles, and permissions placeholder module'],
      ['tests/ & Dockerfile', 'Test directory plus container deployment config'],
    ],
    securityAndTests:
      'AI-generated code execution and document ingestion are intentionally disabled until isolated sandbox execution and durable indexing are implemented. Includes tests/, pre-commit config, Dockerfile, docker-compose.yml, and vercel.json.',
    limitations:
      'Autonomous agents, RAG ingestion, and automated code execution are scaffolded/disabled in the current public build — only dataset profiling, upload/cache, and health checks are claimed as active.',
    qa: [
      { q: 'What problem does DataPilot AI solve?', a: 'It removes repetitive boilerplate when first inspecting CSV, JSON, or Excel datasets by providing a fast browser-based profile of columns, types, and quality issues.' },
      { q: 'Why are AI code execution and document ingestion disabled?', a: 'Executing arbitrary AI-generated Python without an isolated sandbox is a serious security risk. Keeping those paths intentionally disabled until proper isolation and durable indexing exist is a deliberate safety decision.' },
      { q: 'How is the Flask backend structured for growth?', a: 'The repo separates config, extensions, middleware (request IDs & error handlers), logging, models, auth placeholders, and agent stubs so features can be enabled incrementally.' },
      { q: 'Which deployment targets are configured in the repo?', a: 'The repository includes Dockerfile, docker-compose.yml, DEPLOY.md, and vercel.json.' },
      { q: 'How does request debugging work?', a: 'app/logger.py configures multi-file structured logging paired with request ID middleware in app/middleware/.' },
      { q: 'What would you build next for DataPilot AI?', a: 'Sandboxed execution via isolated containers, durable vector indexing, and downloadable EDA summary reports.' },
    ],
  },
  'docmind-rag': {
    verified: true,
    repoLabel: 'Hayat-array/DocMind',
    problem:
      'Reading long PDF documents to find specific answers is slow, and plain LLM chats often hallucinate because they lack grounded access to the exact source document.',
    solution:
      'A Flask-based Retrieval-Augmented Generation (RAG) app that extracts PDF text, splits it into chunks, indexes embeddings in Upstash Vector, answers via Groq, and exposes collapsible retrieved context for transparency.',
    diagramNodes: [
      { title: 'PDF Upload', subtitle: 'Text extraction (utils/)', badge: 'Python' },
      { title: 'Text Splitter', subtitle: 'Overlapping chunks', badge: 'LangChain' },
      { title: 'Vector Indexing', subtitle: 'Dense similarity search', badge: 'Upstash' },
      { title: 'Grounded Answer', subtitle: 'Fast LLM synthesis', badge: 'Groq' },
      { title: 'Chat UI', subtitle: 'Collapsible source context', badge: 'Flask' },
    ],
    steps: [
      { title: 'Upload', label: 'PDF Ingestion & Extraction', detail: 'User uploads a PDF through the Flask web interface and raw page text is extracted.' },
      { title: 'Chunk', label: 'LangChain Text Splitting', detail: 'Long text is split into manageable chunks for accurate semantic vector indexing.' },
      { title: 'Retrieve', label: 'Upstash Vector Search', detail: 'A question triggers semantic search over indexed chunks stored in Upstash Vector.' },
      { title: 'Answer', label: 'Groq Reply + Source Context', detail: 'Groq generates an answer grounded in retrieved passages, shown inside a collapsible context panel.' },
    ],
    codeOverview: {
      file: 'app.py & utils/',
      label: 'Conceptual RAG Pipeline',
      snippet: `# 1. PDF Upload -> Extract raw text & split into overlapping chunks
raw_text = load_pdf_text(secure_filename(uploaded_pdf))
chunks   = recursive_text_splitter(raw_text)

# 2. Index chunks into Upstash Vector & retrieve top-k matches
vector_store.upsert(chunks)
context = upstash_retriever.query(user_question)

# 3. Context-constrained Groq prompt + collapsible UI context
answer = groq_llm.generate(system="Answer strictly from context", context=context, question=user_question)
return render(answer=answer, sources=context)`,
    },
    files: [
      ['app.py', 'Flask server routes, upload handling, RAG orchestration & chat endpoints'],
      ['utils/', 'PDF extraction, chunking, and Upstash/Groq helper utilities'],
      ['templates/', 'Server-rendered HTML chat interface with theme toggle'],
      ['static/', 'CSS styling and client-side JS interactions (collapsible context)'],
      ['documents/', 'Uploaded PDF workspace directory'],
      ['requirements.txt', 'Python dependencies (Flask, LangChain, Upstash Vector, Groq)'],
    ],
    securityAndTests:
      'Secrets are loaded via environment variables (GROQ_API_KEY, UPSTASH_VECTOR_REST_URL, UPSTASH_VECTOR_REST_TOKEN) — never hardcoded. No automated test suite is included in the public repo.',
    limitations:
      'No automated unit/integration tests in the current repository. Complex scanned PDFs (image-only without OCR) or dense multi-column tables can reduce extraction quality.',
    qa: [
      { q: 'Why use RAG instead of pasting the entire PDF into a prompt?', a: 'RAG keeps prompts smaller, lowers latency and token costs, scales to larger documents, and lets users inspect exact retrieved passages alongside each reply.' },
      { q: 'How does DocMind improve trust and debuggability?', a: 'The UI includes a collapsible retrieved-context panel so users can verify whether an answer actually came from the uploaded PDF chunks.' },
      { q: 'Why pair Upstash Vector with Groq?', a: 'Upstash Vector offers serverless HTTP-based vector search without running a local vector DB, and Groq provides fast inference suited to interactive chat.' },
      { q: 'What configuration variables are required?', a: 'GROQ_API_KEY, UPSTASH_VECTOR_REST_URL, and UPSTASH_VECTOR_REST_TOKEN in a local .env file (excluded via .gitignore).' },
      { q: 'What breaks PDF RAG quality most often?', a: 'Poor chunk-size/overlap choices, scanned image PDFs without OCR, and broken table layouts during text extraction.' },
      { q: 'How would you verify answer quality next?', a: 'Add a small automated evaluation dataset with retrieval recall checks and citation grounding assertions.' },
    ],
  },
  'claudex-ai-agent': {
    verified: true,
    repoLabel: 'Hayat-array/Claudex',
    problem:
      'Single-shot LLM prompts struggle with multi-step tasks requiring exact arithmetic, live web lookup, weather data, keyword extraction, or private document retrieval with recovery on failure.',
    solution:
      'A full-stack AI Agent system built with Flask and LangGraph StateGraph that coordinates a Planner, Conditional Router, multi-tool & FAISS RAG execution, Validator, and bounded retry loop (max 3x).',
    diagramNodes: [
      { title: 'User Input', subtitle: 'Flask API (routes/)', badge: 'Flask' },
      { title: 'Planner', subtitle: 'Task state initialization', badge: 'LangGraph' },
      { title: 'Conditional Router', subtitle: 'Calc / Weather / Search / RAG', badge: 'Multi-Tool' },
      { title: 'LLM + Validator', subtitle: 'Check output quality', badge: 'Retry ≤3x' },
      { title: 'Final Reply', subtitle: 'Trajectory eval metrics', badge: 'Response' },
    ],
    steps: [
      { title: 'Plan', label: 'Planner State Node', detail: 'Receives the prompt and initializes the LangGraph StateGraph execution state.' },
      { title: 'Route', label: 'Conditional Tool Selection', detail: 'Routes dynamically to Calculator, Weather, Web Search, Keyword Extraction, or FAISS RAG.' },
      { title: 'Validate', label: 'LLM Synthesis & Validator', detail: 'Generates an answer and checks it against validation rules, retrying up to 3x on failure.' },
      { title: 'Evaluate', label: 'Trajectory Metrics & Output', detail: 'Returns the final answer along with inspection metrics for the steps taken.' },
    ],
    codeOverview: {
      file: 'agents/agent.py & tools/',
      label: 'Conceptual LangGraph Flow',
      snippet: `# Stateful Directed Graph (LangGraph)
state = planner_node(user_prompt)

while not state.done and state.retries < 3:
    route  = conditional_router(state)  # calc | weather | search | keyword | faiss_rag
    output = run_tool_or_rag(route, state)
    draft  = llm_synthesize(state, output)
    if validator_node(draft):
        state.done = True
    else:
        state.retries += 1

return { "answer": draft, "trajectory": state.metrics }`,
    },
    files: [
      ['app.py & routes/', 'Flask entry point and API route blueprints'],
      ['agents/', 'LangGraph StateGraph definitions, Planner, Router & Validator'],
      ['tools/', 'AST calculator, weather, web search, and keyword extraction tools'],
      ['rag/', 'PDF/TXT ingestion and local FAISS vector retrieval pipeline'],
      ['memory/', 'Conversation and graph state persistence helpers'],
      ['llm/', 'LLM provider integration wrappers'],
      ['database/ & config.py', 'Data models and environment configuration'],
      ['tests/ & DEPLOY_VERCEL.md', 'Test directory and Vercel deployment notes'],
    ],
    securityAndTests:
      'Uses an AST-based math evaluator instead of unsafe eval(), bounds retry loops to max 3 attempts, and keeps secrets in .env (.env.example provided). Includes tests/ directory.',
    limitations:
      'Local FAISS indexes are ephemeral on serverless deployments without external persistent storage. Web search and weather tools depend on third-party API availability.',
    qa: [
      { q: 'Why use a LangGraph StateGraph instead of a linear chain?', a: 'A directed state graph allows conditional branching, explicit shared state between nodes, validation checks, and bounded retries when a tool or response fails.' },
      { q: 'How do you prevent runaway retry loops?', a: 'The Validator → Retry edge is explicitly capped at max 3 attempts before terminating gracefully.' },
      { q: 'Why build an AST calculator tool rather than letting the LLM do math?', a: 'LLMs are probabilistic and can miscalculate arithmetic; parsing math safely with an AST guarantees deterministic results without eval() security risks.' },
      { q: 'How is RAG integrated with external tools?', a: 'The Conditional Router treats FAISS PDF/TXT retrieval as one selectable path alongside Calculator, Weather, Web Search, and Keyword extraction.' },
      { q: 'Why does trajectory evaluation matter for agents?', a: 'It reveals which route and tools the agent actually invoked, making debugging and reliability analysis much clearer than looking only at the final text.' },
      { q: 'What is the main serverless deployment constraint?', a: 'Local FAISS files and in-memory state are not durable across cold starts unless backed by external vector/database storage.' },
    ],
  },
  'gocommet-british-auction': {
    verified: true,
    repoLabel: 'Hayat-array/Reverse_Auction',
    problem:
      'Logistics RFQ procurement needs fair, real-time reverse bidding where late bids trigger transparent anti-sniping extensions without allowing auctions to drag on indefinitely.',
    solution:
      'A full-stack British Reverse Auction Engine built with Next.js 16, React 19, Tailwind CSS v4, Prisma ORM, MySQL ACID transactions, Server-Sent Events (SSE), Zod v4 validation, and 21 automated tests.',
    diagramNodes: [
      { title: 'Bidder UI', subtitle: 'Live L1–Ln leaderboard', badge: 'Next.js 16' },
      { title: 'Validation Layer', subtitle: 'Strict schema checks', badge: 'Zod v4' },
      { title: 'Auction Engine', subtitle: 'Trigger windows & clamp', badge: 'ACID Logic' },
      { title: 'MySQL + Prisma', subtitle: 'Atomic bid transactions', badge: 'Prisma' },
      { title: 'SSE Broadcast', subtitle: 'Real-time rank updates', badge: 'SSE' },
    ],
    steps: [
      { title: 'Setup', label: 'RFQ & Ceiling Configuration', detail: 'Defines reverse auction parameters, trigger windows, and hard forcedCloseTime ceiling.' },
      { title: 'Submit', label: 'Zod v4 Validation & Bid', detail: 'Validates bid amount, bidder identity, and timing rules before hitting the database.' },
      { title: 'Commit', label: 'ACID Transaction & Triggers', detail: 'Executes atomic rank updates and checks BID_RECEIVED, RANK_CHANGE, and L1_CHANGE rules.' },
      { title: 'Stream', label: 'Live SSE L1–Ln Update', detail: 'Pushes updated leaderboard positions immediately to all connected participants.' },
    ],
    files: [
      ['app/ & components/', 'Next.js 16 App Router pages and live auction leaderboard UI'],
      ['lib/', 'Core reverse auction trigger-window and clamping logic'],
      ['prisma/ & models/', 'MySQL schema definitions and Prisma client setup'],
      ['middleware.js', 'Request middleware & route handling'],
      ['context/', 'Client state synchronization for live auction views'],
      ['tests/auctionEngine.test.js', '21 automated tests covering trigger windows & clamping'],
      ['docs/ & scripts/', 'Architecture notes and helper scripts'],
    ],
    securityAndTests:
      'README reports 21/21 passing automated tests in tests/auctionEngine.test.js. Uses Zod v4 input validation and Prisma + MySQL ACID transactions to protect concurrent bidding integrity.',
    limitations:
      'Requires a live MySQL instance supporting ACID transactions and persistent SSE connections; horizontal scaling would need a shared pub/sub broker (e.g., Redis).',
    qa: [
      { q: 'How are race conditions prevented during simultaneous bids?', a: 'Bids execute inside Prisma + MySQL ACID transactions so rank calculations and deadline updates commit atomically.' },
      { q: 'How does anti-sniping work without creating infinite auctions?', a: 'Trigger windows (BID_RECEIVED, RANK_CHANGE, L1_CHANGE) extend the closing time, but a hard forcedCloseTime ceiling clamps the maximum possible extension.' },
      { q: 'Why choose SSE over WebSockets for the leaderboard?', a: 'Live leaderboard updates are primarily server-to-client broadcasts; SSE works over standard HTTP with automatic reconnection and lower complexity than full-duplex WebSockets.' },
      { q: 'How is core auction logic verified?', a: 'Through 21 automated tests in tests/auctionEngine.test.js verifying trigger conditions, clamping, and rank ordering.' },
      { q: 'What breaks first when scaling across multiple server instances?', a: 'In-memory SSE subscriber lists need a shared pub/sub layer (such as Redis) so every instance broadcasts every bid.' },
      { q: 'Why use Zod v4 on top of database constraints?', a: 'It rejects malformed payloads with clear errors early before opening database transactions.' },
    ],
  },
  'nexus-ai-platform': {
    verified: true,
    repoLabel: 'Hayat-array/NEXUS.AI',
    problem:
      'Students, teachers, and admins need a unified platform to explore trending AI models and manage structured courses with clear role-based boundaries.',
    solution:
      'An AI-powered learning platform built with Next.js 14 (App Router), Tailwind CSS, MongoDB (Mongoose), and NextAuth.js with Admin, Teacher, and Student roles.',
    diagramNodes: [
      { title: 'Next.js 14 UI', subtitle: 'App Router & theme toggle', badge: 'Tailwind' },
      { title: 'Role Auth', subtitle: 'Admin / Teacher / Student', badge: 'NextAuth' },
      { title: 'API & Logic', subtitle: 'Model explorer & courses', badge: 'App Router' },
      { title: 'MongoDB', subtitle: 'Users, courses & enrollments', badge: 'Mongoose' },
    ],
    steps: [
      { title: 'Auth', label: 'Staff / Student Onboarding', detail: 'Separate signup flows route users into Admin, Teacher, or Student roles via NextAuth.js.' },
      { title: 'Explore', label: 'AI Model Explorer', detail: 'Browse structured profiles of trending frontier AI models.' },
      { title: 'Manage', label: 'Course Creation Studio', detail: 'Teachers and admins create and update course modules stored in MongoDB.' },
      { title: 'Enroll', label: 'Student Enrollment Flow', detail: 'Students browse available courses and track enrollments.' },
    ],
    files: [
      ['app/', 'Next.js 14 App Router pages, layouts & API routes'],
      ['components/', 'Reusable UI components, model cards & course views'],
      ['models/', 'Mongoose schemas for users, courses & roles'],
      ['lib/ & context/', 'Auth helpers, database connection & theme/state context'],
      ['data/ & scripts/', 'Seed/data files and helper scripts'],
    ],
    securityAndTests:
      'Uses NextAuth.js with multi-role separation (Admin, Teacher, Student) and .env.local.example configuration. No automated test suite is listed in the repo root.',
    limitations:
      'No automated test directory found in the inspected repository; external model explorer metadata is static/curated rather than live-benchmarked.',
    qa: [
      { q: 'How are Admin, Teacher, and Student capabilities separated?', a: 'NextAuth.js attaches role information to authenticated sessions so onboarding and course management routes check permissions per role.' },
      { q: 'Why Next.js 14 App Router with Mongoose?', a: 'App Router co-locates UI routes and server API handlers, while Mongoose gives structured schemas on top of MongoDB.' },
      { q: 'What would you add to harden production readiness?', a: 'Automated integration tests for RBAC route guards and server-side pagination for large course catalogs.' },
      { q: 'Does it support light and dark mode?', a: 'Yes — includes built-in light and dark theme switching alongside its custom design system.' },
      { q: 'Are environment secrets committed to the repo?', a: 'No — .env.local.example documents required keys (MongoDB URI, NextAuth secret).' },
      { q: 'What is the main limitation of the AI Model Explorer?', a: 'It focuses on curated browsing rather than live API benchmarking or inference billing.' },
    ],
  },
  'ai-assistant-hey-hayat': {
    verified: true,
    repoLabel: 'Hayat-array/Ai_Assistant',
    problem:
      'Typing every quick query breaks flow; users benefit from a responsive assistant combining chat and voice modes with persistent conversation memory.',
    solution:
      'A Flask (Python) and MongoDB assistant featuring Push-to-Talk and experimental Conversation voice modes, Perplexity AI context, OTP authentication, and a modular knowledge service.',
    diagramNodes: [
      { title: 'Voice / Chat UI', subtitle: 'Push-to-Talk & text input', badge: 'HTML/JS' },
      { title: 'Flask Server', subtitle: 'app.py & route handlers', badge: 'Python' },
      { title: 'Auth & Knowledge', subtitle: 'otp_service + ml_knowledge', badge: 'Services' },
      { title: 'MongoDB', subtitle: 'History & user profiles', badge: 'MongoDB' },
      { title: 'Context Reply', subtitle: 'Perplexity AI + TTS output', badge: 'Response' },
    ],
    steps: [
      { title: 'Input', label: 'Voice or Text Query', detail: 'Captures speech via Push-to-Talk / Conversation Mode or typed chat text.' },
      { title: 'Auth', label: 'Session & OTP Check', detail: 'Verifies user access via otp_service.py before loading private history.' },
      { title: 'Context', label: 'History + Knowledge Lookup', detail: 'Loads prior turns from MongoDB and queries Perplexity AI / knowledge service.' },
      { title: 'Reply', label: 'Text & Spoken Output', detail: 'Renders the response in chat and supports voice playback.' },
    ],
    files: [
      ['app.py & assistant.py', 'Flask server entry point and core assistant orchestration'],
      ['otp_service.py', 'OTP-based authentication helper service'],
      ['ml_knowledge_service.py', 'Knowledge lookup service layer'],
      ['train_knowledge.py', 'Script for updating local knowledge assets'],
      ['ml_admin_routes.py', 'Admin routes for managing knowledge data'],
      ['database_setup.py', 'MongoDB setup and collection initialization'],
      ['static/ & templates/', 'Glassmorphism-inspired web chat UI & assets'],
      ['Procfile & vercel.json', 'Deployment configurations'],
    ],
    securityAndTests:
      'Uses OTP authentication (otp_service.py) and .env.example configuration. Note: repo root contains utility/fix scripts (clean_app.py, fix_chat.py) and no formal automated test suite.',
    limitations:
      'Conversation Mode is explicitly marked experimental in the README. Voice accuracy depends on browser speech recognition APIs and microphone permissions.',
    qa: [
      { q: 'Why support both Push-to-Talk and Conversation Mode?', a: 'Push-to-Talk is reliable in noisy environments, while Conversation Mode explores hands-free multi-turn flows (labeled experimental).' },
      { q: 'How does the assistant remember previous messages?', a: 'Conversation turns are persisted in MongoDB and retrieved as context for subsequent replies.' },
      { q: 'How is authentication handled?', a: 'Through an OTP verification service in otp_service.py backed by environment-configured credentials.' },
      { q: 'What is the purpose of ml_knowledge_service.py?', a: 'It separates custom knowledge retrieval and admin updates (ml_admin_routes.py) from core Flask routing.' },
      { q: 'What cleanup or engineering improvement stands out?', a: 'Consolidating helper scripts and adding automated tests around OTP flows and chat persistence would tighten maintainability.' },
      { q: 'What deployment options are included?', a: 'Both Procfile (WSGI/Render-style) and vercel.json are present in the repository.' },
    ],
  },
  'digital-portfolio-engine': {
    verified: true,
    repoLabel: 'Hayat-array/Portfolio',
    problem:
      'Static portfolios are hard to update when adding new projects, marksheets, resumes, or privacy controls, and public DB failures can break the whole site.',
    solution:
      'A Next.js 15 App Router portfolio with MongoDB Atlas overrides, safe static fallbacks, Admin Studio CMS, granular one-click privacy toggles, AES-256-GCM chat encryption at rest, Command Palette (Ctrl+K), and Light/Dark/System themes.',
    diagramNodes: [
      { title: 'Next.js 15 SSR', subtitle: 'App Router & Tailwind CSS', badge: 'React 19' },
      { title: 'Data Merger', subtitle: 'DB overrides + static defaults', badge: 'Fallback' },
      { title: 'Admin Studio', subtitle: 'Auth + Privacy toggles', badge: 'Protected' },
      { title: 'Chat Crypto', subtitle: 'AES-256-GCM at rest', badge: 'crypto' },
      { title: 'MongoDB Atlas', subtitle: 'Projects, studies & chats', badge: 'DB' },
    ],
    steps: [
      { title: 'Edit', label: 'Admin Studio CMS Update', detail: 'Authenticated admin manages projects, blogs, resumes, certificates, studies, and privacy controls.' },
      { title: 'Encrypt', label: 'AES-256-GCM Message Protection', detail: 'Contact and chat messages are encrypted with a random 12-byte IV before writing to MongoDB.' },
      { title: 'Merge', label: 'Override & Tombstone Merge', detail: 'portfolio-data.js merges MongoDB records over static defaults with fast fallback if DB is unreachable.' },
      { title: 'Render', label: 'Server-Filtered Public HTML', detail: 'Hidden sections, buttons, and items (e.g., individual marksheets) are stripped server-side before rendering.' },
    ],
    files: [
      ['src/app/page.jsx', 'Main SSR portfolio page enforcing server-side privacy filtering'],
      ['src/app/projects/[id]/page.jsx', 'Dedicated project case-study route with architecture diagrams'],
      ['src/lib/portfolio-data.js', 'MongoDB loader, timeout fallback & override merger'],
      ['src/lib/chat-crypto.js', 'AES-256-GCM encryption/decryption helper for chat at rest'],
      ['src/lib/mongodb.js', 'Resilient client promise with primary/fallback URI retry'],
      ['src/components/admin/SiteContentManager.jsx', 'CMS editor + Privacy & granular Hide/Show manager'],
      ['src/components/CommandPalette.jsx', 'Global Ctrl+K search modal'],
      ['src/app/api/github/activity/route.js', 'Cached public GitHub repos endpoint'],
    ],
    securityAndTests:
      'Admin endpoints require cookie-based session checks (isAdminAuthenticated()). New chat/contact messages use AES-256-GCM authenticated encryption at rest. Verified with unit round-trip test for chat-crypto.js and Next.js production builds.',
    limitations:
      'Chat encryption is server-side encryption at rest (not browser-side zero-knowledge E2EE) because the server renders Admin Inbox and sends SMTP email notifications. ESLint CLI migration is optional/pending.',
    qa: [
      { q: 'What happens if MongoDB Atlas experiences a transient DNS error?', a: 'mongodb.js clears rejected promises so future requests retry cleanly, public pages fall back to static defaults, and Admin Inbox shows a real connection-error banner.' },
      { q: 'How are hidden marksheets or certificates kept out of public HTML?', a: 'src/app/page.jsx filters hiddenStudies, hiddenCertificates, hiddenProjects, hiddenBlogs, hiddenSections, and hiddenButtons server-side before rendering JSX.' },
      { q: 'How does AES-256-GCM chat encryption stay compatible with old messages?', a: 'Encrypted values start with an enc:v1: prefix (IV + auth tag + ciphertext); legacy unencrypted messages pass through decryptChatText() unchanged.' },
      { q: 'Why not claim end-to-end encryption (E2EE) on the chat?', a: 'Because the server must decrypt messages to render Admin Inbox and build SMTP reply context — accurately calling it encryption at rest avoids overstating the security model.' },
      { q: 'How does the Command Palette stay fast?', a: 'It receives pre-projected lightweight arrays (id/title/tags) from the server component and filters locally with zero extra network calls.' },
      { q: 'Why keep static defaults alongside MongoDB?', a: 'It keeps the portfolio resilient offline or during database maintenance while still giving full live CMS control.' },
    ],
  },
};

function buildFallbackDeepDive(project) {
  const tags = Array.isArray(project.tags) ? project.tags : [];
  const mainStack = tags.slice(0, 4).join(', ') || 'modern web technologies';
  const hasGithub = Boolean(project.githubUrl || project.link?.includes('github.com'));

  return {
    verified: false,
    repoLabel: hasGithub ? 'Repository linked above' : 'Private / unverified repository',
    problem: `${project.title} addresses a practical workflow using ${mainStack}. Specific repository internals were not independently verified in a public GitHub README during this audit, so details below stay strictly grounded in the portfolio record.`,
    solution: project.description || `${project.title} delivers a focused implementation built with ${mainStack}.`,
    diagramNodes: [
      { title: 'User Input', subtitle: 'Browser / client action', badge: tags[0] || 'UI' },
      { title: 'Core Logic', subtitle: 'Validation & state flow', badge: tags[1] || 'Logic' },
      { title: 'Service / Data', subtitle: 'Storage or API layer', badge: tags[2] || 'Data' },
      { title: 'Output View', subtitle: 'Interactive feedback', badge: tags[3] || 'Result' },
    ],
    steps: [
      { title: 'Input', label: 'User Action & Request', detail: `Starts inside ${project.title} via the frontend or API entry point.` },
      { title: 'Process', label: 'Application Logic', detail: `Runs core workflow logic built with ${mainStack}.` },
      { title: 'Data', label: 'Storage / Service Layer', detail: 'Coordinates persistence, external APIs, or computation steps.' },
      { title: 'Output', label: 'User-Facing Result', detail: 'Displays updated UI state or downloadable output.' },
    ],
    files: [],
    securityAndTests:
      'Repository-level test files, middleware, and security controls could not be independently verified from a public GitHub repo in this pass.',
    limitations:
      'Technical claims are intentionally kept conservative because the matching source repository is private, unlisted, or not linked publicly.',
    qa: [
      { q: `What is the primary purpose of ${project.title}?`, a: project.description || `${project.title} is a practical build powered by ${mainStack}.` },
      { q: 'Which technologies are listed for this project?', a: tags.length ? tags.join(', ') : 'Refer to the live preview or repository link above.' },
      { q: 'Why are internal file paths omitted on this page?', a: 'We only list repository file paths and test claims verified directly from public source code — avoiding invented details.' },
      { q: 'How can a recruiter inspect the implementation?', a: hasGithub ? 'Open the GitHub source button at the top of this page.' : 'Explore the live preview above; source access can be shared upon request if private.' },
      { q: 'Are benchmark or user-count metrics claimed here?', a: 'No — unverified performance benchmarks, latency claims, and user numbers are intentionally excluded.' },
      { q: 'What next step would improve documentation?', a: 'Add a public README (if appropriate), architecture notes, and automated tests covering core flows.' },
    ],
  };
}

function buildFromAudit(project, audit) {
  const nodes = Array.isArray(audit.nodes) ? audit.nodes : [];
  const features = Array.isArray(audit.features) ? audit.features : [];
  const rawSteps = Array.isArray(audit.steps) ? audit.steps : [];
  return {
    verified: Boolean(audit.repo),
    repoLabel: audit.repo ? `Hayat-array/${audit.repo}` : 'Inspected record',
    problem: audit.problem || `${project.title} solves a practical engineering workflow.`,
    solution: audit.solution || project.description || '',
    features,
    diagramNodes: nodes.map(([title, subtitle, badge]) => ({ title, subtitle, badge })),
    steps: rawSteps.map((label, idx) => ({
      title: `Step ${idx + 1}`,
      label,
      detail: features[idx] || label,
    })),
    files: Array.isArray(audit.files) ? audit.files : [],
    securityAndTests: audit.testing || 'See the repository for test and validation details.',
    limitations: audit.limit || 'No unverified benchmark or production metrics are claimed.',
    qa: Array.isArray(audit.qa) && audit.qa.length
      ? audit.qa
      : [
          { q: `What problem does ${project.title} address?`, a: audit.problem || project.description },
          { q: 'How is the solution structured?', a: audit.solution || 'Layered architecture verified in repository metadata.' },
          { q: 'What key architectural decision was made?', a: audit.decision || 'Modular separation of concerns.' },
          { q: 'What is the testing status?', a: audit.testing || 'See repository files for available tests.' },
          { q: 'What are the known limitations?', a: audit.limit || 'Keep claims scoped strictly to verified code.' },
        ],
  };
}

function buildCodeOverview(project, info, audit) {
  if (info.codeOverview) return info.codeOverview;
  const files = Array.isArray(info.files) ? info.files : [];
  const nodes = Array.isArray(info.diagramNodes) ? info.diagramNodes : [];
  const lines = [
    `// Architecture outline — ${project.title}`,
    ...(files.length
      ? ['// Key modules:', ...files.slice(0, 6).map(([f, d]) => `//   ${f.padEnd(28)} -> ${d}`)]
      : []),
    '',
    '// Execution flow:',
    ...nodes.map((n, i) => `${String(i + 1).padStart(2, '0')}. ${n.title} (${n.badge || 'Layer'}) — ${n.subtitle || ''}`),
  ];
  return {
    file: files[0]?.[0] || audit?.repo || project.title,
    label: 'Code Architecture Outline',
    snippet: lines.join('\n'),
  };
}

export function ProjectDeepDive({ project, audit }) {
  const info =
    PROJECT_DEEP_DIVES[project.id] ||
    (audit && Array.isArray(audit.nodes) && audit.nodes.length
      ? buildFromAudit(project, audit)
      : buildFallbackDeepDive(project));
  const codeOverview = buildCodeOverview(project, info, audit);
  const [step, setStep] = useState(0);
  const [openQa, setOpenQa] = useState(0);

  return (
    <div className="space-y-10">
      {/* Verification Status */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold ${
            info.verified
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          {info.verified ? `Verified from ${info.repoLabel}` : info.repoLabel}
        </span>
      </div>

      {/* Problem & Solution */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
            <Target className="h-3.5 w-3.5" /> Problem & Motivation
          </p>
          <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{info.problem}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
            <Layers3 className="h-3.5 w-3.5" /> Proposed Solution
          </p>
          <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{info.solution}</p>
        </div>
      </div>

      {/* Verified Features (always shown when backed by repository audit) */}
      {(Array.isArray(audit?.features) && audit.features.length > 0 ? audit.features : info.features || []).length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Verified Features & Capabilities
          </p>
          <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
            {(Array.isArray(audit?.features) && audit.features.length > 0 ? audit.features : info.features).map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-xs leading-5 text-muted-foreground sm:text-sm">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#8400ff] to-[#d400ff]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Interactive Simulated Walkthrough */}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              <Radio className="h-3.5 w-3.5" /> Interactive Walkthrough (Simulated Explanation)
            </p>
            <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-foreground">
              {info.steps[step].label}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={`${project.title} walkthrough steps`}>
            {info.steps.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                aria-pressed={step === idx}
                onClick={() => setStep(idx)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                  step === idx
                    ? 'brand-gradient text-white'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {idx + 1}. {item.title}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground" aria-live="polite">
          {info.steps[step].detail}
        </p>
        <p className="mt-3 border-t border-border/60 pt-2.5 text-[11px] text-muted-foreground">
          Simulated educational walkthrough — does not execute a live backend, model, or external API.
        </p>
      </div>

      {/* Visual Architecture Diagram */}
      <ArchitectureDiagram
        title="Architecture Diagram"
        subtitle={
          info.verified
            ? `Repository-verified layer flow for ${info.repoLabel}.`
            : `High-level conceptual flow for ${project.title}.`
        }
        nodes={info.diagramNodes}
      />

      {/* Code Architecture Outline */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-primary" />
            <h2 className="font-headline text-2xl font-semibold tracking-[-0.03em]">
              About the Code
            </h2>
          </div>
          <span className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
            {codeOverview.file}
          </span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[#8400ff]/25 bg-[#0b0e1a] shadow-lg">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#111629] px-4 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="font-mono text-[10px] text-slate-400">{codeOverview.label}</span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-6 text-slate-200 sm:p-5 sm:text-xs">
            <code>{codeOverview.snippet}</code>
          </pre>
        </div>
        <p className="text-[11px] text-muted-foreground">
          Conceptual summary of the inspected module layout and execution flow — view the public repository above for exact source code.
        </p>
      </div>

      {/* Verified Repo Files */}
      {info.files?.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FolderTree className="h-5 w-5 text-primary" />
            <h2 className="font-headline text-2xl font-semibold tracking-[-0.03em]">
              Key Repository Files
            </h2>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {info.files.map(([path, desc]) => (
              <div key={path} className="flex items-start gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2.5">
                <FileCode2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="truncate font-mono text-xs font-semibold text-foreground">{path}</p>
                  <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Security / Testing & Limitations */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
            <ShieldCheck className="h-3.5 w-3.5" /> Security, Validation & Testing
          </p>
          <p className="mt-2.5 text-xs leading-6 text-muted-foreground">{info.securityAndTests}</p>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" /> Limitations & Scope Notes
          </p>
          <p className="mt-2.5 text-xs leading-6 text-muted-foreground">{info.limitations}</p>
        </div>
      </div>

      {/* Technical Interview Q&A */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-primary" />
          <h2 className="font-headline text-2xl font-semibold tracking-[-0.03em]">
            Technical Questions & Answers
          </h2>
        </div>
        <div className="space-y-2.5">
          {info.qa.map((item, idx) => {
            const isOpen = openQa === idx;
            return (
              <div key={item.q} className="overflow-hidden rounded-xl border border-border bg-card">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQa(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40"
                >
                  <span className="text-sm font-semibold text-foreground">{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border/60 bg-background/50 px-4 py-3.5 text-sm leading-6 text-muted-foreground">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-xs leading-6 text-muted-foreground">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p>
          All technical notes are kept strictly truthful — no invented accuracy metrics, traffic counts, or unverified benchmarks.
        </p>
      </div>
    </div>
  );
}
