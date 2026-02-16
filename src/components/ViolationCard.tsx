'use client'

import { AlertTriangle, AlertOctagon, Info, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Violation {
  id: string
  type: string
  severity: 'low' | 'medium' | 'high'
  message: string
  line?: number
  fix?: string
}

interface ViolationCardProps {
  violation: Violation
  onDelete: (id: string) => void
}

export function ViolationCard({ violation, onDelete }: ViolationCardProps) {
  const severityConfig = {
    high: { icon: AlertOctagon, color: 'text-rose-400', border: 'border-rose-500/50', bg: 'bg-rose-500/10' },
    medium: { icon: AlertTriangle, color: 'text-amber-400', border: 'border-amber-500/50', bg: 'bg-amber-500/10' },
    low: { icon: Info, color: 'text-cyan-400', border: 'border-cyan-500/50', bg: 'bg-cyan-500/10' },
  }

  const config = severityConfig[violation.severity]
  const Icon = config.icon

  return (
    <div className={cn(
      'group relative p-4 rounded-lg border bg-gray-900/80 backdrop-blur-sm transition-all duration-150',
      config.border,
      'hover:bg-gray-800'
    )}>
      <div className="flex items-start gap-3">
        <div className={cn('p-2 rounded-md', config.bg)}>
          <Icon className={cn('w-4 h-4', config.color)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className={cn('font-semibold text-sm', config.color)}>
              {violation.type}
            </h4>
            <button
              onClick={() => onDelete(violation.id)}
              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-700 rounded transition-all"
            >
              <Trash2 className="w-4 h-4 text-gray-400 hover:text-rose-400" />
            </button>
          </div>
          <p className="mt-1 text-sm text-cyan-100/80 leading-relaxed">
            {violation.message}
          </p>
          {violation.line && (
            <p className="mt-2 text-xs text-cyan-400/60 font-mono">
              Line {violation.line}
            </p>
          )}
          {violation.fix && (
            <div className="mt-3 p-2 rounded bg-gray-950 border border-cyan-500/20">
              <p className="text-xs text-cyan-400/60 mb-1">Suggested fix:</p>
              <code className="text-xs text-emerald-400 font-mono">{violation.fix}</code>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}