# Classical Scholastic Portfolio — B.Tech in Computer Science & Engineering

An executive, Ivy-League and academic-inspired portfolio website specifically engineered for a **Bachelor of Technology (B.Tech)** student in Computer Science, Systems Engineering, or related technical disciplines.

Featuring a **timeless classic color palette**, a **deliberate multi-tier professional typographic hierarchy**, interactive terminal emulations, dynamic project specification modals, and dual themes (Classic Oxford Navy & Academic Ivory Parchment).

---

## 🎨 1. Classic Color Palette Architecture

The design rejects fleeting design trends in favor of prestigious, classical scholastic tones:

| Role | Color Name | Hex Code | Purpose |
| :--- | :--- | :--- | :--- |
| **Primary Base (Dark)** | **Oxford Deep Navy** | `#0A1128` | Background canvas for high focus and deep contrast |
| **Secondary Surface** | **Midnight Blue** | `#0F1C3F` | Cards, elevated surfaces, and navigation backdrop |
| **Regal Accent** | **Antique Tuscan Gold** | `#D4AF37` | Badges, academic crests, honors, and active states |
| **Technical Accent** | **Celestial Sky Blue** | `#38BDF8` | Links, code keys, latency metrics, and hover borders |
| **Status Accent** | **Emerald Verdigris** | `#10B981` | Real-time availability pulse, GPA highlights |
| **Base Canvas (Light)**| **Academic Ivory Parchment** | `#F9F8F5` | Warm, scholarly paper tone for the light theme |
| **Text Primary (Light)**| **Oxford Charcoal Slate** | `#0F172A` | High-legibility editorial text on light parchment |

> **Dual Theme Support**: Users can toggle effortlessly between **Classic Oxford Navy (Dark)** and **Academic Ivory Parchment (Light)** via the header toggle. The chosen preference persists in browser `localStorage`.

---

## ✒️ 2. Professional Multi-Font Typographic Hierarchy

A harmonious pairing of 5 industry-standard Google Fonts, each assigned a dedicated semantic and communicative role:

1. **`Cinzel` (Inscriptional Display Serif)**
   - *Role*: Academic seal, monogram brand (`AARAV SHARMA`), section kickers (`— CURRICULUM & ETHOS —`), and Latin mottos.
   - *Origin*: Inspired by 1st-century Roman inscriptional capitals; conveys gravitas, discipline, and classical tradition.

2. **`Cormorant Garamond` (Majestic Editorial Serif)**
   - *Role*: Hero headlines (`h1`), section titles (`h2`), and project headers.
   - *Character*: High stroke contrast, graceful serifs, reminiscent of prestigious university publications and Oxford academic press.

3. **`Lora` (Academic Prose Serif)**
   - *Role*: Quotations, philosophy reflections, and personal narrative text.
   - *Character*: Contemporary serif with roots in calligraphy, optimized for deep reading comfort.

4. **`Plus Jakarta Sans` (Primary UI & Executive Sans-Serif)**
   - *Role*: Body text, navigation links, buttons, coursework pills, and form inputs.
   - *Character*: Clean geometric modern proportions that guarantee impeccable legibility across high-density retina displays and mobile viewports.

5. **`JetBrains Mono` (Technical Monospace)**
   - *Role*: Code snippets, GPA metrics, terminal interface, technology tags, and JSON specifications.
   - *Character*: Engineered by developers for developers, with crisp 8x5 grid metrics and distinct glyph discrimination (e.g. `0`, `O`, `l`, `1`).

---

## 🚀 3. Key Sections & Interactive Features

- **Classical Monogram Crest**: Vector SVG crest featuring engineering calipers, classical book, circuit nodes, and Alpha monogram.
- **Hero Section**:
  - Academic candidate badges: `B.TECH CANDIDATE IN CSE` & `AVAILABLE FOR 2026/2027 ROLES`.
  - Typewriter animation cycling through candidate specializations.
  - Academic Stats row: `9.38 CGPA`, `650+ DSA Problems Solved`, `8+ Production Builds`, `2x National Hackathons Won`.
  - Interactive profile inspector card with clickable code tabs (`Profile.json`, `Coursework.h`, `Pillars.rs`).
