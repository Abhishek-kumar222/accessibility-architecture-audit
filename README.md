# Accessibility Baseline & Repository Architecture Audit

A one-day audit and monorepo starter foundation for a public-facing service website.

## Audited target
India Post — https://www.indiapost.gov.in/

## Scope
- Lighthouse accessibility review (record the locally generated report in `docs/screenshots/`)
- Keyboard-only navigation review
- Five issue register with evidence, severity, remediation and ownership
- Client/server/docs/tests monorepo skeleton

> **Evidence integrity:** This starter report distinguishes review items from verified defects. Do not present a suspected issue as a confirmed finding until you reproduce it in the browser and attach a screenshot or Lighthouse evidence. The included CSV is a working register, not a claim that a live Lighthouse run was performed in this environment.

## Requirements
- Node.js 20+
- npm 10+
- Git

## Setup
```bash
cd client && npm install
cd ../server && npm install
```

## Run
Terminal 1:
```bash
cd server
npm run dev
```
Terminal 2:
```bash
cd client
npm run dev
```
Client: http://localhost:5173  
API: http://localhost:5000/api/health

## Audit workflow
1. Open the target website in Chrome.
2. DevTools → Lighthouse → Navigation → Desktop → Accessibility → Analyze page load.
3. Save the report screenshot under `docs/screenshots/`.
4. Reload the page and perform a keyboard-only pass using Tab, Shift+Tab, Enter, Space and Esc.
5. Replace the `TO VERIFY` evidence fields in `docs/audit-report.md` and the CSV with reproducible observations.
6. Commit screenshots and final report.

## Repository layout
```text
accessibility-architecture-audit/
├── client/                 # React + Vite frontend
├── server/                 # Express API
├── docs/                   # Audit report, architecture, evidence
├── tests/                  # Client/server test placeholders
├── .gitignore
└── README.md
```

## Publish to GitHub
Create a **public** empty repository, then:
```bash
git init
git add .
git commit -m "Add accessibility audit and monorepo starter"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/accessibility-architecture-audit.git
git push -u origin main
```
