'use client'

import { useState, useEffect } from 'react'
import { 
  LayoutDashboard, 
  Settings, 
  Home, 
  Search, 
  Trash2, 
  Download, 
  Moon, 
  Sun,
  ScanLine,
  Activity,
  AlertTriangle,
  CheckCircle2,
  X,
  Filter,
  ArrowUpDown,
  Github
} from 'lucide-react'
import { cn, formatDate, calculateComplexityScore, getComplexityLabel } from '@/lib/utils'
import { Toast } from '@/components/Toast'
import { ViolationCard } from '@/components/ViolationCard'
import { CSSScanner } from '@/components/CSSScanner'
import { ResponsiveChecker } from '@/components/ResponsiveChecker'

interface Violation {
  id: string
  type: string
  severity: 'low' | 'medium' | 'high'
  message: string
  line?: number
  fix?: string
}

interface Scan {
  id: string
  date: string
  source: string
  violations: Violation[]
  complexityScore: number
}

const initialScans: Scan[] = [
  {
    id: '1',
    date: '2024-03-15T10:30:00Z',
    source: 'dashboard-styles.css',
    violations: [
      { id: 'v1', type: 'Z-Index Nightmare', severity: 'high', message: 'Excessive z-index value detected (9999). This creates stacking context hell.', line: 45, fix: 'Use z-index values between 1-10 with semantic naming' },
      { id: 'v2', type: 'Fixed Width Bomb', severity: 'high', message: 'Fixed width 1920px breaks responsive design on smaller screens.', line: 12, fix: 'Use max-width: 100% with width: fit-content' },
    ],
    complexityScore: 45,
  },
  {
    id: '2',
    date: '2024-03-14T16:45:00Z',
    source: 'navigation.component.css',
    violations: [
      { id: 'v3', type: 'Viewport Height Trap', severity: 'high', message: '100vh without mobile consideration causes issues on iOS Safari.', line: 8, fix: 'Use min-height: 100dvh' },
      { id: 'v4', type: '!important Abuse', severity: 'medium', message: 'Using !important 3 times indicates specificity wars.', line: 23, fix: 'Refactor to use higher specificity selectors' },
    ],
    complexityScore: 62,
  },
  {
    id: '3',
    date: '2024-03-14T09:15:00Z',
    source: 'hero-section.css',
    violations: [
      { id: 'v5', type: 'Missing Responsive Queries', severity: 'medium', message: 'No @media queries found. Design likely breaks on mobile.', fix: 'Add mobile-first breakpoints' },
      { id: 'v6', type: 'Complex Shadow', severity: 'low', message: 'Multiple box-shadow layers can cause GPU memory issues.', line: 56, fix: 'Use filter: drop-shadow() for better performance' },
    ],
    complexityScore: 78,
  },
  {
    id: '4',
    date: '2024-03-13T14:20:00Z',
    source: 'modal.styles.css',
    violations: [
      { id: 'v7', type: 'Fixed Position Risk', severity: 'medium', message: 'Fixed positioning without backdrop-filter causes scroll performance issues.', line: 15, fix: 'Add contain: layout or use position: sticky' },
    ],
    complexityScore: 85,
  },
  {
    id: '5',
    date: '2024-03-13T11:00:00Z',
    source: 'animations.css',
    violations: [
      { id: 'v8', type: 'Long Animation', severity: 'low', message: 'Animation duration 2.5s may feel sluggish.', line: 34, fix: 'Keep animations under 300ms for UI feedback' },
    ],
    complexityScore: 92,
  },
  {
    id: '6',
    date: '2024-03-12T16:30:00Z',
    source: 'grid-layout.css',
    violations: [
      { id: 'v9', type: 'Fixed Width Bomb', severity: 'high', message: 'Fixed width 1440px on container prevents fluid layouts.', line: 5, fix: 'Use CSS Grid with minmax() or container queries' },
      { id: 'v10', type: 'Z-Index Nightmare', severity: 'high', message: 'z-index: 99999 detected. This is unmaintainable.', line: 89, fix: 'Create a z-index scale: 100, 200, 300' },
      { id: 'v11', type: '!important Abuse', severity: 'medium', message: 'Critical specificity issues with !important spam.', line: 112, fix: 'Use CSS cascade layers (@layer)' },
    ],
    complexityScore: 28,
  },
  {
    id: '7',
    date: '2024-03-12T10:15:00Z',
    source: 'typography.css',
    violations: [],
    complexityScore: 100,
  },
  {
    id: '8',
    date: '2024-03-11T15:45:00Z',
    source: 'sidebar.component.css',
    violations: [
      { id: 'v12', type: 'Viewport Height Trap', severity: 'high', message: 'height: 100vh on sidebar causes mobile overflow.', line: 7, fix: 'Use height: 100% on parent with display: flex' },
    ],
    complexityScore: 88,
  },
  {
    id: '9',
    date: '2024-03-11T09:30:00Z',
    source: 'card-components.css',
    violations: [
      { id: 'v13', type: 'Complex Shadow', severity: 'low', message: '5-layer box-shadow detected.', line: 22, fix: 'Simplify to 2-3 layers max' },
      { id: 'v14', type: 'Long Animation', severity: 'low', message: 'Hover transition 1.2s feels unresponsive.', line: 45, fix: 'Reduce to 150-200ms' },
    ],
    complexityScore: 82,
  },
  {
    id: '10',
    date: '2024-03-10T13:20:00Z',
    source: 'header.navigation.css',
    violations: [
      { id: 'v15', type: 'Fixed Position Risk', severity: 'medium', message: 'position: fixed without z-index management.', line: 3, fix: 'Add explicit z-index and contain: layout' },
      { id: 'v16', type: 'Missing Responsive Queries', severity: 'medium', message: 'Desktop-only styles without mobile fallback.', fix: 'Add @media (max-width: 768px) queries' },
    ],
    complexityScore: 70,
  },
  {
    id: '11',
    date: '2024-03-09T11:45:00Z',
    source: 'forms.styles.css',
    violations: [
      { id: 'v17', type: '!important Abuse', severity: 'medium', message: 'Form overrides using !important break accessibility.', line: 67, fix: 'Increase selector specificity naturally' },
    ],
    complexityScore: 91,
  },
  {
    id: '12',
    date: '2024-03-08T16:00:00Z',
    source: 'footer.css',
    violations: [],
    complexityScore: 95,
  },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [scans, setScans] = useState<Scan[]>(initialScans)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error' | 'info'} | null>(null)
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Developer')
  const [currentViolations, setCurrentViolations] = useState<Violation[]>([])
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('webrealitycheck-scans')
    if (saved) {
      try {
        setScans(JSON.parse(saved))
      } catch {}
    }
    const savedName = localStorage.getItem('webrealitycheck-username')
    if (savedName) setUserName(savedName)
  }, [])

  useEffect(() => {
    localStorage.setItem('webrealitycheck-scans', JSON.stringify(scans))
  }, [scans])

  useEffect(() => {
    localStorage.setItem('webrealitycheck-username', userName)
  }, [userName])

  const handleScanComplete = (violations: Violation[]) => {
    setCurrentViolations(violations)
    const newScan: Scan = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      source: 'Manual Scan',
      violations,
      complexityScore: calculateComplexityScore(violations),
    }
    setScans(prev => [newScan, ...prev])
    setToast({ message: `Scan complete: ${violations.length} violations found`, type: violations.length > 0 ? 'warning' : 'success' })
  }

  const handleDeleteScan = (id: string) => {
    setScans(prev => prev.filter(s => s.id !== id))
    setShowDeleteConfirm(null)
    setToast({ message: 'Scan deleted', type: 'success' })
  }

  const handleDeleteViolation = (id: string) => {
    setCurrentViolations(prev => prev.filter(v => v.id !== id))
  }

  const handleExport = () => {
    const data = JSON.stringify(scans, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Scan data copied to clipboard', type: 'success' })
  }

  const filteredScans = scans.filter(scan => 
    scan.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scan.violations.some(v => v.type.toLowerCase().includes(searchQuery.toLowerCase()))
  ).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
    if (sortBy === 'score') return a.complexityScore - b.complexityScore
    return 0
  })

  const stats = {
    total: scans.length,
    avgScore: Math.round(scans.reduce((acc, s) => acc + s.complexityScore, 0) / scans.length) || 0,
    highSeverity: scans.reduce((acc, s) => acc + s.violations.filter(v => v.severity === 'high').length, 0),
    buildable: scans.filter(s => s.complexityScore >= 80).length,
  }

  const renderHome = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg bg-gray-900/80 border border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,.3)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
              <ScanLine className="w-5 h-5" />
              CSS Constraint Scanner
            </h2>
          </div>
          <CSSScanner onScanComplete={handleScanComplete} setLoading={setLoading} />
        </div>

        <div className="p-6 rounded-lg bg-gray-900/80 border border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,.3)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Dev Handoff Score
            </h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-center py-8">
              <div className="relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle cx="64" cy="64" r="56" stroke="rgba(34,211,238,0.1)" strokeWidth="8" fill="none" />
                  <circle 
                    cx="64" 
                    cy="64" 
                    r="56" 
                    stroke={currentViolations.length === 0 ? '#22d3ee' : calculateComplexityScore(currentViolations) >= 80 ? '#30a46c' : calculateComplexityScore(currentViolations) >= 50 ? '#f0a000' : '#e5484d'}
                    strokeWidth="8" 
                    fill="none"
                    strokeDasharray={`${(calculateComplexityScore(currentViolations) / 100) * 351.86} 351.86`}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-cyan-50">{calculateComplexityScore(currentViolations)}</span>
                  <span className={cn('text-xs font-medium', getComplexityLabel(calculateComplexityScore(currentViolations)).color)}>
                    {getComplexityLabel(calculateComplexityScore(currentViolations)).label}
                  </span>
                </div>
              </div>
            </div>
            
            {currentViolations.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs text-cyan-100/60 uppercase tracking-wider font-semibold">Current Violations</p>
                <div className="max-h-64 overflow-y-auto space-y-2 pr-2">
                  {currentViolations.map(v => (
                    <ViolationCard key={v.id} violation={v} onDelete={handleDeleteViolation} />
                  ))}
                </div>
              </div>
            )}
            
            {currentViolations.length === 0 && (
              <div className="text-center py-8 text-cyan-100/40">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">Run a scan to see complexity analysis</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 rounded-lg bg-gray-900/80 border border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,.3)]">
        <h2 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Responsive Reality Check
        </h2>
        <ResponsiveChecker />
      </div>
    </div>
  )

  const renderDashboard = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-gray-900 border border-cyan-500/30">
          <p className="text-xs text-cyan-100/60 uppercase tracking-wider font-semibold">Total Scans</p>
          <p className="text-2xl font-bold text-cyan-50 mt-1">{stats.total}</p>
        </div>
        <div className="p-4 rounded-lg bg-gray-900 border border-cyan-500/30">
          <p className="text-xs text-cyan-100/60 uppercase tracking-wider font-semibold">Avg Complexity</p>
          <p className={cn('text-2xl font-bold mt-1', getComplexityLabel(stats.avgScore).color)}>{stats.avgScore}</p>
        </div>
        <div className="p-4 rounded-lg bg-gray-900 border border-cyan-500/30">
          <p className="text-xs text-cyan-100/60 uppercase tracking-wider font-semibold">High Severity</p>
          <p className="text-2xl font-bold text-rose-400 mt-1">{stats.highSeverity}</p>
        </div>
        <div className="p-4 rounded-lg bg-gray-900 border border-cyan-500/30">
          <p className="text-xs text-cyan-100/60 uppercase tracking-wider font-semibold">Buildable</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{stats.buildable}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-100/40" />
          <input
            type="text"
            placeholder="Search scans..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-cyan-500/30 rounded-lg text-sm text-cyan-50 placeholder:text-cyan-100/30 focus:border-cyan-400 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-cyan-100/60" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-900 border border-cyan-500/30 rounded-lg text-sm text-cyan-50 px-3 py-2 focus:border-cyan-400 focus:outline-none"
          >
            <option value="date">Sort by Date</option>
            <option value="score">Sort by Complexity</option>
          </select>
        </div>
      </div>

      {filteredScans.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-cyan-500/30 rounded-lg">
          <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-cyan-100/30" />
          <p className="text-cyan-100/60 mb-2">No scans found</p>
          <button 
            onClick={() => setActiveTab('home')}
            className="text-sm text-cyan-400 hover:text-cyan-300 font-medium"
          >
            Run your first scan
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredScans.map((scan) => (
            <div 
              key={scan.id} 
              className="group flex items-center justify-between p-4 rounded-lg bg-gray-900 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-150"
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm',
                  scan.complexityScore >= 80 ? 'bg-emerald-500/20 text-emerald-400' : 
                  scan.complexityScore >= 50 ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
                )}>
                  {scan.complexityScore}
                </div>
                <div>
                  <h4 className="font-medium text-cyan-50 text-sm">{scan.source}</h4>
                  <div className="flex items-center gap-3 mt-1 text-xs text-cyan-100/60">
                    <span>{formatDate(scan.date)}</span>
                    <span className="w-1 h-1 rounded-full bg-cyan-100/30" />
                    <span>{scan.violations.length} violations</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => setShowDeleteConfirm(scan.id)}
                  className="p-2 hover:bg-rose-500/20 rounded-lg text-cyan-100/60 hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-cyan-500/50 rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold text-cyan-50 mb-2">Delete Scan?</h3>
            <p className="text-sm text-cyan-100/60 mb-4">This action cannot be undone.</p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-gray-800 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteScan(showDeleteConfirm)}
                className="px-4 py-2 text-sm font-medium bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 border border-rose-500/50 rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  const renderSettings = () => (
    <div className="max-w-2xl animate-fade-in">
      <div className="space-y-6">
        <div className="p-6 rounded-lg bg-gray-900 border border-cyan-500/30">
          <h3 className="text-sm font-semibold text-cyan-400 mb-4 uppercase tracking-wider">Profile</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-cyan-100/80 mb-2">Display Name</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-3 py-2 bg-gray-950 border border-cyan-500/30 rounded-lg text-sm text-cyan-50 focus:border-cyan-400 focus:outline-none"
                placeholder="e.g. Sarah Chen"
              />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-lg bg-gray-900 border border-cyan-500/30">
          <h3 className="text-sm font-semibold text-cyan-400 mb-4 uppercase tracking-wider">Appearance</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="w-5 h-5 text-cyan-400" /> : <Sun className="w-5 h-5 text-cyan-400" />}
              <div>
                <p className="text-sm font-medium text-cyan-50">Dark Mode</p>
                <p className="text-xs text-cyan-100/60">Optimized for late night debugging</p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={cn(
                'w-12 h-6 rounded-full transition-colors relative',
                darkMode ? 'bg-cyan-500' : 'bg-gray-700'
              )}
            >
              <div className={cn(
                'absolute top-1 w-4 h-4 rounded-full bg-white transition-all',
                darkMode ? 'left-7' : 'left-1'
              )} />
            </button>
          </div>
        </div>

        <div className="p-6 rounded-lg bg-gray-900 border border-cyan-500/30">
          <h3 className="text-sm font-semibold text-cyan-400 mb-4 uppercase tracking-wider">Data</h3>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-cyan-500/30 rounded-lg text-sm text-cyan-100 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Scan History
          </button>
        </div>

        <div className="p-6 rounded-lg bg-gray-900/50 border border-cyan-500/20">
          <div className="flex items-start gap-3">
            <Github className="w-5 h-5 text-cyan-400 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-cyan-50">Inspired by community feedback</h3>
              <p className="text-xs text-cyan-100/60 mt-1 leading-relaxed">
                Built in response to r/webdev discussions about UI designers creating impossible web constraints. 
                This tool helps bridge the gap between design and implementation reality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-black">
      <nav className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-pink-500 flex items-center justify-center">
                <ScanLine className="w-4 h-4 text-black" />
              </div>
              <div>
                <h1 className="text-sm font-bold text-cyan-50 tracking-tight" style={{ animation: 'glitch 3s linear infinite' }}>
                  WebRealityCheck
                </h1>
                <p className="text-[10px] text-cyan-100/50 leading-none">Design Constraint Validator</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              {[
                { id: 'home', label: 'Scanner', icon: Home },
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'settings', label: 'Settings', icon: Settings },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150',
                    activeTab === id
                      ? 'bg-cyan-500/10 text-cyan-400'
                      : 'text-cyan-100/60 hover:text-cyan-100 hover:bg-gray-900'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {loading && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        
        {activeTab === 'home' && renderHome()}
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'settings' && renderSettings()}
      </main>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}