- **About & Engineering Philosophy**:
  - Academic portrait card with vector avatar and department rank specs.
  - Three engineering pillars: *First-Principles Thinking*, *Deterministic Reliability*, and *Scholastic Craftsmanship*.
- **Education & Rigorous Coursework**:
  - Detailed timeline featuring B.Tech degree, Dean's Merit List distinctions, and 8 core computer science subject tags (DSA, OS, DBMS, Networks, Compilers, Distributed Systems).
  - High school distinctions (97.4%, Olympiad accolades).
- **Technical Skills Matrix**:
  - Category filters: *All*, *Programming Languages*, *Systems & Cloud*, *CS Fundamentals*, *DevOps & Tools*.
  - Skill cards with level tags and dual-gradient progress indicators.
- **Featured Engineering Projects**:
  - Custom SVG architectural mockups (Raft consensus cluster, MedPulse ICU streaming, AlgoVisual sorting engine, NeuralQuery hybrid RAG).
  - Filter by domain (*Systems & Cloud*, *Full-Stack*, *AI & Systems*).
  - **"Architecture Details" Modal**: Deep-dive popup illustrating architectural challenges, solutions, and benchmarks.
- **Work Experience & Research Labs**:
  - Software Engineering Intern (Distributed Platforms at CloudScale Tech).
  - Undergraduate Research Assistant (High Performance Computing Lab, NUMA architecture benchmarking).
  - ACM Student Chapter President & Developer Society Head.
- **Interactive UNIX Developer Terminal**:
  - Functional in-browser terminal emulator.
  - Supports commands: `help`, `about`, `edu`, `skills`, `projects`, `exp`, `stats`, `contact`, `clear`, and `sudo hire`.
  - Clickable quick-command pill buttons and command history (Up/Down arrow key support).
- **Curriculum Vitae / Resume Modal**:
  - Instant on-screen printable preview of standard engineering CV format.
- **Classical Stationery Contact Form**:
  - Form validation with customized toast feedback.
  - Direct links to university email, LinkedIn, GitHub, and LeetCode.

---

## 🛠️ 4. Quick Start & Local Preview

This project is built with **zero external dependencies or build tooling requirements**. It opens instantly in any modern web browser.

### Option A: Double-Click
Simply open `index.html` in Chrome, Firefox, Safari, or Microsoft Edge.

### Option B: Local HTTP Server (Python)
If Python is available on your machine:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

---

## ⚙️ 5. Customizing for Your Own Profile

All personal data, achievements, projects, and coursework are cleanly centralized in **`js/data.js`**:

1. **Name & Contact**:
   Edit `PORTFOLIO_DATA.profile.name`, `email`, `institution`, `cgpa`, and social links.
2. **Projects**:
   Add or update items under `PORTFOLIO_DATA.projects` with your own titles, GitHub links, and metrics.
3. **Coursework & Skills**:
   Modify the lists in `PORTFOLIO_DATA.education` and `PORTFOLIO_DATA.skills` to match your specific engineering university curriculum.
4. **Terminal Commands**:
   Personalize responses in `PORTFOLIO_DATA.terminalCommands`.

---

## 🌐 6. Deploying Online

### GitHub Pages (100% Free)
1. Initialize git in this directory:
   ```bash
   git init
   git add .
   git commit -m "Initial release of classic B.Tech portfolio"
   ```
2. Push to your GitHub repository and enable **Settings > Pages > Deploy from Branch (`main`)**.

### Vercel / Netlify
- Drag and drop this folder directly into the Netlify or Vercel dashboard for instant global CDN deployment.

---

*“Scientia et Labore — Through Knowledge and Effort”*
