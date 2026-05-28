import { useDeferredValue } from 'react'
import type { Company } from '../types/company'
import type { CompanyFilters, CompanySortKey, SortConfig } from '../types/scoring'

const sortValue = (company: Company, key: CompanySortKey) => company[key]

export const useFilteredCompanies = (companies: Company[], filters: CompanyFilters, sortConfig: SortConfig) => {
  const deferredSearch = useDeferredValue(filters.search)

  return [...companies]
    .filter((company) => {
      const normalizedSearch = deferredSearch.trim().toLowerCase()
      const matchesSearch =
        normalizedSearch.length === 0
          ? true
          : [
              company.companyName,
              company.productDescription,
              company.targetCustomer,
              company.commercialPainPoint,
              company.subsector,
            ]
              .join(' ')
              .toLowerCase()
              .includes(normalizedSearch)

      return (
        matchesSearch &&
        (filters.sector === 'All' || company.sector === filters.sector) &&
        (filters.subsector === 'All' || company.subsector === filters.subsector) &&
        (filters.stage === 'All' || company.stage === filters.stage) &&
        (filters.priorityCategory === 'All' || company.priorityCategory === filters.priorityCategory) &&
        (filters.pipelineStage === 'All' || company.pipelineStage === filters.pipelineStage) &&
        (filters.outreachStatus === 'All' || company.outreachStatus === filters.outreachStatus) &&
        company.investmentScore >= filters.scoreRange[0] &&
        company.investmentScore <= filters.scoreRange[1] &&
        company.estimatedARR >= filters.arrRange[0] * 1_000_000 &&
        company.estimatedARR <= filters.arrRange[1] * 1_000_000 &&
        company.arrGrowthRate >= filters.growthRange[0] &&
        company.arrGrowthRate <= filters.growthRange[1] &&
        company.netRevenueRetention >= filters.nrrRange[0] &&
        company.netRevenueRetention <= filters.nrrRange[1]
      )
    })
    .sort((left, right) => {
      const leftValue = sortValue(left, sortConfig.key)
      const rightValue = sortValue(right, sortConfig.key)

      if (typeof leftValue === 'string' && typeof rightValue === 'string') {
        const comparison = leftValue.localeCompare(rightValue)
        return sortConfig.direction === 'asc' ? comparison : comparison * -1
      }

      const comparison = Number(leftValue) - Number(rightValue)
      return sortConfig.direction === 'asc' ? comparison : comparison * -1
    })
}
