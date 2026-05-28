# Growth Equity Deal Radar

Growth Equity Deal Radar is a premium, single-page portfolio application that simulates how a growth equity technology investing team might source, screen, prioritize, and evaluate private software and infrastructure companies.

It was built as a synthetic portfolio project to demonstrate market mapping, company screening, signal synthesis, founder outreach drafting, memo generation, and value creation thinking in a polished investor-workbench format.

## Why This Was Built

The goal was to create a portfolio-ready product that shows more than software engineering. The app is designed to demonstrate:

- Analytical and problem-solving ability
- Commercial instinct and workflow judgment
- Technology market understanding
- Founder outreach mindset
- Offline AI-assisted workflow design
- Strategic analysis beyond simple financial metrics

## Key Features

- Deterministic synthetic dataset of 280 growth-stage technology companies
- Transparent scoring engine with adjustable investment-priority weights
- Sector-level market map with subsector bubble visualization
- Sortable and filterable company screener
- Kanban-style deal pipeline
- Selected-company target profile and detailed side drawer
- Signal intelligence feed with “why now” synthesis
- Founder outreach draft generator with multiple tones
- One-click investment memo generator with copy, download, and print actions
- Value creation planning view with 100-day and 12-month recommendations
- Methodology section explaining the synthetic workflow and limitations

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React

## Screenshots

Add screenshots here after deployment:

- `Command Center`
- `Market Map`
- `Company Screener`
- `Investment Memo`

## Running Locally

```bash
npm install
npm run dev
```

The app runs fully offline with local synthetic data and does not require any API keys.

## Building

```bash
npm run build
```

The production-ready static output is generated in `dist/`.

## Deploying on Render

This repository includes a `render.yaml` file configured for Render Static Sites.

1. Push the repository to GitHub.
2. Create a new Static Site on Render.
3. Connect the repository.
4. Use the build command: `npm install && npm run build`
5. Use the publish directory: `dist`
6. Use `render.yaml` or add the rewrite rule `/* -> /index.html`
7. Deploy

## Synthetic Data Disclaimer

Synthetic portfolio project. Not affiliated with Bain Capital. No proprietary or real investment data used.

All companies, metrics, signals, and investment outputs are generated locally and deterministically for demonstration purposes only.

## Role Relevance

This project was designed to mirror the early workflow of a technology investing analyst:

- turn a broad market into a structured target list
- identify commercial and market signals
- prioritize outreach and diligence time
- draft founder communication
- synthesize a first-pass investment memo
- outline value creation opportunities

## Future Improvements

- Optional adapter for live LLM-assisted memo or outreach generation
- Exportable PDF memo formatting
- Saved analyst views and scenario presets
- More advanced market-map clustering and diligence workflow states
- Additional portfolio monitoring and benchmark overlays
