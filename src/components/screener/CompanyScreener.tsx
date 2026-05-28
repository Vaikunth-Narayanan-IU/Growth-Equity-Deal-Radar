import type { Company } from '../../types/company'
import type { CompanyFilters, CompanySortKey, SortConfig } from '../../types/scoring'
import { SectionHeader } from '../ui/SectionHeader'
import { FilterPanel } from './FilterPanel'
import { CompanyTable } from './CompanyTable'

interface CompanyScreenerProps {
  companies: Company[]
  filters: CompanyFilters
  sortConfig: SortConfig
  subsectors: string[]
  onChangeFilters: (filters: CompanyFilters) => void
  onSort: (key: CompanySortKey) => void
  onSelectCompany: (company: Company) => void
}

export const CompanyScreener = ({
  companies,
  filters,
  sortConfig,
  subsectors,
  onChangeFilters,
  onSort,
  onSelectCompany,
}: CompanyScreenerProps) => (
  <section id="company-screener" className="mt-24 scroll-mt-32">
    <SectionHeader
      eyebrow="Company Screener"
      title="Filter, sort, and rank the private company universe"
      description="This screener is built to turn messy market coverage into an actionable target list. Filters and sort order directly affect which companies surface for outreach and memo drafting."
    />
    <div className="space-y-6">
      <FilterPanel filters={filters} subsectors={subsectors} onChange={onChangeFilters} />
      <CompanyTable companies={companies} sortConfig={sortConfig} onSort={onSort} onSelectCompany={onSelectCompany} />
    </div>
  </section>
)
