# Midnight Sentinel

### Defensive Cybersecurity | Blue Team Operations | SOC Analysis

A personal portfolio by Shreyash Bandekar showcasing cybersecurity projects, technical skills, hands-on learning, and a journey towards a career in Security Operations.

- **Live portfolio:** [Visit Midnight Sentinel](https://midnight-sentinel.shreyash-bandekar2015.workers.dev)
- **GitHub repository:** [shreyashbandekar/midnight-sentinel](https://github.com/shreyashbandekar/midnight-sentinel)

## Contents

- [Project overview](#project-overview)
- [Portfolio highlights](#portfolio-highlights)
- [Featured cybersecurity projects](#featured-cybersecurity-projects)
- [Technology stack](#technology-stack)
- [Local installation and setup](#local-installation-and-setup)
- [Development commands](#development-commands)
- [Production build](#production-build)
- [Production deployment](#production-deployment)
- [Project structure](#project-structure)
- [Author and contact](#author-and-contact)

## Project overview

Midnight Sentinel is the personal cybersecurity portfolio of **Shreyash Bandekar**, a Computer Science and Engineering graduate focused on defensive cybersecurity, Blue Team operations, and SOC analysis.

The site introduces the author and presents a curated view of security skills, projects, experience and job simulations, certifications, practical learning, and professional contact links. It is a portfolio website—not a SOC platform, SIEM, or threat-detection service.

## Portfolio highlights

- **Professional profile:** Introduction, current focus, education, and background.
- **Technical skills:** Defensive security, security operations, SIEM and monitoring, tools, frameworks, and programming technologies.
- **Featured projects:** Filterable project cards with status labels and detail views.
- **Experience and simulations:** Internship experience and virtual job simulations.
- **Certifications and practical learning:** Completed training, current preparation, and hands-on learning entries.
- **Resume:** In-page preview, print action, and client-side PDF generation based on portfolio data.
- **Contact:** Email, GitHub, and LinkedIn links, plus copy controls for contact details.
- **Responsive interface:** Section navigation, scroll progress, keyboard focus styling, and reduced-motion support.

## Featured cybersecurity projects

These are projects listed in the portfolio data; they are separate from the Midnight Sentinel website. Status labels below reflect the current entries in `src/data/portfolio.ts`.

### SOC Analyst Assistant — Work in Progress

An AI-assisted SOC project described as covering alert ingestion, IOC extraction and enrichment, MITRE ATT&CK mapping, alert correlation, Sigma rule drafting, case management, and reporting.

- **Stack listed:** React, TypeScript, Node.js, Express, PostgreSQL, Prisma, Docker
- **Repository:** [soc-analyst-assistant](https://github.com/shreyashbandekar/soc-analyst-assistant)

### SentinelTrace — Completed

A Windows endpoint auditing utility for collecting baselines, comparing snapshots, identifying configuration changes, checking SHA-256 integrity, and producing JSON and human-readable reports.

- **Stack listed:** Python, Windows Security, Endpoint Auditing
- **Tests listed:** 50 passing
- **Repository:** [sentineltrace](https://github.com/shreyashbandekar/sentineltrace)

### Net-Scout — Completed

A Python network reconnaissance utility for host discovery and concurrent TCP scanning across IPv4 and IPv6, with configurable settings, input validation, and JSON reporting.

- **Stack listed:** Python, TCP/IP, Networking, Pytest
- **Tests listed:** 27 passing
- **Repository:** [Net-scout](https://github.com/shreyashbandekar/Net-scout)

### Python Firewall — Completed

A Windows Defender Firewall management utility with IP validation, rule management, firewall status checks, and CSV event logging.

- **Stack listed:** Python, Windows Defender Firewall, Administration
- **Repository:** [python-firewall](https://github.com/shreyashbandekar/python-firewall)

### PhishLens — Built

A Python project for phishing URL and email analysis, with a structured finding model to support review of suspicious messages.

- **Stack listed:** Python, Phishing Analysis
- **Repository:** No public repository URL is configured in the portfolio data.

### Wi-Fi Profile Auditor — Completed

A Windows utility for listing saved Wi-Fi profiles and reviewing authentication and cipher settings, with explicit confirmation before displaying stored credentials.

- **Stack listed:** Python, Windows, Network Security
- **Repository:** [Wi-Fi-Profile-Auditor](https://github.com/shreyashbandekar/Wi-Fi-Profile-Auditor)

## Technology stack

| Area | Technologies |
| --- | --- |
| UI | React 19, TypeScript |
| Build and development server | Vite 8, `@vitejs/plugin-react` |
| Styling | Tailwind CSS 4, `@tailwindcss/vite`, custom CSS |
| Icons | Lucide React |
| Resume PDF | Generated in the browser from portfolio data; no PDF package dependency |

These are the technologies declared in `package.json` and used by the application.

## Local installation and setup

### Prerequisites

- Node.js 20.19 or newer, or 22.12 or newer, for the Vite 8 toolchain.
- npm, included with Node.js.
- Git to clone the repository.

### Install and run

From PowerShell:

```powershell
git clone https://github.com/shreyashbandekar/midnight-sentinel.git
Set-Location midnight-sentinel
npm install
npm run dev
```

Open <http://localhost:3000/>. The development script binds to `0.0.0.0`, so the server can also be reachable from other devices on the local network.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000. |
| `npm run lint` | Run `tsc --noEmit` for TypeScript type checking; this script does not run ESLint. |
| `npm run build` | Build the production assets into `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run clean` | Remove `dist/` and a root-level `server.js`, if present. |

For local development only, set `DISABLE_HMR=true` in the shell to disable Vite hot module replacement and file watching. It is not required to build or run the portfolio.

## Production build

Run the type check and create a production build:

```powershell
npm run lint
npm run build
```

Vite writes the static assets to `dist/`. To test that build locally, run:

```powershell
npm run preview
```

## Production deployment

Midnight Sentinel is deployed using Cloudflare Workers with static assets. Vite builds the React application into `dist/`; Wrangler reads the Worker and asset settings in `wrangler.jsonc`. The GitHub repository is connected to Cloudflare Workers Builds, which handles the Git-based build and deployment workflow. Its dashboard-managed settings are not stored in this repository.

The checked-in configuration and package scripts provide these deployment details:

| Setting | Repository configuration |
| --- | --- |
| Worker name | `midnight-sentinel` |
| Static assets directory | `./dist` |
| SPA fallback | `single-page-application` |
| Build command | `npm run build` (declared in `package.json`) |
| Repository default branch | `main` (`origin/HEAD` points to `origin/main`) |

The deployment command and selected production branch are not recorded in the checked-in files; only the repository's default branch (`main`) is locally verifiable. `package.json` does not define a deploy script or declare Wrangler as a project dependency, so no deployment command is documented here.

## Project structure

```text
.
├── design/
│   ├── prompt.txt
│   └── Shreyash_Bandekar___Desktop_Portfolio.html
├── src/
│   ├── components/                 # Portfolio sections, navigation, and modals
│   ├── data/
│   │   └── portfolio.ts            # Profile, skills, projects, and experience data
│   ├── utils/
│   │   ├── generateResumePdf.ts    # Client-side resume PDF generation
│   │   └── magneticCta.ts          # CTA pointer interaction helper
│   ├── App.tsx                     # Application composition and state
│   ├── index.css                   # Global styling and interaction states
│   └── main.tsx                    # React entry point
├── .gitignore
├── index.html                      # Vite HTML entry point
├── package.json                    # Dependencies and npm scripts
├── tsconfig.json                   # TypeScript compiler options
├── vite.config.ts                  # Vite plugins and build/development configuration
└── wrangler.jsonc                  # Cloudflare Worker and static asset configuration
```

## Author and contact

**Shreyash Bandekar** — Defensive Cybersecurity · Blue Team Operations · SOC Analysis

- Email: [shreyash.bandekar2015@gmail.com](mailto:shreyash.bandekar2015@gmail.com)
- GitHub: [github.com/shreyashbandekar](https://github.com/shreyashbandekar)
- LinkedIn: [linkedin.com/in/shreyash-bandekar](https://www.linkedin.com/in/shreyash-bandekar)

_Investigate the signal. Protect what matters._
