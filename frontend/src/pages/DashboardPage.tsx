import MetricCard from "@/components/metrics/MetricCard"
import OperationsChart from "@/components/dashboard/OperationsChart"
import ActivityFeed from "@/components/dashboard/ActivityFeed"
import InfrastructureMap from "@/components/dashboard/InfrastructureMap"
import BackendMetrics from "@/components/dashboard/BackendMetrics"

import { useDashboardStore } from "@/store/dashboardStore"

export default function DashboardPage() {
  const {
    activeAgents,
    claimsAnalyzed,
    latency,
    throughput,
  } = useDashboardStore()

  const metrics = [
    {
      title: "ACTIVE AGENTS",
      value: activeAgents.toString(),
      change: "+18%",
    },
    {
      title: "CLAIMS ANALYZED",
      value: `${Math.floor(claimsAnalyzed / 1000)}K`,
      change: "+42%",
    },
    {
      title: "INFERENCE LATENCY",
      value: `${latency}ms`,
      change: "-12%",
    },
    {
      title: "WORKFLOW THROUGHPUT",
      value: `${throughput}%`,
      change: "+8%",
    },
  ]

  return (
    <div>

      {/* Metrics */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {metrics.map((metric) => (
          <MetricCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            change={metric.change}
          />
        ))}

      </div>

      {/* Main Grid */}
      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_0.7fr]">

        <div className="space-y-6">

          <OperationsChart />

          <ActivityFeed />

          <BackendMetrics />

        </div>

        <InfrastructureMap />

      </div>

    </div>
  )
}