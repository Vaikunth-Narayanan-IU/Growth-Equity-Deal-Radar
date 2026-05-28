import { sectorDefinitions } from '../data/sectors'
import type { Company, PriorityCategory, RecommendedNextStep, Sector } from '../types/company'
import type { PriorityWeights, ScoreBreakdown, SectorSummary } from '../types/scoring'

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const normalize = (value: number, min: number, max: number) => {
  if (max <= min) {
    return 0
  }

  return clamp(((value - min) / (max - min)) * 100, 0, 100)
}

const round = (value: number) => Math.round(value * 10) / 10

export const defaultPriorityWeights: PriorityWeights = {
  marketAttractiveness: 20,
  productDifferentiation: 15,
  revenueQuality: 15,
  buyerUrgency: 12,
  aiLeverage: 10,
  gtmEfficiency: 10,
  founderSignal: 8,
  switchingCosts: 5,
  valueCreationPotential: 5,
  competitiveIntensityPenalty: 6,
  executionRiskPenalty: 5,
  burnMultiplePenalty: 4,
}

export const createEmptyBreakdown = (): ScoreBreakdown => ({
  marketAttractiveness: 0,
  productDifferentiation: 0,
  revenueQuality: 0,
  buyerUrgency: 0,
  aiLeverage: 0,
  gtmEfficiency: 0,
  founderSignal: 0,
  switchingCosts: 0,
  valueCreationPotential: 0,
  competitiveIntensityPenalty: 0,
  executionRiskPenalty: 0,
  burnMultiplePenalty: 0,
  positiveTotal: 0,
  penaltyTotal: 0,
  total: 0,
})

const signalAverage = (company: Company) =>
  (company.hiringGrowthSignal +
    company.productLaunchSignal +
    company.partnershipSignal +
    company.customerExpansionSignal +
    company.regulatoryCatalystSignal +
    company.categoryConsolidationSignal) /
  6

const calculateMarketAttractiveness = (company: Company) =>
  clamp(company.marketTailwindScore * 0.55 + normalize(company.arrGrowthRate, 18, 110) * 0.25 + signalAverage(company) * 0.2, 0, 100)

const calculateRevenueQuality = (company: Company) =>
  clamp(
    company.revenueQualityScore * 0.36 +
      normalize(company.grossMargin, 50, 90) * 0.22 +
      normalize(company.netRevenueRetention, 95, 138) * 0.26 +
      normalize(company.ruleOf40, 10, 85) * 0.16,
    0,
    100,
  )

const calculateGtmEfficiency = (company: Company) =>
  clamp(
    company.gtmEfficiencyScore * 0.46 +
      company.salesEfficiencyScore * 0.34 +
      normalize(company.ruleOf40, 10, 85) * 0.2,
    0,
    100,
  )

const calculateValueCreationPotential = (company: Company) =>
  clamp(
    company.potentialValueCreationScore * 0.6 +
      (100 - company.gtmEfficiencyScore) * 0.1 +
      (100 - company.salesEfficiencyScore) * 0.1 +
      company.aiLeverageScore * 0.2,
    0,
    100,
  )

const calculateBurnPenalty = (company: Company) => normalize(company.burnMultiple, 0.6, 4.8)

