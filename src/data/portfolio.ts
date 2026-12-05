export type PreviewVariant =
  | 'prepstack'
  | 'mylog'
  | 'slm-assistant'
  | 'crochet-site'
  | 'wordway';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  /**
   * Optional path or URL to a real project screenshot.
   * When omitted, the portfolio renders a conceptual preview composition.
   */
  imageSrc?: string;
  imageAlt?: string;
  previewVariant: PreviewVariant;
  year: string;
  capabilities: string[];
  techStack: string[];
  stackDetails?: { label: string; items: string[] }[];
  engineeringHighlights?: string[];
  scopeNote: string;
  problem?: string | string[];
  approach?: string | string[];
  keyDecisions?: string[];
  whatBuilt?: string | string[];
  scopeAndLimitations?: string | string[];
  /**
   * Add verified live demo URL once hosted. Leave undefined while pending.
   */
  liveDemoUrl?: string;
  /**
   * Optional GitHub repository URL. Leave undefined if private or not yet published.
   */
  githubUrl?: string;
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
}

export interface ToolkitGroup {
  category: string;
  items: string[];
}

export interface PortfolioConfig {
  identity: {
    name: string;
    role: string;
    education: string;
    location: string;
    availability: string;
  };
  hero: {
    heading: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    colophon: {
      label: string;
      value: string;
    }[];
  };
  projects: ProjectItem[];
  capabilities: {
    heading: string;
    intro: string;
    items: CapabilityItem[];
  };
  toolkit: {
    heading: string;
    note: string;
    groups: ToolkitGroup[];
  };
  about: {
    heading: string;
    paragraphs: string[];
    portrait: {
      src: string;
      alt: string;
      caption: string;
    } | null;
  };
  resume: {
    heading: string;
    summary: string;
    /**
     * Optional path to a static PDF resume file (e.g. '/Ridhisha-Tyagi-Resume.pdf' in public/).
     * When omitted, the button opens the browser's clean Print / Save as PDF view.
     */
    pdfUrl?: string;
    education: {
      period: string;
      degree: string;
      institution: string;
      notes?: string;
    }[];
    experience: {
      period: string;
      role: string;
      context: string;
      highlights: string[];
    }[];
  };
  services: {
    heading: string;
    intro: string;
    items: {
      number: string;
      title: string;
      description: string;
      ctaText: string;
    }[];
    collaborationHeading: string;
    collaborationText: string;
  };
  contact: {
    heading: string;
    supportingText: string;
    email: string;
    githubUrl: string;
    githubHandle: string;
    linkedinUrl: string;
    linkedinHandle: string;
  };
  footer: {
    copyrightYear: string;
  };
}

