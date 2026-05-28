import { ArrowDown, ArrowUp } from 'lucide-react'
import type { Company } from '../../types/company'
import type { CompanySortKey, SortConfig } from '../../types/scoring'
import { formatCompactCurrency, formatPercentOneDecimal } from '../../utils/formatting'
import { Badge } from '../ui/Badge'
import { ScorePill } from '../ui/ScorePill'

interface CompanyTableProps {
  companies: Company[]
  sortConfig: SortConfig
  onSort: (key: CompanySortKey) => void
  onSelectCompany: (company: Company) => void
}

const columns: Array<{ key: CompanySortKey | 'company'; label: string }> = [
  { key: 'company', label: 'Company' },
  { key: 'estimatedARR', label: 'ARR' },
  { key: 'arrGrowthRate', label: 'Growth' },
  { key: 'netRevenueRetention', label: 'NRR' },
  { key: 'grossMargin', label: 'Gross Margin' },
  { key: 'ruleOf40', label: 'Rule of 40' },
  { key: 'investmentScore', label: 'Investment Score' },
  { key: 'competitiveIntensityScore', label: 'Competitive Intensity' },
]

export const CompanyTable = ({ companies, sortConfig, onSort, onSelectCompany }: CompanyTableProps) => (
  <div className="overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.045] shadow-panel backdrop-blur">
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-white/10">
        <thead className="bg-black/20">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                {column.key === 'company' ? (
                  column.label
                ) : (
                  <button onClick={() => onSort(column.key as CompanySortKey)} className="inline-flex items-center gap-2">
                    {column.label}
                    {sortConfig.key === column.key ? (
                      sortConfig.direction === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                    ) : null}
                  </button>
                )}
              </th>
            ))}
            <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Priority
            </th>
            <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Recommended Next Step
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {companies.map((company) => (
            <tr
              key={company.id}
              onClick={() => onSelectCompany(company)}
              className="cursor-pointer transition hover:bg-white/[0.035]"
            >
              <td className="px-5 py-4">
                <p className="font-semibold text-white">{company.companyName}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {company.sector} · {company.subsector} · {company.stage}
                </p>
              </td>
              <td className="px-5 py-4 text-sm text-slate-200">{formatCompactCurrency(company.estimatedARR)}</td>
              <td className="px-5 py-4 text-sm text-slate-200">{formatPercentOneDecimal(company.arrGrowthRate)}</td>
              <td className="px-5 py-4 text-sm text-slate-200">{formatPercentOneDecimal(company.netRevenueRetention)}</td>
              <td className="px-5 py-4 text-sm text-slate-200">{formatPercentOneDecimal(company.grossMargin)}</td>
              <td className="px-5 py-4 text-sm text-slate-200">{formatPercentOneDecimal(company.ruleOf40)}</td>
              <td className="px-5 py-4 text-sm text-slate-200">
                <ScorePill score={company.investmentScore} />
              </td>
              <td className="px-5 py-4 text-sm text-slate-200">{company.competitiveIntensityScore.toFixed(1)}</td>
              <td className="px-5 py-4 text-sm">
                <Badge label={company.priorityCategory} tone={company.priorityCategory === 'Priority Outreach' ? 'positive' : company.priorityCategory === 'Diligence Watchlist' ? 'default' : company.priorityCategory === 'Market Monitor' ? 'premium' : 'danger'} />
              </td>
              <td className="px-5 py-4 text-sm text-slate-300">{company.recommendedNextStep}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)
