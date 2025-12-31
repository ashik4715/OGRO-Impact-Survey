import { useState, useEffect } from 'react'
import { getMetrics } from '@/utils/metrics'

const ImpactDashboard: React.FC = () => {
  const [_metrics, setMetrics] = useState<ReturnType<typeof getMetrics> | null>(null)

  useEffect(() => {
    // Load metrics on mount
    const data = getMetrics()
    setMetrics(data)
  }, [])

  return (
    <div className="impact-dashboard">
      <h1>Impact Dashboard</h1>
      {/* UI implementation to come - metrics will be used here */}
    </div>
  )
}

export default ImpactDashboard

