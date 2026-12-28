'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import { Section } from './section';
import { getPublicRepositoryUrl } from '@/lib/repository-audit';

const neuroSteps = [
  { title: 'EEG input', label: 'Sample signal', detail: 'A sample EEG window is used to demonstrate the project flow. No live patient data is shown.' },
  { title: 'Signal processing', label: 'Prepare window', detail: 'The prototype organizes the signal window for downstream model experimentation.' },
  { title: 'Model output', label: 'Example prediction', detail: 'An illustrative model output appears here. This interaction is educational and does not represent a medical result.' },
  { title: 'Dashboard', label: 'Review the output', detail: 'The interface presents the example output alongside signal context for a hackathon demo.' },
];

const CURATED_DETAILS = {
  'neuroguard-ai': {
    eyebrow: 'Educational EEG prototype',
    architecture: 'EEG Windowing → Deep Learning Prototype → Socket.IO Stream → React + Three.js Dashboard',
    highlights: [
      'Built during Hack Arya Verse 2.0 (24-hour national hackathon) — Third Place.',
      'Combines signal exploration, simulated real-time streaming, and an interactive prediction dashboard.',
      'Clearly labeled educational prototype; not a medical diagnostic device.',
    ],
    flow: ['EEG input', 'Signal processing', 'Model output', 'Dashboard'],
  },
  'datapilot-ai': {
    eyebrow: 'Data exploration',
    architecture: 'Upload (CSV/JSON/Excel) → Flask Profiling API → Quality Inspection → Interactive View',
    highlights: [
      'Browser-first workspace for inspecting dataset structure, nulls, types, and summary statistics.',
      'Lightweight Flask backend for upload handling, caching, and health checks.',
      'No unverified autonomous code execution claims in the current build.',
    ],
    flow: ['Dataset upload', 'Column profiling', 'Quality review', 'Explore results'],
  },
  'docmind-rag': {
    eyebrow: 'Document question answering',
    architecture: 'PDF Extraction → Text Chunking → Upstash Vector Retrieval → Groq Context-Grounded Answer',
    highlights: [
      'Splits uploaded PDFs into searchable semantic chunks indexed with Upstash Vector.',
      'Displays retrieved source context alongside every generated answer.',
      'Powered by Flask, LangChain, Upstash Vector, and Groq.',
    ],
    flow: ['PDF upload', 'Text chunking', 'Vector retrieval', 'Grounded answer'],
  },
  'rtx-computer-dubai': {
    eyebrow: 'Full-stack e-commerce',
    architecture: 'Next.js 15 App Router → Server-Side Price Validation → MongoDB + JWT Auth → Admin Command Center',
    highlights: [
      'Zero-trust server-side pricing validation with JWT & Edge middleware auth.',
      'Live SSE + Leaflet order tracking across 7 Emirates and WhatsApp dispatch.',
      'Dedicated Admin Command Center for inventory, orders, and retail ops.',
    ],
    flow: ['Catalog browse', 'Server validation', 'Live tracking', 'Admin dispatch'],
  },
  'gocommet-british-auction': {
    eyebrow: 'Procurement systems',
    architecture: 'Next.js 16 → Prisma ORM + MySQL ACID Transactions → SSE Live Leaderboard',
    highlights: [
      'Millisecond-accurate trigger windows (BID_RECEIVED, RANK_CHANGE, L1_CHANGE).',
      'Hard forcedCloseTime ceiling clamping prevents auction sniping.',
      'Backed by 21 automated tests covering concurrency and ranking logic.',
    ],
    flow: ['RFQ setup', 'Bid validation', 'ACID rank update', 'SSE leaderboard'],
  },
  'claudex-ai-agent': {
    eyebrow: 'Agentic workflows',
    architecture: 'Flask API → LangGraph StateGraph → Conditional Tool Routing → FAISS RAG & Retry Loop',
    highlights: [
      'Stateful directed graph orchestrating conditional routing and bounded retries (max 3x).',
      'Multi-tool integration: AST Calculator, weather, web search, keyword extraction, and PDF/TXT RAG.',
      'Includes trajectory evaluation metrics for inspecting agent steps.',
    ],
    flow: ['User prompt', 'Graph router', 'Tool / RAG step', 'Verified reply'],
  },
  'nexus-ai-platform': {
    eyebrow: 'AI learning platform',
    architecture: 'Next.js 14 App Router → NextAuth Multi-Role RBAC → MongoDB Course Engine',
    highlights: [
      'Role-based dashboards for Admin, Teacher, and Student workflows.',
      'AI Model Explorer plus full course creation and enrollment lifecycle.',
      'Supports responsive dark and light theming across all views.',
    ],
    flow: ['Role auth', 'Model explorer', 'Course studio', 'Enrollment'],
  },
  'al-mukammal-ecommerce': {
    eyebrow: 'Full-stack e-commerce',
    architecture: 'Next.js 14 → JWT Auth → MongoDB Product & Order Engine → Admin Dashboard',
    highlights: [
      'Product catalog browsing, search, cart management, and order processing.',
      'Server-side validation and dedicated management dashboard.',
      'Built for smooth desktop and mobile shopping flows.',
    ],
    flow: ['Browse catalog', 'Cart & auth', 'Order handling', 'Admin console'],
  },
  'ai-assistant-hey-hayat': {
    eyebrow: 'Voice-enabled assistant',
    architecture: 'Speech Recognition → Python Flask Service → MongoDB Conversation Memory → Text-to-Speech',
    highlights: [
      'Supports both voice and text interaction flows with session management.',
      'Persists conversation history in MongoDB for continuity.',
      'Clean Flask architecture built for fast iteration.',
    ],
    flow: ['Voice / text input', 'Flask processing', 'Memory lookup', 'Spoken reply'],
  },
  'ml-intelligence-predictor': {
    eyebrow: 'Machine learning',
    architecture: 'Data Preprocessing → Scikit-learn Pipeline → Feature Inspection → Visual Reporting',
    highlights: [
      'Structured Python workflow using Pandas, NumPy, and Scikit-learn.',
      'Exploratory plots with Matplotlib and Seaborn for model interpretability.',
      'Includes computer-vision experiments using OpenCV.',
    ],
    flow: ['Dataset prep', 'Feature work', 'Model training', 'Visualization'],
  },
  'jecrc-attendance-app': {
    eyebrow: 'Campus software',
    architecture: 'Next.js 16 → OTP Teacher Auth → MongoDB Attendance Records → Analytics & Export',
    highlights: [
      'OTP-based teacher onboarding and bulk CSV student import.',
      'Bubble-UI attendance marking with low-attendance alerts.',
      'Multi-format report export for faculty review.',
    ],
    flow: ['OTP login', 'CSV import', 'Quick marking', 'Export report'],
  },
  'pdf-summarizer': {
    eyebrow: 'Document NLP',
    architecture: 'PDF Upload → Flask Extraction & NLP Pipeline → MongoDB Storage → Summary & Export',
    highlights: [
      'Generates summaries, keyword lists, flashcards, and document Q&A.',
      'MongoDB persistence with TXT and JSON export options.',
      'Designed for fast study and document review.',
    ],
    flow: ['PDF upload', 'NLP extraction', 'Cards & Q&A', 'Export'],
  },
  'digital-portfolio-engine': {
    eyebrow: 'CMS-backed portfolio',
    architecture: 'Next.js App Router → MongoDB Atlas Overrides → Admin Studio → Public Views',
    highlights: [
      'Dynamic content overrides with safe static fallback when DB is offline.',
      'Admin dashboard for projects, blogs, resumes, certificates, studies, and site content.',
      'Built with Command Palette, GitHub activity caching, and Light/Dark/System themes.',
    ],
    flow: ['Admin edit', 'MongoDB sync', 'Safe fallback', 'SSR render'],
  },
  'foodrush-delivery': {
    eyebrow: 'Full-stack web app',
    architecture: 'React UI → Menu & Order Flows → Dine-in / Delivery Management',
    highlights: [
      'Menu browsing, restaurant discovery, and live order handling.',
      'Supports both dine-in and delivery workflows.',
      'Clean responsive layout across mobile and desktop.',
    ],
    flow: ['Restaurant browse', 'Menu select', 'Order flow', 'Status view'],
  },
  'qr-studio': {
    eyebrow: 'Utility API',
    architecture: 'Flask REST API → Pillow Image Composition → Branded QR Output',
    highlights: [
      'Supports custom colors, branding, and center-logo embedding.',
      'Tuned scanning parameters for reliable real-world reads.',
      'Fast server-side generation via Python and Pillow.',
    ],
    flow: ['Input payload', 'Style options', 'Pillow render', 'Export QR'],
  },
  'bitlinks-shortener': {
    eyebrow: 'Web app',
    architecture: 'React + Tailwind → Link Management Dashboard → Responsive UX',
    highlights: [
      'Fast URL shortening interface with clean dashboard navigation.',
      'Smooth transitions and mobile-friendly cards.',
      'Built for speed and clarity.',
    ],
    flow: ['Paste URL', 'Shorten link', 'Manage list', 'Share'],
  },
  'securechat-messenger': {
    eyebrow: 'Real-time systems',
    architecture: 'Python Flask + Socket.IO → Cryptography Layer → MongoDB Storage',
    highlights: [
      'Real-time WebSocket messaging with encrypted payloads and SHA-256 auth.',
      'Supports binary file transfer over sockets.',
      'Compact single-file Flask backend design.',
    ],
    flow: ['SHA-256 auth', 'Socket connect', 'Encrypted msg', 'File transfer'],
  },
  'gesture-control-game': {
    eyebrow: 'Computer vision',
    architecture: 'Webcam Stream → OpenCV + MediaPipe Landmarks → Pygame Controller',
    highlights: [
      'Touchless game control powered by real-time hand-landmark tracking.',
      'Combines OpenCV frame capture with MediaPipe detection.',
      'Built as an interactive Python AI experiment.',
    ],
    flow: ['Camera input', 'Hand tracking', 'Gesture map', 'Game action'],
  },
};

