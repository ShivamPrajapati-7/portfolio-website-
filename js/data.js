/**
 * Portfolio Data Configuration
 * B.Tech in Computer Science & Engineering
 * Easily customizable for any engineering undergraduate
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Aarav V. Sharma",
    preferredName: "Aarav",
    initials: "AS",
    tagline: "Bridging Algorithmic Rigor & Production Engineering",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Indian Institute of Technology / Premier Engineering University",
    department: "Department of Computer Science & Engineering",
    classOf: "Class of 2026",
    cgpa: "9.38 / 10.0",
    rank: "Top 3% of Department",
    status: "Seeking SDE / Systems Engineering Roles (Summer '26 & New Grad '27)",
    location: "Bengaluru / New Delhi, India (Open to Remote & Global Relocation)",
    email: "aarav.sharma.cse@alumni.edu",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    leetcode: "https://leetcode.com",
    twitter: "https://twitter.com",
    resumeLink: "#resume-modal",
    bio: [
      "I am a final-year B.Tech Computer Science student obsessed with high-throughput distributed systems, systems architecture, and algorithmic efficiency.",
      "My engineering philosophy combines classical foundational computer science—rigorous complexity analysis, memory safety, and networking primitives—with pragmatic, cloud-native software craft.",
      "Over the past three years, I have built fault-tolerant distributed consensus protocols, engineered low-latency data pipelines processing millions of daily records, and actively contributed to core open-source toolchains."
    ],
    philosophies: [
      {
        title: "First-Principles Thinking",
        description: "Understanding operating system primitives, cache hierarchies, and network buffers before throwing frameworks at latency bottlenecks."
      },
      {
        title: "Deterministic Reliability",
        description: "Treating distributed network failures as the default state; crafting idempotent, observable, and resilient software."
      },
      {
        title: "Academic Craftsmanship",
        description: "Bridging peer-reviewed theoretical computer science with verifiable production code."
      }
    ]
  },

  stats: [
    { label: "Cumulative CGPA", value: "9.38", sub: "Scale of 10.0" },
    { label: "DSA & CP Solved", value: "650+", sub: "LeetCode & Codeforces" },
    { label: "Production Projects", value: "8+", sub: "Distributed & Full-Stack" },
    { label: "National Hackathons", value: "2x", sub: "1st Place Winner" }
  ],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      specialization: "Computer Science and Engineering",
      institution: "Premier National Institute of Technology / IIT",
      duration: "2023 — 2027 (Expected May 2027)",
      grade: "CGPA: 9.38 / 10.0",
      distinction: "Dean's Academic Merit List (Consecutive 5 Semesters)",
      coursework: [
        "Data Structures & Algorithms",
        "Operating Systems & Kernel Primitives",
        "Database Management Systems (DBMS)",
        "Computer Networks & Protocols",
        "Distributed Systems & Cloud Architecture",
        "Compiler Design & Automata",
        "Object-Oriented System Design (LLD/HLD)",
        "Applied Cryptography & Security"
      ],
      highlights: [
        "Conducted directed research on Raft consensus optimization under high network jitter.",
        "Head of Technical Affairs, Computer Science Student Society (ACM Student Chapter).",
        "Mentored 120+ junior engineering students in C++ and Algorithm Design."
      ]
    },
    {
      degree: "All India Senior School Certificate Examination (CBSE XII)",
      specialization: "Science (Physics, Chemistry, Mathematics, Computer Science)",
      institution: "Delhi Public School, R.K. Puram",
      duration: "2021 — 2023",
      grade: "Score: 97.4%",
      distinction: "Merit Certificate in Mathematics & Computer Science",
      coursework: [
        "Advanced Calculus & Linear Algebra",
        "Object Oriented Programming in Python",
        "Electromagnetism & Quantum Mechanics"
      ],
      highlights: [
        "School Olympiad Topper in National Cyber Olympiad (NCO).",
        "President of the High School Robotics & Computer Science Club."
      ]
    }
  ],

  skills: {
    languages: [
      { name: "C++ (17/20)", level: "Advanced", detail: "STL, Memory Management, Concurrency, gRPC" },
      { name: "Python", level: "Advanced", detail: "FastAPI, NumPy, AsyncIO, PyTorch" },
      { name: "Java", level: "Proficient", detail: "JVM Internals, Spring Boot, Multithreading" },
      { name: "TypeScript / JS", level: "Advanced", detail: "Next.js, Node.js, WebSockets, React" },
      { name: "Go (Golang)", level: "Intermediate", detail: "Goroutines, Channels, Microservices" },
      { name: "SQL", level: "Advanced", detail: "PostgreSQL, Index Tuning, Query Plans" },
      { name: "Bash / Shell", level: "Proficient", detail: "POSIX scripting, Automation, Linux administration" }
    ],
    systemsAndCloud: [
      { name: "Docker & Containerization", level: "Advanced" },
      { name: "Kubernetes (K8s)", level: "Intermediate" },
      { name: "Amazon Web Services (AWS)", level: "Proficient", detail: "EC2, S3, RDS, Lambda, CloudWatch" },
      { name: "PostgreSQL & SQLite", level: "Advanced" },
      { name: "Redis", level: "Advanced", detail: "Caching, Pub/Sub, Rate Limiting" },
      { name: "Apache Kafka", level: "Proficient", detail: "Event Streaming, Partitioning" },
      { name: "Nginx & Reverse Proxies", level: "Proficient" }
    ],
    csFundamentals: [
      { name: "Data Structures & Algorithms", level: "Advanced", detail: "Trees, Graphs, DP, Tries, Disjoint Sets" },
      { name: "System Design (HLD & LLD)", level: "Proficient", detail: "Scalability, CAP Theorem, ACID, Sharding" },
      { name: "POSIX Operating Systems", level: "Advanced", detail: "Process Scheduling, IPC, Virtual Memory" },
      { name: "Computer Networking", level: "Proficient", detail: "TCP/IP, HTTP/3, QUIC, DNS, Socket Programming" },
      { name: "Object-Oriented Design", level: "Advanced", detail: "SOLID Principles, Design Patterns" }
    ],
    tools: [
      { name: "Git & GitHub", level: "Advanced" },
      { name: "Linux / GNU Coreutils", level: "Advanced" },
      { name: "GDB & Valgrind", level: "Proficient" },
      { name: "Postman & Swagger", level: "Advanced" },
      { name: "CI/CD (GitHub Actions)", level: "Proficient" },
      { name: "Prometheus & Grafana", level: "Intermediate" }
    ]
  },

  projects: [
    {
      id: "raft-kv-store",
      title: "Distributed Key-Value Engine with Raft Consensus",
      subtitle: "High-performance distributed fault-tolerant storage system",
      category: "Systems & Cloud",
      image: "assets/project-distributed.svg",
      featured: true,
      technologies: ["C++20", "gRPC", "Protobuf", "Raft", "Docker", "CMake"],
      metrics: "Sub-2ms write latency • 99.99% availability under split-brain tests",
      summary: "Architected and implemented a distributed, replicated key-value storage engine in modern C++20 utilizing the Raft consensus algorithm. Built from scratch to handle network partitions, leader elections, log compaction, and dynamic cluster membership changes without single points of failure.",
      challenges: [
        "Eliminated race conditions during leader step-down scenarios using lock-free message queues.",
        "Implemented logarithmic log compaction with snapshotting to keep memory footprints constant under continuous load.",
        "Subjected the consensus state machine to Jepsen-style automated network chaos partitioning."
      ],
      github: "https://github.com",
      demo: "#"
    },
    {
      id: "medpulse-telemetry",
      title: "MedPulse: Real-Time ICU Telemetry Pipeline",
      subtitle: "Event-driven medical telemetry streaming & anomaly detector",
      category: "Full-Stack",
      image: "assets/project-medpulse.svg",
      featured: true,
      technologies: ["TypeScript", "Next.js", "Go", "Apache Kafka", "PostgreSQL", "Redis", "WebSockets"],
      metrics: "15,000+ msgs/sec ingestion • 12ms WebSocket broadcast latency",
      summary: "Designed an enterprise-grade hospital telemetry platform that streams patient biometric feeds (ECG, SpO2, arterial pressure) via distributed Kafka topics and calculates rolling window anomaly detections.",
      challenges: [
        "Engineered an efficient Go ingestion broker capable of buffering high-frequency sensor spikes.",
        "Built a responsive React/HTML5 Canvas charting dashboard rendering 60 FPS multi-lead ECG graphs.",
        "Implemented JWT-based role-based access control (RBAC) adhering to HIPAA data privacy principles."
      ],
      github: "https://github.com",
      demo: "#"
    },
    {
      id: "algovisual-engine",
      title: "AlgoVisual: High-Fidelity Graph & Sorting Engine",
      subtitle: "Interactive pedagogical engine for algorithmic complexity",
      category: "Full-Stack",
      image: "assets/project-algovisual.svg",
      featured: true,
      technologies: ["React", "TypeScript", "HTML5 Canvas", "Web Workers", "WebAssembly", "Tailwind CSS"],
      metrics: "40,000+ student visits • 18+ algorithms visualised in real-time",
      summary: "A pedagogical web platform that visualizes complex graph traversals (Dijkstra, A*, Tarjan's SCC, Bellman-Ford) and comparison/non-comparison sorting algorithms step-by-step with synchronized pseudo-code execution.",
      challenges: [
        "Offloaded algorithm execution to Web Workers to ensure 60 FPS UI responsiveness without freezing the main thread.",
        "Built an interactive step-by-step debugger with breakpoint and backward replay capabilities.",
        "Designed accessible, high-contrast themes conforming to WCAG 2.1 AAA standards."
      ],
      github: "https://github.com",
      demo: "#"
    },
    {
      id: "neural-query-rag",
      title: "NeuralQuery: Hybrid Dense-Sparse Document RAG",
      subtitle: "Production Retrieval-Augmented Generation for engineering docs",
      category: "AI & Systems",
      image: "assets/project-neuralquery.svg",
      featured: false,
      technologies: ["Python", "FastAPI", "FAISS", "LangChain", "PyTorch", "Docker"],
      metrics: "0.94 MRR (Mean Reciprocal Rank) • 3x faster than baseline vector search",
      summary: "Engineered a hybrid retrieval system coupling dense semantic embeddings with sparse BM25 lexical ranking for technical RFC and documentation queries, providing verifiable citation generation with low hallucinations.",
      challenges: [
        "Tuned reciprocal rank fusion (RRF) algorithms to balance exact keyword matching with semantic intent.",
        "Implemented asynchronous streaming endpoints with Server-Sent Events (SSE) for sub-second first-token latency.",
        "Containerized the embedding worker pool with CUDA GPU fallback for automated CI deployments."
      ],
      github: "https://github.com",
      demo: "#"
    }
  ],

  experience: [
    {
      role: "Software Engineering Intern (Distributed Platforms)",
      organization: "CloudScale Technologies Pvt. Ltd.",
      period: "May 2025 — July 2025 (Summer Internship)",
      location: "Bengaluru, India (Hybrid)",
      type: "Internship",
      description: [
        "Spearheaded the redesign of the internal microservices rate-limiter using Redis token-bucket algorithms, decreasing p99 latency by 34% across 12M daily API requests.",
        "Constructed automated CI/CD pipelines in GitHub Actions and wrote comprehensive integration tests boosting code coverage from 68% to 91%.",
        "Authored RFC and engineering specifications for telemetry migration from monolithic logs to OpenTelemetry and Jaeger distributed tracing."
      ],
      tech: ["Go", "Redis", "Docker", "OpenTelemetry", "GitHub Actions", "PostgreSQL"]
    },
    {
      role: "Undergraduate Research Assistant",
      organization: "High Performance Computing & Distributed Systems Lab",
      period: "Aug 2024 — Present",
      location: "Academic Campus",
      type: "Research",
      description: [
        "Investigating cache coherence protocols and memory bandwidth contention on multi-core NUMA architectures under Prof. K. Ramanathan.",
        "Authored benchmarking harness in C++ comparing synchronization primitives (Spinlocks, Futexes, and Read-Copy-Update).",
        "Co-authoring a technical workshop paper targeting an IEEE/ACM undergraduate research symposium."
      ],
      tech: ["C++20", "POSIX Threads", "Linux Perf", "Valgrind", "Numactl"]
    },
    {
      role: "President & Technical Lead",
      organization: "ACM Student Chapter & Developers Club",
      period: "June 2024 — Present",
      location: "University Campus",
      type: "Leadership",
      description: [
        "Directing a core committee of 28 engineering student developers organizing annual flagship hackathons with 1,200+ nationwide participants.",
        "Curated and delivered 14 hands-on workshops on Git workflows, Data Structures, Linux shell mastery, and Docker fundamentals."
      ],
      tech: ["Leadership", "Curriculum Design", "Mentorship", "Public Speaking"]
    }
  ],

  achievements: [
    {
      title: "1st Place Winner — Smart India Hackathon (SIH)",
      organization: "Ministry of Education & Innovation Cell, Govt. of India",
      year: "2024",
      description: "Built an autonomous offline-first emergency relief logistics coordinator across 36 hours of non-stop development."
    },
    {
      title: "Knight on LeetCode (Top 2.5% Worldwide)",
      organization: "LeetCode Competitive Platform",
      year: "2024 — Present",
      description: "Max Contest Rating: 2,054. Solved over 650+ verified problems across Dynamic Programming, Graphs, and Data Structures."
    },
    {
      title: "Dean's List for Academic Distinction",
      organization: "Institute Academic Council",
      year: "2023, 2024, 2025",
      description: "Awarded to the top 5 percentile students for sustained semester CGPA exceeding 9.20."
    },
    {
      title: "AWS Certified Cloud Practitioner",
      organization: "Amazon Web Services (AWS)",
      year: "2024",
      description: "Validation ID: AWS-CCP-78291823. Core architectural competencies in cloud infrastructure, security, and scalability."
    }
  ],

  terminalCommands: {
    help: "Available commands:\n  • about        - Read my academic background & mission\n  • edu          - View degrees, CGPA & coursework\n  • skills       - List languages, systems & CS core\n  • projects     - Inspect featured engineering systems\n  • exp          - Browse internships and research labs\n  • stats        - View metrics, LeetCode & ratings\n  • contact      - Get email, LinkedIn & socials\n  • resume       - Trigger CV download preview\n  • clear        - Clear the terminal screen\n  • sudo hire    - Unlock recruiter fast-track message",
    about: "Aarav V. Sharma | B.Tech CSE Class of 2026\nFocus: Distributed Systems, Low-Latency Networking, Full-Stack Architecture.\nCore philosophy: Rigorous theory meets robust production code.",
    edu: "Degrees:\n[1] B.Tech in Computer Science & Engineering (2023-2027) | CGPA: 9.38/10.0\n    Dean's Merit List | Top 3% | IIT/NIT System\n    Coursework: DSA, OS, DBMS, Networks, Compilers, Distributed Systems\n[2] High School (CBSE XII) | 97.4% Merit in Math & CS",
    skills: "Technical Arsenal:\n• Languages: C++20, Python, Go, Java, TypeScript/JavaScript, SQL, Bash\n• Systems & Cloud: Docker, Kubernetes, AWS, Redis, Kafka, PostgreSQL\n• CS Foundations: Advanced DSA, System Design (HLD/LLD), Linux Internals",
    projects: "Featured Engineering Builds:\n[1] Raft Consensus KV Engine (C++20, gRPC, Docker) - Sub-2ms commit\n[2] MedPulse Telemetry (Next.js, Go, Kafka, WebSockets) - 15k msgs/sec\n[3] AlgoVisual Engine (React, Web Workers, WASM) - 40k+ users\n[4] NeuralQuery Hybrid RAG (Python, FastAPI, FAISS, PyTorch)",
    exp: "Experience Highlights:\n• SDE Intern @ CloudScale Tech (Redis token-bucket limiter, -34% latency)\n• Research Assistant @ HPC & Distributed Systems Lab (C++ NUMA profiling)\n• ACM Student Chapter President (Mentored 120+ engineers)",
    stats: "Key Numbers:\n• CGPA: 9.38 / 10.0\n• LeetCode Rating: 2,054 (Knight, Top 2.5%)\n• Solved Problems: 650+\n• Hackathons Won: 2x National 1st Place",
    contact: "Direct Contact:\n• Email: aarav.sharma.cse@alumni.edu\n• LinkedIn: linkedin.com/in/aarav-sharma\n• GitHub: github.com/aarav-sharma-dev\n• Open for: Summer 2026 Internships & New Grad 2027 Roles",
    "sudo hire": "ACCESS GRANTED [Candidate Verification Passed] 🚀\nThank you for reaching out! I am actively interviewing for SDE & Systems roles.\nPlease drop an email directly to aarav.sharma.cse@alumni.edu or use the contact form below.",
    clear: "CLEAR"
  }
};
