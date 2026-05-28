import type {
  OutreachStatus,
  OutreachTone,
  PipelineStage,
  PriorityCategory,
  RecommendedNextStep,
  Sector,
  Stage,
} from '../types/company'

export interface SectorDefinition {
  sector: Sector
  subsectors: string[]
  thesis: string
  tailwinds: string[]
  risks: string[]
  targetCustomers: string[]
  painPoints: string[]
  valueProps: string[]
}

export const sectorDefinitions: SectorDefinition[] = [
  {
    sector: 'Application Software',
    subsectors: [
      'Vertical SaaS',
      'Workflow Automation',
      'ERP Extensions',
      'Field Service Software',
      'Construction Software',
      'LegalTech',
      'HR / Workforce Software',
      'RevOps / Sales Productivity',
    ],
    thesis:
      'Application software is most compelling when the product becomes embedded in a daily workflow, expands through measurable ROI, and creates durable switching costs across data, process, and reporting.',
    tailwinds: ['Workflow digitization', 'AI-assisted back-office automation', 'Consolidation of fragmented point tools'],
    risks: ['Horizontal feature crowding', 'Longer buyer approval cycles', 'Module fatigue from incumbent suites'],
    targetCustomers: [
      'mid-market operations leaders',
      'enterprise finance teams',
      'distributed service organizations',
      'revenue leaders scaling repeatable playbooks',
    ],
    painPoints: [
      'manual workflows that break as teams scale',
      'siloed systems that hide customer and financial signals',
      'slow reporting cycles that delay operating decisions',
      'labor-intensive process handoffs across functions',
    ],
    valueProps: [
      'turn fragmented workflows into accountable systems of record',
      'reduce time-to-value with workflow automation and embedded analytics',
      'improve retention through mission-critical daily usage',
      'create expansion paths via adjacent modules and enterprise packaging',
    ],
  },
  {
    sector: 'Infrastructure & Security',
    subsectors: [
      'Cloud Security',
      'Identity & Access Management',
      'Data Security',
      'DevSecOps',
      'Compliance Automation',
      'Threat Detection',
      'Observability',
      'API Security',
    ],
    thesis:
      'Security and infrastructure platforms screen well when pain is acute, buyer urgency is non-discretionary, and the product can land with a wedge before expanding into a broader control plane.',
    tailwinds: ['Regulated security spend', 'Cloud complexity', 'Developer-led security adoption'],
    risks: ['Crowded categories', 'Point-solution fatigue', 'Incumbent platform bundling'],
    targetCustomers: [
      'security and platform engineering leaders',
      'compliance teams supporting enterprise sales',
      'CIO organizations modernizing cloud estates',
      'developer infrastructure teams under uptime pressure',
    ],
    painPoints: [
      'expanding cloud attack surfaces with limited headcount',
      'manual compliance evidence collection',
      'identity sprawl across modern applications and infrastructure',
      'insufficient visibility into production incidents and developer risk',
    ],
    valueProps: [
      'shorten detection and response loops',
      'automate compliance and governance workstreams',
      'replace fragmented telemetry with actionable risk context',
      'improve security coverage without linear headcount growth',
    ],
  },
  {
    sector: 'Healthcare IT',
    subsectors: [
      'Clinical Trial Operations',
      'Provider Workflow Automation',
      'Revenue Cycle Management',
      'Patient Engagement',
      'Healthcare Data Infrastructure',
      'Prior Authorization Automation',
      'Digital Therapeutics Infrastructure',
      'Pharma Commercial Analytics',
    ],
    thesis:
      'Healthcare IT is attractive where software reduces administrative friction, improves reimbursement capture, or automates regulated workflows with clear ROI for providers, payors, or life sciences customers.',
    tailwinds: ['Administrative cost pressure', 'Provider labor shortages', 'Regulatory workflow modernization'],
    risks: ['Implementation complexity', 'Long procurement cycles', 'Interoperability dependencies'],
    targetCustomers: [
      'health systems and provider groups',
      'revenue cycle and access teams',
      'pharma commercial operations leaders',
      'digital health operators navigating payer workflows',
    ],
    painPoints: [
      'labor-intensive workflows that delay care or reimbursement',
      'fragmented clinical and administrative data',
      'slow prior authorization and claims cycles',
      'manual compliance reporting under evolving regulation',
    ],
    valueProps: [
      'remove repetitive administrative burden from care teams',
      'improve revenue capture and throughput',
      'turn healthcare data into operational insight',
      'link workflow automation to measurable ROI and provider capacity gains',
    ],
  },
  {
    sector: 'Fintech & Payments',
    subsectors: [
      'B2B Payments',
      'Embedded Finance',
      'Fraud / Risk Infrastructure',
      'WealthTech',
      'SMB Finance Tools',
      'Compliance / RegTech',
      'Billing Infrastructure',
      'Payment Orchestration',
    ],
    thesis:
      'Fintech infrastructure screens well when revenue quality is high, the product improves a core transaction flow, and regulatory complexity creates a wedge rather than an unmanageable execution burden.',
    tailwinds: ['Software-led financial workflows', 'Embedded payments adoption', 'Risk and compliance automation'],
    risks: ['Regulatory shifts', 'Platform dependency', 'Margin compression from competitive take rates'],
    targetCustomers: [
      'software platforms embedding financial workflows',
      'finance teams modernizing transaction operations',
      'risk organizations managing payment losses',
      'SMB-focused fintech operators',
    ],
    painPoints: [
      'fragmented payment stacks and reconciliation work',
      'high fraud losses or manual risk reviews',
      'inefficient billing and collections processes',
      'compliance burden slowing go-to-market',
    ],
    valueProps: [
      'increase transaction visibility and control',
      'improve conversion with better payment routing and orchestration',
      'reduce manual finance operations',
      'turn compliance into a productized growth enabler',
    ],
  },
  {
    sector: 'Frontier Technologies',
    subsectors: [
      'AI Infrastructure',
      'Robotics Software',
      'Industrial AI',
      'Climate Software',
      'Developer Tools',
      'Data Platforms',
      'Autonomous Systems Software',
      'Simulation / Digital Twin Platforms',
    ],
    thesis:
      'Frontier technology categories are compelling when the product addresses an urgent bottleneck, technical differentiation is real, and the team can translate product leadership into a scalable go-to-market motion.',
    tailwinds: ['Enterprise AI adoption', 'Industrial digitization', 'Developer productivity modernization'],
    risks: ['Long sales cycles', 'Category education requirements', 'Capital intensity in emerging markets'],
    targetCustomers: [
      'technical executives scaling AI and data platforms',
      'industrial operators digitizing field environments',
      'product and engineering teams seeking leverage',
      'mission-critical infrastructure owners',
    ],
    painPoints: [
      'high-complexity systems with limited real-time visibility',
      'slow developer iteration due to brittle tooling',
      'difficulty operationalizing AI into measurable ROI',
      'manual processes in capital-intensive environments',
    ],
    valueProps: [
      'create measurable leverage for technical teams',
      'compress deployment time for complex systems',
      'improve asset utilization through intelligence and automation',
      'turn novel technology into repeatable enterprise value',
    ],
  },
]

