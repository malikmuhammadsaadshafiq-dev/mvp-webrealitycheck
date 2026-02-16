'use client'

import { useState, useRef } from 'react'
import { Upload, FileCode, AlertCircle, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Violation {
  id: string
  type: string
  severity: 'low' | 'medium' | 'high'
  message: string
  line?: number
  fix?: string
}

interface CSSScannerProps {
  onScanComplete: (violations: Violation[]) => void
  setLoading: (loading: boolean) => void
}

export function CSSScanner({ onScanComplete, setLoading }: CSSScannerProps) {
  const [cssInput, setCssInput] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const analyzeCSS = (css: string, source: string = 'pasted'): Violation[] => {
    const violations: Violation[] = []
    const lines = css.split('\n')
    
    lines.forEach((line, index) => {
      const lineNum = index + 1
      const trimmed = line.trim()
      
      if (/z-index:\s*9{3}/i.test(trimmed)) {
        violations.push({
          id: `${source}-${lineNum}-zindex`,
          type: 'Z-Index Nightmare',
          severity: 'high',
          message: `Excessive z-index value detected (${trimmed.match(/\d+/)?.[0]}). This creates stacking context hell and maintenance nightmares.`,
          line: lineNum,
          fix: 'Use z-index values between 1-10 with semantic naming (z-dropdown: 100, z-modal: 200)',
        })
      }
      
      if (/height:\s*100vh/i.test(trimmed) && !css.includes('@media')) {
        violations.push({
          id: `${source}-${lineNum}-vh`,
          type: 'Viewport Height Trap',
          severity: 'high',
          message: '100vh without mobile consideration causes issues on iOS Safari with dynamic toolbars.',
          line: lineNum,
          fix: 'Use min-height: 100dvh or handle mobile breakpoints specifically',
        })
      }
      
      if (/width:\s*\d{4}px/i.test(trimmed)) {
        violations.push({
          id: `${source}-${lineNum}-fixed-width`,
          type: 'Fixed Width Bomb',
          severity: 'high',
          message: `Fixed width ${trimmed.match(/\d+px/)?.[0]} breaks responsive design on smaller screens.`,
          line: lineNum,
          fix: 'Use max-width: 100% with width: fit-content or container queries',
        })
      }
      
      if (/!important/g.test(trimmed)) {
        const count = (trimmed.match(/!important/g) || []).length
        if (count > 0) {
          violations.push({
            id: `${source}-${lineNum}-important`,
            type: '!important Abuse',
            severity: 'medium',
            message: `Using !important ${count} time(s) in this rule indicates specificity wars.`,
            line: lineNum,
            fix: 'Refactor to use higher specificity selectors or CSS layers',
          })
        }
      }
      
      if (/position:\s*fixed/i.test(trimmed) && !css.includes('backdrop-filter')) {
        violations.push({
          id: `${source}-${lineNum}-fixed`,
          type: 'Fixed Position Risk',
          severity: 'medium',
          message: 'Fixed positioning without backdrop-filter can cause scroll performance issues on mobile.',
          line: lineNum,
          fix: 'Add contain: layout or use position: sticky where possible',
        })
      }
      
      if (/animation:\s*\w+\s*\d+s/i.test(trimmed)) {
        const duration = parseFloat(trimmed.match(/\d+\.?\d*s/)?.[0] || '0')
        if (duration > 1) {
          violations.push({
            id: `${source}-${lineNum}-animation`,
            type: 'Long Animation',
            severity: 'low',
            message: `Animation duration ${duration}s may feel sluggish and impact perceived performance.`,
            line: lineNum,
            fix: 'Keep animations under 300ms for UI feedback, max 500ms for page transitions',
          })
        }
      }
      
      if (/box-shadow:[^;]*,[^;]*,[^;]*,[^;]*,/i.test(trimmed)) {
        violations.push({
          id: `${source}-${lineNum}-shadow`,
          type: 'Complex Shadow',
          severity: 'low',
          message: 'Multiple box-shadow layers can cause GPU memory issues on low-end devices.',
          line: lineNum,
          fix: 'Use filter: drop-shadow() for better performance or reduce layers',
        })
      }
    })
    
    if (!css.includes('@media') && css.length > 500) {
      violations.push({
        id: `${source}-no-media`,
        type: 'Missing Responsive Queries',
        severity: 'medium',
        message: 'No @media queries found. Design likely breaks on mobile devices.',
        fix: 'Add mobile-first breakpoints: @media (min-width: 768px) { ... }',
      })
    }
    
    return violations
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    if (file.size > 1024 * 1024) {
      alert('File too large. Max 1MB.')
      return
    }
    
    setLoading(true)
    setFileName(file.name)
    
    const reader = new FileReader()
    reader.onload = (evt) => {
      const content = evt.target?.result as string
      setCssInput(content)
      const violations = analyzeCSS(content, file.name)
      onScanComplete(violations)
      setLoading(false)
    }
    reader.readAsText(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    
    const file = e.dataTransfer.files?.[0]
    if (file && (file.type === 'text/css' || file.name.endsWith('.css'))) {
      if (fileInputRef.current) {
        const dataTransfer = new DataTransfer()
        dataTransfer.items.add(file)
        fileInputRef.current.files = dataTransfer.files
        handleFileUpload({ target: fileInputRef.current } as React.ChangeEvent<HTMLInputElement>)
      }
    }
  }

  const handleAnalyze = () => {
    if (!cssInput.trim()) return
    setLoading(true)
    setTimeout(() => {
      const violations = analyzeCSS(cssInput)
      onScanComplete(violations)
      setLoading(false)
    }, 300)
  }

  return (
    <div className="space-y-4">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        className={cn(
          'relative border-2 border-dashed rounded-lg p-6 transition-all duration-150',
          dragActive 
            ? 'border-cyan-400 bg-cyan-400/10' 
            : 'border-cyan-500/30 bg-gray-900/50 hover:border-cyan-500/50'
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".css,text/css"
          onChange={handleFileUpload}
          className="hidden"
        />
        
        <div className="flex flex-col items-center gap-3">
          <div className="p-3 rounded-full bg-cyan-500/10">
            <Upload className="w-6 h-6 text-cyan-400" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-cyan-100">
              Drop CSS file or paste code below
            </p>
            <p className="text-xs text-cyan-100/50 mt-1">
              Supports .css files up to 1MB
            </p>
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 text-xs font-medium bg-gray-800 hover:bg-gray-700 text-cyan-100 rounded-md transition-colors border border-cyan-500/30"
          >
            Browse Files
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="absolute top-2 left-3 flex items-center gap-2 text-cyan-100/40">
          <FileCode className="w-4 h-4" />
          <span className="text-xs font-mono">CSS Input</span>
        </div>
        <textarea
          value={cssInput}
          onChange={(e) => setCssInput(e.target.value)}
          placeholder=".container { width: 1920px; z-index: 9999; }"
          className="w-full h-48 pt-10 px-3 pb-3 bg-gray-950 border border-cyan-500/30 rounded-lg text-xs font-mono text-cyan-100 placeholder:text-cyan-100/30 focus:border-cyan-400 focus:outline-none resize-none"
          spellCheck={false}
        />
        {fileName && (
          <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2 py-1 bg-emerald-500/20 border border-emerald-500/50 rounded text-xs text-emerald-300">
            <Check className="w-3 h-3" />
            {fileName}
          </div>
        )}
      </div>

      <button
        onClick={handleAnalyze}
        disabled={!cssInput.trim()}
        className={cn(
          'w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition-all duration-150 flex items-center justify-center gap-2',
          cssInput.trim()
            ? 'bg-gradient-to-r from-cyan-400 to-pink-500 text-black hover:shadow-[0_0_30px_rgba(6,182,212,.5)] active:scale-95'
            : 'bg-gray-800 text-gray-500 cursor-not-allowed'
        )}
      >
        <AlertCircle className="w-4 h-4" />
        Scan for Violations
      </button>
    </div>
  )
}