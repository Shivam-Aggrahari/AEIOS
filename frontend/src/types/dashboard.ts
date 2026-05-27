export interface MetricCard {
  title: string
  value: string
  change: string
}

export interface AgentActivity {
  id: number
  message: string
  timestamp: string
  severity: "normal" | "warning" | "critical"
}