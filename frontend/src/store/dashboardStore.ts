import { create } from "zustand"

interface AgentActivity {
  id: number
  message: string
  timestamp: string
  severity: "normal" | "warning" | "critical"
}

interface DashboardState {
  throughput: number
  latency: number
  activeAgents: number
  claimsAnalyzed: number

  activities: AgentActivity[]

  updateMetrics: () => void
  generateActivity: () => void
}

const activityMessages = [
  {
    message:
      "Research Agent validating epidemiology dataset...",
    severity: "normal" as const,
  },
  {
    message:
      "Trust Agent detected misinformation propagation...",
    severity: "warning" as const,
  },
  {
    message:
      "AI Orchestrator triggered semantic retrieval workflow...",
    severity: "normal" as const,
  },
  {
    message:
      "Kubernetes worker latency exceeded threshold...",
    severity: "critical" as const,
  },
  {
    message:
      "Workflow Engine completed evidence correlation task...",
    severity: "normal" as const,
  },
]

export const useDashboardStore = create<DashboardState>(
  (set) => ({
    throughput: 91,
    latency: 182,
    activeAgents: 12,
    claimsAnalyzed: 24000,

    activities: [
      {
        id: 1,
        message:
          "AEIOS operational telemetry initialized...",
        timestamp: "just now",
        severity: "normal",
      },
    ],

    updateMetrics: () => {
      set((state) => ({
        throughput:
          state.throughput +
          Math.floor(Math.random() * 7 - 3),

        latency:
          state.latency +
          Math.floor(Math.random() * 9 - 4),

        activeAgents:
          state.activeAgents +
          Math.floor(Math.random() * 3 - 1),

        claimsAnalyzed:
          state.claimsAnalyzed +
          Math.floor(Math.random() * 120),
      }))
    },

    generateActivity: () => {
      const randomActivity =
        activityMessages[
          Math.floor(Math.random() * activityMessages.length)
        ]

      set((state) => ({
        activities: [
          {
            id: Date.now(),
            message: randomActivity.message,
            timestamp: "just now",
            severity: randomActivity.severity,
          },
          ...state.activities,
        ].slice(0, 8),
      }))
    },
  })
)