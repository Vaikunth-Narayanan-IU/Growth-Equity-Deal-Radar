import { founderFirstNames, founderLastNames, headquarters, sectorDefinitions } from './sectors'
import type { Company, CompanyArchetype, OutreachStatus, PipelineStage, Stage } from '../types/company'
import { createSignalEvents, generateWhyNowSynthesis } from '../utils/signalGenerator'
import { createEmptyBreakdown, defaultPriorityWeights, rescoreCompanies } from '../utils/scoring'
import { generateValueCreationAngles } from '../utils/valueCreationGenerator'

const createRng = (seed: number) => {
  let state = seed % 2147483647
  if (state <= 0) {
    state += 2147483646
  }

  return () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const round = (value: number, precision = 1) => Math.round(value * precision) / precision

const nameFragments = {
  prefixes: [
    'Axiom',
    'Beacon',
    'Northstar',
    'Verity',
    'Nova',
    'Strata',
    'Vector',
    'Summit',
    'Relay',
    'Harbor',
    'Atlas',
    'Meridian',
    'Cobalt',
    'Drift',
    'Forge',
    'Lattice',
    'True',
    'Halo',
    'Signal',
    'Cinder',
  ],
  middles: [
    'Flow',
    'Works',
    'Core',
    'Stack',
    'Loop',
    'Grid',
    'Pulse',
    'Pilot',
    'Bridge',
    'Cloud',
    'Logic',
    'Mesh',
    'Scale',
    'Trace',
    'IQ',
    'OS',
  ],
  suffixes: [
    'One',
    'Labs',
    'Ops',
    'Platform',
    'Systems',
    'Cloud',
    'Point',
    'Forge',
    'Path',
    'Works',
  ],
}

const archetypeRotation: CompanyArchetype[] = [
  'aiInfrastructureBurn',
  'verticalSaasMissionCritical',
  'healthRegulatoryTailwind',
  'cyberCrowded',
  'fintechRegRisk',
  'steadyApplication',
  'frontierLongSales',
  'lowPriorityWeakDiff',
  'underRadarFounderLed',
  'categoryLeaderValuationRisk',
]

const fundingQuarterLabels = ['Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026']

const stageCapitalMultiplier: Record<Stage, number> = {
  'Series B': 2.5,
  'Series C': 3.4,
  Growth: 4.2,
  'Late Growth': 5.1,
}

const sectorBias = {
  'Application Software': { buyer: 74, ai: 66, competition: 60, acv: 90_000 },
  'Infrastructure & Security': { buyer: 85, ai: 70, competition: 75, acv: 155_000 },
  'Healthcare IT': { buyer: 78, ai: 58, competition: 55, acv: 125_000 },
  'Fintech & Payments': { buyer: 76, ai: 62, competition: 63, acv: 132_000 },
  'Frontier Technologies': { buyer: 69, ai: 88, competition: 58, acv: 175_000 },
} as const

const archetypeProfiles: Record<
  CompanyArchetype,
  {
    arr: [number, number]
    growth: [number, number]
    grossMargin: [number, number]
    nrr: [number, number]
    customerCount: [number, number]
    acv: [number, number]
    salesEfficiency: [number, number]
    burn: [number, number]
    founder: [number, number]
    product: [number, number]
    tailwind: [number, number]
    buyer: [number, number]
    ai: [number, number]
    switching: [number, number]
    competitive: [number, number]
    execution: [number, number]
    revenueQuality: [number, number]
    gtm: [number, number]
    valueCreation: [number, number]
    signalBiases: [number, number, number, number, number, number]
    stageWeights: Stage[]
  }
> = {
  aiInfrastructureBurn: {
    arr: [18, 65],
    growth: [72, 112],
    grossMargin: [58, 74],
    nrr: [116, 132],
    customerCount: [45, 190],
    acv: [130_000, 480_000],
    salesEfficiency: [46, 72],
    burn: [2.5, 5],
    founder: [72, 94],
    product: [78, 96],
    tailwind: [86, 99],
    buyer: [62, 82],
    ai: [92, 100],
    switching: [64, 85],
    competitive: [52, 76],
    execution: [52, 78],
    revenueQuality: [58, 78],
    gtm: [48, 70],
    valueCreation: [72, 96],
    signalBiases: [86, 88, 72, 75, 42, 58],
    stageWeights: ['Series B', 'Series C', 'Growth'],
  },
  verticalSaasMissionCritical: {
    arr: [15, 58],
    growth: [36, 68],
    grossMargin: [74, 88],
    nrr: [118, 136],
    customerCount: [140, 820],
    acv: [28_000, 135_000],
    salesEfficiency: [70, 92],
    burn: [0.6, 1.7],
    founder: [68, 89],
    product: [76, 92],
    tailwind: [70, 90],
    buyer: [74, 90],
    ai: [48, 76],
    switching: [82, 98],
    competitive: [36, 62],
    execution: [26, 50],
    revenueQuality: [78, 96],
    gtm: [74, 92],
    valueCreation: [56, 82],
    signalBiases: [62, 58, 60, 82, 46, 54],
    stageWeights: ['Series B', 'Series C', 'Growth', 'Growth'],
  },
  healthRegulatoryTailwind: {
    arr: [12, 46],
    growth: [30, 60],
    grossMargin: [64, 80],
    nrr: [108, 126],
    customerCount: [65, 420],
    acv: [60_000, 220_000],
    salesEfficiency: [58, 84],
    burn: [1.2, 2.9],
    founder: [68, 88],
    product: [72, 90],
    tailwind: [78, 96],
    buyer: [74, 92],
    ai: [44, 72],
    switching: [68, 88],
    competitive: [32, 58],
    execution: [34, 60],
    revenueQuality: [70, 88],
    gtm: [62, 82],
    valueCreation: [68, 92],
    signalBiases: [58, 65, 58, 71, 88, 54],
    stageWeights: ['Series B', 'Series C', 'Growth'],
  },
  cyberCrowded: {
    arr: [20, 70],
    growth: [42, 82],
    grossMargin: [72, 88],
    nrr: [108, 128],
    customerCount: [120, 640],
    acv: [72_000, 240_000],
    salesEfficiency: [58, 82],
    burn: [1.2, 3.1],
    founder: [64, 86],
    product: [72, 90],
    tailwind: [72, 94],
    buyer: [84, 99],
    ai: [52, 74],
    switching: [70, 88],
    competitive: [72, 95],
    execution: [34, 58],
    revenueQuality: [72, 88],
    gtm: [62, 84],
    valueCreation: [60, 86],
    signalBiases: [68, 72, 74, 70, 50, 62],
    stageWeights: ['Series C', 'Growth', 'Growth', 'Late Growth'],
  },
  fintechRegRisk: {
    arr: [18, 62],
    growth: [34, 72],
    grossMargin: [70, 86],
    nrr: [106, 124],
    customerCount: [150, 720],
    acv: [48_000, 210_000],
    salesEfficiency: [64, 88],
    burn: [1, 2.5],
    founder: [66, 86],
    product: [70, 88],
    tailwind: [68, 88],
    buyer: [68, 88],
    ai: [48, 70],
    switching: [62, 86],
    competitive: [46, 74],
    execution: [48, 74],
    revenueQuality: [72, 90],
    gtm: [66, 86],
    valueCreation: [66, 88],
    signalBiases: [62, 60, 68, 78, 78, 64],
    stageWeights: ['Series B', 'Series C', 'Growth', 'Late Growth'],
  },
  steadyApplication: {
    arr: [18, 55],
    growth: [24, 44],
    grossMargin: [78, 90],
    nrr: [108, 118],
    customerCount: [210, 920],
    acv: [24_000, 92_000],
    salesEfficiency: [74, 92],
    burn: [0.5, 1.3],
    founder: [58, 82],
    product: [64, 82],
    tailwind: [56, 78],
    buyer: [60, 78],
    ai: [34, 62],
    switching: [72, 90],
    competitive: [38, 58],
    execution: [22, 42],
    revenueQuality: [78, 94],
    gtm: [72, 92],
    valueCreation: [50, 78],
    signalBiases: [48, 54, 50, 66, 42, 48],
    stageWeights: ['Series C', 'Growth', 'Growth', 'Late Growth'],
  },
  frontierLongSales: {
    arr: [10, 38],
    growth: [28, 70],
    grossMargin: [60, 80],
    nrr: [104, 124],
    customerCount: [24, 160],
    acv: [180_000, 650_000],
    salesEfficiency: [42, 72],
    burn: [1.8, 3.9],
    founder: [72, 94],
    product: [78, 96],
    tailwind: [72, 96],
    buyer: [54, 78],
    ai: [74, 96],
    switching: [62, 84],
    competitive: [34, 58],
    execution: [54, 78],
    revenueQuality: [60, 82],
    gtm: [44, 68],
    valueCreation: [74, 96],
    signalBiases: [72, 82, 66, 54, 46, 52],
    stageWeights: ['Series B', 'Series C', 'Growth'],
  },
  lowPriorityWeakDiff: {
    arr: [8, 26],
    growth: [12, 28],
    grossMargin: [54, 72],
    nrr: [94, 108],
    customerCount: [90, 420],
    acv: [18_000, 88_000],
    salesEfficiency: [36, 60],
    burn: [1.8, 3.8],
    founder: [42, 66],
    product: [36, 58],
    tailwind: [34, 62],
    buyer: [36, 58],
    ai: [18, 46],
    switching: [34, 62],
    competitive: [58, 88],
    execution: [48, 76],
    revenueQuality: [42, 66],
    gtm: [38, 62],
    valueCreation: [42, 74],
    signalBiases: [32, 34, 38, 40, 28, 36],
    stageWeights: ['Series B', 'Series C', 'Growth'],
  },
  underRadarFounderLed: {
    arr: [9, 32],
    growth: [38, 66],
    grossMargin: [70, 86],
    nrr: [112, 130],
    customerCount: [55, 260],
    acv: [52_000, 190_000],
    salesEfficiency: [62, 84],
    burn: [0.9, 2],
    founder: [82, 98],
    product: [74, 92],
    tailwind: [66, 88],
    buyer: [60, 82],
    ai: [52, 80],
    switching: [70, 90],
    competitive: [26, 50],
    execution: [28, 52],
    revenueQuality: [72, 92],
    gtm: [60, 82],
    valueCreation: [72, 94],
    signalBiases: [66, 62, 58, 72, 48, 44],
    stageWeights: ['Series B', 'Series B', 'Series C', 'Growth'],
  },
  categoryLeaderValuationRisk: {
    arr: [68, 210],
    growth: [42, 78],
    grossMargin: [74, 90],
    nrr: [114, 132],
    customerCount: [420, 1_800],
    acv: [60_000, 210_000],
    salesEfficiency: [70, 92],
    burn: [0.9, 2.4],
    founder: [72, 92],
    product: [78, 94],
    tailwind: [76, 96],
    buyer: [72, 90],
    ai: [52, 78],
    switching: [74, 94],
    competitive: [56, 78],
    execution: [26, 50],
    revenueQuality: [78, 94],
    gtm: [74, 92],
    valueCreation: [46, 72],
    signalBiases: [72, 72, 78, 82, 54, 66],
    stageWeights: ['Growth', 'Late Growth', 'Late Growth', 'Late Growth'],
  },
}

const randomBetween = (rng: () => number, [min, max]: [number, number]) => min + (max - min) * rng()
const pick = <T,>(items: T[], rng: () => number) => items[Math.floor(rng() * items.length)] ?? items[0]

const buildCompanyName = (subsector: string, index: number, rng: () => number) => {
  const sanitizedSubsector = subsector.replace(/[^A-Za-z]/g, '')
  const prefix = pick(nameFragments.prefixes, rng)
  const middle = pick(nameFragments.middles, rng)
  const suffix = pick(nameFragments.suffixes, rng)

  return `${prefix}${middle}${suffix}${sanitizedSubsector.slice(0, 1)}${index}`
}

const buildFounderName = (rng: () => number) => `${pick(founderFirstNames, rng)} ${pick(founderLastNames, rng)}`

const inferPipelineStage = (score: number, signalStrength: number, index: number): PipelineStage => {
  if (score >= 92) {
    return index % 2 === 0 ? 'Memo Drafted' : 'Diligence'
  }

  if (score >= 86) {
    return signalStrength > 76 ? 'Diligence' : 'Intro Call'
  }

  if (score >= 78) {
    return 'Priority Outreach'
  }

  if (score >= 68) {
    return 'Screened'
  }

  if (score >= 55) {
    return 'New Signal'
  }

  return 'Pass / Monitor'
}

const inferOutreachStatus = (pipelineStage: PipelineStage): OutreachStatus => {
  switch (pipelineStage) {
    case 'Priority Outreach':
      return 'Drafted'
    case 'Intro Call':
      return 'Sent'
    case 'Diligence':
    case 'Memo Drafted':
      return 'Engaged'
    case 'Pass / Monitor':
      return 'Monitoring'
    default:
      return 'Not Started'
  }
}

const buildPainPoint = (definitionIndex: number, painPoints: string[]) => painPoints[definitionIndex % painPoints.length]
const buildValueProp = (definitionIndex: number, valueProps: string[]) => valueProps[definitionIndex % valueProps.length]

const buildProductDescription = (
  companyName: string,
  stage: Stage,
  subsector: string,
  targetCustomer: string,
  valueProp: string,
) =>
  `${companyName} is a ${stage.toLowerCase()} ${subsector.toLowerCase()} platform for ${targetCustomer} designed to ${valueProp.toLowerCase()}.`

const buildKeyRisks = (company: Company) => {
  const risks = [
    company.competitiveIntensityScore > 72 ? 'Crowded category dynamics could compress pricing power and win rates.' : '',
    company.executionRiskScore > 66 ? 'Operational complexity may rise faster than internal process maturity.' : '',
    company.burnMultiple > 2.6 ? 'Capital efficiency needs to improve before the next financing milestone.' : '',
    company.sector === 'Fintech & Payments' ? 'Regulatory or partner changes could disrupt onboarding and product velocity.' : '',
    company.sector === 'Healthcare IT' ? 'Implementation complexity can lengthen realized ROI despite clear pain.' : '',
    company.stage === 'Late Growth' ? 'Valuation expectations may be harder to underwrite than operating quality.' : '',
  ]

  return [...new Set(risks.filter(Boolean))].slice(0, 3)
}

const buildDiligenceQuestions = (company: Company) => {
  const questions = [
    `What evidence shows ${company.companyName} can sustain its best customer acquisition channels as it scales?`,
    `Which workflow or control point makes the product hardest to displace once deployed?`,
    `How much of current net revenue retention is driven by seat expansion versus new modules or pricing?`,
    company.competitiveIntensityScore > 72 ? 'What does the company win on in head-to-head evaluations against better-capitalized peers?' : '',
    company.burnMultiple > 2.6 ? 'What would need to change to improve burn efficiency without slowing the highest-quality growth?' : '',
    company.sector === 'Healthcare IT' ? 'How much implementation effort is required before customers see measurable ROI?' : '',
    company.sector === 'Fintech & Payments' ? 'Which regulatory or sponsor-bank dependencies most influence product velocity?' : '',
  ]

  return [...new Set(questions.filter(Boolean))].slice(0, 4)
}

const baseStageForArchetype = (profile: { stageWeights: Stage[] }, rng: () => number) => pick(profile.stageWeights, rng)

const buildBaseCompany = (
  sectorIndex: number,
  subsectorIndex: number,
  companyIndex: number,
  archetype: CompanyArchetype,
) => {
  const definition = sectorDefinitions[sectorIndex]
  const subsector = definition.subsectors[subsectorIndex]
  const rng = createRng((sectorIndex + 1) * 10_000 + (subsectorIndex + 1) * 1_000 + companyIndex * 97)
  const profile = archetypeProfiles[archetype]
  const stage = baseStageForArchetype(profile, rng)
  const stageMultiplier = stageCapitalMultiplier[stage]
  const companyName = buildCompanyName(subsector, companyIndex + subsectorIndex * 10 + sectorIndex * 100, rng)
  const targetCustomer = definition.targetCustomers[(companyIndex + subsectorIndex) % definition.targetCustomers.length]
  const painPoint = buildPainPoint(companyIndex + subsectorIndex, definition.painPoints)
  const valueProp = buildValueProp(companyIndex + sectorIndex, definition.valueProps)

  const estimatedARR = randomBetween(rng, profile.arr) * 1_000_000
  const arrGrowthRate = randomBetween(rng, profile.growth)
  const grossMargin = randomBetween(rng, profile.grossMargin)
  const netRevenueRetention = randomBetween(rng, profile.nrr)
  const averageContractValue = randomBetween(rng, profile.acv) + sectorBias[definition.sector].acv * 0.1
  const customerCount = Math.max(18, estimatedARR / Math.max(averageContractValue, 1))
  const salesEfficiencyScore = randomBetween(rng, profile.salesEfficiency)
  const burnMultiple = randomBetween(rng, profile.burn)
  const founderSignalScore = randomBetween(rng, profile.founder)
  const productDifferentiationScore = randomBetween(rng, profile.product)
  const marketTailwindScore = randomBetween(rng, profile.tailwind)
  const buyerUrgencyScore = clamp(randomBetween(rng, profile.buyer) * 0.85 + sectorBias[definition.sector].buyer * 0.15, 0, 100)
  const aiLeverageScore = clamp(randomBetween(rng, profile.ai) * 0.85 + sectorBias[definition.sector].ai * 0.15, 0, 100)
  const switchingCostScore = randomBetween(rng, profile.switching)
  const competitiveIntensityScore = clamp(
    randomBetween(rng, profile.competitive) * 0.82 + sectorBias[definition.sector].competition * 0.18,
    0,
    100,
  )
  const executionRiskScore = randomBetween(rng, profile.execution)
  const revenueQualityScore = randomBetween(rng, profile.revenueQuality)
  const gtmEfficiencyScore = randomBetween(rng, profile.gtm)
  const potentialValueCreationScore = randomBetween(rng, profile.valueCreation)
  const impliedMargin = clamp(grossMargin * 0.16 + (salesEfficiencyScore - 50) * 0.34 - burnMultiple * 11 - 12, -22, 30)
  const ruleOf40 = clamp(arrGrowthRate + impliedMargin, 5, 92)
  const fundingRaised = estimatedARR * (stageMultiplier + rng() * 1.35)
  const signalBiases = profile.signalBiases

  return {
    id: `comp-${sectorIndex + 1}-${subsectorIndex + 1}-${companyIndex + 1}`,
    companyName,
    founderName: buildFounderName(rng),
    sector: definition.sector,
    subsector,
    headquarters: pick(headquarters, rng),
    foundedYear: Math.round(2010 + rng() * 11),
    stage,
    archetype,
    estimatedARR: Math.round(estimatedARR),
    arrGrowthRate: round(arrGrowthRate, 10),
    grossMargin: round(grossMargin, 10),
    netRevenueRetention: round(netRevenueRetention, 10),
    customerCount: Math.round(customerCount),
    averageContractValue: Math.round(averageContractValue),
    salesEfficiencyScore: round(salesEfficiencyScore, 10),
    burnMultiple: round(burnMultiple, 10),
    ruleOf40: round(ruleOf40, 10),
    founderSignalScore: round(founderSignalScore, 10),
    productDifferentiationScore: round(productDifferentiationScore, 10),
    marketTailwindScore: round(marketTailwindScore, 10),
    buyerUrgencyScore: round(buyerUrgencyScore, 10),
    aiLeverageScore: round(aiLeverageScore, 10),
    switchingCostScore: round(switchingCostScore, 10),
    competitiveIntensityScore: round(competitiveIntensityScore, 10),
    executionRiskScore: round(executionRiskScore, 10),
    revenueQualityScore: round(revenueQualityScore, 10),
    gtmEfficiencyScore: round(gtmEfficiencyScore, 10),
    potentialValueCreationScore: round(potentialValueCreationScore, 10),
    lastFundingRound: `${stage} · ${fundingQuarterLabels[(sectorIndex + subsectorIndex + companyIndex) % fundingQuarterLabels.length]}`,
    fundingRaised: Math.round(fundingRaised),
    hiringGrowthSignal: Math.round(randomBetween(rng, [signalBiases[0] - 10, signalBiases[0] + 10])),
    productLaunchSignal: Math.round(randomBetween(rng, [signalBiases[1] - 10, signalBiases[1] + 10])),
    partnershipSignal: Math.round(randomBetween(rng, [signalBiases[2] - 10, signalBiases[2] + 10])),
    customerExpansionSignal: Math.round(randomBetween(rng, [signalBiases[3] - 10, signalBiases[3] + 10])),
    regulatoryCatalystSignal: Math.round(randomBetween(rng, [signalBiases[4] - 10, signalBiases[4] + 10])),
    categoryConsolidationSignal: Math.round(randomBetween(rng, [signalBiases[5] - 10, signalBiases[5] + 10])),
    targetCustomer,
    productDescription: buildProductDescription(companyName, stage, subsector, targetCustomer, valueProp),
    commercialPainPoint: painPoint[0].toUpperCase() + painPoint.slice(1),
    whyNow: '',
    keyRisks: [],
    diligenceQuestions: [],
    valueCreationAngles: [],
    recommendedNextStep: 'Build deeper market map',
    outreachStatus: 'Not Started',
    pipelineStage: 'New Signal',
    investmentScore: 0,
    priorityCategory: 'Pass for Now',
    scoreBreakdown: createEmptyBreakdown(),
    signalEvents: [],
  } satisfies Company
}

export const generateCompanies = (companiesPerSubsector = 7) => {
  const baseCompanies = sectorDefinitions.flatMap((definition, sectorIndex) =>
    definition.subsectors.flatMap((_, subsectorIndex) =>
      Array.from({ length: companiesPerSubsector }, (_, companyIndex) => {
        const archetype = archetypeRotation[(sectorIndex * 13 + subsectorIndex * 7 + companyIndex) % archetypeRotation.length]
        return buildBaseCompany(sectorIndex, subsectorIndex, companyIndex, archetype)
      }),
    ),
  )

  const rescored = rescoreCompanies(baseCompanies, defaultPriorityWeights)

  return rescored.map((company, index) => {
    const signalEvents = createSignalEvents(company, index)
    const signalStrength = signalEvents.reduce((sum, event) => sum + event.strength, 0) / Math.max(signalEvents.length, 1)
    const pipelineStage = inferPipelineStage(company.investmentScore, signalStrength, index)
    const outreachStatus = inferOutreachStatus(pipelineStage)
    const whyNow = generateWhyNowSynthesis({
      ...company,
      signalEvents,
    })
    const interimCompany: Company = {
      ...company,
      signalEvents,
      pipelineStage,
      outreachStatus,
      whyNow,
    }

    return {
      ...interimCompany,
      keyRisks: buildKeyRisks(interimCompany),
      diligenceQuestions: buildDiligenceQuestions(interimCompany),
      valueCreationAngles: generateValueCreationAngles(interimCompany),
    }
  })
}