export const sectorOrder = sectorDefinitions.map((definition) => definition.sector)
export const subsectorToSector = new Map(
  sectorDefinitions.flatMap((definition) =>
    definition.subsectors.map((subsector) => [subsector, definition.sector] as const),
  ),
)

export const stages: Stage[] = ['Series B', 'Series C', 'Growth', 'Late Growth']
export const priorityCategories: PriorityCategory[] = [
  'Priority Outreach',
  'Diligence Watchlist',
  'Market Monitor',
  'Pass for Now',
]
export const pipelineStages: PipelineStage[] = [
  'New Signal',
  'Screened',
  'Priority Outreach',
  'Intro Call',
  'Diligence',
  'Memo Drafted',
  'Pass / Monitor',
]
export const outreachStatuses: OutreachStatus[] = ['Not Started', 'Drafted', 'Sent', 'Engaged', 'Monitoring']
export const outreachTones: OutreachTone[] = ['Casual', 'Investor professional', 'Founder-friendly', 'Concise']
export const recommendedNextSteps: RecommendedNextStep[] = [
  'Reach out to founder',
  'Build deeper market map',
  'Monitor next funding round',
  'Validate customer references',
  'Compare against category leaders',
  'Pass for now',
  'Draft memo',
  'Explore value creation plan',
]

export const headquarters = [
  'San Francisco, CA',
  'New York, NY',
  'Boston, MA',
  'Austin, TX',
  'Chicago, IL',
  'Seattle, WA',
  'Denver, CO',
  'Atlanta, GA',
  'Los Angeles, CA',
  'Salt Lake City, UT',
  'Washington, DC',
  'Raleigh, NC',
]

export const founderFirstNames = [
  'Avery',
  'Jordan',
  'Cameron',
  'Taylor',
  'Morgan',
  'Reese',
  'Parker',
  'Kai',
  'Riley',
  'Quinn',
  'Harper',
  'Devon',
  'Finley',
  'Rowan',
  'Sage',
  'Blake',
]

export const founderLastNames = [
  'Marlow',
  'Patel',
  'Kim',
  'Santos',
  'Nguyen',
  'Brooks',
  'Shah',
  'Turner',
  'Lopez',
  'Reid',
  'Choi',
  'Bennett',
  'Clark',
  'Singh',
  'Carter',
  'Diaz',
]
