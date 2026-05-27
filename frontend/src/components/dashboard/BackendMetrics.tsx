import { useQuery } from "@tanstack/react-query"

import { fetchMetrics } from "@/api/metrics"

export default function BackendMetrics() {
  const { data, isLoading } = useQuery({
    queryKey: ["metrics"],
    queryFn: fetchMetrics,
    refetchInterval: 5000,
  })

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        Loading telemetry...
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="mb-8">

        <p className="text-xs tracking-[0.3em] text-zinc-500">
          BACKEND TELEMETRY
        </p>

        <h2 className="mt-3 text-2xl font-semibold text-white">
          Live Infrastructure Metrics
        </h2>

      </div>

      <div className="space-y-4">

        {data?.map((metric) => (
          <div
            key={metric.id}
            className="rounded-xl border border-white/5 bg-black/20 p-5"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-lg font-semibold text-white">
                  {metric.agentName}
                </h3>

                <p className="mt-2 text-sm text-zinc-400">
                  Queue Depth: {metric.queueDepth}
                </p>

              </div>

              <div className="text-right">

                <p className="text-sm text-zinc-500">
                  CPU
                </p>

                <p className="text-2xl font-bold text-amber-400">
                  {metric.cpuUsage}%
                </p>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}