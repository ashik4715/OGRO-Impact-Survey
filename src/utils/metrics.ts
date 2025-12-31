export interface Metric {
  id: string
  label: string
  value: number
  timestamp: Date
}

export const getMetrics = (): Metric[] => {
  // Placeholder implementation
  return []
}

export const calculateImpact = (_metrics: Metric[]): number => {
  // Placeholder implementation
  return 0
}

