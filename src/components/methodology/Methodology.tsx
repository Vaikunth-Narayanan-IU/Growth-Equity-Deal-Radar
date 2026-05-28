import { ChartCard } from '../ui/ChartCard'
import { SectionHeader } from '../ui/SectionHeader'

export const Methodology = () => (
  <section id="methodology" className="mt-24 scroll-mt-32">
    <SectionHeader
      eyebrow="Methodology"
      title="How the project is constructed and what it demonstrates"
      description="The application is intentionally transparent about what is synthetic, how the scoring works, and where the offline AI-style assistance begins and ends."
    />

    <div className="grid gap-6 lg:grid-cols-2">
      <ChartCard title="Synthetic data generation">
        <p className="text-sm leading-7 text-slate-300">
          The application generates a deterministic synthetic universe of growth-stage technology companies across five sectors and forty subsectors. Metrics are patterned around realistic archetypes such as high-growth AI infrastructure, mission-critical vertical SaaS, healthcare workflow software, cybersecurity platforms, and lower-priority crowded names.
        </p>
      </ChartCard>
      <ChartCard title="Scoring methodology">
        <p className="text-sm leading-7 text-slate-300">
          Investment score is a prioritization framework, not a valuation model. It weights market attractiveness, product differentiation, revenue quality, buyer urgency, AI leverage, GTM efficiency, founder signal, switching costs, and value creation potential, then subtracts penalties for competitive intensity, execution risk, and burn multiple.
        </p>
      </ChartCard>
      <ChartCard title="Offline AI-assisted workflows">
        <p className="text-sm leading-7 text-slate-300">
          Outreach drafts, memo generation, diligence questions, signal synthesis, and value creation recommendations are all generated locally with deterministic rules. No external LLM, API key, database, or proprietary dataset is required.
        </p>
      </ChartCard>
      <ChartCard title="Limitations">
        <p className="text-sm leading-7 text-slate-300">
          Because all data is synthetic, the tool does not represent real companies, current market pricing, or any live investment opportunity. It is best read as a portfolio demonstration of analytical framing, product judgment, and workflow design.
        </p>
      </ChartCard>
      <ChartCard title="Role relevance">
        <p className="text-sm leading-7 text-slate-300">
          This project was designed to mirror the early-stage workflow of a technology investing analyst: turn a broad market into a prioritized target list, identify commercial signals, draft thoughtful founder outreach, and synthesize an initial investment memo.
        </p>
      </ChartCard>
      <ChartCard title="Disclaimer">
        <p className="text-sm leading-7 text-slate-300">
          Synthetic portfolio project. Not affiliated with Bain Capital. No proprietary or real investment data used.
        </p>
      </ChartCard>
    </div>
  </section>
)
