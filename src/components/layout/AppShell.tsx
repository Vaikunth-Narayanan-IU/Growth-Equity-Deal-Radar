import type { ReactNode } from 'react'
import { AnimatedBackground } from './AnimatedBackground'
import { Navbar } from './Navbar'

interface AppShellProps {
  sections: Array<{ id: string; label: string }>
  activeSection: string
  onNavigate: (sectionId: string) => void
  children: ReactNode
}

export const AppShell = ({ sections, activeSection, onNavigate, children }: AppShellProps) => (
  <div className="min-h-screen bg-obsidian text-white">
    <AnimatedBackground />
    <div className="relative z-10">
      <Navbar sections={sections} activeSection={activeSection} onNavigate={onNavigate} />
      <main className="mx-auto max-w-[1500px] px-4 pb-24 pt-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  </div>
)
