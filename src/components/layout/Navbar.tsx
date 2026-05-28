import clsx from 'clsx'
import { motion } from 'framer-motion'

interface NavbarProps {
  sections: Array<{ id: string; label: string }>
  activeSection: string
  onNavigate: (sectionId: string) => void
}

export const Navbar = ({ sections, activeSection, onNavigate }: NavbarProps) => (
  <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
    <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">Portfolio Project</p>
          <h1 className="font-display text-xl text-white">Growth Equity Deal Radar</h1>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          Synthetic deal sourcing workbench
        </span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => onNavigate(section.id)}
            className={clsx(
              'relative whitespace-nowrap rounded-full px-4 py-2 text-sm transition',
              activeSection === section.id ? 'text-white' : 'text-slate-400 hover:text-slate-200',
            )}
          >
            {activeSection === section.id ? (
              <motion.span
                layoutId="active-nav-pill"
                className="absolute inset-0 rounded-full border border-signal/30 bg-signal/12"
                transition={{ type: 'spring', stiffness: 240, damping: 26 }}
              />
            ) : null}
            <span className="relative z-10">{section.label}</span>
          </button>
        ))}
      </div>
    </div>
  </header>
)
