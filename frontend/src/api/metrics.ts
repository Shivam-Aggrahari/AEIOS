import { api } from "./client"

export interface AgentMetric {
  id: string
  agentName: string
  cpuUsage: number
  memoryUsage: number
  queueDepth: number
  timestamp: string
}

export async function fetchMetrics() {
  const response =
    await api.get<AgentMetric[]>("/metrics")

  return response.data
}