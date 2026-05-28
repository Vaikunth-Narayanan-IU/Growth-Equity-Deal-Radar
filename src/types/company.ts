import type { ScoreBreakdown } from './scoring'

export type Sector =
  | 'Application Software'
  | 'Infrastructure & Security'
  | 'Healthcare IT'
  | 'Fintech & Payments'
  | 'Frontier Technologies'

export type Stage = 'Series B' | 'Series C' | 'Growth' | 'Late Growth'

export type PriorityCategory = 'Priority Outreach' | 'Diligence Watchlist' | 'Market Monitor' | 'Pass for Now'

export type PipelineStage =
  | 'New Signal'
  | 'Screened'
  | 'Priority Outreach'
  | 'Intro Call'
  | 'Diligence'
  | 'Memo Drafted'
  | 'Pass / Monitor'

export type RecommendedNextStep =
  | 'Reach out to founder'
  | 'Build deeper market map'
  | 'Monitor next funding round'
  | 'Validate customer references'
  | 'Compare against category leaders'
  | 'Pass for now'
  | 'Draft memo'
  | 'Explore value creation plan'

export type OutreachStatus = 'Not Started' | 'Drafted' | 'Sent' | 'Engaged' | 'Monitoring'

export type OutreachTone = 'Casual' | 'Investor professional' | 'Founder-friendly' | 'Concise'

export type CompanyArchetype =
  | 'aiInfrastructureBurn'
  | 'verticalSaasMissionCritical'
  | 'healthRegulatoryTailwind'
  | 'cyberCrowded'
  | 'fintechRegRisk'
  | 'steadyApplication'
  | 'frontierLongSales'
  | 'lowPriorityWeakDiff'
  | 'underRadarFounderLed'
  | 'categoryLeaderValuationRisk'

export type SignalType =
  | 'Hiring acceleration'
  | 'Product launch'
  | 'Customer expansion'
  | 'Strategic partnership'
  | 'Regulatory catalyst'
  | 'Category consolidation'
  | 'AI adoption'
  | 'Founder credibility'
  | 'Enterprise adoption'
  | 'Pricing power'

export interface SignalEvent {
  id: string
  companyId: string
  companyName: string
  type: SignalType
  strength: number
  summary: string
  detail: string
  sector: Sector
  timestampLabel: string
  positive: boolean
}

export interface Company {
  id: string
  companyName: string
  founderName: string
  sector: Sector
  subsector: string
  headquarters: string
  foundedYear: number
  stage: Stage
  archetype: CompanyArchetype
  estimatedARR: number
  arrGrowthRate: number
  grossMargin: number
  netRevenueRetention: number
  customerCount: number
  averageContractValue: number
  salesEfficiencyScore: number
  burnMultiple: number
  ruleOf40: number
  founderSignalScore: number
  productDifferentiationScore: number
  marketTailwindScore: number
  buyerUrgencyScore: number
  aiLeverageScore: number
  switchingCostScore: number
  competitiveIntensityScore: number
  executionRiskScore: number
  revenueQualityScore: number
  gtmEfficiencyScore: number
  potentialValueCreationScore: number
  lastFundingRound: string
  fundingRaised: number
  hiringGrowthSignal: number
  productLaunchSignal: number
  partnershipSignal: number
  customerExpansionSignal: number
  regulatoryCatalystSignal: number
  categoryConsolidationSignal: number
  targetCustomer: string
  productDescription: string
  commercialPainPoint: string
  whyNow: string
  keyRisks: string[]
  diligenceQuestions: string[]
  valueCreationAngles: string[]
  recommendedNextStep: RecommendedNextStep
  outreachStatus: OutreachStatus
  pipelineStage: PipelineStage
  investmentScore: number
  priorityCategory: PriorityCategory
  scoreBreakdown: ScoreBreakdown
  signalEvents: SignalEvent[]
}
