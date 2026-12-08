// Detailed source records, one per role. Every fact, title, date and number
// here must match the canonical CV. If the CV doesn't say it, it doesn't go here.
const roleRecords = [
    {
        id: "100mos",
        company: "100 Miles of Summer",
        role: "Software Engineer",
        domainTags: ["Full-Stack", "AI/ML", "Real-time"],
        dateRange: "Jan 2026 – Present",
        location: "Remote, Texas, US",
        teamContext: "Lean team. I own problems across the full software lifecycle for a health and fitness platform connected to a 270,000+ member community: full-stack features, health-data integrations, authentication, backend services, database workflows, testing, release validation, and production debugging.",
        hookLine: "Conceived and built the AI Quantum Health Coach, deployed to 5,000–10,000 subscribers, and the Garmin and Android Health Connect sync behind it.",
        // Signature wins: one-line headlines, each opens to the story behind it.
        signatureWins: [
            {
                headline: "Conceived and built the AI Quantum Health Coach. 5,000–10,000 subscribers use it today.",
                metrics: [
                    {
                        value: "5,000–10,000",
                        label: "subscribers"
                    },
                    {
                        value: "270K+",
                        label: "community, rollout in progress"
                    },
                    {
                        value: "2",
                        label: "health-data sources"
                    }
                ],
                story: [
                    "I conceived and built the Aether Technology Layer and the AI Quantum Health Coach, which turn verified activity and health context into grounded, personalized guidance.",
                    "It is deployed to 5,000–10,000 subscribers, with rollout to the full 270K+ community in progress."
                ],
                how: [
                    "Brought in activity and health data from Garmin and Android Health Connect",
                    "Designed the coach on AWS Bedrock and SageMaker with retrieval-augmented generation, agentic workflows and structured outputs",
                    "Kept authentication, permissions, identity and data ownership deterministic, so the model runs only on trusted context",
                    "Added evaluation cases, guardrails, deterministic fallbacks and human-review boundaries"
                ],
                owned: "The concept, the coach and the path from health data to guidance."
            },
            {
                headline: "Then I built Year 10: a working prototype where the coach becomes part of the challenge itself.",
                metrics: [
                    {
                        value: "Year 10",
                        label: "product vision"
                    },
                    {
                        value: "1",
                        label: "joined-up experience"
                    }
                ],
                story: [
                    "Future Vision is a working prototype of where 100 Miles of Summer can go in Year 10. Activity tracking, coaching and community participation live in one experience.",
                    "The coach is no longer a separate place to ask questions. It is woven into the challenge members are already doing."
                ],
                how: [
                    "Brought tracking, coaching and community into a single flow",
                    "Built as a working front end, not slides, so the idea can be clicked and tested"
                ],
                owned: "The concept and the prototype, end to end.",
                link: {
                    label: "Open Future Vision",
                    url: "https://100-mos-future-vision.vercel.app"
                }
            }
        ],
        proofMetrics: [
            { label: "Sync Success", value: "~99.1%", hint: "Successful health-data synchronization across Garmin and Android Health Connect." },
            { label: "Mismatches", value: "~0.4%", hint: "Unresolved reconciliation mismatches." },
            { label: "Link Success", value: "~91%", hint: "Account-linking success after the multi-stage rebuild." }
        ],
        snapshotProof: [
            "5,000–10,000 Coach Subscribers",
            "270K+ Community Rollout in Progress",
            "~99.1% Sync Success Rate",
            "~0.4% Unresolved Mismatches",
            "~91% Account-Link Success",
            "~22% Less Setup Abandonment",
            "~7 Min First Sync",
            "~5,000 → 11,000+ Completed Integrations"
        ],
        heroMotif: {
            title: "Movement Platform",
            subtitle: "Full-Stack + Applied AI"
        },
        theme: {
            accent: "#FF6B2B",
            motif: "pulse",
            backgroundFx: "canvas",
            iconSet: "duotone"
        },
        topStack: ["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "AWS Bedrock"],
        groupedTechStack: {
            "Frontend": ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
            "Backend & Data": ["Node.js", "Python", "REST APIs", "Firebase", "Supabase", "PostgreSQL"],
            "AI": ["AWS Bedrock", "SageMaker", "RAG", "Agentic Workflows", "Structured Outputs", "Guardrails"],
            "Health Data": ["Garmin", "Android Health Connect", "Idempotency", "Deduplication", "Reconciliation"],
            "Tooling": ["Claude Code", "Cursor", "MCP"]
        },
        chapters: [
            { id: "overview", title: "Overview" },
            { id: "pipeline", title: "Health-Data Sync" },
            { id: "quantumCoach", title: "AI Quantum Health Coach" },
            { id: "mobileOnboarding", title: "Account Linking" },
            { id: "evalHarness", title: "Release Safeguards" },
            { id: "visuals", title: "Visuals" }
        ],
        narrativeSections: {
            overview: {
                title: "Mission: No Lost Miles",
                paragraphs: [
                    "100 Miles of Summer is a health and fitness platform connected to a 270,000+ member community. Participants commit to walking, jogging, running, or rolling 100 miles over the summer.",
                    "On a lean team, I own problems across the full software lifecycle: full-stack features, health-data integrations, authentication, backend services, database workflows, testing, release validation, and production debugging."
                ],
                ownership: [
                    "Conceived and built the Aether Technology Layer and AI Quantum Health Coach",
                    "Garmin and Android Health Connect ingestion and synchronization",
                    "Multi-stage account linking, from provider auth to first sync",
                    "Regression tests, validation, retry and fallback behavior, release safeguards",
                    "Documentation of provider mappings, authentication behavior, normalization rules and failure cases"
                ]
            },
            pipeline: {
                title: "Health-Data Ingestion & Synchronization",
                problem: "Health data from Garmin and Android Health Connect can arrive late, twice, replayed or out of order. Without careful handling that means double-counted miles and totals members stop trusting. The core promise is 'No Lost Miles': every legitimate activity is captured, and nothing is counted twice.",
                built: [
                    "Designed health-data ingestion and synchronization for Garmin and Android Health Connect around idempotency, deduplication, replay-safe processing, normalization, and reconciliation",
                    "Sustained ~99.1% successful synchronization with unresolved mismatches near 0.4%",
                    "Documented provider mappings, normalization rules, and failure cases for future engineers"
                ],
                how: [
                    "Idempotency as the first gate, so a repeated delivery never changes the result",
                    "Deduplication and replay-safe processing, so retries never double-count an activity",
                    "Normalization of each provider's format into one activity record",
                    "Reconciliation that surfaces the mismatches still unresolved"
                ],
                bullets: [
                    {
                        id: "pipe-01",
                        label: "~99.1% Sync Success Rate",
                        receipts: {
                            metric: "~99.1%",
                            layerTags: ["Pipeline", "Data"],
                            proofs: ["Designed health-data ingestion and synchronization for Garmin and Android Health Connect around idempotency, deduplication, replay-safe processing, normalization, and reconciliation", "Sustained ~99.1% successful synchronization with unresolved mismatches near 0.4%"],
                            tech: ["Python", "Node.js", "PostgreSQL", "REST APIs"],
                            src: "/100mos/thumbnail.webp"
                        }
                    }
                ]
            },
            quantumCoach: {
                title: "AI Quantum Health Coach — Aether Technology Layer",
                problem: "Members need personalized guidance grounded in what they actually did. A model left on its own can invent details or answer from context it should never see. The coach had to stay grounded, and identity and data ownership could not be left to the model.",
                built: [
                    "Conceived and built the Aether Technology Layer and the AI Quantum Health Coach, turning verified activity and health context into grounded, personalized guidance",
                    "Designed the coach on AWS Bedrock and SageMaker with retrieval-augmented generation, agentic workflows, structured outputs, evaluation cases, guardrails, deterministic fallbacks, and human-review boundaries",
                    "Deployed to 5,000–10,000 subscribers, with rollout to the full 270K+ community in progress"
                ],
                how: [
                    "Kept authentication, permissions, identity, and data ownership deterministic, so the model runs only on trusted context",
                    "Grounded guidance in retrieved, verified context rather than free generation",
                    "Structured outputs and evaluation cases check answers before they reach members",
                    "Deterministic fallbacks and human-review boundaries for the cases the model should not decide"
                ],
                bullets: [
                    {
                        id: "quantum-01",
                        label: "Grounded Coach on AWS Bedrock",
                        receipts: {
                            metric: "5K–10K subs",
                            layerTags: ["AI", "LLM"],
                            proofs: ["Conceived and built the AI Quantum Health Coach; deployed to 5,000–10,000 subscribers, with rollout to the full 270K+ community in progress", "Designed on AWS Bedrock and SageMaker with retrieval-augmented generation, structured outputs, evaluation cases, guardrails, and deterministic fallbacks"],
                            tech: ["AWS Bedrock", "SageMaker", "RAG", "Structured Outputs"],
                            src: "/100mos/thumbnail.webp"
                        }
                    }
                ]
            },
            mobileOnboarding: {
                title: "Account Linking & Onboarding",
                problem: "Connecting a health-data provider is a chain of steps: provider auth, permissions, return state, backend connection, and first sync. A failure at any step loses the member before they log a single mile.",
                built: [
                    "Rebuilt account linking as a multi-stage workflow: provider auth, permissions, return state, backend connection, and first sync",
                    "Raised linking success to ~91%, cut setup abandonment ~22%, and shortened the first sync to ~7 minutes",
                    "Completed integrations grew from ~5,000 to 11,000+ members"
                ],
                how: [
                    "Treated each stage as its own step with its own failure handling",
                    "Retry and fallback behavior where a stage can fail",
                    "Documented authentication behavior and failure cases for future engineers"
                ],
                bullets: [
                    {
                        id: "mobile-01",
                        label: "~91% Link Success, ~22% Less Abandonment",
                        receipts: {
                            metric: "~91% Link",
                            layerTags: ["Auth", "UX"],
                            proofs: ["Rebuilt account linking as a multi-stage workflow: raised linking success to ~91%, cut setup abandonment ~22%, and shortened the first sync to ~7 minutes", "Completed integrations grew from ~5,000 to 11,000+ members"],
                            tech: ["React", "TypeScript", "Node.js", "REST APIs"],
                            src: "/100mos/thumbnail.webp"
                        }
                    }
                ]
            },
            evalHarness: {
                title: "Regression Tests & Release Safeguards",
                problem: "Defects in health-data sync and AI guidance come back if nothing pins them down. Each fix had to make the next release safer.",
                built: [
                    "Turned recurring defects into regression tests, stronger validation, retry and fallback behavior, and release safeguards",
                    "Release validation and production debugging across the platform",
                    "Documented provider mappings, authentication behavior, normalization rules, and failure cases for future engineers"
                ],
                how: [
                    "Every recurring defect becomes a regression test",
                    "Validation at the boundaries where provider data enters",
                    "Evaluation cases for the coach alongside the code tests"
                ],
                bullets: [
                    {
                        id: "eval-01",
                        label: "Regression Tests + Release Safeguards",
                        receipts: {
                            metric: "Release-Gated",
                            layerTags: ["Testing", "Release"],
                            proofs: ["Turned recurring defects into regression tests, stronger validation, retry and fallback behavior, and release safeguards", "Documented provider mappings, authentication behavior, normalization rules, and failure cases for future engineers"],
                            tech: ["TypeScript", "Python", "Evaluation Cases"],
                            src: "/100mos/thumbnail.webp"
                        }
                    }
                ]
            },
            visuals: {
                images: [
                    {
                        src: "/100mos/hero.webp",
                        alt: "100 Miles of Summer — Mirror+ Landing",
                        caption: "The Mirror+ prototype landing page: 'THE MOMENT THAT GETS YOU MOVING.' The promise it communicates: all paces, all faces, no lost miles."
                    }
                ]
            }
        },
        keyDecisions: [
            { decision: "Idempotency-First Sync", why: "Health data can arrive twice, late, or replayed. Idempotency and deduplication make a repeated delivery harmless.", tradeoff: "Extra storage and a lookup per event, worth it to never double-count a mile." },
            { decision: "Deterministic Identity and Permissions", why: "Authentication, permissions, identity, and data ownership stay in code, so the model runs only on trusted context.", tradeoff: "Less the model can do on its own, by design." },
            { decision: "Deterministic Fallbacks over Silent Failures", why: "When the AI layer fails or is uncertain, members get a safe, pre-validated response rather than an error or nothing.", tradeoff: "Fallback responses are less personalized, but the app never breaks and members never see raw errors." }
        ],
        bulletPoints: [
            {
                icon: "Layers",
                headline: "Full Lifecycle Ownership",
                content: "Own problems across the full software lifecycle on a lean team: full-stack features, health-data integrations, authentication, backend services, database workflows, testing, release validation, and production debugging.",
                metric: "Full-Stack"
            },
            {
                icon: "Database",
                headline: "Health-Data Sync",
                content: "Designed ingestion and synchronization for Garmin and Android Health Connect around idempotency, deduplication, replay-safe processing, normalization, and reconciliation, sustaining ~99.1% successful synchronization with unresolved mismatches near 0.4%.",
                metric: "~99.1% Sync"
            },
            {
                icon: "Brain",
                headline: "AI Quantum Health Coach",
                content: "Conceived and built the coach on AWS Bedrock and SageMaker with retrieval-augmented generation, structured outputs, evaluation cases, guardrails, and deterministic fallbacks. Deployed to 5,000–10,000 subscribers, with rollout to the full 270K+ community in progress.",
                metric: "5K–10K Subs"
            },
            {
                icon: "UserCheck",
                headline: "Account Linking",
                content: "Rebuilt account linking as a multi-stage workflow, raising linking success to ~91%, cutting setup abandonment ~22%, and shortening the first sync to ~7 minutes as completed integrations grew from ~5,000 to 11,000+ members.",
                metric: "~91% Link"
            },
            {
                icon: "BarChart3",
                headline: "Regression Tests & Safeguards",
                content: "Turned recurring defects into regression tests, stronger validation, retry and fallback behavior, and release safeguards, and documented the failure cases for future engineers.",
                metric: "Release-Gated"
            }
        ],
        links: {
            live: "https://100mosproto.vercel.app",
            caseStudy: "/experience/100mos"
        }
    },
    {
        id: "krowd",
        company: "Krowd Guide",
        role: "Founding Software Engineer",
        domainTags: ["AI/ML", "Real-time", "Full-Stack"],
        dateRange: "Jun 2025 – Jan 2026",
        location: "Texas, US",
        hookLine: "Founding engineer who took a crowd-intelligence and event-safety concept from proof of concept to a production platform serving 12,000+ users.",
        // Signature wins: one-line headlines, each opens to the story behind it.
        signatureWins: [
            {
                headline: "From proof of concept to a production platform serving 12,000+ users.",
                metrics: [
                    {
                        value: "0 to 1",
                        label: "concept to production"
                    },
                    {
                        value: "12,000+",
                        label: "users"
                    },
                    {
                        value: "Arlington & Houston",
                        label: "field tested"
                    }
                ],
                story: [
                    "I worked directly with the founder, design, and field operations on architecture, implementation, deployment, and release priorities to take Krowd Guide from proof of concept to a production platform serving 12,000+ users."
                ],
                how: [
                    "Built across React/TypeScript, Node.js, Python/FastAPI, PostgreSQL, and event-driven processing",
                    "Turned live field testing in Arlington and Houston into requirements, thresholds, and evaluation cases",
                    "Shaped release priorities with the founder, design, and field operations"
                ],
                owned: "Architecture, implementation, deployment and release priorities."
            },
            {
                headline: "Built Krowd Guard: an AI operations agent that keeps validated operational state authoritative.",
                metrics: [
                    {
                        value: "AI agent",
                        label: "for operations"
                    },
                    {
                        value: "Human",
                        label: "escalation"
                    }
                ],
                story: [
                    "Krowd Guard is an AI operations agent. It uses retrieval-augmented generation, LangGraph orchestration and tool routing, structured outputs, validation controls, deterministic fallbacks, and human escalation.",
                    "Validated operational state stays authoritative: the agent works from it and never overrides it."
                ],
                how: [
                    "LangGraph orchestration and tool routing",
                    "Structured outputs and validation controls on every answer",
                    "Deterministic fallbacks and human escalation when the agent should not decide"
                ],
                owned: "The agent, from design to release."
            },
            {
                headline: "Made failures visible and recoverable: detection ~42% faster, recovery ~36% faster.",
                metrics: [
                    {
                        value: "~42%",
                        label: "lower mean time to detect"
                    },
                    {
                        value: "~36%",
                        label: "lower mean time to recovery"
                    }
                ],
                story: [
                    "I strengthened observability and recovery across APIs, pipelines, inference services, and database workflows.",
                    "Mean time to detect fell ~42% and mean time to recovery ~36%."
                ],
                how: [
                    "Observability across APIs, pipelines, inference services and database workflows",
                    "Recovery paths for the failures we actually saw"
                ],
                owned: "Observability and recovery."
            }
        ],
        proofMetrics: [
            { label: "Predictive Acc.", value: "~93%", hint: "Up from ~83% in under six months." },
            { label: "Latency p95", value: "~198 ms", hint: "Down from ~342 ms end to end on production-critical paths." },
            { label: "Concurrency", value: "+41%", hint: "Concurrent processing improved ~41% with batching, mixed-precision inference, and distributed queues." }
        ],
        snapshotProof: [
            "~83% → ~93% Predictive Accuracy",
            "p95 ~342 ms → ~198 ms",
            "~41% More Concurrent Processing",
            "~19% Better Early-Risk Detection",
            "27% Lower Safety-Signal Misclassification",
            "12,000+ Users",
            "MTTD ~42% Lower, MTTR ~36% Lower"
        ],
        heroMotif: {
            title: "Crowd Intelligence",
            subtitle: "Event Safety"
        },
        theme: {
            accent: "#FF3B30",
            motif: "radar",
            backgroundFx: "canvas",
            iconSet: "duotone"
        },
        topStack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Docker"],
        groupedTechStack: {
            "Frontend": ["React", "TypeScript"],
            "Backend & API": ["Node.js", "Python", "FastAPI", "REST APIs", "PostgreSQL"],
            "Agents & RAG": ["LangGraph", "RAG", "Tool Routing", "Structured Outputs"],
            "Inference": ["Batching", "Mixed-Precision Inference", "Distributed Queues"],
            "Infra & Ops": ["Docker", "Linux", "CI", "Event-Driven Processing", "Observability"]
        },
        chapters: [
            { id: "overview", title: "Overview" },
            { id: "architecture", title: "System Architecture" },
            { id: "mlLifecycle", title: "ML Lifecycle" },
            { id: "inference", title: "Inference Performance" },
            { id: "ragAgents", title: "Krowd Guard" },
            { id: "ops", title: "Observability & Recovery" },
            { id: "visuals", title: "Visuals" }
        ],
        narrativeSections: {
            overview: {
                title: "Mission: Crowd Safety at Scale",
                paragraphs: [
                    "Krowd Guide is a crowd-intelligence and event-safety platform. As founding software engineer I took it from proof of concept to a production platform serving 12,000+ users.",
                    "I worked directly with the founder, design, and field operations on architecture, implementation, deployment, and release priorities, and turned live field testing in Arlington and Houston into requirements, thresholds, and evaluation cases."
                ],
                ownership: [
                    "Architecture, implementation, deployment and release priorities",
                    "ML lifecycle from problem definition to release gates",
                    "Inference performance on production-critical paths",
                    "Krowd Guard, the AI operations agent",
                    "Observability and recovery",
                    "Guiding a five-person intern team"
                ]
            },
            architecture: {
                title: "System Design & Architecture",
                problem: "Operators needed actionable insight, not raw data. The platform had to take in live signals and turn them into something people could act on.",
                built: [
                    "Built across React/TypeScript, Node.js, Python/FastAPI, PostgreSQL, REST APIs, Docker, and Linux",
                    "Event-driven processing for live signals",
                    "Authentication, authorization, CI, and observability"
                ],
                how: [
                    "Event-driven processing between ingestion and the services that use it",
                    "REST APIs between the frontend and backend",
                    "Authentication and authorization on every path"
                ],
                bullets: [
                    {
                        id: "arch-01",
                        label: "Full-Stack System Design",
                        receipts: {
                            metric: "12,000+ Users",
                            layerTags: ["Arch", "Full-Stack"],
                            proofs: ["Took an early crowd-intelligence and event-safety concept from proof of concept to a production platform serving 12,000+ users", "Built across React/TypeScript, Node.js, Python/FastAPI, PostgreSQL, REST APIs, Docker, Linux, event-driven processing, authentication, authorization, CI, and observability"],
                            tech: ["TypeScript", "Node.js", "React", "FastAPI"],
                            src: "/krowd-guide/home-page.webp?v=2"
                        }
                    }
                ]
            },
            mlLifecycle: {
                title: "Core ML Lifecycle",
                problem: "Early models lacked precision in real-world crowd conditions. Accuracy had to rise without losing control of what shipped.",
                built: [
                    "Owned the ML lifecycle from problem definition, labeling, and feature engineering to training, error analysis, and release gates",
                    "Raised predictive accuracy from ~83% to ~93% in under six months",
                    "Turned field testing into thresholds and evaluation cases"
                ],
                how: [
                    "Defined the problem and the failure modes first",
                    "Labeling and feature engineering on real event data",
                    "Error analysis after each training round",
                    "Release gates before a model went live"
                ],
                bullets: [
                    {
                        id: "ml-01",
                        label: "Accuracy Lift (~83% → ~93%)",
                        receipts: {
                            metric: "~83% → ~93%",
                            layerTags: ["ML", "Data"],
                            proofs: ["Owned the ML lifecycle from problem definition, labeling, and feature engineering to training, error analysis, and release gates", "Raised predictive accuracy from ~83% to ~93% in under six months"],
                            tech: ["Python", "Labeling", "Feature Engineering", "Release Gates"],
                            src: "/krowd-guide/j1.webp?v=2"
                        }
                    }
                ]
            },
            inference: {
                title: "Inference Performance",
                problem: "Live events produce bursts of concurrent requests. Inference on production-critical paths had to keep up.",
                built: [
                    "Optimized Python inference services with batching, mixed-precision inference, and distributed queues",
                    "Improved concurrent processing ~41%",
                    "Cut end-to-end p95 latency from ~342 ms to ~198 ms on production-critical paths"
                ],
                how: [
                    "Batching to serve more requests per pass",
                    "Mixed-precision inference",
                    "Distributed queues to spread the load"
                ],
                bullets: [
                    {
                        id: "inf-01",
                        label: "p95 Latency (~342 ms → ~198 ms)",
                        receipts: {
                            metric: "p95 ~198 ms",
                            layerTags: ["Inference", "Perf"],
                            proofs: ["Optimized Python inference services with batching, mixed-precision inference, and distributed queues", "Improved concurrent processing ~41% and cut end-to-end p95 latency from ~342 ms to ~198 ms on production-critical paths"],
                            tech: ["Python", "FastAPI", "Distributed Queues"],
                            src: "/krowd-guide/j7.webp?v=2"
                        }
                    }
                ]
            },
            ragAgents: {
                title: "Krowd Guard — AI Operations Agent",
                problem: "Operators needed help reading live conditions, but an agent that guesses is worse than none. Validated operational state had to stay authoritative.",
                built: [
                    "Created Krowd Guard, an AI operations agent using retrieval-augmented generation, LangGraph orchestration and tool routing",
                    "Structured outputs, validation controls, deterministic fallbacks, and human escalation",
                    "Field testing contributed to ~19% better early-risk detection and 27% lower safety-signal misclassification"
                ],
                how: [
                    "LangGraph orchestration and tool routing",
                    "Validation controls on structured outputs",
                    "Deterministic fallbacks and human escalation, with validated operational state kept authoritative"
                ],
                bullets: [
                    {
                        id: "rag-01",
                        label: "Krowd Guard Agent",
                        receipts: {
                            metric: "LangGraph",
                            layerTags: ["AI", "Agents"],
                            proofs: ["Created Krowd Guard, an AI operations agent using retrieval-augmented generation, LangGraph orchestration and tool routing, structured outputs, validation controls, deterministic fallbacks, and human escalation", "Turned live field testing in Arlington and Houston into requirements, thresholds, and evaluation cases, contributing to ~19% better early-risk detection and 27% lower safety-signal misclassification"],
                            tech: ["LangGraph", "RAG", "Structured Outputs"],
                            src: "/krowd-guide/j2.webp?v=2"
                        }
                    }
                ]
            },
            ops: {
                title: "Observability & Recovery",
                problem: "When something failed during an event, we had to know fast and recover fast.",
                built: [
                    "Strengthened observability and recovery across APIs, pipelines, inference services, and database workflows",
                    "Reduced mean time to detect ~42% and mean time to recovery ~36%",
                    "Guided a five-person intern team through code reviews, design discussions, and release practices"
                ],
                how: [
                    "Observability on APIs, pipelines, inference services, and database workflows",
                    "CI and release practices shared with the intern team",
                    "Intern team delivery velocity rose ~34–42%, depending on the area measured"
                ],
                bullets: [
                    {
                        id: "ops-01",
                        label: "Detection & Recovery",
                        receipts: {
                            metric: "MTTD −42%",
                            layerTags: ["Ops", "Reliability"],
                            proofs: ["Strengthened observability and recovery across APIs, pipelines, inference services, and database workflows, reducing mean time to detect ~42% and mean time to recovery ~36%", "Guided a five-person intern team through code reviews, design discussions, and release practices, contributing to ~34–42% higher delivery velocity depending on the area measured"],
                            tech: ["Docker", "Linux", "CI", "Observability"],
                            src: "/krowd-guide/j4.webp?v=2"
                        }
                    }
                ]
            },
            visuals: {
                images: [
                    {
                        src: "/krowd-guide/home-page.webp?v=2",
                        alt: "Krowd Guide Landing — Know the Vibe Before You Arrive",
                        caption: "The consumer-facing landing page of Krowd Guide: a search bar, the Houston Live Guide banner, and links into live event information."
                    },
                    {
                        src: "/krowd-guide/houston-1.webp?v=2",
                        alt: "Houston Live Guide — Real-Time Event Discovery",
                        caption: "The Houston Live Guide: category filters (Dining, Nightlife, Networking), timeline-based event cards with 'How's the Vibe?' voting, RSVP actions, and crowd-sourced parking and wait information."
                    },
                    {
                        src: "/krowd-guide/houston-2.webp?v=2",
                        alt: "Crowd Density Predictions — Live Event Intelligence",
                        caption: "The event detail view: expected attendance, a comparison with a typical event, check-in breakdowns, an activity timeline with peak-time predictions, and crowd-sourced vibe, parking and wait signals."
                    },
                    {
                        src: "/krowd-guide/j1.webp?v=2",
                        alt: "ML Analytics Dashboard",
                        caption: "An analytics dashboard screen. The figures shown on screen are not results claimed here."
                    },
                    {
                        src: "/krowd-guide/j2.webp?v=2",
                        alt: "City Risk Map — Geospatial Risk View",
                        caption: "The City Risk Map: color-coded pins (Critical, Warning, Normal) plotted on a spatial grid."
                    },
                    {
                        src: "/krowd-guide/j3.webp?v=2",
                        alt: "Heatmap & Spatial Distribution View",
                        caption: "A heatmap overlaying crowd density onto venue zones, so operators can see where density is building."
                    },
                    {
                        src: "/krowd-guide/j4.webp?v=2",
                        alt: "Dashboard chart and alert ticker",
                        caption: "A dashboard chart beside a live alert ticker. The figures shown on screen are not results claimed here."
                    },
                    {
                        src: "/krowd-guide/j5.webp?v=2",
                        alt: "Live Alert Ticker & Risk Zones Monitor",
                        caption: "The live alert ticker beside a risk-zones monitor with per-zone capacity bars and trend indicators."
                    },
                    {
                        src: "/krowd-guide/j6.webp?v=2",
                        alt: "Emergency Response Console",
                        caption: "The emergency response panel: one-click actions for deploying safety teams, traffic flow, and an impact report."
                    },
                    {
                        src: "/krowd-guide/j7.webp?v=2",
                        alt: "System Status Dashboard",
                        caption: "The system status panel showing the health of the processing, prediction and API subsystems. The figures shown on screen are not results claimed here."
                    },
                    {
                        src: "/krowd-guide/venues-and-events.png?v=2",
                        alt: "Venue & Event Search",
                        caption: "The venue and event search: category filters (Dining & Drinks, Nightlife, Local Events, Outdoor Activities, Family Fun, Arts & Culture, Networking & Conferences) and a live busyness bar."
                    }
                ]
            }
        },
        keyDecisions: [
            { decision: "Event-Driven Processing", why: "Live signals arrive in bursts. Event-driven processing keeps ingestion from blocking the services that use it.", tradeoff: "More moving parts to observe, which is why observability came with it." },
            { decision: "Batching and Mixed-Precision Inference", why: "Production-critical paths had to keep up under event load: p95 went from ~342 ms to ~198 ms and concurrent processing rose ~41%.", tradeoff: "More engineering than off-the-shelf serving." },
            { decision: "Validated State Stays Authoritative", why: "Krowd Guard works from validated operational state, with deterministic fallbacks and human escalation.", tradeoff: "Slower on edge cases, but operators can trust what it says." }
        ],
        bulletPoints: [
            {
                icon: "Layers",
                headline: "Product & Systems",
                content: "Took an early crowd-intelligence and event-safety concept from proof of concept to a production platform serving 12,000+ users, working directly with the founder, design, and field operations on architecture, implementation, deployment, and release priorities.",
                metric: "12,000+ Users"
            },
            {
                icon: "Brain",
                headline: "Krowd Guard",
                content: "Created Krowd Guard, an AI operations agent using retrieval-augmented generation, LangGraph orchestration and tool routing, structured outputs, validation controls, deterministic fallbacks, and human escalation, with validated operational state kept authoritative.",
                metric: "AI Agent"
            },
            {
                icon: "Zap",
                headline: "Inference Performance",
                content: "Optimized Python inference services with batching, mixed-precision inference, and distributed queues, improving concurrent processing ~41% and cutting end-to-end p95 latency from ~342 ms to ~198 ms on production-critical paths.",
                metric: "p95 ~198 ms"
            },
            {
                icon: "BarChart3",
                headline: "ML Lifecycle",
                content: "Owned the ML lifecycle from problem definition, labeling, and feature engineering to training, error analysis, and release gates; raised predictive accuracy from ~83% to ~93% in under six months.",
                metric: "~93% Acc."
            },
            {
                icon: "UserCheck",
                headline: "Observability & Mentoring",
                content: "Reduced mean time to detect ~42% and mean time to recovery ~36%, and guided a five-person intern team through code reviews, design discussions, and release practices.",
                metric: "5 Interns"
            }
        ],
        links: {
            live: "#",
            caseStudy: "/experience/krowd"
        }
    },
    {
        id: "unt-ai-first",
        company: "University of North Texas",
        role: "Outreach Graduate and Research Assistant — AI First Discovery Initiative",
        domainTags: ["AI/ML", "Full-Stack", "Education", "Research"],
        dateRange: "Aug 2023 – May 2025",
        location: "Denton, TX",
        teamContext: "Discovery Park, University of North Texas. Helped establish the AI First Discovery Initiative, turning loosely defined faculty, research, student, and operational problems into scoped prototypes, working software, and reusable technical roadmaps.",
        hookLine: "Helped establish the AI First Discovery Initiative and built retrieval-first RAG assistants: ~40% less time to resolve information, ~21% better human-rated answers.",
        // Signature wins: one-line headlines, each opens to the story behind it.
        signatureWins: [
            {
                headline: "Core contributor to the Scrappy AI Assistant, on a five-person, faculty-supported team.",
                metrics: [
                    {
                        value: "5",
                        label: "person team"
                    },
                    {
                        value: "RAG",
                        label: "retrieval-first"
                    }
                ],
                story: [
                    "On a five-person, faculty-supported team, I was a core contributor to the Scrappy AI Assistant: architecture, FastAPI services, PostgreSQL, Next.js integration, retrieval workflows, testing, and documentation."
                ],
                how: [
                    "Retrieval-first: answers come from sources, not free generation",
                    "FastAPI services, PostgreSQL and a Next.js front end"
                ],
                owned: "Core contributor on a five-person team."
            },
            {
                headline: "No more hunting across campus sites. An answer grounded in its source, about 40% faster.",
                metrics: [
                    {
                        value: "~40%",
                        label: "less time to resolve information"
                    },
                    {
                        value: "~21%",
                        label: "better human-rated answers"
                    }
                ],
                story: [
                    "Instead of making people hunt across campus resources for the right information, the assistants retrieve it from the original sources first.",
                    "Across the initiative's assistants, information-resolution time fell ~40% and human-rated answer quality improved ~21%."
                ],
                how: [
                    "Retrieval-first RAG with embeddings and vector search",
                    "Debugged weak answers stage by stage, from source preparation to validation"
                ],
                owned: "Retrieval and the answer pipeline."
            },
            {
                headline: "20+ workshops, 200+ learners: from asking AI tools questions to building their own.",
                metrics: [
                    {
                        value: "20+",
                        label: "workshops"
                    },
                    {
                        value: "200+",
                        label: "learners"
                    }
                ],
                story: [
                    "I led 20+ hands-on workshops for 200+ learners on Python, data structures, algorithms, OOP, debugging, RAG, evaluation, and responsible generative AI.",
                    "Applied-AI adoption rose ~35% and successful project completion ~53%."
                ],
                how: [
                    "Hands-on sessions: build something real, not just watch slides"
                ],
                owned: "Designed and ran the workshops."
            }
        ],
        proofMetrics: [
            { label: "Resolution Time", value: "−40%", hint: "RAG assistants reduced information-resolution time ~40%." },
            { label: "Answer Quality", value: "+21%", hint: "Human-rated answer quality improved ~21%." },
            { label: "Project Completion", value: "+53%", hint: "Successful project completion rose ~53%; applied-AI adoption rose ~35%." }
        ],
        snapshotProof: [
            "~40% Faster Information Resolution",
            "~21% Better Human-Rated Answer Quality",
            "~53% Higher Successful Project Completion",
            "~35% Higher Applied-AI Adoption",
            "200+ Learners",
            "20+ Workshops"
        ],
        heroMotif: {
            title: "AI First Discovery",
            subtitle: "Applied AI at UNT"
        },
        theme: {
            accent: "#059033",
            motif: "notebook",
            backgroundFx: "css",
            iconSet: "duotone"
        },
        topStack: ["Python", "FastAPI", "TypeScript", "Next.js", "PostgreSQL", "AWS"],
        groupedTechStack: {
            "AI & Retrieval": ["RAG", "Embeddings", "Vector Search"],
            "Backend & API": ["Python", "FastAPI", "PostgreSQL"],
            "Frontend": ["TypeScript", "Next.js"],
            "Evaluation": ["Evaluation Cases", "Validation Rules", "Human-Rated Quality"],
            "Cloud": ["AWS"]
        },
        chapters: [
            { id: "overview", title: "Overview" },
            { id: "appliedStudio", title: "Scoping & Prototypes" },
            { id: "ragSystems", title: "RAG Assistants" },
            { id: "workshops", title: "Workshops & Teaching" },
            { id: "evalHarness", title: "Debugging Answers" },
            { id: "visuals", title: "Visuals" }
        ],
        narrativeSections: {
            overview: {
                title: "Applied AI Inside a University",
                paragraphs: [
                    "At Discovery Park, University of North Texas, I helped establish the AI First Discovery Initiative. The work: turning loosely defined faculty, research, student, and operational problems into scoped prototypes, working software, and reusable technical roadmaps.",
                    "I built retrieval-first RAG assistants, was a core contributor to the Scrappy AI Assistant, and led 20+ hands-on workshops for 200+ learners."
                ],
                ownership: [
                    "Helped establish the AI First Discovery Initiative",
                    "Built retrieval-first RAG assistants with Python, FastAPI, TypeScript/Next.js, PostgreSQL, and AWS",
                    "Core contributor to the Scrappy AI Assistant on a five-person, faculty-supported team",
                    "Led 20+ hands-on workshops for 200+ learners"
                ]
            },
            appliedStudio: {
                title: "From Loosely Defined Problems to Working Software",
                problem: "Faculty, researchers, students, and operations staff brought problems that were loosely defined and had no engineering team behind them.",
                built: [
                    "Turned loosely defined faculty, research, student, and operational problems into scoped prototypes",
                    "Shipped working software from those prototypes",
                    "Left reusable technical roadmaps behind for the next team"
                ],
                how: [
                    "Scoped each request into something buildable before writing code",
                    "Put a working prototype in front of the people who asked for it",
                    "Wrote down the roadmap so the work could continue"
                ],
                bullets: [
                    {
                        id: "studio-01",
                        label: "Scoped Prototypes & Roadmaps",
                        receipts: {
                            metric: "Multi-Project",
                            layerTags: ["Full-Stack", "Product"],
                            proofs: ["Helped establish the AI First Discovery Initiative, turning loosely defined faculty, research, student, and operational problems into scoped prototypes, working software, and reusable technical roadmaps"],
                            tech: ["Python", "FastAPI", "Next.js", "PostgreSQL"],
                            src: "/contributions/Time at UNT/thumbnail-1.jpeg"
                        }
                    }
                ]
            },
            ragSystems: {
                title: "Retrieval-First RAG Assistants",
                problem: "Pure model generation invents too much for academic use. People needed answers drawn from the university's own sources.",
                built: [
                    "Built retrieval-first RAG assistants with Python, FastAPI, TypeScript/Next.js, PostgreSQL, AWS, embeddings, and vector search",
                    "Reduced information-resolution time ~40% and improved human-rated answer quality ~21%",
                    "Core contributor to the Scrappy AI Assistant: architecture, FastAPI services, PostgreSQL, Next.js integration, retrieval workflows, testing, and documentation"
                ],
                how: [
                    "Embeddings and vector search over the source material",
                    "FastAPI services behind a Next.js front end",
                    "Retrieval first, then the model, then validation"
                ],
                bullets: [
                    {
                        id: "rag-01",
                        label: "−40% Resolution Time, +21% Answer Quality",
                        receipts: {
                            metric: "~−40%",
                            layerTags: ["AI", "RAG"],
                            proofs: ["Built retrieval-first RAG assistants with Python, FastAPI, TypeScript/Next.js, PostgreSQL, AWS, embeddings, and vector search", "Reduced information-resolution time ~40% and improved human-rated answer quality ~21%"],
                            tech: ["Python", "FastAPI", "PostgreSQL", "Vector Search", "Embeddings"],
                            src: "/contributions/Time at UNT/thumbnail-2.webp"
                        }
                    }
                ]
            },
            workshops: {
                title: "Workshops & Teaching",
                problem: "Most students had heard of AI but had never built with it.",
                built: [
                    "Led 20+ hands-on workshops for 200+ learners",
                    "Topics: Python, data structures, algorithms, OOP, debugging, RAG, evaluation, and responsible generative AI",
                    "Applied-AI adoption rose ~35% and successful project completion ~53%"
                ],
                how: [
                    "Hands-on: build something real in the session",
                    "From programming fundamentals up to RAG and evaluation",
                    "Responsible generative AI as part of the material, not an afterthought"
                ],
                bullets: [
                    {
                        id: "workshop-01",
                        label: "200+ Learners, ~53% Higher Project Completion",
                        receipts: {
                            metric: "~+53%",
                            layerTags: ["Education", "Leadership"],
                            proofs: ["Led 20+ hands-on workshops for 200+ learners on Python, data structures, algorithms, OOP, debugging, RAG, evaluation, and responsible generative AI", "Applied-AI adoption rose ~35% and successful project completion ~53%"],
                            tech: ["Python", "RAG", "Evaluation"],
                            src: "/Workshops/outreachmain.webp"
                        }
                    }
                ]
            },
            evalHarness: {
                title: "Debugging Weak Answers as a Pipeline",
                problem: "A weak answer can come from any stage. Blaming the model hides the real fault.",
                built: [
                    "Debugged weak answers as a multi-stage pipeline: source preparation, chunking, embeddings, retrieval, context construction, services, model behavior, and validation",
                    "Turned failures into data fixes, retrieval changes, validation rules, and evaluation cases"
                ],
                how: [
                    "Trace a bad answer back to the stage that caused it",
                    "Fix it there: the data, the retrieval, or the validation",
                    "Keep the failure as an evaluation case so it stays fixed"
                ],
                bullets: [
                    {
                        id: "eval-01",
                        label: "Failures into Evaluation Cases",
                        receipts: {
                            metric: "Stage by Stage",
                            layerTags: ["AI", "Eval"],
                            proofs: ["Debugged weak answers as a multi-stage pipeline (source preparation, chunking, embeddings, retrieval, context construction, services, model behavior, validation)", "Turned failures into data fixes, retrieval changes, validation rules, and evaluation cases"],
                            tech: ["Python", "Embeddings", "Evaluation Cases"],
                            src: "/contributions/Time at UNT/thumbnail-3.webp"
                        }
                    }
                ]
            },
            visuals: {
                images: [
                    {
                        src: "/contributions/Scrappy/scrappy-landing.webp",
                        alt: "Scrappy AI Assistant — UNT Academic Assistant landing page",
                        caption: "Scrappy, the UNT Academic Assistant, built by a five-person, faculty-supported team. Guided quick-actions cover professor emails, research, academic concepts, and campus resources."
                    },
                    {
                        src: "/contributions/Scrappy/scrappy-chat.jpg",
                        alt: "Scrappy AI Assistant — chat interface",
                        caption: "Scrappy's chat: students ask academic questions, draft emails to professors, find research, and explore campus resources."
                    },
                    {
                        src: "/Workshops/outreachmain.webp?v=1",
                        alt: "AI First Discovery Initiative — Main Outreach",
                        caption: "The AI First Discovery Initiative at Discovery Park, UNT."
                    },
                    {
                        src: "/Workshops/outreach.webp?v=1",
                        alt: "Workshop Session — Hands-On AI Building",
                        caption: "A live workshop session where students build with AI hands-on."
                    },
                    {
                        src: "/Workshops/outreach1.webp?v=1",
                        alt: "Student Engagement — Collaborative AI Development",
                        caption: "Students pairing up on projects during an AI workshop."
                    },
                    {
                        src: "/Workshops/outreach3.webp?v=1",
                        alt: "Workshop Presentation — Teaching AI Concepts",
                        caption: "Presenting AI concepts to students from several departments."
                    },
                    {
                        src: "/Workshops/outreach4.webp?v=1",
                        alt: "Discovery Park — Workshop Space",
                        caption: "The workshop space at Discovery Park."
                    },
                    {
                        src: "/Workshops/outreach5.webp?v=1",
                        alt: "Outreach Event — Community AI Engagement",
                        caption: "An outreach event with AI projects and demos."
                    },
                    {
                        src: "/Workshops/Poster Image.jpeg?v=1",
                        alt: "Poster — AI First Discovery Initiative",
                        caption: "A poster summarizing the AI First Discovery Initiative."
                    },
                    {
                        src: "/Workshops/Python Image.webp?v=1",
                        alt: "Python Workshop — Foundations for AI",
                        caption: "A Python fundamentals workshop, the starting point before RAG and evaluation."
                    },
                    {
                        src: "/contributions/Linkedin/Bridging.jpg?v=1",
                        alt: "LinkedIn — 'Bridging Technology, Creativity, and Outreach'",
                        caption: "LinkedIn post: 'Bridging Technology, Creativity, and Outreach: Responsible AI Education through the AI-First Discovery Initiative.'"
                    },
                    {
                        src: "/contributions/Linkedin/Create with python.jpg?v=1",
                        alt: "LinkedIn — Creating with Python Workshop",
                        caption: "LinkedIn post announcing a 'Create with Python' workshop series at UNT."
                    },
                    {
                        src: "/contributions/Linkedin/Hackathon.jpg?v=1",
                        alt: "LinkedIn — Hackathon Event",
                        caption: "LinkedIn post promoting a hackathon run through the initiative."
                    },
                    {
                        src: "/contributions/Linkedin/Javascript.jpg?v=1",
                        alt: "LinkedIn — JavaScript & Web Development Workshop",
                        caption: "LinkedIn post for a JavaScript and web development workshop."
                    },
                    {
                        src: "/contributions/Linkedin/My exp in AI.jpg?v=1",
                        alt: "LinkedIn — My Experience in AI",
                        caption: "LinkedIn post reflecting on working in the AI First Discovery Initiative."
                    },
                    {
                        src: "/contributions/UNT Library Publication/Symposium photo.webp?v=1",
                        alt: "UNT Symposium — Presentation",
                        caption: "Presenting the initiative's work at a UNT symposium."
                    },
                    {
                        src: "/contributions/UNT Library Publication/download.jpg?v=1",
                        alt: "UNT Digital Library item",
                        caption: "'Bridging Technology, Creativity, and Outreach: Responsible AI Education through the AI-First Discovery Initiative,' in the UNT Digital Library."
                    },
                    {
                        src: "/contributions/Works Published at UNT/_National_Engineering_Week_flyer.webp?v=1",
                        alt: "National Engineering Week — Workshop Flyer",
                        caption: "Flyer for National Engineering Week workshops."
                    },
                    {
                        src: "/contributions/Works Published at UNT/crack_the_code_to_computer_programming.webp?v=1",
                        alt: "'Crack the Code to Computer Programming' Workshop",
                        caption: "Flyer for 'Crack the Code to Computer Programming', an introductory workshop for students with no programming background."
                    },
                    {
                        src: "/contributions/Works Published at UNT/python workshop.webp?v=1",
                        alt: "Python Workshop Series Flyer",
                        caption: "Flyer for the Python workshop series at UNT."
                    },
                    {
                        src: "/contributions/Works Published at UNT/certificate citi.webp?v=1",
                        alt: "CITI Research Ethics Certification",
                        caption: "CITI research ethics certification."
                    },
                    {
                        src: "/Workshops/outreach2.webp?v=1",
                        alt: "Student Teams — Planning",
                        caption: "Students working in teams during a workshop."
                    },
                    {
                        src: "/Workshops/outreach6.webp?v=1",
                        alt: "Workshop Materials",
                        caption: "Workshop materials and hands-on exercises."
                    },
                    {
                        src: "/Workshops/outreach7.webp?v=1",
                        alt: "AI Demo Day — Student Projects",
                        caption: "Student projects on display at an AI demo day."
                    },
                    {
                        src: "/Workshops/outreach8.webp?v=1",
                        alt: "Mentorship — One-on-One Guidance",
                        caption: "A one-on-one session with a student working on an AI project."
                    }
                ]
            }
        },
        keyDecisions: [
            { decision: "Retrieval First, Then the Model", why: "Academic questions need answers drawn from the university's own sources, not free generation.", tradeoff: "More work in source preparation and retrieval, for ~40% faster resolution and ~21% better human-rated answers." },
            { decision: "Debug the Pipeline, Not Just the Model", why: "A weak answer can start at source preparation, chunking, embeddings, retrieval, context construction, services, the model, or validation.", tradeoff: "Slower diagnosis per failure, but the fix lands where the fault is." },
            { decision: "Failures Become Evaluation Cases", why: "A fixed failure that is not tested comes back.", tradeoff: "A growing evaluation set to maintain." }
        ],
        bulletPoints: [
            {
                icon: "Layers",
                headline: "AI First Discovery Initiative",
                content: "Helped establish the AI First Discovery Initiative, turning loosely defined faculty, research, student, and operational problems into scoped prototypes, working software, and reusable technical roadmaps.",
                metric: "Multi-Project"
            },
            {
                icon: "Brain",
                headline: "Retrieval-First RAG Assistants",
                content: "Built retrieval-first RAG assistants with Python, FastAPI, TypeScript/Next.js, PostgreSQL, AWS, embeddings, and vector search, reducing information-resolution time ~40% and improving human-rated answer quality ~21%.",
                metric: "−40% Resolution"
            },
            {
                icon: "Brain",
                headline: "Scrappy AI Assistant",
                content: "Core contributor to the Scrappy AI Assistant in a five-person, faculty-supported team: architecture, FastAPI services, PostgreSQL, Next.js integration, retrieval workflows, testing, and documentation.",
                metric: "5-Person Team"
            },
            {
                icon: "ShieldCheck",
                headline: "Debugging Weak Answers",
                content: "Debugged weak answers as a multi-stage pipeline (source preparation, chunking, embeddings, retrieval, context construction, services, model behavior, validation), turning failures into data fixes, retrieval changes, validation rules, and evaluation cases.",
                metric: "Stage by Stage"
            },
            {
                icon: "Users",
                headline: "Workshops & Teaching",
                content: "Led 20+ hands-on workshops for 200+ learners on Python, data structures, algorithms, OOP, debugging, RAG, evaluation, and responsible generative AI; applied-AI adoption rose ~35% and successful project completion ~53%.",
                metric: "+53% Completion"
            }
        ],
        links: {
            caseStudy: "/experience/unt-ai-first"
        }
    },
    {
        id: "lineysha",
        company: "Lineysha & Thevan Technologies",
        role: "Software Engineer",
        domainTags: ["Full-Stack", "Infra/MLOps"],
        dateRange: "Jan 2021 – Feb 2023",
        location: "Chennai, India",
        teamContext: "Backend services and data pipelines for client products, across requirements, testing, code review, CI/CD, deployment, and production troubleshooting.",
        hookLine: "Built Java/Spring Boot backend services and batch, streaming, and event-driven data pipelines for client products; supported ~99.99% application availability.",
        proofMetrics: [
            { label: "Availability", value: "~99.99%", hint: "Application availability supported across client products." },
            { label: "Backend", value: "Spring Boot", hint: "Java/Spring Boot services, REST APIs, SQL-backed workflows." },
            { label: "Data", value: "Spark", hint: "Python, SQL and Spark on Databricks, Snowflake, Microsoft Fabric and BigQuery." }
        ],
        snapshotProof: [
            "~99.99% Application Availability",
            "Java/Spring Boot Services & REST APIs",
            "Batch, Streaming & Event-Driven Pipelines",
            "Databricks · Snowflake · Microsoft Fabric · BigQuery",
            "Validation, Monitoring, Alerting & Lineage",
            "Curated Data Models for Reporting (Tableau)"
        ],
        heroMotif: {
            title: "Backend & Data",
            subtitle: "Services and pipelines for client products"
        },
        theme: {
            accent: "#8B5CF6",
            motif: "circuit",
            backgroundFx: "css",
            iconSet: "line"
        },
        topStack: ["Java", "Spring Boot", "SQL", "Python", "Spark", "Databricks"],
        groupedTechStack: {
            "Backend": ["Java", "Spring Boot", "REST APIs", "SQL"],
            "Data Pipelines": ["Python", "SQL", "Spark"],
            "Data Platforms": ["Databricks", "Snowflake", "Microsoft Fabric", "BigQuery"],
            "Reporting": ["Tableau"],
            "Delivery": ["CI/CD", "Monitoring", "Alerting"]
        },
        chapters: [
            { id: "overview", title: "Overview" },
            { id: "backend", title: "Backend Services" },
            { id: "pipelines", title: "Data Pipelines" },
            { id: "quality", title: "Data Quality & Tuning" }
        ],
        narrativeSections: {
            overview: {
                title: "Backend Services and Data Pipelines",
                paragraphs: [
                    "At Lineysha & Thevan Technologies in Chennai I was a software engineer from January 2021 to February 2023.",
                    "I built and maintained Java/Spring Boot backend services for client products and built the data pipelines that fed analytics and AI-ready datasets."
                ],
                ownership: [
                    "Java/Spring Boot backend services, REST APIs, SQL-backed workflows, and validation logic",
                    "Requirements, testing, code review, CI/CD, deployment, and production troubleshooting",
                    "Batch, streaming, and event-driven ingestion pipelines",
                    "Data-quality controls, monitoring, alerting, and lineage",
                    "Curated data models for operational reporting, including Tableau"
                ]
            },
            backend: {
                title: "Backend Services",
                problem: "Client products needed backend services that stayed available and correct.",
                built: [
                    "Built and maintained Java/Spring Boot backend services, REST APIs, SQL-backed workflows, and validation logic for client products",
                    "Worked across requirements, testing, code review, CI/CD, deployment, and production troubleshooting",
                    "Supported ~99.99% application availability"
                ]
            },
            pipelines: {
                title: "Data Pipelines",
                problem: "Data arrived in batches, streams, and events, and had to end up governed and ready for analytics and AI.",
                built: [
                    "Built batch, streaming, and event-driven ingestion pipelines with Python, SQL, and Spark on Databricks, Snowflake, Microsoft Fabric, and BigQuery",
                    "Produced governed, analytics-ready and AI-ready datasets",
                    "Built curated data models for operational reporting, including Tableau"
                ]
            },
            quality: {
                title: "Data Quality & Tuning",
                problem: "Pipelines that fail quietly or cost too much are not finished.",
                built: [
                    "Instrumented pipelines with validation checks, monitoring, logging, alerting, data-quality controls, and lineage",
                    "Tuned transformations, partitioning, queries, and compute utilization for throughput and cost",
                    "Contributed reusable standards for ingestion, validation, testing, deployment, and monitoring"
                ]
            }
        },
        keyDecisions: [
            { decision: "Validation in the Pipeline", why: "Validation checks, data-quality controls and lineage catch bad data before it reaches reporting.", tradeoff: "More checks to maintain in every pipeline." },
            { decision: "Tune for Throughput and Cost", why: "Transformations, partitioning, queries and compute utilization were tuned together.", tradeoff: "Tuning effort per pipeline." },
            { decision: "Reusable Standards", why: "Shared standards for ingestion, validation, testing, deployment and monitoring keep pipelines consistent.", tradeoff: "Less freedom per pipeline." }
        ],
        bulletPoints: [
            {
                icon: "Layers",
                headline: "Backend Services",
                content: "Built and maintained Java/Spring Boot backend services, REST APIs, SQL-backed workflows, and validation logic for client products, across requirements, testing, code review, CI/CD, deployment, and production troubleshooting; supported ~99.99% application availability.",
                metric: "~99.99%"
            },
            {
                icon: "Zap",
                headline: "Ingestion Pipelines",
                content: "Built batch, streaming, and event-driven ingestion pipelines with Python, SQL, and Spark on Databricks, Snowflake, Microsoft Fabric, and BigQuery, producing governed, analytics-ready and AI-ready datasets.",
                metric: "Spark"
            },
            {
                icon: "ShieldCheck",
                headline: "Data Quality",
                content: "Instrumented pipelines with validation checks, monitoring, logging, alerting, data-quality controls, and lineage; built curated data models for operational reporting, including Tableau.",
                metric: "Lineage"
            },
            {
                icon: "BarChart3",
                headline: "Performance & Standards",
                content: "Tuned transformations, partitioning, queries, and compute utilization for throughput and cost; contributed reusable standards for ingestion, validation, testing, deployment, and monitoring.",
                metric: "Standards"
            }
        ],
        links: {
            caseStudy: "/experience/lineysha"
        }
    }
];

const byId = Object.fromEntries(roleRecords.map((r) => [r.id, r]));

export const experiences = [
    byId["100mos"],
    byId.krowd,
    byId["unt-ai-first"],
    byId.lineysha,
];
