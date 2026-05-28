import type { Company, OutreachTone } from '../types/company'

export interface OutreachDraft {
  message: string
  whyThisWorks: string
  discoveryQuestions: string[]
  customerQuestions: string[]
  marketQuestions: string[]
}

const anglePrompts = [
  'commercial traction',
  'workflow pain and retention',
  'platform expansion and AI leverage',
]

const introLineByTone: Record<OutreachTone, string> = {
  Casual: 'I came across',
  'Investor professional': 'I have been following',
  'Founder-friendly': 'I recently spent time looking at',
  Concise: 'I found',
}

const closeByTone: Record<OutreachTone, string> = {
  Casual: 'Would love to compare notes when convenient.',
  'Investor professional': 'I would value the chance to learn more if a conversation would be useful.',
  'Founder-friendly': 'Would enjoy hearing how you are thinking about the next phase of growth.',
  Concise: 'Open to a short conversation if helpful.',
}

export const generateOutreachDraft = (company: Company, tone: OutreachTone, angleIndex = 0): OutreachDraft => {
  const topSignals = company.signalEvents.slice(0, 2).map((event) => event.type.toLowerCase())
  const firstSignal = topSignals[0] ?? 'product momentum'
  const secondSignal = topSignals[1] ?? 'customer expansion'
  const angle = anglePrompts[angleIndex % anglePrompts.length]

  const message = [
    `Hi ${company.founderName.split(' ')[0]}/Team,`,
    '',
    `${introLineByTone[tone]} ${company.companyName} while looking at ${company.sector.toLowerCase()} companies in ${company.subsector.toLowerCase()} focused on ${company.commercialPainPoint.toLowerCase()}. The combination of ${firstSignal}, ${secondSignal}, and the broader why-now around ${angle} stood out.`,
    '',
    `I’d love to learn more about how you’re thinking about growth in ${company.subsector.toLowerCase()} and where the business is headed over the next 12–18 months.`,
    '',
    closeByTone[tone],
    '',
    'Best,',
    '[Name]',
  ].join('\n')

  return {
    message,
    whyThisWorks:
      'The note is short, specific, and grounded in observed signals rather than generic praise. It signals informed interest without over-claiming conviction.',
    discoveryQuestions: [
      `Which buyer persona is pulling hardest for ${company.companyName} today, and how has that changed over the last year?`,
      `What is driving the best expansion outcomes across your installed base?`,
      `Where do you see the biggest constraint to sustaining ${company.arrGrowthRate.toFixed(0)}% growth over the next 12 months?`,
    ],
    customerQuestions: [
      `How quickly did the product show ROI once deployed into the workflow?`,
      'What would break operationally if the product were removed tomorrow?',
      'How does the company compare against the closest alternative on implementation speed and day-to-day usage?',
    ],
    marketQuestions: [
      `Is the current category expanding because buyer urgency is rising, or because more vendors are selling into the same budget line?`,
      `What does a durable winner in ${company.subsector.toLowerCase()} need beyond feature breadth?`,
      'Which adjacent workflows are most likely to consolidate into the winning platform over time?',
    ],
  }
}
