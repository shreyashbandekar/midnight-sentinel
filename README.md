# Midnight Sentinel

**A cybersecurity portfolio for Shreyash Bandekar, focused on defensive security and security operations.**

The site brings together selected projects, technical skills, education, experience, certifications, and contact links in a responsive, dark-themed portfolio.

## Contents

- [Midnight Sentinel](#midnight-sentinel)
  - [Contents](#contents)
  - [Project overview](#project-overview)
  - [Key features](#key-features)
  - [Technology stack](#technology-stack)
  - [Project structure](#project-structure)
  - [Prerequisites](#prerequisites)
  - [Local setup](#local-setup)
  - [Development commands](#development-commands)
  - [Production build](#production-build)
  - [Deploy to Cloudflare Pages](#deploy-to-cloudflare-pages)
  - [Environment variables](#environment-variables)
  - [Author](#author)
  - [Before publishing](#before-publishing)

## Project overview

Midnight Sentinel is a client-side React portfolio for a Computer Science and Engineering graduate focused on defensive security and SOC operations. It presents practical defensive-security work alongside skills, education, internships and job simulations, certifications, and ways to get in touch.

The application is a Vite-powered single-page site. Portfolio content is maintained in `src/data/portfolio.ts`; the featured projects described there are separate projects, not services or backend integrations provided by this portfolio.

## Key features

- **Portfolio sections:** Home, About, Skills, Featured Projects, Experience, Certifications, and Contact.
- **Project browsing:** Filter project cards by status and open a project detail view.
- **Resume preview and download:** Preview, print, or generate a PDF resume in the browser from the portfolio data.
- **Contact actions:** Email and profile links, with copy-to-clipboard controls for contact details.
- **Navigation and page feedback:** Section-aware navigation, a scroll progress indicator, and a starfield backdrop.
- **Responsive presentation:** Layouts adapt across screen sizes, with keyboard focus styling and reduced-motion handling in the interface.

## Technology stack

| Area | Technologies |
| --- | --- |
| UI | React 19, TypeScript |
| Build and development server | Vite 8, `@vitejs/plugin-react` |
| Styling | Tailwind CSS 4, `@tailwindcss/vite`, custom CSS |
| Icons | Lucide React |
| Resume PDF | Browser-side PDF generation using built-in code; no PDF package dependency |

## Project structure

```text
.
├── design/                         # Design prompt and HTML visual reference
├── src/
│   ├── components/                 # Page sections, navigation, modals, and visual elements
│   ├── data/
│   │   └── portfolio.ts            # Profile, skills, projects, education, and experience data
│   ├── utils/
│   │   ├── generateResumePdf.ts    # Client-side resume PDF generation
│   │   └── magneticCta.ts          # Pointer interaction helper for CTA buttons
│   ├── App.tsx                     # Application composition and modal/navigation state
│   ├── index.css                   # Global theme, layout utilities, and interaction styles
│   └── main.tsx                    # React application entry point
├── .gitignore
├── index.html                      # Vite HTML entry point and page metadata
├── package.json                    # Dependencies and npm scripts
├── tsconfig.json                   # TypeScript compiler options
└── vite.config.ts                  # Vite, React, Tailwind, and development-server configuration
```

## Prerequisites

- **Node.js 20.19 or newer, or 22.12 or newer.** These satisfy the Node.js version requirements for the Vite 8 toolchain.
- **npm**, installed with Node.js.
- Git, if you are cloning the repository.

## Local setup

From PowerShell, clone the repository and install its dependencies:

```powershell
git clone https://github.com/shreyashbandekar/midnight-sentinel.git
Set-Location midnight-sentinel
npm install
```

Start the development server:

```powershell
npm run dev
```

Open the URL printed by Vite. The current script uses port `3000`, so the local address is normally <http://localhost:3000/>.

> **Network note:** The development script binds to `0.0.0.0`, making the server reachable from other devices on the network. Use it on a trusted network, or change the host setting if you only want local access.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000. |
| `npm run lint` | Run the TypeScript compiler without emitting files (`tsc --noEmit`). This is a type check, not an ESLint run. |
| `npm run build` | Create the production site in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run clean` | Remove the generated `dist/` directory and a root-level `server.js`, if present. |

To disable Vite HMR and file watching for a development-server process, the Vite configuration also reads the optional shell environment variable `DISABLE_HMR`:

```powershell
$env:DISABLE_HMR = "true"
npm run dev
Remove-Item Env:DISABLE_HMR
```

## Production build

Build and preview the static site locally:

```powershell
npm run lint
npm run build
npm run preview
```

Vite writes the production output to `dist/`. The preview server prints the local URL to open. The repository does not include a separate application server or API service for this portfolio.

## Deploy to Cloudflare Pages

The project can be deployed as a static Vite site using Cloudflare Pages:

1. Push the repository to a Git provider supported by Cloudflare Pages.
2. In the Cloudflare dashboard, create a Pages project and connect the repository.
3. Configure the build:

   | Setting | Value |
   | --- | --- |
   | Root directory | `/` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Production branch | `main` |

4. Select the production branch and save the configuration.
5. After the build completes, review the generated Pages URL and verify the site, links, resume actions, and responsive layouts.

Cloudflare Pages deployment has not yet been configured. After deployment, add the public website URL here.

## Environment variables

The portfolio does not require any environment variables to build or run.

`DISABLE_HMR` is an optional development setting. Set it to `true` to disable Vite hot module replacement and file watching during local development. It is not required for production deployment.

## Author

**Shreyash Bandekar** — aspiring SOC Analyst focused on Blue-Team Cybersecurity.

- Email: [shreyash.bandekar2015@gmail.com](mailto:shreyash.bandekar2015@gmail.com)
- GitHub: [github.com/shreyashbandekar](https://github.com/shreyashbandekar)
- LinkedIn: [linkedin.com/in/shreyash-bandekar](https://www.linkedin.com/in/shreyash-bandekar)

## Before publishing

- Verify that the repository contains no unused template files, development-only configuration, or exposed secrets.
- Test the production build and verify all contact, project, and resume links in the target hosting environment.
- Confirm that contact information and portfolio claims are current and intended for public display.
