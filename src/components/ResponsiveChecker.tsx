'use client'

import { useState } from 'react'
import { Smartphone, Tablet, Monitor, Maximize } from 'lucide-react'
import { cn } from '@/lib/utils'

const breakpoints = [
  { name: 'Mobile', width: 375, icon: Smartphone },
  { name: 'Tablet', width: 768, icon: Tablet },
  { name: 'Desktop', width: 1440, icon: Monitor },
  { name: 'Wide', width: 1920, icon: Maximize },
]

export function ResponsiveChecker() {
  const [viewportWidth, setViewportWidth] = useState(1440)
  const [activeBreakpoint, setActiveBreakpoint] = useState('Desktop')

  const handleBreakpointClick = (name: string, width: number) => {
    setActiveBreakpoint(name)
    setViewportWidth(width)
  }

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const width = parseInt(e.target.value)
    setViewportWidth(width)
    const closest = breakpoints.reduce((prev, curr) => 
      Math.abs(curr.width - width) < Math.abs(prev.width - width) ? curr : prev
    )
    setActiveBreakpoint(closest.name)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-cyan-400">Viewport Simulator</h3>
        <span className="text-xs font-mono text-cyan-100/60">{viewportWidth}px</span>
      </div>

      <div className="flex gap-2">
        {breakpoints.map(({ name, width, icon: Icon }) => (
          <button
            key={name}
            onClick={() => handleBreakpointClick(name, width)}
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium transition-all duration-150',
              activeBreakpoint === name
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                : 'bg-gray-900 border border-cyan-500/20 text-cyan-100/60 hover:bg-gray-800'
            )}
          >
            <Icon className="w-4 h-4" />
            {name}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <input
          type="range"
          min="320"
          max="2560"
          step="1"
          value={viewportWidth}
          onChange={handleSliderChange}
          className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
        />
        <div className="flex justify-between text-xs text-cyan-100/40 font-mono">
          <span>320px</span>
          <span>2560px</span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-cyan-500/30 bg-gray-950 p-4">
        <div 
          className="mx-auto bg-gray-900 border border-cyan-500/20 rounded transition-all duration-300 ease-out overflow-hidden"
          style={{ width: Math.min(viewportWidth, 800), maxWidth: '100%' }}
        >
          <div className="h-8 bg-gray-800 border-b border-cyan-500/20 flex items-center px-3 gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/50" />
            <div className="w-3 h-3 rounded-full bg-amber-500/50" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
          </div>
          <div className="p-6 space-y-4">
            <div className="h-4 bg-cyan-500/20 rounded w-3/4" />
            <div className="grid grid-cols-3 gap-3">
              <div className="h-20 bg-cyan-500/10 rounded" />
              <div className="h-20 bg-cyan-500/10 rounded" />
              <div className="h-20 bg-cyan-500/10 rounded" />
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-cyan-500/20 rounded w-full" />
              <div className="h-3 bg-cyan-500/20 rounded w-5/6" />
              <div className="h-3 bg-cyan-500/20 rounded w-4/6" />
            </div>
            {viewportWidth < 768 && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded text-xs text-rose-300">
                Warning: Layout breaks below 768px - elements stack incorrectly
              </div>
            )}
          </div>
        </div>
        
        {viewportWidth > 1440 && (
          <div className="absolute top-4 right-4 px-2 py-1 bg-amber-500/20 border border-amber-500/50 rounded text-xs text-amber-300">
            Fixed width container may not utilize full viewport
          </div>
        )}
      </div>
    </div>
  )
}