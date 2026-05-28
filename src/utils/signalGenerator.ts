import type { Company, SignalEvent, SignalType } from '../types/company'

const signalDates = [
  'May 27, 2026',
  'May 25, 2026',
  'May 22, 2026',
  'May 19, 2026',
  'May 14, 2026',
  'May 10, 2026',
]

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const buildSignalDetail = (company: Company, type: SignalType) => {
  switch (type) {
    case 'Hiring acceleration':
      return `Hiring velocity suggests ${company.companyName} is investing ahead of demand in ${company.subsector.toLowerCase()}.`
    case 'Product launch':
      return `Recent product launches indicate the team is expanding platform depth and sharpening differentiation.`
    case 'Customer expansion':
      return `Expansion signals point to healthy wallet share growth and stickier account-level adoption.`
    case 'Strategic partnership':
      return `Partnership activity may improve distribution, integrations, or enterprise credibility.`
    case 'Regulatory catalyst':
      return `Regulatory change appears to be increasing urgency around the workflow ${company.companyName} automates.`
    case 'Category consolidation':
      return `Consolidation pressure could create a timing window for sponsored scale or tuck-in opportunities.`
    case 'AI adoption':
      return `AI workflow adoption is amplifying the company's value proposition and pricing relevance.`
    case 'Founder credibility':
      return `Founder and team credibility appear to be improving access, hires, and category mindshare.`
    case 'Enterprise adoption':
      return `Enterprise adoption signals suggest the product is moving beyond pilot behavior toward budget ownership.`
    case 'Pricing power':
      return `Retention and margin profile suggest the company may have room to support stronger pricing.`
    default:
      return `A meaningful market signal has surfaced for ${company.companyName}.`
  }
}

const buildSignalSummary = (company: Company, type: SignalType) => {
  switch (type) {
    case 'Hiring acceleration':
      return `${company.companyName} is adding go-to-market and product capacity in line with demand.`
    case 'Product launch':
      return `${company.companyName} launched new functionality tied to a higher-value workflow.`
    case 'Customer expansion':
      return `Expansion activity suggests stronger pull from the existing customer base.`
    case 'Strategic partnership':
      return `A partnership signal is improving distribution and enterprise trust.`
    case 'Regulatory catalyst':
      return `Regulation is increasing urgency in the company’s target workflow.`
    case 'Category consolidation':
      return `The category is tightening around better-capitalized platform winners.`
    case 'AI adoption':
      return `AI leverage is reinforcing product relevance and workflow automation ROI.`
    case 'Founder credibility':
      return `Founder signal strength is rising through execution and category reputation.`
    case 'Enterprise adoption':
      return `The product is showing evidence of repeatable enterprise adoption.`
    case 'Pricing power':
      return `The company appears to retain room for pricing and packaging expansion.`
    default:
      return `${company.companyName} posted a relevant commercial signal.`
  }
}

export const createSignalEvents = (company: Company, companyIndex: number): SignalEvent[] => {
  const rawSignals: Array<{ type: SignalType; strength: number }> = [
    { type: 'Hiring acceleration', strength: company.hiringGrowthSignal },
    { type: 'Product launch', strength: company.productLaunchSignal },
    { type: 'Customer expansion', strength: company.customerExpansionSignal },
    { type: 'Strategic partnership', strength: company.partnershipSignal },
    { type: 'Regulatory catalyst', strength: company.regulatoryCatalystSignal },
    { type: 'Category consolidation', strength: company.categoryConsolidationSignal },
    { type: 'AI adoption', strength: clamp(company.aiLeverageScore * 0.9 + company.productLaunchSignal * 0.1, 0, 100) },
    { type: 'Founder credibility', strength: company.founderSignalScore },
    {
      type: 'Enterprise adoption',
      strength: clamp(company.netRevenueRetention * 0.45 + company.averageContractValue / 2_500, 0, 100),
    },
    {
      type: 'Pricing power',
      strength: clamp(company.grossMargin * 0.45 + company.switchingCostScore * 0.55, 0, 100),
    },
  ]

  return rawSignals
    .sort((left, right) => right.strength - left.strength)
    .slice(0, 5)
    .map((signal, signalIndex) => ({
      id: `${company.id}-${signal.type.replace(/\s+/g, '-').toLowerCase()}`,
      companyId: company.id,
      companyName: company.companyName,
      type: signal.type,
      strength: Math.round(signal.strength * 10) / 10,
      summary: buildSignalSummary(company, signal.type),
      detail: buildSignalDetail(company, signal.type),
      sector: company.sector,
      timestampLabel: signalDates[(companyIndex + signalIndex) % signalDates.length],
      positive: signal.strength >= 62,
    }))
}

export const buildSignalsFeed = (companies: Company[]) =>
  companies
    .flatMap((company) => company.signalEvents)
    .sort((left, right) => right.strength - left.strength)
    .slice(0, 30)

export const getSignalStrengthBySector = (companies: Company[]) => {
  const sectorMap = new Map<string, number[]>()

  companies.forEach((company) => {
    sectorMap.set(company.sector, [...(sectorMap.get(company.sector) ?? []), ...company.signalEvents.map((event) => event.strength)])
  })

  return [...sectorMap.entries()].map(([sector, strengths]) => ({
    sector,
    averageStrength:
      Math.round(((strengths.reduce((sum, strength) => sum + strength, 0) / Math.max(strengths.length, 1)) || 0) * 10) / 10,
  }))
}

export const generateWhyNowSynthesis = (company: Company) => {
  const topSignals = company.signalEvents.slice(0, 2).map((event) => event.type.toLowerCase())
  const signalClause = topSignals.length > 0 ? `${topSignals.join(' and ')}` : 'multiple early commercial signals'

  return `${company.companyName} stands out because ${signalClause} reinforce a market where ${company.commercialPainPoint.toLowerCase()}. The current setup suggests a timely window to validate whether differentiation and retention can support a deeper underwriting path.`
}

export const generateAnalystSignalCards = (company: Company) => {
  const reasons = [
    `Signal density is high: ${company.signalEvents.slice(0, 3).map((event) => event.type).join(', ')}.`,
    `Commercial setup is credible with ${company.netRevenueRetention.toFixed(0)}% NRR and ${company.arrGrowthRate.toFixed(0)}% growth.`,
    `The product appears relevant because ${company.commercialPainPoint.toLowerCase()}.`,
  ]

  const risksToValidate = [
    company.competitiveIntensityScore > 72
      ? 'Crowded category dynamics may pressure pricing and win rate.'
      : 'Need to confirm category differentiation holds up in enterprise evaluations.',
    company.executionRiskScore > 66
      ? 'Execution risk is elevated as the team scales product and GTM simultaneously.'
      : 'Need to verify operational maturity behind current growth signals.',
  ]

  return {
    reasons,
    risksToValidate,
    firstDiligenceQuestion:
      company.diligenceQuestions[0] ??
      `What proof exists that ${company.companyName}'s value proposition shortens time-to-value for the buyer?`,
  }
}
