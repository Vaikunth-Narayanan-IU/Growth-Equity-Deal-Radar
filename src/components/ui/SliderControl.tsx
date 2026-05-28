import { motion } from 'framer-motion'

interface SliderControlProps {
  label: string
  value: number
  min?: number
  max?: number
  step?: number
  description?: string
  onChange: (value: number) => void
}

export const SliderControl = ({
  label,
  value,
  min = 0,
  max = 25,
  step = 1,
  description,
  onChange,
}: SliderControlProps) => {
  const progress = ((value - min) / (max - min)) * 100

  return (
    <div className="rounded-[22px] border border-white/10 bg-black/20 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-white">{label}</p>
          {description ? <p className="mt-1 text-xs leading-5 text-slate-400">{description}</p> : null}
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
          {value}
        </span>
      </div>
      <div className="mt-4">
        <motion.div
          className="mb-3 h-2 rounded-full bg-white/8"
          initial={false}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-signal via-signal to-emerald"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          />
        </motion.div>
        <input
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-transparent"
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </div>
    </div>
  )
}
