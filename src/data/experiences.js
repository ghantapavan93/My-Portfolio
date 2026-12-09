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
            { id: "opsConsole", title: "Ops Console" },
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
            opsConsole: {
                title: "Internal Operations Console",
                problem: "During peak summer season, the ops team needs real-time visibility into sync health, reconciliation outcomes, and error patterns across thousands of users and multiple wearable providers. Without a dedicated console, debugging sync issues meant SSH-ing into servers and grepping logs.",
                built: [
                    "Built a dedicated internal operations console that surfaces sync run history, reconciliation outcomes (success/mismatch/retry), and error state breakdowns",
                    "Designed provider-level health monitoring showing per-provider sync success rates, latency, and error patterns",
                    "Implemented quiet list monitoring for flagged users whose data needs manual review"
                ],
                how: [
                    "Used React for the console frontend with real-time polling for sync status updates",
                    "Built API endpoints that aggregate sync metrics across all providers and surface reconciliation details",
                    "Designed the console for 'calm summer ops' — the team should be able to monitor the entire platform with minimal stress during peak season"
                ],
                bullets: [
                    {
                        id: "ops-01",
                        label: "Calm Summer Ops Console",
                        receipts: {
                            metric: "Full Visibility",
                            layerTags: ["Ops", "Internal"],
                            proofs: ["Built an internal ops console that gives the team full visibility into sync runs, reconciliation outcomes, and error states — replacing manual log-grepping with a real-time dashboard", "Designed for 'calm summer ops' so the team can monitor thousands of users across multiple wearable providers with minimal stress during peak season"],
                            tech: ["React", "FastAPI", "PostgreSQL"],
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
            { id: "publication", title: "Publication & Research" },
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
            publication: {
                title: "Published Research — Reference Architecture for Modular RAG",
                problem: "The AI engineering work we did at the Initiative was novel but undocumented. Without a published reference, other universities and teams would have to reinvent the same patterns. We needed to formalize our approach into a reusable reference architecture that others could adopt.",
                built: [
                    "Published 'Bridging Technology, Creativity, and Outreach: Responsible AI Education through the AI-First Discovery Initiative' in UNT Scholarly Repository (2025)",
                    "Documented a reusable reference architecture for modular RAG systems with evaluation, observability, and human-in-the-loop review",
                    "Formalized the patterns we developed — from intake to evaluation to deployment — into a reproducible blueprint"
                ],
                how: [
                    "Collaborated with faculty advisors to frame the engineering work as a scholarly contribution",
                    "Documented the full pipeline: modular RAG architecture, evaluation harness design, observability integration, and human-in-the-loop review patterns",
                    "Published in the UNT Scholarly Repository, making it citable by other researchers and practitioners",
                    "Designed the architecture to be modular and reusable — any team can adopt the patterns without needing our specific codebase"
                ],
                bullets: [
                    {
                        id: "pub-01",
                        label: "UNT Scholarly Repository Publication",
                        receipts: {
                            metric: "Published",
                            layerTags: ["Research", "Architecture"],
                            proofs: ["Published 'Bridging Technology, Creativity, and Outreach' in UNT Scholarly Repository (2025), documenting a reusable reference architecture for modular RAG systems with evaluation, observability, and human-in-the-loop review", "Formalized the Initiative's engineering patterns into a citable, reproducible blueprint that other universities and teams can adopt"],
                            tech: ["RAG Architecture", "Evaluation", "Observability"],
                            src: "/contributions/UNT Library Publication/Symposium photo.webp"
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
                        src: "/contributions/UNT Library Publication/Symposium photo.webp?v=1",
                        alt: "UNT Symposium — Research Presentation",
                        caption: "Presenting at the UNT Symposium, where the AI First Discovery Initiative research was showcased."
                    },
                    {
                        src: "/contributions/Research paper/SUDT.webp?v=1",
                        alt: "Research Paper — System Design",
                        caption: "A diagram from the research paper showing the system design of the modular RAG framework developed through the AI First Discovery Initiative."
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
        hookLine: "Built Java/Spring Boot backend services and batch, streaming, and event-driven data pipelines for client products; supported ~99% application availability.",
        proofMetrics: [
            { label: "Availability", value: "~99%", hint: "Application availability supported across client products." },
            { label: "Backend", value: "Spring Boot", hint: "Java/Spring Boot services, REST APIs, SQL-backed workflows." },
            { label: "Data", value: "Spark", hint: "Python, SQL and Spark on Databricks, Snowflake, Microsoft Fabric and BigQuery." }
        ],
        snapshotProof: [
            "~99% Application Availability",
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
                    "Supported ~99% application availability"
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
                content: "Built and maintained Java/Spring Boot backend services, REST APIs, SQL-backed workflows, and validation logic for client products, across requirements, testing, code review, CI/CD, deployment, and production troubleshooting; supported ~99% application availability.",
                metric: "~99%"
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
    },
    {
        id: "robocon",
        company: "SRM Robocon Team",
        role: "AI & Vision Systems Intern — SRM Robocon Robotics Team",
        domainTags: ["Robotics", "AI/ML", "Embedded", "IoT"],
        dateRange: "Jan 2021 – Feb 2023",
        location: "SRMIST, Kattankulathur, Chennai, India",
        teamContext: "Member of SRM Team Robocon — a multidisciplinary robotics team at SRM Institute of Science and Technology competing in ABU Robocon, Smart India Hackathon, Technoaxian, and university events. Built real-time AI, embedded, and IoT systems across 10+ robot projects.",
        hookLine: "Built real-time YOLOv4 vision pipelines, autonomous SLAM navigation, and IoT sensor systems for 10+ competition-grade robots — from maze-solving micro mice to underwater ROVs.",
        proofMetrics: [
            { label: "Robot Projects", value: "10+", hint: "Contributed to 10+ distinct robot builds across competitions and events." },
            { label: "Detection", value: "Real-time 30fps", hint: "YOLOv4 inference on edge hardware (Raspberry Pi, STM32) at 30fps." },
            { label: "Competitions", value: "ABU Robocon · SIH · Technoaxian", hint: "Competed in national and international robotics competitions." }
        ],
        snapshotProof: [
            "10+ Robot Projects Shipped",
            "Real-time 30fps Edge Inference",
            "SLAM-Based Autonomous Navigation",
            "98.5% UV-C Sanitization Efficiency (PYRO)",
            "ABU Robocon · Smart India Hackathon · Technoaxian",
            "Custom PCB Design & Fabrication",
            "Environmental Monitoring IoT Systems"
        ],
        heroMotif: {
            title: "SRM Robocon",
            subtitle: "Robotics & Edge AI"
        },
        theme: {
            accent: "#E25A1C",
            motif: "circuit",
            backgroundFx: "svg",
            iconSet: "line"
        },
        topStack: ["Python", "OpenCV", "YOLOv4", "ROS", "C++", "STM32"],
        groupedTechStack: {
            "Robotics & Control": ["ROS", "SLAM", "Path Planning", "PID Control", "Kinematics"],
            "AI & Vision": ["YOLOv4", "OpenCV", "TensorFlow", "Face Recognition", "Object Detection"],
            "Embedded": ["Raspberry Pi", "STM32", "Arduino Nano", "ESP8266", "Teensy"],
            "Sensors & IoT": ["Rplidar", "IMU", "BME680", "IR Sensor Arrays", "Pulse Oximeter"],
            "Hardware": ["Custom PCB Design", "3D Printing", "SolidWorks", "Motor Drivers"]
        },
        chapters: [
            { id: "overview", title: "Overview" },
            { id: "rosRover", title: "ROS Rover" },
            { id: "microMouse", title: "Micro Mouse" },
            { id: "cheepaRobot", title: "Cheepa Robot" },
            { id: "rov", title: "ROV — Smart India Hackathon" },
            { id: "teamProjects", title: "Team Project Portfolio" },
            { id: "visuals", title: "Visuals" }
        ],
        narrativeSections: {
            overview: {
                title: "A Robotics Lab That Ships Robots That Compete",
                paragraphs: [
                    "SRM Team Robocon wasn't an academic exercise — it was a high-pressure engineering team that built competition-grade robots under real deadlines, real weight budgets, and real referee scoring. Based at BEL 604 in SRMIST's Basic Engineering Lab, the team shipped autonomous systems for ABU Robocon (international), Smart India Hackathon (national), Technoaxian (World Robotics Championship), and university-level engineering events.",
                    "Over two years, I contributed to 10+ robot projects spanning autonomous navigation (SLAM), real-time computer vision (YOLOv4 on edge hardware), IoT environmental sensors, custom PCB design, and underwater ROVs. Every system had a hard constraint: no cloud, no high-end GPUs, and no second chances on the competition floor."
                ],
                ownership: [
                    "Built real-time YOLOv4 vision pipelines for Raspberry Pi and STM32 at 30fps",
                    "Developed SLAM-based autonomous navigation for indoor security robots",
                    "Designed IoT sensor systems for environmental monitoring",
                    "Contributed to custom PCB design and embedded firmware",
                    "Competed in ABU Robocon, Smart India Hackathon, and Technoaxian"
                ]
            },
            rosRover: {
                title: "ROS Rover — Autonomous Security & Surveillance Robot",
                problem: "Traditional security systems rely on fixed cameras with blind spots and manual monitoring. For the Technoaxian 2023 competition (World Robotics Championship), we needed an autonomous robot that could navigate multi-floor indoor environments, create real-time maps, detect humans and identify threats — all without cloud connectivity, running entirely on edge hardware.",
                built: [
                    "Developed an autonomous skid-drive robot using ROS (Robot Operating System) with Rplidar, IMU, and camera sensors for real-time indoor navigation",
                    "Implemented SLAM (Simultaneous Localization and Mapping) for autonomous map creation and navigation through dynamic, unknown environments",
                    "Built real-time digital twin simulation for testing navigation algorithms before deploying to physical hardware",
                    "Integrated machine learning models for human detection, face recognition, and hazard identification — all running on-device without cloud dependency",
                    "Added remote controllability for security teams to override autonomous behavior and manually direct the robot when needed"
                ],
                how: [
                    "Used ROS as the middleware layer, connecting sensor inputs (Rplidar for LIDAR, IMU for orientation, cameras for vision) to navigation and detection outputs through ROS topics and services",
                    "Implemented SLAM algorithms that build and update a map of the environment in real-time, enabling the rover to navigate floors it has never seen before",
                    "Ran YOLOv4 for human detection and threat classification on Raspberry Pi, optimized through model pruning and quantization to maintain 30fps inference",
                    "Built a digital twin in Gazebo simulator to test navigation paths, obstacle avoidance, and edge cases before burning competition time on physical hardware",
                    "Designed the control architecture for dual-mode operation: fully autonomous patrol and manual teleoperation, switchable in real-time"
                ],
                bullets: [
                    {
                        id: "rover-01",
                        label: "SLAM + Edge AI Security Robot",
                        receipts: {
                            metric: "Autonomous",
                            layerTags: ["Robotics", "AI"],
                            proofs: ["Built an autonomous SLAM-based security robot with Rplidar, IMU, and camera sensors for the Technoaxian 2023 (World Robotics Championship), navigating multi-floor indoor environments without cloud connectivity", "Integrated YOLOv4 human detection, face recognition, and hazard identification running entirely on edge hardware (Raspberry Pi) at 30fps with model pruning and quantization"],
                            tech: ["ROS", "SLAM", "YOLOv4", "Raspberry Pi", "Rplidar", "IMU"],
                            src: "/robocon/ros-rover.webp"
                        }
                    }
                ]
            },
            microMouse: {
                title: "Micro Mouse — Autonomous Maze Navigation",
                problem: "The Technoaxian micro-mouse competition required a robot small enough to fit in maze corridors, fast enough to solve the maze competitively, and smart enough to learn the optimal path — all on a tiny microcontroller with minimal sensor inputs and severe power constraints.",
                built: [
                    "Developed a compact, autonomous maze-solving robot with custom chassis design for stability in tight maze corridors",
                    "Implemented maze-solving algorithms (flood-fill) on a microcontroller, processing IR/ultrasonic sensor data to detect walls and calculate optimal paths",
                    "Designed the motor control system with precise speed adjustments for accurate turns and straight-line tracking in narrow corridors",
                    "Built manual override controls (buttons) for speed adjustment, system reset, and start/stop — essential for competition reliability"
                ],
                how: [
                    "Used infrared and ultrasonic sensors to detect walls and open corridors, feeding distance data to the microcontroller at high frequency",
                    "Implemented flood-fill algorithm for maze exploration: the robot first explores the entire maze, builds an internal map, then calculates and executes the shortest path",
                    "Tuned PID controllers for motor speed to achieve smooth turns and straight-line accuracy — critical when corridors are only slightly wider than the robot",
                    "Designed the power system to balance motor torque with battery life, ensuring the robot had enough energy to complete multiple maze runs per competition round"
                ],
                bullets: [
                    {
                        id: "mouse-01",
                        label: "Autonomous Maze-Solving Robot",
                        receipts: {
                            metric: "Competition-Grade",
                            layerTags: ["Embedded", "Algorithms"],
                            proofs: ["Built an autonomous maze-solving micro mouse with flood-fill algorithms, IR/ultrasonic sensing, and PID-tuned motor control for the Technoaxian 2023 competition", "Designed everything from chassis to firmware: custom PCB, sensor integration, motor drivers, and manual override buttons for competition reliability"],
                            tech: ["Microcontroller", "PID Control", "IR Sensors", "Custom PCB"],
                            src: "/robocon/micro-mouse.webp"
                        }
                    }
                ]
            },
            cheepaRobot: {
                title: "Cheepa Robot — Portable Air Quality Monitor",
                problem: "Air quality monitoring traditionally requires expensive, stationary equipment. For the Smart Agro Event organized by the IEI Department, we needed a device that was portable, low-cost, and capable of measuring multiple air quality parameters (VOCs, PM 2.5, CO, pressure, humidity) in real-time — with the added safety requirement of smoke detection and personal health monitoring via pulse oximetry.",
                built: [
                    "Designed a bird-inspired portable air quality measuring device using BME680 sensors for comprehensive environmental monitoring",
                    "Integrated multiple sensor types: VOC detection, PM 2.5 particulate measurement, CO monitoring, pressure sensing, humidity tracking, plus smoke detection sensors",
                    "Added a pulse oximeter for measuring carbon monoxide exposure levels — critical in agricultural and industrial settings where CO is a silent danger",
                    "Built an integrated airflow system that draws air samples into the sensors for accurate measurement, not just ambient diffusion",
                    "Designed real-time OLED display showing all measured parameters simultaneously for immediate on-site readings"
                ],
                how: [
                    "Used BME680 sensor for multi-parameter environmental sensing (VOCs, pressure, humidity, gas resistance) in a single compact package",
                    "Integrated separate PM 2.5 and smoke sensors for particulate matter and fire safety detection — these parameters require different sensing technologies",
                    "Built the airflow system using a small fan to actively draw air samples across the sensors, improving measurement accuracy over passive diffusion",
                    "Designed the enclosure to be lightweight and bird-inspired, making it portable enough for field use — farmers and inspectors can carry it through fields and facilities",
                    "Used OLED display with I2C communication for real-time data visualization, showing all sensor readings on a single compact screen"
                ],
                bullets: [
                    {
                        id: "cheepa-01",
                        label: "Multi-Sensor Air Quality IoT Device",
                        receipts: {
                            metric: "6 Parameters",
                            layerTags: ["IoT", "Sensors"],
                            proofs: ["Designed a portable, bird-inspired air quality monitor measuring VOCs, PM 2.5, CO, pressure, humidity, and smoke — with pulse oximeter for personal safety monitoring", "Built integrated airflow system and real-time OLED display for accurate field measurements, demonstrated at the Smart Agro Event (IEI Department)"],
                            tech: ["BME680", "PM 2.5 Sensor", "Pulse Oximeter", "OLED", "Arduino"],
                            src: "/robocon/cheepa-robot.webp"
                        }
                    }
                ]
            },
            rov: {
                title: "ROV — Underwater Inspection for Hydroelectric Projects",
                problem: "Hydroelectric project infrastructure requires regular submerged inspections — dam walls, turbine intakes, and sluice gates all need visual assessment. Sending human divers is dangerous, expensive, and causes operational disruptions. The Smart India Hackathon challenge asked us to propose a safer, more efficient solution for continuous underwater monitoring.",
                built: [
                    "Proposed and prototyped a Remotely Operated Vehicle (ROV) for submerged inspections of hydroelectric infrastructure, eliminating the need for dangerous human dive operations",
                    "Designed the ROV for early detection of structural issues, cracks, and biological fouling on dam surfaces and turbine intakes",
                    "Integrated real-time water quality sensors for environmental monitoring — collecting data on temperature, turbidity, pH, and dissolved oxygen alongside visual inspection",
                    "Built the control system for remote operation from a shore-based station, with live video feed and sensor data telemetry"
                ],
                how: [
                    "Designed the ROV chassis for underwater stability using buoyancy control and multi-thruster propulsion for precise positioning in currents",
                    "Integrated underwater cameras with LED illumination for visual inspection in low-visibility dam environments",
                    "Added environmental monitoring sensors (water quality, temperature, biodiversity indicators) that collect data passively during inspection runs",
                    "Built the telemetry system for real-time data transmission from the ROV to the shore-based operator station via tethered communication",
                    "Presented the solution at Smart India Hackathon, demonstrating how ROVs can prevent operational disruptions and support sustainable hydropower operations"
                ],
                bullets: [
                    {
                        id: "rov-01",
                        label: "Underwater ROV for Dam Inspection",
                        receipts: {
                            metric: "SIH Solution",
                            layerTags: ["Robotics", "IoT"],
                            proofs: ["Proposed and prototyped a Remotely Operated Vehicle for submerged hydroelectric infrastructure inspection at Smart India Hackathon — replacing dangerous human dive operations with autonomous underwater monitoring", "Integrated real-time water quality sensors and visual inspection cameras, enabling early detection of structural issues while collecting environmental data for sustainable operations"],
                            tech: ["ROV", "Underwater Cameras", "Sensors", "Telemetry"],
                            src: "/robocon/rov.png"
                        }
                    }
                ]
            },
            teamProjects: {
                title: "The Broader Team Portfolio — 10+ Robots Shipped",
                problem: "Beyond the four featured projects, SRM Team Robocon shipped a diverse portfolio of robots — each designed for a different competition or event, each solving a unique engineering challenge. The common thread: hard real-time constraints, edge computing, and zero tolerance for failure on the competition floor.",
                built: [
                    "EVA — Autonomous professor and visitor assistant with AI conversation, speech recognition, face detection, and path planning for campus navigation",
                    "PYRO — UV-C sanitization robot achieving 98.5% efficiency with omnidirectional mobility, designed for hospitals and labs during the COVID era",
                    "Spider Bot — Search and rescue robot mimicking spider agility for infrastructure inspection in hazardous environments where wheeled robots cannot operate",
                    "Elephant & Rabbit Robots — Precision ring-throwing and high-speed component handling robots for ABU Robocon's relay-style competition format",
                    "IDEX — 3D-printed welding helmet with HDR cameras, infrared imaging, and dot projectors for real-time parameter display during welding",
                    "Line Follower — Competition bot with 7-channel IR sensor array and Arduino Nano, achieving top-3 finish through advanced sensor integration",
                    "Pentagonal SCARA Plotter — Five-link robotic arm with Raspberry Pi Pico for precision drawing and educational applications"
                ]
            },
            visuals: {
                images: [
                    {
                        src: "/robocon/ros-rover.webp?v=1",
                        alt: "ROS Rover — Autonomous Security Robot (CAD Render)",
                        caption: "CAD render of the ROS Rover — an autonomous skid-drive security robot built for Technoaxian 2023 (World Robotics Championship). The four-wheel-drive chassis houses a Raspberry Pi (visible as the dark board), an Rplidar sensor (the cylindrical unit on top for SLAM mapping), and dual antennas for wireless communication. This robot navigates multi-floor indoor environments autonomously using SLAM, detects humans via YOLOv4, and identifies threats — all on edge hardware without cloud connectivity."
                    },
                    {
                        src: "/robocon/pcb-design.webp?v=1",
                        alt: "Custom PCB Design — Robocon Control Board",
                        caption: "Custom-designed PCB for the competition robots, shown in the EDA tool with full component placement. This board integrates motor drivers, voltage sensors, status LEDs, I2C port headers, CAN bus connectors, and a Teensy microcontroller — all on a single board. Custom PCB design was essential because off-the-shelf boards couldn't meet our size, weight, and pin-count requirements for competition robots."
                    },
                    {
                        src: "/robocon/micro-mouse.webp?v=1",
                        alt: "Micro Mouse — Autonomous Maze-Solving Robot",
                        caption: "The Micro Mouse robot for Technoaxian 2023 — a compact, autonomous maze navigator. The 3D-printed chassis houses a microcontroller, motor driver board, IR sensors for wall detection, and a LiPo battery. The wide-tread wheels provide grip for precise turns in tight maze corridors. This robot implements flood-fill algorithms to explore, map, and solve mazes autonomously."
                    },
                    {
                        src: "/robocon/cheepa-robot.webp?v=1",
                        alt: "Cheepa Robot — Portable Air Quality Monitor (CAD Render)",
                        caption: "CAD render of the bird-inspired Cheepa Robot — a portable air quality monitoring device developed for the Smart Agro Event. The compact enclosure houses BME680 sensors (VOCs, pressure, humidity), PM 2.5 particulate sensors, smoke detectors, a pulse oximeter, an integrated airflow system, and an OLED display. Designed to be field-portable for agricultural and industrial air quality assessment."
                    },
                    {
                        src: "/robocon/rov.png?v=1",
                        alt: "ROV — Underwater Inspection Vehicle (CAD Render)",
                        caption: "CAD render of the Remotely Operated Vehicle (ROV) proposed at Smart India Hackathon for hydroelectric infrastructure inspection. The multi-thruster design enables precise underwater positioning, while the modular frame accommodates cameras, LED arrays for illumination in murky dam water, and environmental sensors for water quality monitoring. This ROV replaces dangerous human dive operations with safer, more efficient autonomous inspection."
                    }
                ]
            }
        },
        keyDecisions: [
            { decision: "YOLOv4 over Higher-Accuracy Models", why: "Competition robots run on Raspberry Pi with hard real-time constraints. YOLOv4 hit 30fps on edge hardware; heavier models could not.", tradeoff: "Slight drop in mAP for very small objects, but reliable real-time detection on the competition floor." },
            { decision: "ROS over Custom Navigation Stack", why: "ROS provided a mature SLAM + navigation ecosystem (gmapping, move_base) that would take months to build from scratch, and the competition deadline was fixed.", tradeoff: "Larger footprint on the Pi, but dramatically faster development and access to the ROS package ecosystem." },
            { decision: "Custom PCB Design over Off-the-Shelf", why: "Competition weight and size budgets required consolidating motor drivers, sensors, and microcontrollers onto a single board.", tradeoff: "Weeks of PCB design and fabrication time, but lighter, more reliable, and competition-legal hardware." },
            { decision: "Active Airflow over Passive Diffusion (Cheepa)", why: "Passive sensor exposure gives slow, inaccurate readings in open-air agricultural fields with wind.", tradeoff: "Added fan and ducting complexity, but measurements became reliable enough for real agricultural decision-making." }
        ],
        bulletPoints: [
            {
                icon: "Bot",
                headline: "SLAM-Based Autonomous Navigation",
                content: "Developed the ROS Rover — an autonomous security robot with SLAM mapping, YOLOv4 human detection, and face recognition running on edge hardware for the Technoaxian 2023 (World Robotics Championship).",
                metric: "Real-time 30fps"
            },
            {
                icon: "Cpu",
                headline: "Edge AI & Embedded Systems",
                content: "Built real-time computer vision pipelines running YOLOv4 on Raspberry Pi and STM32 microcontrollers, optimized through model pruning and quantization to maintain 30fps inference under competition latency budgets.",
                metric: "Edge AI"
            },
            {
                icon: "Thermometer",
                headline: "IoT Environmental Monitoring",
                content: "Designed the Cheepa Robot — a bird-inspired portable air quality monitor measuring VOCs, PM 2.5, CO, pressure, humidity, and smoke with real-time OLED display and pulse oximetry for the Smart Agro Event.",
                metric: "6 Parameters"
            },
            {
                icon: "Anchor",
                headline: "Underwater ROV for Infrastructure Inspection",
                content: "Proposed and prototyped a Remotely Operated Vehicle at Smart India Hackathon for hydroelectric dam inspection — replacing dangerous human dive operations with autonomous underwater monitoring and environmental sensing.",
                metric: "SIH Solution"
            },
            {
                icon: "Users",
                headline: "10+ Competition-Grade Robots",
                content: "Contributed to 10+ robot projects across ABU Robocon, Smart India Hackathon, and Technoaxian — spanning SLAM navigation, maze-solving, UV-C sanitization, search-and-rescue, and precision robotic arms.",
                metric: "10+ Robots"
            }
        ],
        links: {
            caseStudy: "/experience/robocon",
            website: "https://www.srmteamrobocon.com/"
        }
    },
    {
        id: "client-ai",
        company: "Client project: AI app-blueprint platform",
        role: "ML/AI Engineer Intern",
        domainTags: ["AI/ML", "Machine Learning", "Product"],
        dateRange: "Jul 2020 – Jan 2021",
        location: "Remote",
        hookLine: "Built RAG-inspired flows that turned natural language into structured app blueprints.",
        proofMetrics: [
            { label: "Orchestration", value: "FastAPI", hint: "High-performance API layer." },
            { label: "Search", value: "FAISS", hint: "Vector similarity search." },
            { label: "ML Logic", value: "Semantic Parser", hint: "Intent-to-blueprint mapping." },
            { label: "Schema", value: "JSON-Schema", hint: "Blueprint validation." }
        ],
        heroMotif: {
            title: "AI App Blueprints",
            subtitle: "Blueprint workflows"
        },
        theme: {
            accent: "#000000",
            motif: "notebook",
            backgroundFx: "svg",
            iconSet: "duotone"
        },
        topStack: ["Python", "FastAPI", "FAISS", "Docker", "JSON-Schema", "Pydantic", "Semantic Search"],
        fullStackByLayer: {
            API: ["FastAPI", "RESTful Orchestration", "Python"],
            Data: ["FAISS Vector Store", "Structured Blueprint JSON"],
            ML: ["Semantic Parsing", "Intent Classification", "Blueprint Ranking", "Retrieval Workflows"],
            Infra: ["Docker", "AWS ECS", "GCP Cloud Run"],
            Observability: ["Versioned Rules", "Coherence Scoring", "JSON Validation"]
        },
        chapters: [
            { id: "overview", title: "Overview" },
            { id: "discovery", title: "Discovery" },
            { id: "systems", title: "Systems" },
            { id: "gen-ai", title: "ML Flow" },
            { id: "proof", title: "Proof" },
            { id: "visuals", title: "Visuals" }
        ],
        narrativeSections: {
            overview: {
                paragraphs: [
                    "The client was a platform for AI-assisted app building. On this project I worked on systems that helped close the gap between a user's natural language idea and a structured, buildable application blueprint.",
                    "This involved building a robust orchestration layer that could validate generated outputs, handle ambiguity, and map vague intents to specific software architectures."
                ],
                ownership: [
                    "Architected intent-to-blueprint orchestration using FastAPI",
                    "Implemented early RAG patterns with FAISS for intent mapping",
                    "Designed fallbacks for ambiguous user specifications",
                    "Collaborated with product teams to define the 'Spec-to-Code' bridge"
                ]
            },
            discovery: {
                title: "The Problem: The Intent-to-Architecture Gap",
                problem: "Translating a user's 'I want an Uber for cats' into a technical reality requires more than just code; it requires a structured blueprint of features, data schemas, and user flows. Manual specification gathering was slow and prone to human error. We needed a machine-learning-assisted system that could parse intent and propose a coherent software structure instantly.",
                built: [
                    "Developed semantic mapping systems that identified core 'entities' and 'features' from raw text inputs",
                    "Built a blueprint generator that produced valid JSON schemas describing intended app functionality",
                    "Created a 'Similar Blueprint' search tool to help users refine their ideas based on existing successful architectures"
                ],
                how: [
                    "Used FAISS (Facebook AI Similarity Search) to index thousands of existing feature descriptions, allowing us to find the closest technical matches for any given user request",
                    "Structured the data layer to treat 'Features' as reusable components that could be ranked, selected, and placed into a new blueprint",
                    "Implemented JSON-Schema as the source of truth, ensuring generated blueprints were always machine-readable and valid"
                ]
            },
            systems: {
                title: "System Architecture: Orchestration & Validation",
                built: [
                    "Designed a middleware layer that buffered generated blueprint responses, ensuring invalid structures did not ship to the frontend",
                    "Implemented versioned rule and template storage, allowing us to iterate on generation logic without breaking production flows",
                    "Created an internal dashboard to monitor blueprint performance and coherence scores across different user demographics"
                ],
                how: [
                    "Developed 'Validation Gates'—small, specialized scripts that checked the AI's output for specific structural requirements before proceeding",
                    "Leveraged FastAPI for its high concurrency and pydantic models, providing a second layer of type-safety for generated outputs",
                    "Tested semantic parsing, few-shot examples, and schema-first validation techniques to improve blueprint accuracy"
                ]
            },
            genAi: {
                title: "ML-Assisted Workflows: Retrieval & Blueprinting",
                built: [
                    "Built chained workflow steps where one structured output became validation context for the next",
                    "Optimized retrieval by injecting relevant blueprint snippets into the generation context dynamically",
                    "Refined blueprint templates to behave like a senior technical lead's checklist, improving architecture quality"
                ],
                how: [
                    "Implemented a retrieval-augmented approach: searching for relevant technical docs and injecting them into the workflow to ground generated responses",
                    "Balanced creative intent vs. technical constraints by enforcing deterministic anchor points within the workflow",
                    "Experimented with structured summarization patterns that converted technical requirements into buildable task lists"
                ]
            },
            proof: {
                title: "The Result: Faster Spec to Build",
                bullets: [
                    "Dramatically reduced the time required to move from 'Concept' to 'Technical Blueprint'",
                    "Isolated specific 'Intent Mismatches' through iterative coherence monitoring",
                    "Established foundational blueprinting patterns later used for the platform's assistant workflows"
                ]
            },
            visuals: {
                images: [
                    {
                        src: "/srm/client-ai/blueprint-flow.png",
                        alt: "Intent-to-Blueprint Flow Diagram",
                        caption: "A visualization of the orchestration layer: Natural language input → FAISS vector search → blueprint generation → JSON Schema validation → Structured API output."
                    },
                    {
                        src: "/srm/client-ai/schema-editor.png",
                        alt: "Blueprint Validation Interface",
                        caption: "The internal validation dashboard showing real-time coherence scoring of generated schemas against historical success patterns."
                    }
                ]
            }
        },
        interactiveBullets: [],
        keyDecisions: [
            { decision: "FAISS over Traditional Search", why: "Traditional keyword search failed to understand the 'vibe' of complex app requests; vector search captured semantic intent.", tradeoff: "Required maintaining an embedding pipeline and managing vector index updates." },
            { decision: "Stateless Workflow Chaining", why: "To keep the API resilient and horizontally scalable, we pushed state back to the client/database rather than holding generation context in memory.", tradeoff: "Slightly higher latency per request due to context re-injection." },
            { decision: "Schema-First Blueprinting", why: "Structured JSON and technical task lists needed predictable validation before they could be trusted by downstream product flows.", tradeoff: "Required tighter templates and validation gates, but improved reliability." }
        ],
        links: {
            caseStudy: "/experience/srm"
        }
    },
    {
        id: "client-web",
        company: "Client project: website-builder platform",
        role: "Full Stack Developer Intern",
        domainTags: ["Web Development", "Frontend", "SEO"],
        dateRange: "Jul 2019 – Jul 2020",
        location: "Remote",
        hookLine: "Built web development workflows mapping user intent to SEO-optimized page structures.",
        proofMetrics: [
            { label: "Focus", value: "Web UI", hint: "Responsive page layouts." },
            { label: "DB", value: "Firebase", hint: "Real-time sync for editors." },
            { label: "Stack", value: "HTML/CSS · JS", hint: "Frontend web development." },
            { label: "SEO", value: "Semantic", hint: "Search-friendly markup." }
        ],
        heroMotif: {
            title: "Web Layouts",
            subtitle: "Web development workflows"
        },
        theme: {
            accent: "#E97627",
            motif: "notebook",
            backgroundFx: "css",
            iconSet: "line"
        },
        topStack: ["HTML/CSS", "JavaScript", "Firebase", "REST APIs", "Responsive UI", "SEO"],
        fullStackByLayer: {
            Frontend: ["HTML/CSS", "JavaScript", "Responsive Layouts", "Semantic HTML"],
            API: ["REST API Integration", "Form Handling", "Client-Side Validation"],
            Data: ["Firebase Realtime DB", "NoSQL"],
            Web: ["SEO Metadata", "Accessibility Basics", "Reusable UI Sections"],
            Infra: ["GCP Deployment", "Static Hosting", "Environment Config"],
            Observability: ["Quality Gates", "Content Checks", "SEO Audit Logs"]
        },
        chapters: [
            { id: "overview", title: "Overview" },
            { id: "product", title: "Product" },
            { id: "systems", title: "Systems" },
            { id: "ai-flow", title: "AI-Flow" },
            { id: "impact", title: "Impact" },
            { id: "visuals", title: "Visuals" }
        ],
        narrativeSections: {
            overview: {
                paragraphs: [
                    "The client was an early website-builder company. Long before today's no-code tools became household names, we were experimenting with how user intent could become a fully structured, SEO-optimized web layout.",
                    "As a Full Stack Developer Intern, my role centered on the bridge between content strategy, frontend implementation, Firebase-backed editing, and render-ready HTML structures. I helped define mapping logic that ensured generated pages didn't just look good, but also followed strict semantic and SEO rules."
                ],
                ownership: [
                    "Built responsive web interfaces and REST-connected UI flows for real-time layout generation",
                    "Integrated Firebase for collaborative, real-time layout editing",
                    "Created reusable HTML/CSS section templates with semantic wrappers",
                    "Collaborated with designers to define layout constraints, spacing rules, and responsive behavior"
                ]
            },
            product: {
                title: "The Vision: Automated Marketing Layouts",
                problem: "Small businesses and marketing teams often struggle to move from a 'Content Doc' to a 'Landing Page'. The design-to-development cycle was too slow for rapid testing. We wanted to build a tool where a user could type their value proposition and get a structured, sectioned landing page proposal in seconds.",
                built: [
                    "Implemented layout-intent parsers that translated marketing goals (e.g., 'Lead Gen', 'Event Info') into specific section hierarchies",
                    "Built a real-time 'Editor Sync' layer using Firebase, allowing multiple users to tweak generated sections simultaneously",
                    "Created simple SEO automation rules that injected targeted keywords into generated page structures"
                ],
                how: [
                    "Mapped specific marketing 'Intents' to predefined component sets: Hero, Features, Testimonial, and CTA",
                    "Utilized Firebase's real-time listeners to ensure that whenever a generated section updated, all concurrent editors saw the change instantly",
                    "Designed the frontend to treat generated layouts as proposals that could be manually refined by the user"
                ]
            },
            systems: {
                title: "System Design: Prototype to Persistence",
                built: [
                    "Architected backend-facing web flows to manage user sessions and structured layout requests",
                    "Established a structured NoSQL schema in Firebase to store versioned 'User Projects'",
                    "Implemented quality gates that stripped out non-semantic or broken HTML tags from generated layouts"
                ],
                how: [
                    "Developed a validation cleaner to handle common formatting quirks in generated HTML",
                    "Built the backend as a stateless API, passing context through the request payload to maintain simplicity",
                    "Built a clean, documented interface for frontend components to request, edit, and persist page structures"
                ]
            },
            aiFlow: {
                title: "Web Workflows: Intent Mapping",
                built: [
                    "Defined content-mapping patterns to distinguish section titles, section copy, CTAs, and metadata",
                    "Applied semantic parsing techniques to extract keywords, imagery themes, and page intent from user input",
                    "Contributed to a style system that allowed users to select tone, structure, and visual direction for website generation"
                ],
                how: [
                    "Crafted web-content rules that enforced hierarchy, readability, and clean section structure",
                    "Used early NLP libraries to stem and tokenize user inputs for better keyword enrichment",
                    "Balanced creative copy needs with technical accuracy, semantic markup, and SEO structure"
                ]
            },
            impact: {
                title: "The Result: SEO-First Generation",
                bullets: [
                    "Proved that structured web schemas could reach 80%+ structural accuracy in early testing",
                    "Significantly lowered the technical barrier for non-designers to prototype landing pages",
                    "Laid the groundwork for semantic-first web generation, prioritizing SEO over purely aesthetic placeholders"
                ]
            },
            visuals: {
                images: [
                    {
                        src: "/srm/client-web/layout-gen.png",
                        alt: "Web Layout Generation Engine",
                        caption: "A screenshot of the early prototype: A single sentence input generating a structured five-section landing page blueprint."
                    }
                ]
            }
        },
        interactiveBullets: [],
        keyDecisions: [
            { decision: "Firebase for State Management", why: "Wanted immediate, collaborative feedback while page sections changed in real time; traditional polling was too slow.", tradeoff: "Limited query capabilities compared to SQL, but perfect for document-based project storage." },
            { decision: "Semantic HTML over Div-Soup", why: "Ensured generated pages were SEO-ready by default, providing more value than simple visual builders.", tradeoff: "Required stricter layout templates and validation rules to enforce specific tag structures." },
            { decision: "Firebase for Fast Iteration", why: "Realtime database listeners made collaborative editing simple and kept prototype velocity high.", tradeoff: "Less relational query power than SQL, but faster for document-style layout editing." }
        ],
        links: {
            caseStudy: "/experience/srm"
        }
    }
];

const byId = Object.fromEntries(roleRecords.map((r) => [r.id, r]));

// ─────────────────────────────────────────────────────────────────────────────
// SRM Institute of Science and Technology, Jul 2019 – Feb 2023.
// Industry client projects taken on through the institute, alongside SRM Team
// Robocon (the institute's robotics team). Client names are not shown.
// Shown as ONE role with engagements, not separate jobs.
// ─────────────────────────────────────────────────────────────────────────────
const SRM_ENGAGEMENTS = [
    { id: "robocon", client: "SRM Team Robocon", focus: "Real-time vision & autonomy", kind: "Institute robotics team", icon: "Zap", metric: "10+ robots" },
    { id: "client-ai", client: "Client project: AI app blueprints", focus: "Natural language → app blueprints", kind: "Client project", icon: "Layers", metric: "RAG + FAISS" },
    { id: "client-web", client: "Client project: website builder", focus: "Full-stack web platform", kind: "Client project", icon: "ShieldCheck", metric: "Firebase · SEO" },
];

const DEEP_DIVE_CHAPTER = { robocon: "rosRover", "client-ai": "discovery", "client-web": "product" };

function srmTenure() {
    const engagements = SRM_ENGAGEMENTS.map((e) => ({
        ...e,
        dateRange: byId[e.id].dateRange,
        outcome: byId[e.id].hookLine,
    }));

    const narrativeSections = {
        overview: {
            title: "One Institution, Three Engagements",
            paragraphs: [
                "From 2019 to 2023 I worked through SRM Institute of Science and Technology on industry client projects the institute took on (a website-builder platform, then an AI app-blueprint platform) while building with SRM Team Robocon, the institute's competition robotics team.",
                "The common thread: take a fuzzy real-world problem and ship something that runs under hard constraints: low-power edge hardware, real-time competition deadlines, and ambiguous user intent.",
            ],
            ownership: engagements.map((e) => `${e.client} — ${e.outcome}`),
        },
        visuals: {
            images: SRM_ENGAGEMENTS.flatMap(({ id }) => byId[id].narrativeSections.visuals?.images || []),
        },
    };
    for (const e of engagements) {
        const src = byId[e.id].narrativeSections;
        const deep = src[DEEP_DIVE_CHAPTER[e.id]] || {};
        narrativeSections[`srm-${e.id}`] = {
            title: `${e.client} — ${e.focus}`,
            problem: src.overview.paragraphs[0],
            built: src.overview.ownership,
            how: deep.how,
        };
    }

    return {
        id: "srm",
        company: "SRM Institute of Science and Technology",
        shortName: "SRM IST",
        role: "AI & Software Engineer — Industry Client Projects & Robotics",
        domainTags: [...new Set(SRM_ENGAGEMENTS.flatMap(({ id }) => byId[id].domainTags))],
        dateRange: "Jul 2019 – Feb 2023",
        location: "Chennai, India",
        teamContext:
            "Industry client projects taken on through SRM IST (a website-builder platform and an AI app-blueprint platform), alongside SRM Team Robocon, the institute's competition robotics team.",
        hookLine:
            "Shipped ML and full-stack work on SRM's industry client projects while building real-time vision and autonomy for SRM Team Robocon.",
        proofMetrics: [
            { label: "Robot Builds", value: "10+", hint: "Competition-grade robots with SRM Team Robocon (ABU Robocon, SIH, Technoaxian)." },
            { label: "Edge Vision", value: "30fps", hint: "Real-time YOLOv4 on Raspberry Pi and STM32." },
            { label: "Client Projects", value: "2", hint: "An AI app-blueprint platform and a website-builder platform." },
        ],
        snapshotProof: [
            "10+ competition-grade robots shipped",
            "Real-time 30fps edge inference",
            "NL → app-blueprint orchestration (FastAPI + FAISS)",
            "Firebase-backed real-time web editing",
        ],
        overviewHeadline: ["One institution,", "three engagements."],
        heroMotif: { title: "Industry Client Projects", subtitle: "ML, full-stack & robotics through SRM IST" },
        theme: byId.robocon.theme,
        topStack: ["Python", "OpenCV", "YOLOv4", "FastAPI", "ROS", "Firebase"],
        groupedTechStack: byId.robocon.groupedTechStack,
        engagements,
        bulletPoints: engagements.map((e) => ({
            icon: e.icon,
            headline: e.client,
            metric: e.metric,
            content: `${e.kind} · ${e.dateRange}. ${e.outcome}`,
        })),
        chapters: [
            { id: "overview", title: "Overview" },
            ...engagements.map((e) => ({ id: `srm-${e.id}`, title: e.client })),
            { id: "visuals", title: "Visuals" },
        ],
        narrativeSections,
        keyDecisions: [
            ...byId.robocon.keyDecisions.slice(0, 2),
            ...byId["client-ai"].keyDecisions.slice(0, 1),
            ...byId["client-web"].keyDecisions.slice(0, 1),
        ],
        links: { caseStudy: "/experience/srm", website: byId.robocon.links?.website },
    };
}

export const experiences = [
    byId["100mos"],
    byId.krowd,
    byId["unt-ai-first"],
    byId.lineysha,
    srmTenure(),
];
