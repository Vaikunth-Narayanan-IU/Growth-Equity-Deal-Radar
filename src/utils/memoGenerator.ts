import type { Company } from '../types/company'
import { formatCompactCurrency, formatMultiple, formatPercent } from './formatting'

export interface MemoSection {
  title: string
  content: string
}

export interface InvestmentMemo {
  title: string
  subtitle: string
  sections: MemoSection[]
  text: string
}

export const generateInvestmentMemo = (company: Company): InvestmentMemo => {
  const sections: MemoSection[] = [
    {
      title: 'Situation',
      content: `${company.companyName} is a ${company.stage.toLowerCase()} ${company.subsector.toLowerCase()} business serving ${company.targetCustomer}. The company appears to be building around ${company.commercialPainPoint.toLowerCase()}.`,
    },
    {
      title: 'Why now',
      content: company.whyNow,
    },
    {
      title: 'Investment thesis',
      content: `${company.companyName} screens well where mission-critical workflow ownership, commercial urgency, and realistic value creation levers intersect. The current prioritization score reflects strength in product relevance, market timing, and commercial quality rather than any valuation view.`,
    },
    {
      title: 'Market attractiveness',
      content: `Market attractiveness scores ${company.scoreBreakdown.marketAttractiveness.toFixed(1)} driven by ${company.subsector.toLowerCase()} demand, ${company.arrGrowthRate.toFixed(0)}% ARR growth, and visible commercial signals.`,
    },
    {
      title: 'Product differentiation',
      content: `Product differentiation scores ${company.productDifferentiationScore.toFixed(1)} with switching costs at ${company.switchingCostScore.toFixed(1)} and buyer urgency at ${company.buyerUrgencyScore.toFixed(1)}.`,
    },
    {
      title: 'Commercial traction',
      content: `Estimated ARR is ${formatCompactCurrency(company.estimatedARR)} with ${formatPercent(company.netRevenueRetention)} NRR, ${formatPercent(company.grossMargin)} gross margin, and a ${formatMultiple(company.burnMultiple)} burn multiple.`,
    },
    {
      title: 'Key metrics',
      content: `Rule of 40: ${formatPercent(company.ruleOf40)}. Average contract value: ${formatCompactCurrency(company.averageContractValue)}. Customer count: ${company.customerCount.toFixed(0)}. Funding raised: ${formatCompactCurrency(company.fundingRaised)}.`,
    },
    {
      title: 'Risks',
      content: company.keyRisks.join(' '),
    },
    {
      title: 'Diligence questions',
      content: company.diligenceQuestions.join(' '),
    },
    {
      title: 'Value creation opportunities',
      content: company.valueCreationAngles.join(' '),
    },
    {
      title: 'Recommended next step',
      content: company.recommendedNextStep,
    },
  ]

  const text = [
    `${company.companyName} | ${company.sector} | ${company.stage}`,
    `${company.productDescription}`,
    '',
    ...sections.flatMap((section) => [`${section.title}`, section.content, '']),
  ].join('\n')

  return {
    title: `${company.companyName} Investment Memo`,
    subtitle: `${company.sector} · ${company.stage} · Score ${company.investmentScore.toFixed(1)}`,
    sections,
    text,
  }
}