function getProjectLinks(project) {
  const github = getPublicRepositoryUrl(project?.id);
  const live = project?.liveUrl || project?.website || (project?.link && !project.link.includes('github.com') ? project.link : '');
  return { github, live };
}

function Flow({ items }) {
  return (
    <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {items.map((item, index) => (
        <div
          key={item}
          className="flex flex-col justify-between rounded-xl border border-border/80 bg-background/85 px-3 py-2.5 transition-colors hover:border-primary/40"
        >
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-primary">
            0{index + 1}
          </span>
          <p className="mt-1.5 text-[11px] font-semibold leading-4 text-foreground">{item}</p>
        </div>
      ))}
    </div>
  );
}

export function AboutProjects({ projects = [] }) {
  const [step, setStep] = useState(0);
  const [activeId, setActiveId] = useState(null);
  const [showAllDetails, setShowAllDetails] = useState(false);
  const selectedStep = neuroSteps[step];

  const orderedEntries = useMemo(() => {
    const priorityOrder = [
      'neuroguard-ai',
      'datapilot-ai',
      'docmind-rag',
      'rtx-computer-dubai',
      'gocommet-british-auction',
      'claudex-ai-agent',
      'nexus-ai-platform',
      'ai-assistant-hey-hayat',
      'al-mukammal-ecommerce',
      'ml-intelligence-predictor',
      'jecrc-attendance-app',
      'pdf-summarizer',
      'digital-portfolio-engine',
      'foodrush-delivery',
      'qr-studio',
      'bitlinks-shortener',
      'securechat-messenger',
      'gesture-control-game',
    ];
    const rank = new Map(priorityOrder.map((id, idx) => [id, idx]));
    return [...projects].sort((a, b) => (rank.get(a.id) ?? 100) - (rank.get(b.id) ?? 100));
  }, [projects]);

  useEffect(() => {
    const highlightById = (projectId) => {
      if (!projectId) return;
      setShowAllDetails(true);
      setActiveId(projectId);
      window.setTimeout(() => {
        const el = document.getElementById(`case-study-${projectId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 60);
    };

    const handleSelect = (event) => {
      highlightById(event?.detail?.id);
    };

    const handleHash = () => {
      const hash = window.location.hash || '';
      if (hash.startsWith('#case-study-')) {
        highlightById(hash.replace('#case-study-', ''));
      }
    };

    handleHash();
    window.addEventListener('portfolio:select-project', handleSelect);
    window.addEventListener('hashchange', handleHash);
    return () => {
      window.removeEventListener('portfolio:select-project', handleSelect);
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);

  const visibleEntries = showAllDetails ? orderedEntries : orderedEntries.slice(0, 6);

  return (
    <Section id="about-projects" className="relative scroll-mt-24 overflow-hidden border-y border-border bg-secondary/35">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#8400ff]/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#d400ff]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1160px]">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Behind the code
          </p>
          <h2 className="font-headline text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            The <span className="brand-text-gradient">engineering</span> behind each build
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
            Click any project above to jump straight to its architecture notes, technical decisions, and links here.
          </p>
        </div>

        <div className="space-y-8">
          {visibleEntries.map((project, index) => {
            const detail = CURATED_DETAILS[project.id] || {};
            const { github, live } = getProjectLinks(project);
            const isNeuro = project.id === 'neuroguard-ai';
            const isHighlighted = activeId === project.id;
            const isReversed = index % 2 === 1;
            const imageSrc = project.image || (Array.isArray(project.images) ? project.images[0] : '/projects/portfolio_engine_mockup.png');
            const flowItems = detail.flow || ['Input', 'Core logic', 'Processing', 'Output'];

            return (
              <article
                key={project.id || project.title}
                id={`case-study-${project.id}`}
                className={`group scroll-mt-24 overflow-hidden rounded-3xl border bg-card transition-all duration-500 ${
                  isHighlighted
                    ? 'border-[#8400ff] shadow-[0_0_0_3px_rgba(132,0,255,0.2),0_22px_50px_-24px_rgba(212,0,255,0.35)]'
                    : 'border-border hover:border-[#8400ff]/45 hover:shadow-[0_20px_48px_-28px_rgba(132,0,255,0.3)]'
                }`}
              >
                <div className={`grid items-center ${isReversed ? 'md:grid-cols-[1fr_340px] lg:grid-cols-[1fr_380px]' : 'md:grid-cols-[340px_1fr] lg:grid-cols-[380px_1fr]'}`}>
                  <div className={`perspective-1000 flex h-full items-center justify-center bg-muted/40 p-4 sm:p-5 dark:bg-[#080b14]/80 ${isReversed ? 'md:order-2' : 'md:order-1'}`}>
                    <div
                      className={`relative w-full max-w-[360px] overflow-hidden rounded-xl border border-border/80 bg-slate-950 shadow-[0_14px_32px_-16px_rgba(15,23,42,0.5)] transition-transform duration-700 ease-out dark:border-white/10 ${
                        isReversed
                          ? 'group-hover:scale-[1.03] group-hover:-rotate-y-12 group-hover:rotate-x-2'
                          : 'group-hover:scale-[1.03] group-hover:rotate-y-12 group-hover:rotate-x-4'
                      }`}
                    >
                      <div className="flex items-center gap-1 border-b border-white/10 bg-[#0d1120] px-2.5 py-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                        <span className="ml-1.5 truncate text-[9px] font-medium text-white/50">{project.title}</span>
                      </div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                        <Image
                          src={imageSrc}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 92vw, 380px"
                          className="object-contain object-center"
                        />
                        <div className="pointer-events-none absolute -top-1/2 left-0 z-10 h-1/2 w-full bg-gradient-to-b from-transparent via-[#d400ff]/25 to-transparent opacity-0 group-hover:animate-scan group-hover:opacity-100" />
                      </div>
                    </div>
                  </div>

                  <div className={`flex flex-col p-5 sm:p-6 lg:p-7 ${isReversed ? 'md:order-1' : 'md:order-2'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                        {detail.eyebrow || project.category || 'Project detail'}
                      </p>
                      <div className="flex items-center gap-2">
                        {isHighlighted && (
                          <span className="brand-gradient rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white">
                            Selected
                          </span>
                        )}
                        {project.id && (
                          <Link
                            href={`/projects/${encodeURIComponent(project.id)}`}
                            className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-0.5 text-[10px] font-semibold text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary"
                          >
                            Full page <ExternalLink className="h-2.5 w-2.5" />
                          </Link>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>

                    {detail.architecture && (
                      <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-3.5 py-2.5">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-primary">Architecture</p>
                        <p className="mt-1 text-xs font-medium leading-5 text-foreground">{detail.architecture}</p>
                      </div>
                    )}

                    {Array.isArray(detail.highlights) && detail.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-xs leading-6 text-muted-foreground">
                        {detail.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#8400ff] to-[#d400ff]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {isNeuro ? (
                      <div className="mt-5 rounded-xl border border-border bg-background/90 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Interactive walkthrough (simulated)</p>
                            <p className="mt-1 text-sm font-semibold">{selectedStep.label}</p>
                          </div>
                          <div className="flex flex-wrap gap-1.5" role="group" aria-label="NeuroGuardAI example steps">
                            {neuroSteps.map((item, idx) => (
                              <button
                                key={item.title}
                                type="button"
                                aria-pressed={step === idx}
                                onClick={() => setStep(idx)}
                                className={`rounded-lg px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${
                                  step === idx ? 'brand-gradient text-white' : 'bg-muted text-muted-foreground hover:text-foreground'
                                }`}
                              >
                                {idx + 1}
                              </button>
                            ))}
                          </div>
                        </div>
                        <p className="mt-2 text-xs leading-5 text-muted-foreground" aria-live="polite">{selectedStep.detail}</p>
                        <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
                          {neuroSteps.map((item, idx) => (
                            <span key={item.title} className={`text-[10px] ${idx <= step ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>
                              {item.title}{idx < neuroSteps.length - 1 ? ' → ' : ''}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Flow items={flowItems} />
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {(project.tags || []).slice(0, 6).map((tag) => (
                          <span key={tag} className="rounded-md bg-muted px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        {live && (
                          <Link
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                          >
                            Live demo <ExternalLink className="h-3 w-3" />
                          </Link>
                        )}
                        {github && (
                          <Link
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                          >
                            Source <Github className="h-3.5 w-3.5" />
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {orderedEntries.length > 6 && (
          <div className="mt-9 text-center">
            <button
              type="button"
              onClick={() => setShowAllDetails((current) => !current)}
              className="rounded-xl border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-[#8400ff]/50 hover:text-primary"
            >
              {showAllDetails ? 'Show fewer engineering notes' : `View all ${orderedEntries.length} project details`}
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        .rotate-y-12 {
          transform: rotateY(12deg);
        }
        .-rotate-y-12 {
          transform: rotateY(-12deg);
        }
        .rotate-x-2 {
          transform: rotateX(2deg);
        }
        .rotate-x-4 {
          transform: rotateX(4deg);
        }
        @keyframes scan {
          from { top: -50%; }
          to { top: 100%; }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>
    </Section>
  );
}