export const calculateScoreBreakdown = (company: Company, weights: PriorityWeights): ScoreBreakdown => {
  const breakdown: ScoreBreakdown = {
    marketAttractiveness: round(calculateMarketAttractiveness(company)),
    productDifferentiation: round(company.productDifferentiationScore),
    revenueQuality: round(calculateRevenueQuality(company)),
    buyerUrgency: round(company.buyerUrgencyScore),
    aiLeverage: round(company.aiLeverageScore),
    gtmEfficiency: round(calculateGtmEfficiency(company)),
    founderSignal: round(company.founderSignalScore),
    switchingCosts: round(company.switchingCostScore),
    valueCreationPotential: round(calculateValueCreationPotential(company)),
    competitiveIntensityPenalty: round(company.competitiveIntensityScore),
    executionRiskPenalty: round(company.executionRiskScore),
    burnMultiplePenalty: round(calculateBurnPenalty(company)),
    positiveTotal: 0,
    penaltyTotal: 0,
    total: 0,
  }

  const positiveWeightTotal =
    weights.marketAttractiveness +
    weights.productDifferentiation +
    weights.revenueQuality +
    weights.buyerUrgency +
    weights.aiLeverage +
    weights.gtmEfficiency +
    weights.founderSignal +
    weights.switchingCosts +
    weights.valueCreationPotential

  const positiveWeightedSum =
    breakdown.marketAttractiveness * weights.marketAttractiveness +
    breakdown.productDifferentiation * weights.productDifferentiation +
    breakdown.revenueQuality * weights.revenueQuality +
    breakdown.buyerUrgency * weights.buyerUrgency +
    breakdown.aiLeverage * weights.aiLeverage +
    breakdown.gtmEfficiency * weights.gtmEfficiency +
    breakdown.founderSignal * weights.founderSignal +
    breakdown.switchingCosts * weights.switchingCosts +
    breakdown.valueCreationPotential * weights.valueCreationPotential

  const penaltyTotal =
    (breakdown.competitiveIntensityPenalty * weights.competitiveIntensityPenalty) / 100 +
    (breakdown.executionRiskPenalty * weights.executionRiskPenalty) / 100 +
    (breakdown.burnMultiplePenalty * weights.burnMultiplePenalty) / 100

  const positiveTotal = positiveWeightTotal > 0 ? positiveWeightedSum / positiveWeightTotal : 0
  const total = clamp(positiveTotal - penaltyTotal, 0, 100)

  return {
    ...breakdown,
    positiveTotal: round(positiveTotal),
    penaltyTotal: round(penaltyTotal),
    total: round(total),
  }
}

export const getPriorityCategory = (score: number): PriorityCategory => {
  if (score >= 85) {
    return 'Priority Outreach'
  }

  if (score >= 70) {
    return 'Diligence Watchlist'
  }

  if (score >= 55) {
    return 'Market Monitor'
  }

  return 'Pass for Now'
}

export const getRecommendedNextStep = (company: Company): RecommendedNextStep => {
  if (company.investmentScore >= 90) {
    return 'Draft memo'
  }

  if (company.investmentScore >= 84) {
    return company.customerExpansionSignal > 74 ? 'Reach out to founder' : 'Validate customer references'
  }

  if (company.investmentScore >= 72) {
    return company.competitiveIntensityScore > 72 ? 'Compare against category leaders' : 'Explore value creation plan'
  }

  if (company.investmentScore >= 58) {
    return company.hiringGrowthSignal > 68 ? 'Monitor next funding round' : 'Build deeper market map'
  }

  return 'Pass for now'
}

export const rescoreCompanies = (companies: Company[], weights: PriorityWeights) =>
  companies
    .map((company) => {
      const scoreBreakdown = calculateScoreBreakdown(company, weights)
      const investmentScore = scoreBreakdown.total
      const priorityCategory = getPriorityCategory(investmentScore)

      return {
        ...company,
        scoreBreakdown,
        investmentScore,
        priorityCategory,
      }
    })
    .map((company) => ({
      ...company,
      recommendedNextStep: getRecommendedNextStep(company),
    }))
    .sort((left, right) => right.investmentScore - left.investmentScore)

export const getSectorSummaries = (companies: Company[]): SectorSummary[] =>
  sectorDefinitions.map((definition) => {
    const sectorCompanies = companies.filter((company) => company.sector === definition.sector)
    const companyCount = sectorCompanies.length || 1

    return {
      sector: definition.sector,
      averageScore:
        Math.round(
          (sectorCompanies.reduce((sum, company) => sum + company.investmentScore, 0) / companyCount) * 10,
        ) / 10,
      averageGrowth:
        Math.round(
          (sectorCompanies.reduce((sum, company) => sum + company.arrGrowthRate, 0) / companyCount) * 10,
        ) / 10,
      averageNrr:
        Math.round(
          (sectorCompanies.reduce((sum, company) => sum + company.netRevenueRetention, 0) / companyCount) * 10,
        ) / 10,
      priorityTargets: sectorCompanies.filter((company) => company.priorityCategory === 'Priority Outreach').length,
      mainTailwind: definition.tailwinds[0],
      mainRisk: definition.risks[0],
      companyCount: sectorCompanies.length,
    }
  })

export const getHighestScoringSector = (companies: Company[]): Sector => {
  const summaries = getSectorSummaries(companies)
  return [...summaries].sort((left, right) => right.averageScore - left.averageScore)[0]?.sector ?? 'Application Software'
}
