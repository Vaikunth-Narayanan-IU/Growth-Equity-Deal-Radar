import type { SectorDefinition } from '../../data/sectors'
import { Badge } from '../ui/Badge'

interface SectorThesisPanelProps {
  definition: SectorDefinition
}

export const SectorThesisPanel = ({ definition }: SectorThesisPanelProps) => (
  <div className="rounded-[30px] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur">
    <div className="flex flex-wrap items-center gap-3">
      <Badge label={definition.sector} tone="premium" />
      {definition.tailwinds.slice(0, 2).map((tailwind) => (
        <Badge key={tailwind} label={tailwind} tone="positive" />
      ))}
    </div>
    <h3 className="mt-5 font-display text-2xl text-white">{definition.sector} Thesis</h3>
    <p className="mt-4 text-base leading-7 text-slate-300">{definition.thesis}</p>
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <div className="rounded-[22px] border border-white/10 bg-black/20 p-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Main Tailwinds</p>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
          {definition.tailwinds.map((tailwind) => (
            <li key={tailwind}>{tailwind}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-[22px] border border-white/10 bg-black/20 p-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Main Risks</p>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
          {definition.risks.map((risk) => (
            <li key={risk}>{risk}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
)