export const PORTFOLIO_DATA: PortfolioConfig = {
  identity: {
    name: 'Ridhisha Tyagi',
    role: 'AI-Assisted Product & Frontend Developer',
    education: 'B.Tech ECE, Graphic Era University (2024)',
    location: 'Available remotely',
    availability: 'Available for freelance & contract work',
  },
  hero: {
    heading: 'I build ideas into working digital products.',
    supportingText:
      'I work across product thinking, AI-assisted development and frontend implementation to turn product concepts into functional, thoughtfully designed digital experiences.',
    primaryCta: 'Explore my work',
    secondaryCta: 'Get in touch',
    colophon: [
      {
        label: 'Status',
        value: 'Available for freelance & contract work',
      },
      {
        label: 'Education',
        value: 'B.Tech ECE · Graphic Era University, 2024',
      },
      {
        label: 'Core focus',
        value: 'Working browser prototypes, live demos & AI interfaces',
      },
    ],
  },
  projects: [
    {
      id: 'prepstack',
      index: '01',
      name: 'PrepStack',
      category: 'Data Intelligence Platform',
      description:
        'Built a browser-based data analysis application that enables users to upload datasets, inspect data quality, prepare data and perform goal-oriented analysis.',
      imageSrc: '/assets/aistudio/image_4cae5acb.png',
      imageAlt: 'PrepStack data intelligence platform live app preview',
      previewVariant: 'prepstack',
      year: '2026',
      capabilities: [
        'CSV ingestion and local data processing',
        'Automated data profiling',
        'Data quality checks',
        'Reversible data preparation',
        'Goal-based analysis planning',
        'Statistical summaries and downloadable results',
      ],
      techStack: [
        'HTML5',
        'CSS3',
        'Vanilla JavaScript',
        'Browser APIs',
        'Git',
      ],
      scopeNote:
        'Frontend-only prototype. Data processing and analysis execute locally in the browser.',
      problem:
        'Moving from a spreadsheet to a confident decision often involves disconnected tools and unclear steps. I wanted users to understand what changed in their data, why an analysis was selected, and how its calculations support a finding.',
      approach:
        'I designed a connected four-stage journey: Data ingestion → Cleaning & preparation → Analysis → Deliverables. Onboarding captures users’ goals, while a guided retail investigation lets visitors experience the complete workflow without supplying their own data.',
      keyDecisions: [
        'Used deterministic calculations for numerical results.',
        'Required approval before applying preparation changes.',
        'Matched available fields to analysis requirements and explained blocked methods.',
        'Tied saved analyses to their original dataset versions.',
        'Connected findings to their questions, methods, calculations, evidence, and limitations.',
        'Positioned Scout as a guide that explains and requests actions through PREPSTACK.',
        'Created responsive layouts with coordinated light and dark themes.',
      ],
      whatBuilt:
        'I built the frontend using HTML, CSS, and vanilla JavaScript, with browser-local persistence. The experience includes onboarding, sample ingestion, data profiling, preparation previews, field matching, calculated analyses, expandable dashboards, searchable result tables, insight traces, evidence views, HTML reports, presentation previews, settings, and contextual Scout guidance.',
      scopeAndLimitations:
        'I implemented browser-local workflows, supported file imports, deterministic demo calculations, versioned saved results, interactive dashboards, and downloadable HTML reports. Processing transitions and Scout responses are simulated. Presentation previews work, but PowerPoint export does not generate a file. Spelling and date corrections demonstrate known sample cases rather than a general-purpose cleaning engine. Production authentication, server processing, collaboration, database connections, and live AI integration remain outside this frontend prototype’s scope.',
      liveDemoUrl: 'https://prepstack.ridhisha.in/',
      // githubUrl: 'https://github.com/...',
    },
    {
      id: 'mylog',
      index: '02',
      name: 'MyLog',
      category: 'Product Management / Developer Tools',
      description:
        'MyLog is an interactive development memory cockpit and living workspace designed for solo builders, indie hackers, and small product teams collaborating with AI coding tools (such as Cursor, Codex, and Claude Code). It unifies product briefs, Architecture Decision Records (ADRs), roadmaps, session logs, and verification evidence into a single source of truth—preventing context drift and premature "task complete" claims across iterative development cycles.',
      imageSrc: '/assets/aistudio/image_63830e8c.png',
      imageAlt: 'MyLog development memory workspace live web app screenshot',
      previewVariant: 'mylog',
      year: '2026',
      capabilities: [
        'Living spec & Architecture Decision Record (ADR) ledger',
        'Roadmap & Kanban board with task drawers and QuickLog modal',
        'Development monitor and activity session capture with verification evidence',
        'Review Inbox staging queue for reviewing and approving AI proposals',
        'Context artifact generator (.cursorrules, CLAUDE.md, AGENTS.md)',
        'Lilly context-aware companion assistant and multi-project workspace manager',
      ],
      techStack: [
        'React 19',
        'TypeScript',
        'Tailwind CSS',
        'Vite',
        'Node.js',
        'Git',
      ],
      scopeNote:
        'Complete client-side development cockpit with local persistence, offline virtual store, and sample walkthrough journeys.',
      problem: [
        'Context Drift & Scattered Memory: Project requirements, non-goals, and architecture choices scatter across chat logs, issue trackers, and scratchpads, forcing developers to re-prompt agents from scratch.',
        'Premature Completion Claims: AI agents frequently mark tasks as "done" based on surface-level code edits, masking broken edge cases and failing checks before release.',
        'Loss of Verification History: When a bug is fixed, earlier failing tests and bug evidence are often discarded or overwritten, creating blind spots for regressions.',
        'Handoff Overhead: Generating context files for agent sessions (.cursorrules, CLAUDE.md, AGENTS.md) is manual, inconsistent, and quickly becomes obsolete.',
      ],
      approach: [
        '"Proof Over Claims" Architecture: Built a strict conceptual boundary between agent-reported progress (reported_done) and human owner sign-off (accepted_done).',
        'Review-Gated Mutations: Automated suggestions—whether from meeting notes, Codex sessions, or the companion assistant (Lilly)—never silently mutate project state. They land in a centralized Review Inbox for explicit approval.',
        'Preserved Stale Evidence: When fixes land, prior failing checks are retained as historical "stale evidence" rather than deleted, providing an audit trail of what failed and how it was resolved.',
        'Self-Contained Interactive Frontend Experience: Engineered the entire product as a zero-friction, browser-local demo featuring three realistic preloaded projects (a Marketing Launch, a Developer CLI, and a SaaS Product) alongside fully isolated blank and imported workspaces.',
      ],
      keyDecisions: [
        'Human-in-the-Loop Sign-Off: Passing automated checks do not auto-close roadmap items; owner acceptance remains a separate, deliberate action.',
        'Honest, Non-Destructive AI Assistant (Lilly): The companion operates under strict guardrails—explaining screen context and drafting reviewable proposals without executing arbitrary shell commands or bypassing user review.',
        'Start-Here Onboarding: Built a front-door Welcome landing page explaining the core loop and offering 5-step guided walkthroughs so first-time visitors can experience realistic problem-solving scenarios immediately.',
        'In-Browser Virtual API & Persistence: Built a mock network interceptor (portfolioFetch) and deterministic storage engine (portfolioStore) backed by localStorage with memory fallback; all CRUD operations, imports, exports, and resets run completely offline.',
        'Strict Workspace Isolation: Created clear isolation rules so custom or imported user workspaces never inherit sample walkthrough badges, sample members, or walkthrough overlays.',
        'Asynchronous UI & Dynamic Lazy Splitting: Code-split all heavy views with React.lazy and a custom MutationObserver scroll waiter ensuring deep links land on target elements even while lazy components mount.',
        'Design System & Accessibility: Implemented a responsive layout supporting 4 accessible themes (Sakura Light, Sakura Dark, Sapphire, Crimson), mobile drawer navigation, keyboard dialog dismissal, and zero horizontal page overflow.',
      ],
      whatBuilt: [
        'Welcome Page & Workspaces Directory: Front door explaining the value proposition, guided paths, and a multi-project workspace manager supporting workspace creation, JSON import/export, and duplication.',
        'Living Spec & ADR Ledger: Version-controlled product briefs (in-scope, out-of-scope, constraints) and Architecture Decision Records with status tracking.',
        'Roadmap & Kanban Board: Milestone and stage planning, task detail drawers, acceptance criteria tracking, and a QuickLog modal for rapid task/stage logging.',
        'Development Monitor & Session Capture: Developer activity logs tracking session objectives, discoveries, blockers, and git commit verification evidence.',
        'Review Inbox: Staging queue for reviewing, diffing, approving, or rejecting proposed changes from AI tools or meeting notes.',
        'Context Artifact Generator: Deterministic exporter generating ready-to-use .cursorrules, CLAUDE.md, AGENTS.md, and markdown status summaries.',
        'Lilly Companion Assistant: Context-aware desktop and mobile assistant that answers workspace questions and proposes structured updates.',
        'Automated Test Suite: Comprehensive test harness covering data isolation, session search indexing, sample walkthrough completion journeys, and storage resets.',
      ],
      scopeAndLimitations: [
        'Fully Implemented: Complete UI/UX cockpit, client-side store and local persistence, CRUD operations across tasks/stages/ADRs/notes, import/export, search palette, theme switcher, responsive layout, and walkthrough tracking.',
        'Simulated for the Demo: Git commit webhooks, live CI/CD runner pipelines, real outbound email invitations, and live LLM API calls (a deterministic local reasoning engine drafts updates offline without requiring third-party API keys).',
        'Planned Next Steps: Real cloud database backend (PostgreSQL / Supabase integration), direct GitHub App integration for live commit and PR webhook ingestion, and a local CLI background daemon to automatically capture terminal commands and test output into MyLog sessions.',
      ],
      liveDemoUrl: 'https://mylog.ridhisha.in/',
      // githubUrl: 'https://github.com/...',
    },
    {
      id: 'slm-assistant',
      index: '03',
      name: 'Aide',
      category: 'AI Product Prototype · SLM',
      description:
        'Aide is an interactive portfolio prototype and product showcase for an upcoming Small Language Model (Qwen3-0.6B) assistant. Rather than static text or screenshots, Aide allows visitors to explore the rationale, training plan, grounding behavior, and frontend architecture of a bounded local SLM directly through a functional chat and inspector workspace.',
      imageSrc: '/assets/aistudio/image_b48a2e59.png',
      imageAlt: 'Aide interactive SLM prototype dark workspace screenshot',
      previewVariant: 'slm-assistant',
      year: '2025',
      capabilities: [
        'Interactive conversational interface with two-pane workbench',
        'Multi-turn clarification and dynamic context updates',
        'Grounding target vs. untuned 0.6B baseline inspection',
        'Session persistence and conversation thread management',
        'Settings modal for appearance, detail level and grounding context',
      ],
      techStack: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Browser APIs',
        'Node.js',
        'Git',
      ],
      scopeNote:
        'Frontend prototype with authored portfolio scenarios. Fine-tuning (LoRA) and live model inference are planned.',
      problem:
        'Traditional AI portfolio projects often rely on generic cloud-backed wrapper chats that hide local compute constraints, latency trade-offs, and failure modes (such as hallucinations and lack of grounding in small 0.6B models). It is difficult to communicate why an SLM is chosen, how domain adaptation (LoRA) is planned, and how the UX handles missing context without an interactive, inspectable demonstration.',
      approach: [
        'Self-Documenting Chat: Built an interactive walkthrough where the assistant explains its own architecture and methodology when prompted.',
        'Zero-Dependency Lightweight Core: Crafted a 100% vanilla HTML, CSS, and browser JavaScript single-page application requiring no runtime build tools or external backend services.',
        'Dual-Mode Ergonomics: Designed a warm, polished interface supporting both Light mode and Charcoal-Sage Dark mode with persistent theme and session management.',
      ],
      keyDecisions: [
        'Simulated Intelligence with Transparent Scoping: Instead of pretending to be a heavy cloud LLM, Aide explicitly labels its responses as authored portfolio scenarios while providing interactive multi-turn clarification and inspection.',
        'Per-Turn Inspectability: Added an inspector modal on every assistant message allowing reviewers to toggle between the grounded target response and untuned 0.6B baseline risks.',
        'Static Cloudflare-Ready Architecture: Structured the repo to compile cleanly into a zero-runtime dist/ bundle for instantaneous hosting on Cloudflare Pages or Cloudflare Workers.',
      ],
      whatBuilt: [
        'A fully responsive two-pane workbench with sidebar conversation threads (sessionStorage-backed) and suggested starter prompts.',
        'A multi-turn clarification engine that updates local context dynamically when users answer prompts like room or owner preferences.',
        'A settings and preference dialog (⚙) for appearance, detail level, live grounding context editing, and turn anatomy inspection.',
        'Zero-dependency Node static server (server.mjs), build script (build.mjs), and wrangler.jsonc configuration for deployment.',
      ],
      scopeAndLimitations: [
        'Implemented: The entire frontend experience, interactive chat tree, clarification loops, thread management, light/dark themes, settings modal, and inspectable turn anatomy.',
        'Simulated: The model\'s responses are currently authored portfolio scenarios demonstrating the intended Qwen3-0.6B behavior.',
        'Planned: Actual fine-tuning (LoRA supervised fine-tuning) on Colab (Tesla T4) and live inference integration once model weights are finalized.',
      ],
      liveDemoUrl: 'https://aide.ridhisha.in/',
      // githubUrl: 'https://github.com/...',
    },
    {
      id: 'crochet-business-website',
      index: '04',
      name: 'Business Website',
      category: 'Client Work · Handmade Crochet',
      description:
        'Real client website designed and developed for a small handmade crochet business (Pink Threads), translating its products and brand identity into a live web experience.',
      imageSrc: '/assets/aistudio/image_24f8dd90.png',
      imageAlt: 'Pink Threads handmade crochet boutique live website screenshot',
      previewVariant: 'crochet-site',
      year: '2025',
      capabilities: [
        'Real live website built for an independent handmade crochet business',
        'Brand identity and handmade product presentation',
        'Responsive client web experience deployed on Cloudflare Workers',
      ],
      techStack: [
        'Frontend Web Development',
        'Responsive Design',
        'Cloudflare Workers',
      ],
      scopeNote:
        'Real client work — live website deployed for Pink Threads.',
      liveDemoUrl: 'https://pink-threads.reachs.workers.dev/',
      // githubUrl: 'https://github.com/...',
    },
    {
      id: 'wordway',
      index: '05',
      name: 'WordWay',
      category: 'Educational Gaming / Interactive Learning Platform',
      description:
        'Designed and developed WordWay, an interactive vocabulary and language-learning game prototype that helps students strengthen their English skills through progressive challenges, puzzles and game-based learning.',
      imageSrc: '/assets/aistudio/image_ba7dfaf4.png',
      imageAlt: 'WordWay interactive vocabulary and grammar game prototype screen',
      previewVariant: 'wordway',
      year: '2026',
      capabilities: [
        'Eight exam-preparation learning realms',
        '128 progressive Quest Map stages',
        'Multiple game modes covering vocabulary, spelling and grammar',
        'Daily challenges, achievements and progression systems',
        'Global and weekly leaderboards',
        'Shareable friend challenge links',
        'Offline gameplay and installable PWA experience',
        'Cloud-based progress synchronisation',
      ],
      techStack: [
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'Vite 8',
        'Firebase Auth & Cloud Firestore',
        'PWA / Workbox',
        'Web Audio & Speech APIs',
      ],
      stackDetails: [
        { label: 'Frontend & styling', items: ['React 19', 'TypeScript', 'TSX', 'Tailwind CSS 4'] },
        { label: 'Build & tooling', items: ['Vite 8', 'Node.js', 'npm', 'Git', 'GitHub'] },
        { label: 'Cloud & offline', items: ['Firebase Authentication', 'Cloud Firestore', 'PWA', 'Workbox', 'Service Workers'] },
        { label: 'Browser APIs', items: ['Web Audio API', 'Web Speech API', 'Vibration API'] },
      ],
      engineeringHighlights: [
        'Developed multiple interactive game modes and reusable puzzle mechanics.',
        'Implemented local game-state persistence and deterministic challenge generation.',
        'Integrated Google authentication and Firestore-based cloud progress synchronisation.',
        'Implemented real-time global and weekly leaderboard updates.',
        'Built offline capabilities through Progressive Web App architecture.',
      ],
      scopeNote:
        'Interactive game prototype with cloud-connected functionality (Firebase Auth, Cloud Firestore) and offline PWA gameplay.',
      liveDemoUrl: 'https://wordway.ridhisha.in/',
      // githubUrl: 'https://github.com/...',
    },
  ],
  capabilities: {
    heading: 'What I work on.',
    intro:
      'Turning early product ideas into clear workflows and functional frontend prototypes.',
    items: [
      {
        number: '01.',
        title: 'AI-assisted frontend development',
        description:
          'Building structured, maintainable interfaces using modern AI-assisted workflows and clean component code.',
      },
      {
        number: '02.',
        title: 'Rapid prototyping and MVP development',
        description:
          'Translating early requirements and product hypotheses into interactive, testable browser prototypes.',
      },
      {
        number: '03.',
        title: 'Product thinking and workflow design',
        description:
          'Shaping information architecture, user flows and practical feature scope before writing interface code.',
      },
      {
        number: '04.',
        title: 'Responsive interface development',
        description:
          'Implementing accessible layouts and clear typographic hierarchy across desktop, tablet and mobile viewports.',
      },
      {
        number: '05.',
        title: 'Data processing and client-side application logic',
        description:
          'Handling CSV parsing, local persistence, state transitions and interactive logic directly in the browser.',
      },
      {
        number: '06.',
        title: 'AI product interface development',
        description:
          'Designing calm, structured interfaces for conversational assistants, context controls and AI-native tools.',
      },
    ],
  },
  toolkit: {
    heading: 'Technical toolkit',
    note: 'Core technologies used across projects, applied per project scope.',
    groups: [
      {
        category: 'Frontend & styling',
        items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'JSX', 'TSX', 'Tailwind CSS'],
      },
      {
        category: 'Cloud, offline & browser APIs',
        items: ['Firebase Authentication', 'Cloud Firestore', 'PWA', 'Workbox', 'Service Workers', 'Web Audio / Speech APIs'],
      },
      {
        category: 'Development tools',
        items: ['Vite', 'Node.js', 'npm'],
      },
      {
        category: 'AI-assisted development & workflow',
        items: ['OpenAI Codex', 'Google AI Studio', 'Git', 'GitHub'],
      },
      // Uncomment once deployment to Cloudflare Pages is completed:
      // {
      //   category: 'Deployment',
      //   items: ['Cloudflare Pages'],
      // },
    ],
  },
  services: {
    heading: 'Services & capabilities.',
    intro:
      'Working closely with founders, independent teams and startups to turn product requirements into functional digital experiences.',
    items: [
      {
        number: '01',
        title: 'Frontend Development',
        description:
          'Responsive websites, frontend implementation, reusable components and interface refinement.',
        ctaText: 'Discuss a project',
      },
      {
        number: '02',
        title: 'MVP & Rapid Prototyping',
        description:
          'Interactive prototypes, MVP frontends and functional product workflows.',
        ctaText: 'Build an MVP with me',
      },
      {
        number: '03',
        title: 'Product Workflow Development',
        description:
          'Information architecture, user journeys, feature scoping and workflow documentation.',
        ctaText: 'Discuss requirements',
      },
      {
        number: '04',
        title: 'AI Product Interfaces',
        description:
          'Conversational interfaces, context-aware interactions and session management.',
        ctaText: 'Discuss an AI interface',
      },
    ],
    collaborationHeading: 'Project-based work, startup contracts & flexible collaboration',
    collaborationText:
      'Available for project-based freelance work, short-term startup contracts, independent product builds and ongoing feature development. Remote-first with direct communication and reliable delivery.',
  },
  about: {
    heading: 'A little about how I build.',
    paragraphs: [
      "I'm interested in the intersection of product thinking, technology and design.",
      'I enjoy taking complex ideas, understanding the underlying problem and translating them into clear, functional digital experiences.',
      'My approach combines structured product thinking, AI-assisted development and an emphasis on usability.',
    ],
    portrait: null,
    // Optional personal portrait (add image path when ready):
    // portrait: {
    //   src: '/your-portrait.jpg',
    //   alt: 'Portrait description',
    //   caption: 'Working across product framing, interface systems and code.',
    // },
  },
  resume: {
    heading: 'Education & experience.',
    summary:
      'Academic foundation, independent product builds, and practical frontend capabilities.',
    // pdfUrl: '/Ridhisha-Tyagi-Resume.pdf',
    education: [
      {
        period: '2024',
        degree: 'B.Tech in Electronics & Communication Engineering (ECE)',
        institution: 'Graphic Era University',
      },
    ],
    experience: [
      {
        period: '2025 — 2026',
        role: 'AI-Assisted Product & Frontend Developer',
        context: 'Independent Projects',
        highlights: [
          'Designed and built WordWay, an interactive English vocabulary game prototype using React 19, TypeScript, Tailwind CSS 4, Firebase Authentication, Cloud Firestore, and offline PWA architecture.',
          'Developed PrepStack, a browser-based CSV profiling and reversible data preparation application using HTML5, CSS3, Vanilla JavaScript, and Browser APIs.',
          'Built MyLog, a React 19 and Vite workspace prototype for builder task planning, decision logging, and development continuity.',
          'Created Aide, a responsive conversational SLM prototype exploring context controls, session persistence, and transcript export.',
          'Designed and built a real live client business website (Pink Threads) for a small handmade crochet business.',
        ],
      },
      // Add formal roles or internships here as needed:
      // {
      //   period: '2024 — 2025',
      //   role: 'Role Title',
      //   context: 'Company or Organization',
      //   highlights: ['Key contribution or deliverable'],
      // },
    ],
  },
  contact: {
    heading: 'Have something in mind?',
    supportingText:
      "I'm open to interesting projects, collaborations, freelance opportunities and short-term contracts.",
    email: 'hello@ridhisha.in',
    githubUrl: 'https://github.com/ridhisha-tyagi',
    githubHandle: 'github.com/ridhisha-tyagi',
    linkedinUrl: 'https://www.linkedin.com/in/ridhisha-tyagi-20ri10',
    linkedinHandle: 'linkedin.com/in/ridhisha-tyagi-20ri10',
  },
  footer: {
    copyrightYear: '2026',
  },
};
