import { AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { CompanyDrawer } from './components/company/CompanyDrawer'
import { TargetProfile } from './components/company/TargetProfile'
import { CommandCenter } from './components/dashboard/CommandCenter'
import { LoadingIntro } from './components/dashboard/LoadingIntro'
import { PriorityEngine } from './components/dashboard/PriorityEngine'
import { SignalFeed } from './components/dashboard/SignalFeed'
import { AppShell } from './components/layout/AppShell'
import { Footer } from './components/layout/Footer'
import { MarketMap } from './components/market/MarketMap'
import { MemoGenerator } from './components/memo/MemoGenerator'
import { Methodology } from './components/methodology/Methodology'
import { DealPipeline } from './components/pipeline/DealPipeline'
import { OutreachGenerator } from './components/outreach/OutreachGenerator'
import { CompanyScreener } from './components/screener/CompanyScreener'
import { ValueCreationPlan } from './components/valueCreation/ValueCreationPlan'
import { generateCompanies } from './data/generateCompanies'
import { sectorDefinitions } from './data/sectors'
import { useFilteredCompanies } from './hooks/useFilteredCompanies'
import type { Company, Sector } from './types/company'
import type { CompanyFilters, CompanySortKey, SortConfig } from './types/scoring'
import { defaultPriorityWeights, getHighestScoringSector, rescoreCompanies } from './utils/scoring'

const baseCompanies = generateCompanies()

const sections = [
  { id: 'command-center', label: 'Command Center' },
  { id: 'market-map', label: 'Market Map' },
  { id: 'company-screener', label: 'Company Screener' },
  { id: 'deal-pipeline', label: 'Deal Pipeline' },
  { id: 'target-profile', label: 'Target Profile' },
  { id: 'signal-intelligence', label: 'Signal Intelligence' },
  { id: 'founder-outreach', label: 'Founder Outreach' },
  { id: 'investment-memo', label: 'Investment Memo' },
  { id: 'value-creation-plan', label: 'Value Creation Plan' },
  { id: 'priority-engine', label: 'Priority Engine' },
  { id: 'methodology', label: 'Methodology' },
]

const defaultFilters: CompanyFilters = {
  search: '',
  sector: 'All',
  subsector: 'All',
  stage: 'All',
  scoreRange: [0, 100],
  arrRange: [0, 250],
  growthRange: [0, 120],
  nrrRange: [90, 140],
  priorityCategory: 'All',
  pipelineStage: 'All',
  outreachStatus: 'All',
}

function App() {
  const [isBooting, setIsBooting] = useState(true)
  const [weights, setWeights] = useState(defaultPriorityWeights)
  const [filters, setFilters] = useState<CompanyFilters>(defaultFilters)
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'investmentScore', direction: 'desc' })
  const [selectedCompanyId, setSelectedCompanyId] = useState(baseCompanies[0]?.id ?? '')
  const [drawerCompanyId, setDrawerCompanyId] = useState<string | null>(null)
  const [marketSector, setMarketSector] = useState<Sector>('Application Software')
  const [pipelineSectorFilter, setPipelineSectorFilter] = useState<Sector | 'All'>('All')
  const [outreachDraftCount, setOutreachDraftCount] = useState(0)
  const [activeSection, setActiveSection] = useState(sections[0].id)

  const companies = rescoreCompanies(baseCompanies, weights)
  const filteredCompanies = useFilteredCompanies(companies, filters, sortConfig)
  const selectedCompany = companies.find((company) => company.id === selectedCompanyId) ?? companies[0]
  const drawerCompany = companies.find((company) => company.id === drawerCompanyId) ?? null

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsBooting(false), 1700)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]

        if (visible?.target.id) {
          setActiveSection(visible.target.id)
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.25, 0.4, 0.7],
      },
    )

    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  const subsectors =
    filters.sector === 'All'
      ? sectorDefinitions.flatMap((definition) => definition.subsectors)
      : sectorDefinitions.find((definition) => definition.sector === filters.sector)?.subsectors ?? []

  const handleSort = (key: CompanySortKey) => {
    setSortConfig((current) => ({
      key,
      direction: current.key === key && current.direction === 'desc' ? 'asc' : 'desc',
    }))
  }

  const handleSelectCompany = (company: Company) => {
    setSelectedCompanyId(company.id)
  }

  const handleOpenCompany = (company: Company) => {
    setSelectedCompanyId(company.id)
    setDrawerCompanyId(company.id)
  }

  const handleNavigate = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (!selectedCompany) {
    return null
  }

  return (
    <>
      <AnimatePresence>{isBooting ? <LoadingIntro /> : null}</AnimatePresence>

      <AppShell sections={sections} activeSection={activeSection} onNavigate={handleNavigate}>
        <CommandCenter
          companies={companies}
          outreachDraftCount={outreachDraftCount}
          highestScoringSector={getHighestScoringSector(companies)}
          onNavigate={handleNavigate}
        />

        <MarketMap
          companies={companies}
          sector={marketSector}
          onChangeSector={setMarketSector}
          onSelectCompany={handleOpenCompany}
        />

        {filteredCompanies.length === 0 ? (
          <div className="mt-8 rounded-[26px] border border-premium/30 bg-premium/10 px-5 py-4 text-sm text-premium">
            No companies matched the current screener filters. The broader command center remains visible while the table waits for a wider filter set.
          </div>
        ) : null}

        <CompanyScreener
          companies={filteredCompanies}
          filters={filters}
          sortConfig={sortConfig}
          subsectors={subsectors}
          onChangeFilters={setFilters}
          onSort={handleSort}
          onSelectCompany={handleOpenCompany}
        />

        <DealPipeline
          companies={companies}
          sectorFilter={pipelineSectorFilter}
          onChangeSectorFilter={setPipelineSectorFilter}
          onSelectCompany={handleOpenCompany}
        />

        <TargetProfile company={selectedCompany} onOpenDrawer={() => setDrawerCompanyId(selectedCompany.id)} onNavigate={handleNavigate} />

        <SignalFeed companies={companies} selectedCompany={selectedCompany} onSelectCompany={handleSelectCompany} />

        <OutreachGenerator
          companies={companies}
          company={selectedCompany}
          onSelectCompany={handleSelectCompany}
          onDraftGenerated={() => setOutreachDraftCount((current) => current + 1)}
        />

        <MemoGenerator companies={companies} company={selectedCompany} onSelectCompany={handleSelectCompany} />

        <ValueCreationPlan company={selectedCompany} />

        <PriorityEngine
          companies={companies}
          selectedCompany={selectedCompany}
          weights={weights}
          onChangeWeights={setWeights}
          onSelectCompany={handleSelectCompany}
        />

        <Methodology />
        <Footer />
      </AppShell>

      <CompanyDrawer company={drawerCompany} onClose={() => setDrawerCompanyId(null)} />
    </>
  )
}

export default App
