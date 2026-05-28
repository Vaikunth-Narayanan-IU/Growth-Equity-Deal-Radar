import type { OutreachStatus, PipelineStage, PriorityCategory, Sector, Stage } from './company'

export interface PriorityWeights {
  marketAttractiveness: number
  productDifferentiation: number
  revenueQuality: number
  buyerUrgency: number
  aiLeverage: number
  gtmEfficiency: number
  founderSignal: number
  switchingCosts: number
  valueCreationPotential: number
  competitiveIntensityPenalty: number
  executionRiskPenalty: number
  burnMultiplePenalty: number
}

export interface ScoreBreakdown {
  marketAttractiveness: number
  productDifferentiation: number
  revenueQuality: number
  buyerUrgency: number
  aiLeverage: number
  gtmEfficiency: number
  founderSignal: number
  switchingCosts: number
  valueCreationPotential: number
  competitiveIntensityPenalty: number
  executionRiskPenalty: number
  burnMultiplePenalty: number
  positiveTotal: number
  penaltyTotal: number
  total: number
}

export interface CompanyFilters {
  search: string
  sector: Sector | 'All'
  subsector: string | 'All'
  stage: Stage | 'All'
  scoreRange: [number, number]
  arrRange: [number, number]
  growthRange: [number, number]
  nrrRange: [number, number]
  priorityCategory: PriorityCategory | 'All'
  pipelineStage: PipelineStage | 'All'
  outreachStatus: OutreachStatus | 'All'
}

export type CompanySortKey =
  | 'companyName'
  | 'investmentScore'
  | 'estimatedARR'
  | 'arrGrowthRate'
  | 'netRevenueRetention'
  | 'grossMargin'
  | 'ruleOf40'
  | 'burnMultiple'
  | 'buyerUrgencyScore'
  | 'aiLeverageScore'
  | 'competitiveIntensityScore'

export interface SortConfig {
  key: CompanySortKey
  direction: 'asc' | 'desc'
}

export interface SectorSummary {
  sector: Sector
  averageScore: number
  averageGrowth: number
  averageNrr: number
  priorityTargets: number
  mainTailwind: string
  mainRisk: string
  companyCount: number
}
