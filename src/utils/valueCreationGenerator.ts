import type { Company } from '../types/company'

export interface ValueCreationPlanData {
  oneHundredDayPlan: {
    days0to30: string[]
    days31to60: string[]
    days61to100: string[]
  }
  twelveMonthPlan: string[]
  kpis: string[]
  risksToManage: string[]
}

const unique = <T,>(items: T[]) => [...new Set(items)].filter(Boolean)

export const generateValueCreationAngles = (company: Company) => {
  const angles = [
    'Refine ICP segmentation and tighten enterprise qualification criteria.',
    'Repackage pricing around measurable workflow ROI and expansion triggers.',
    'Build a tighter KPI operating cadence around pipeline quality, win rate, and NRR.',
  ]

  if (company.aiLeverageScore > 78) {
    angles.push('Monetize AI-assisted workflows through premium modules and usage-linked packaging.')
  }

  if (company.gtmEfficiencyScore < 72) {
    angles.push('Rework sales coverage, enablement, and partner routing to improve efficiency.')
  }

  if (company.netRevenueRetention > 118) {
    angles.push('Create a formal expansion motion around adjacent teams, modules, and geography.')
  }

  if (company.sector === 'Fintech & Payments') {
    angles.push('Strengthen risk controls and enterprise compliance tooling to accelerate larger accounts.')
  }

  if (company.sector === 'Healthcare IT') {
    angles.push('Shorten implementations through templated workflows, integration playbooks, and ROI instrumentation.')
  }

  if (company.sector === 'Infrastructure & Security') {
    angles.push('Expand from wedge deployment into adjacent security budgets with bundled control planes.')
  }

  return unique(angles).slice(0, 5)
}

export const generateValueCreationPlan = (company: Company): ValueCreationPlanData => {
  const valueAngles = generateValueCreationAngles(company)

  const kpis = unique([
    'Net revenue retention by cohort',
    'Enterprise win rate and sales cycle length',
    'Gross margin and burn multiple trend',
    company.averageContractValue > 120_000 ? 'Expansion ARR per account' : 'Logo retention and seat expansion',
    company.sector === 'Infrastructure & Security' ? 'Time-to-value and security deployment coverage' : 'Time-to-value after implementation',
  ]).slice(0, 5)

  const risksToManage = unique([
    company.competitiveIntensityScore > 72 ? 'Competitive pricing pressure in a crowded category.' : '',
    company.executionRiskScore > 66 ? 'Execution complexity as go-to-market scales ahead of process maturity.' : '',
    company.burnMultiple > 2.6 ? 'Need for stronger capital efficiency before the next financing step.' : '',
    company.sector === 'Fintech & Payments' ? 'Regulatory or partner dependencies affecting product velocity.' : '',
    company.sector === 'Healthcare IT' ? 'Implementation drag and integration complexity inside provider workflows.' : '',
    company.stage === 'Late Growth' ? 'Valuation discipline if expectations outrun durable growth.' : '',
  ]).slice(0, 4)

  return {
    oneHundredDayPlan: {
      days0to30: [
        'Validate ICP, customer pain, deployment friction, and packaging logic with current pipeline data.',
        `Pressure-test the ${company.subsector.toLowerCase()} wedge against two closest category alternatives.`,
        'Stand up an operating dashboard covering pipeline conversion, retention, and implementation health.',
      ],
      days31to60: [
        'Refine pricing, commercial packaging, and expansion plays using live customer feedback.',
        'Prioritize two GTM experiments: one focused on top-of-funnel quality and one on expansion efficiency.',
        valueAngles[0] ?? 'Tighten operating rhythm around commercial execution.',
      ],
      days61to100: [
        'Scale the best-performing GTM motion and convert learnings into manager dashboards and weekly reviews.',
        'Map strategic partnerships, M&A adjacencies, or ecosystem routes that expand category ownership.',
        valueAngles[1] ?? 'Translate product differentiation into sharper commercial positioning.',
      ],
    },
    twelveMonthPlan: unique([
      'Deepen enterprise segmentation and package expansion modules around the highest-ROI workflow.',
      'Build a more durable partner channel and account expansion motion.',
      company.aiLeverageScore > 75 ? 'Launch premium AI workflow capabilities with clear monetization guardrails.' : '',
      company.sector === 'Frontier Technologies' ? 'Convert technical proof points into a scalable enterprise sales narrative.' : '',
      company.sector === 'Application Software' ? 'Expand from core workflow into adjacent modules with retention pull-through.' : '',
      company.sector === 'Infrastructure & Security' ? 'Move from product wedge to broader platform ownership inside the account.' : '',
    ]).slice(0, 5),
    kpis,
    risksToManage,
  }
}
