import { motion } from 'framer-motion'

interface DealFlowNetworkProps {
  compact?: boolean
}

const nodes = [
  { x: 10, y: 18 },
  { x: 24, y: 40 },
  { x: 36, y: 16 },
  { x: 48, y: 52 },
  { x: 62, y: 22 },
  { x: 76, y: 46 },
  { x: 90, y: 20 },
]

const links = [
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 4],
  [3, 4],
  [3, 5],
  [4, 6],
  [5, 6],
]

export const DealFlowNetwork = ({ compact = false }: DealFlowNetworkProps) => {
  const height = compact ? 180 : 280

  return (
    <svg viewBox="0 0 100 60" className="h-full w-full" style={{ height }}>
      {links.map(([sourceIndex, targetIndex], index) => {
        const source = nodes[sourceIndex]
        const target = nodes[targetIndex]

        return (
          <motion.line
            key={`${sourceIndex}-${targetIndex}`}
            x1={source.x}
            y1={source.y}
            x2={target.x}
            y2={target.y}
            stroke="rgba(148,163,184,0.28)"
            strokeWidth={compact ? 0.35 : 0.45}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: index * 0.06, duration: 0.8, ease: 'easeOut' }}
          />
        )
      })}
      {nodes.map((node, index) => (
        <motion.g
          key={`${node.x}-${node.y}`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 + index * 0.05, duration: 0.5, ease: 'easeOut' }}
        >
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={compact ? 1.6 : 1.9}
            fill={index % 3 === 0 ? '#10B981' : index % 2 === 0 ? '#F5C542' : '#60A5FA'}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3 + index * 0.4, repeat: Number.POSITIVE_INFINITY }}
          />
          <circle cx={node.x} cy={node.y} r={compact ? 3.2 : 4.2} fill="rgba(96,165,250,0.12)" />
        </motion.g>
      ))}
    </svg>
  )
}
