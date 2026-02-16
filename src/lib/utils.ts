import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function calculateComplexityScore(violations: Array<{ severity: 'low' | 'medium' | 'high' }>): number {
  if (violations.length === 0) return 100
  
  const weights = { low: 5, medium: 15, high: 30 }
  const totalPenalty = violations.reduce((acc, v) => acc + weights[v.severity], 0)
  return Math.max(0, 100 - totalPenalty)
}

export function getComplexityLabel(score: number): { label: string; color: string } {
  if (score >= 80) return { label: 'Buildable', color: 'text-emerald-400' }
  if (score >= 50) return { label: 'Concerning', color: 'text-amber-400' }
  return { label: 'Nightmare', color: 'text-rose-400' }
}