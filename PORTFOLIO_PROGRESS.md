# Repository verification and case-study update

## Scope

Public project repositories were inventoried from the Hayat-array GitHub account and matched against the portfolio defaults. The case-study data below is based on public README files, source files, dependency manifests, and visible repository paths. Private or unlisted repository details and credentials are not copied into public content.

## Public repository-backed portfolio entries checked

| Portfolio entry | Public repository | Evidence reviewed | Notes |
| --- | --- | --- | --- |
| NeuroGuard AI | `NeuroGuardAI` | README, backend model/training/loader/preprocessing/security, frontend manifest, app entry, tree | Kept the research-prototype and non-medical boundary. No accuracy claim displayed. |
| DataPilot AI | `DataPilot-AI` | README, requirements, Flask app factory, upload/API/health/config, tree | Current upload allowlist is CSV/XLSX/XLS/JSON. README says generated code execution and document ingestion are disabled. |
| DocMind | `DocMind` | README, requirements, Flask handler, chunking, retrieval and generation modules, tree | Active retrieval uses Upstash Vector. Old commented FAISS code is not presented as active. |
| Claudex | `Claudex` | README, requirements and optional agent requirements, chat route, graph agent, calculator, tree | Full agent/RAG dependencies are separate from the small serverless requirements. |
| GoComet auction | `Reverse_Auction` | README, package manifest, Prisma schema, test source, API tree | Removed test-count claims because README and test names conflict. |
| RTX Computer Dubai | `RTXComputers` | README, package manifest, middleware, documented architecture/API files, tree | Kept framework and visible route/model structure. No unsupported production metrics. |
| NEXUS.AI | `NEXUS.AI` | README, package manifest, App Router tree | Corrected stack to manifest evidence and avoided claims of model inference. |
| Al Mukammal | `almukammal` | README, package manifest, route/model tree | Corrected the portfolio’s older framework tag to the repository manifest. |
| Hayat Task App | `Task-Application` | README, package manifest, `src/App.jsx`, tree | Removed RBAC/security claims. Main source contains substantial commented legacy code. |
| JECRC Attendance | `Attendance` | package manifest, page redirect and attendance/bulk-upload route source | Described session-gated routes and CSV import. OTP and export claims were not verified. |
| QR Studio | `qr_studio` | README, requirements, Flask source and test file | Described Flask/qrcode/Pillow image generation. No scan benchmark. |
| PDF Summarizer | `Pdf-Summarizer` | README, requirements, config and app source | Clarified that question retrieval uses TF-IDF and no generative LLM call was found. |
| Portfolio Engine | `Portfolio` | Public repository tree and local app data/route code | MongoDB project contents could not be independently enumerated in this session. |
| TaskFlow | `Todo-List` | package manifest, `src/App.jsx`, tree | Corrected to React/Vite and localStorage. No backend or real-time sync claim. |
| Story Generator | `Random_Story_Generate` | README, `script.js`, static tree | Static browser template generation. |
| Pokémon Card Generator | `Pokemon-Card-Generator` | `pokemon.js`, static tree | Reads Pokémon API response data and renders a type-themed card. |
| SecureChat | `Secret_Chat` | `Secret.py`, requirements and README files | Removed end-to-end encryption claim. Imports and hashing/base64 use alone do not prove E2E encryption. |
| X UI Clone | `Basic_Twitter` | README and `Twitter.html` | Described as a static visual UI, without social backend claims. |
| Budget Tracker | `Budget_Tracking` | `script.js`, `money.js`, tree | Currency helper parses integer cents. No server persistence claim. |
| Code With H-Square | `Code_With_H_Square` | README, root PHP/HTML/CRUD files and DSA_Sheet tree | README is minimal. Removed unverified curriculum and outcomes. |
| Get Me A Chai | `Get-Me-A-Chai` | README, package manifest, home and Razorpay routes, models/tree | Google Pay sample is TEST mode with placeholder gateway values. README has merge-conflict markers. |
| Gesture Control Game | `gesture-game-controller` | README, Python source path and requirements | Described as a webcam/MediaPipe/PyDirectInput experiment. |
| Bitlinks | `Bitlinks` | package manifest, homepage, short-link validation and create route, tree | URL and slug validation and MongoDB write are source-backed. |
| FoodRush | `FoodRush` | README, package manifest, homepage, restaurant route and tree | Limited to source-visible session, restaurant and API behavior. |
| Simple Calculator | `Simple-Calculator` | `index.html`, `script.js`, `style.css` | Described as an exercise. Legacy calculation logic is commented and completeness is not claimed. |

