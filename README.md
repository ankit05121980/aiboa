# InsightOS — AI Business Operations Assistant

> **Ask your business anything.**

InsightOS is a production-grade SaaS application that lets small and medium
businesses upload their scattered documents (Excel, CSV, PDF, Word) and ask
questions in natural language. It turns documents into conversational analytics,
beautiful dashboards and board-ready reports.

Built to compete with the experience of ChatGPT Enterprise, Microsoft Fabric
Copilot, Power BI Copilot and Tableau AI — with a premium, modern UI inspired by
Apple, Notion, Stripe, Linear, Vercel, OpenAI and Framer.

---

## ✨ Features

- **Premium landing page** — animated hero with a live dashboard preview,
  features, how-it-works, enterprise security, testimonials, pricing & FAQ.
- **Authentication** — beautiful split-screen login, signup (with password
  strength meter) and forgot-password flows, plus Google & Microsoft SSO
  placeholders.
- **Dashboard shell** — collapsible sidebar, command-style top bar with global
  search, workspace switcher, notifications, theme toggle and profile menu.
- **Home dashboard** — animated KPI cards (count-up), area / bar / donut charts,
  latest uploads and recent AI questions.
- **File upload** — drag & drop with type detection, upload progress and
  processing animations for Excel, CSV, PDF and DOCX.
- **File preview** — paginated, searchable, sortable spreadsheet grid; PDF page
  previews; formatted Word document previews.
- **AI Chat** — ChatGPT-style interface with suggested prompts, typing
  indicator, markdown rendering, code blocks, tables and inline charts. A
  swappable `ai-engine` service simulates conversational analytics.
- **Analytics** — interactive dashboard with filters (date, category, region,
  supplier), pie / line / bar / area / donut charts, a supplier heatmap and
  PNG / PDF / Excel export.
- **Report generator** — executive, business, financial, inventory, supplier and
  risk reports with an animated generation flow and PDF / DOCX download.
- **Knowledge base** — folders, tags, favorites and search across all documents.
- **Recent activity** — auditable, filterable timeline of uploads, queries,
  downloads, reports and security events.
- **Settings** — workspace, users (RBAC), notifications, API keys, storage,
  billing, theme and language.
- **Profile & Subscription** — personal info, password, plan management, usage
  meters and billing history.
- **Support** — contact channels, ticket form and FAQ.
- **Dark & light themes**, glassmorphism, floating gradients, soft shadows,
  micro-interactions, animated loading states and professional empty states.
- **Fully responsive** across desktop, laptop, tablet and mobile.

## 🎨 Design system

- **Font:** Inter
- **Palette:** Primary `#4F46E5`, Secondary `#7C3AED`, Accent `#06B6D4`,
  Success `#10B981`, Warning `#F59E0B`, Danger `#EF4444`.
- Semantic design tokens drive consistent theming, gradients and glass surfaces.

## 🧱 Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) + React 19 + TypeScript (strict)
- [Tailwind CSS v4](https://tailwindcss.com/)
- shadcn-style components built on [Radix UI](https://www.radix-ui.com/)
- [Motion](https://motion.dev/) (Framer Motion) for animations
- [Recharts](https://recharts.org/) for data visualisation
- [Lucide](https://lucide.dev/) icons
- [next-themes](https://github.com/pacocoursey/next-themes) for theming
- [Sonner](https://sonner.emilkowal.ski/) for toasts

## 📁 Project structure

Feature-based, scalable architecture:

```
src/
├── app/
│   ├── (auth)/            # login, signup, forgot-password (shared layout)
│   ├── (app)/             # authenticated dashboard routes (shared shell)
│   │   ├── dashboard/  files/  chat/  analytics/  reports/
│   │   ├── knowledge/  activity/  settings/  profile/
│   │   └── subscription/  support/
│   ├── layout.tsx         # root layout (fonts, theme, toaster)
│   ├── page.tsx           # marketing landing page
│   └── globals.css        # design tokens + utilities
├── components/
│   ├── ui/                # reusable primitives (button, card, dialog, …)
│   ├── layout/            # app shell, sidebar, topbar, page header
│   ├── marketing/         # landing page sections
│   ├── dashboard/         # stat card, file type icon
│   ├── charts/            # Recharts wrappers + heatmap
│   ├── chat/              # chat message, markdown renderer
│   ├── files/             # upload zone, data table, preview dialog
│   ├── auth/              # social sign-in buttons
│   ├── brand/             # logo
│   └── providers/         # theme provider
├── hooks/                 # useMounted, useMediaQuery
├── services/              # mock-data, ai-engine (swappable data layer)
├── types/                 # shared TypeScript types
└── lib/                   # utils, navigation config
```

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build         # production build
npm run start         # serve the production build
npm run lint          # ESLint
npm run typecheck     # TypeScript (tsc --noEmit)
npm run format        # Prettier
```

## 🔌 Future-ready integrations

The architecture is intentionally modular. The `services/` layer is the seam
where the mock engine is replaced with real providers:

- **AI:** OpenAI, Claude, Gemini, Llama, Azure OpenAI
- **Storage:** Google Drive, OneDrive, Dropbox
- **Business systems:** SAP, Salesforce, HubSpot, Zoho, QuickBooks
- **Data:** Power BI, Snowflake, PostgreSQL, MongoDB

## 🔐 Enterprise features

Role-based access, audit logs, document versioning, encryption indicators and
activity monitoring are surfaced throughout the product UI.

---

> This repository ships a complete, production-grade **frontend** with a
> simulated data/AI service layer. Wiring real authentication, persistence and
> LLM providers is a matter of implementing the `services/` interfaces.
