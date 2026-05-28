import { sectorDefinitions, stages, pipelineStages, priorityCategories, outreachStatuses } from '../../data/sectors'
import type { CompanyFilters } from '../../types/scoring'

interface FilterPanelProps {
  filters: CompanyFilters
  subsectors: string[]
  onChange: (nextFilters: CompanyFilters) => void
}

const inputClassName =
  'rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-signal/35'

export const FilterPanel = ({ filters, subsectors, onChange }: FilterPanelProps) => {
  const updateRange = (key: 'scoreRange' | 'arrRange' | 'growthRange' | 'nrrRange', index: 0 | 1, value: number) => {
    const nextRange = [...filters[key]] as [number, number]
    nextRange[index] = value
    onChange({ ...filters, [key]: nextRange })
  }

  return (
    <div className="rounded-[30px] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <input
          className={inputClassName}
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
          placeholder="Search company, product, customer, or pain point"
        />

        <select
          className={inputClassName}
          value={filters.sector}
          onChange={(event) => onChange({ ...filters, sector: event.target.value as CompanyFilters['sector'], subsector: 'All' })}
        >
          <option value="All">All sectors</option>
          {sectorDefinitions.map((definition) => (
            <option key={definition.sector} value={definition.sector}>
              {definition.sector}
            </option>
          ))}
        </select>

        <select
          className={inputClassName}
          value={filters.subsector}
          onChange={(event) => onChange({ ...filters, subsector: event.target.value })}
        >
          <option value="All">All subsectors</option>
          {subsectors.map((subsector) => (
            <option key={subsector} value={subsector}>
              {subsector}
            </option>
          ))}
        </select>

        <select
          className={inputClassName}
          value={filters.stage}
          onChange={(event) => onChange({ ...filters, stage: event.target.value as CompanyFilters['stage'] })}
        >
          <option value="All">All stages</option>
          {stages.map((stage) => (
            <option key={stage} value={stage}>
              {stage}
            </option>
          ))}
        </select>

        <select
          className={inputClassName}
          value={filters.priorityCategory}
          onChange={(event) => onChange({ ...filters, priorityCategory: event.target.value as CompanyFilters['priorityCategory'] })}
        >
          <option value="All">All priority buckets</option>
          {priorityCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          className={inputClassName}
          value={filters.pipelineStage}
          onChange={(event) => onChange({ ...filters, pipelineStage: event.target.value as CompanyFilters['pipelineStage'] })}
        >
          <option value="All">All pipeline stages</option>
          {pipelineStages.map((stage) => (
            <option key={stage} value={stage}>
              {stage}
            </option>
          ))}
        </select>

        <select
          className={inputClassName}
          value={filters.outreachStatus}
          onChange={(event) => onChange({ ...filters, outreachStatus: event.target.value as CompanyFilters['outreachStatus'] })}
        >
          <option value="All">All outreach statuses</option>
          {outreachStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button
          onClick={() =>
            onChange({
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
            })
          }
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
        >
          Reset Filters
        </button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="rounded-[22px] border border-white/10 bg-black/20 p-4 text-sm">
          <span className="text-slate-400">Investment score range</span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <input className={inputClassName} type="number" value={filters.scoreRange[0]} onChange={(event) => updateRange('scoreRange', 0, Number(event.target.value))} />
            <input className={inputClassName} type="number" value={filters.scoreRange[1]} onChange={(event) => updateRange('scoreRange', 1, Number(event.target.value))} />
          </div>
        </label>
        <label className="rounded-[22px] border border-white/10 bg-black/20 p-4 text-sm">
          <span className="text-slate-400">ARR range ($M)</span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <input className={inputClassName} type="number" value={filters.arrRange[0]} onChange={(event) => updateRange('arrRange', 0, Number(event.target.value))} />
            <input className={inputClassName} type="number" value={filters.arrRange[1]} onChange={(event) => updateRange('arrRange', 1, Number(event.target.value))} />
          </div>
        </label>
        <label className="rounded-[22px] border border-white/10 bg-black/20 p-4 text-sm">
          <span className="text-slate-400">Growth range (%)</span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <input className={inputClassName} type="number" value={filters.growthRange[0]} onChange={(event) => updateRange('growthRange', 0, Number(event.target.value))} />
            <input className={inputClassName} type="number" value={filters.growthRange[1]} onChange={(event) => updateRange('growthRange', 1, Number(event.target.value))} />
          </div>
        </label>
        <label className="rounded-[22px] border border-white/10 bg-black/20 p-4 text-sm">
          <span className="text-slate-400">NRR range (%)</span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <input className={inputClassName} type="number" value={filters.nrrRange[0]} onChange={(event) => updateRange('nrrRange', 0, Number(event.target.value))} />
            <input className={inputClassName} type="number" value={filters.nrrRange[1]} onChange={(event) => updateRange('nrrRange', 1, Number(event.target.value))} />
          </div>
        </label>
      </div>
    </div>
  )
}
