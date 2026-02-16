'use client'

import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type?: 'success' | 'error' | 'info'
  onClose: () => void
}

export function Toast({ message, type = 'info', onClose }: ToastProps) {
  const icons = {
    success: <CheckCircle className="w-4 h-4 text-emerald-400" />,
    error: <AlertCircle className="w-4 h-4 text-rose-400" />,
    info: <Info className="w-4 h-4 text-cyan-400" />,
  }

  const borders = {
    success: 'border-emerald-500/50',
    error: 'border-rose-500/50',
    info: 'border-cyan-500/50',
  }

  return (
    <div className={cn(
      'fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-900 border shadow-lg animate-slide-up',
      borders[type]
    )}>
      {icons[type]}
      <span className="text-sm font-medium text-cyan-50">{message}</span>
      <button 
        onClick={onClose}
        className="ml-2 p-1 hover:bg-gray-800 rounded transition-colors"
      >
        <X className="w-4 h-4 text-gray-400" />
      </button>
    </div>
  )
}