One portfolio record did not map to a verified public repository. Its project detail now withholds repository-specific claims and source links. No private or unlisted repository URL is added here.

## Implementation

- Added `src/lib/repository-audit.js` with a verified public-repository allowlist and per-project problem, solution, features, flow, architecture, file responsibilities, trade-offs, limitations, and test evidence.
- Updated `/projects/[id]` to use audited content, render an eight-question interview accordion, and show only allowlisted public GitHub links.
- Extended `ProjectDeepDive` and `NeuroGuardDeepDive` with a four-step simulated walkthrough, key file links, verified stack badges, and limitation/testing notes.
- Updated `ArchitectureDiagram` for responsive connected nodes with multiple technology badges and the violet/indigo/magenta palette.
- Added `getPublicProjectsData` for public routes. It strips unverified GitHub/repository URLs from public project payloads while admin APIs continue to use the existing merged MongoDB data.
- Corrected several default portfolio descriptions whose prior claims did not match inspected public source.
- Added live-preview links only for configured URLs that returned HTTP 200, 302 or 307 during this check. Al Mukammal’s configured preview timed out and is omitted.

## Database and validation caveats

MongoDB connected successfully at runtime. The visible `projects` collection contained 16 non-deleted, non-hidden overrides after applying the privacy visibility list. They merge into the 27 default portfolio entries. Fifteen of those overridden entries map to public repositories covered in the table. One has no verified public source and remains generic with no repository URL. The default data and MongoDB overrides were not rewritten. Admin APIs keep their existing data path, tombstones, privacy controls, encryption and auth.

The isolated production build passed. The homepage and all 27 default project detail routes returned HTTP 200. The rendered homepage’s GitHub links were checked and contained only public repositories from the allowlist. A Playwright browser run then checked all 27 project pages at desktop size and NeuroGuard AI, DataPilot AI, and the unverified-source fallback at mobile size. It reported no failed HTTP requests, browser/page errors, or horizontal overflow. The NeuroGuard hero uses a static repository-flow summary with an explicit explanatory label, avoiding unsupported mock measurements or patient-style data.

## Repo-Verified Project Deep Dive Pass (2026-12-28)
- Audited public GitHub repos under `Hayat-array`:
  - **Verified**: `NeuroGuardAI`, `DataPilot-AI`, `DocMind`, `Claudex`, `Reverse_Auction` (GoComet), `NEXUS.AI`, `Ai_Assistant`, `Portfolio`.
  - **Not found / private** (kept conservative, zero private URLs exposed): `RTXComputers`, `Machine_Learning`.
- Upgraded `src/components/ProjectDeepDive.jsx` with:
  - Verification badge (`Verified from Hayat-array/<repo>` vs conservative fallback)
  - Problem & Motivation + Proposed Solution cards
  - Simulated 4-step walkthrough with explicit disclaimer (does not execute live backend/model/API)
  - Repo-specific `ArchitectureDiagram` with real tech badges
  - Key inspected repository files & responsibilities
  - Security, Validation & Testing evidence + honest Limitations
  - 6 tailored Technical Interview Q&As per verified project (10 for NeuroGuardAI)
- Claims withheld / corrected:
  - No unverified accuracy, latency, benchmark, or user-count metrics.
  - DataPilot AI autonomous execution & RAG explicitly marked disabled in current build.
  - NeuroGuardAI marked experimental research prototype (not a medical device).
  - Chat security accurately documented as server-side AES-256-GCM encryption at rest (not zero-knowledge E2EE).
- Also completed in this session:
  - `src/lib/chat-crypto.js` (verified round-trip unit test)
  - `src/components/admin/SiteContentManager.jsx` (Privacy toggles + one-click Hide/Show for individual marksheets, certificates, projects, blogs, sections, and buttons)
  - `src/components/skills-section.jsx` (all 52 full-color brand logos restored from `git HEAD`, `SiCanva` replacing broken external URL, AI/ML/GenAI prioritized first)
  - `src/components/LeetCodeActivity.jsx` + `src/app/api/leetcode/stats/route.js` (hydration-safe `en-US` rank formatting)
  - `src/components/header.jsx` (mounted guard fixing Radix `useId` hydration mismatch)
  - `src/components/BlogsSection.jsx` (uncropped `object-contain` covers + balanced centered grid)
  - `src/lib/mongodb.js` + `src/app/actions.js` + `AdminMessagesClient.jsx` (clears rejected promises on transient failures + surfaces real DB error banner)
