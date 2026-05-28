import { useState } from 'react'
import type { Company } from '../../types/company'
import { generateInvestmentMemo } from '../../utils/memoGenerator'
import { ChartCard } from '../ui/ChartCard'
import { SectionHeader } from '../ui/SectionHeader'

interface MemoGeneratorProps {
  companies: Company[]
  company: Company
  onSelectCompany: (company: Company) => void
}

export const MemoGenerator = ({ companies, company, onSelectCompany }: MemoGeneratorProps) => {
  const [showMemo, setShowMemo] = useState(false)
  const memo = generateInvestmentMemo(company)

  return (
    <section id="investment-memo" className="mt-24 scroll-mt-32">
      <SectionHeader
        eyebrow="Investment Memo"
        title="One-click analyst memo generation"
        description="The memo generator uses the same synthetic company data and current scoring output to create a crisp first-pass investment note suitable for internal discussion."
      />

      <div className="grid gap-6 xl:grid-cols-[0.86fr_1.14fr]">
        <ChartCard title="Memo Controls" description="Select a company, generate a memo, then copy, download, or print it.">
          <div className="space-y-4">
            <select
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none"
              value={company.id}
              onChange={(event) => {
                const nextCompany = companies.find((item) => item.id === event.target.value)
                if (nextCompany) {
                  onSelectCompany(nextCompany)
                  setShowMemo(false)
                }
              }}
            >
              {companies.slice(0, 50).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.companyName} · Score {item.investmentScore.toFixed(1)}
                </option>
              ))}
            </select>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setShowMemo(true)}
                className="rounded-full border border-signal/30 bg-signal px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Generate Investment Memo
              </button>
              <button
                onClick={async () => navigator.clipboard.writeText(memo.text)}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Copy memo
              </button>
              <button
                onClick={() => {
                  const blob = new Blob([memo.text], { type: 'text/plain;charset=utf-8' })
                  const url = URL.createObjectURL(blob)
                  const link = document.createElement('a')
                  link.href = url
                  link.download = `${company.companyName.toLowerCase()}-investment-memo.txt`
                  link.click()
                  URL.revokeObjectURL(url)
                }}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Download as text
              </button>
              <button
                onClick={() => {
                  setShowMemo(true)
                  window.print()
                }}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Print memo
              </button>
            </div>
          </div>
        </ChartCard>

        <ChartCard title={memo.title} description={memo.subtitle}>
          <div data-print-surface className="rounded-[24px] border border-white/10 bg-black/20 p-6">
            {showMemo ? (
              <div className="space-y-6">
                {memo.sections.map((section) => (
                  <div key={section.title}>
                    <h3 className="font-display text-xl text-white">{section.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{section.content}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm leading-7 text-slate-400">
                Generate the memo to reveal a one-page analyst summary that updates with the selected company and current prioritization model.
              </p>
            )}
          </div>
        </ChartCard>
      </div>
    </section>
  )
}
