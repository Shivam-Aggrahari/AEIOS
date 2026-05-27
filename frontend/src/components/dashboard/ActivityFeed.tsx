import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react"

import { useDashboardStore } from "@/store/dashboardStore"

export default function ActivityFeed() {
  const activities =
    useDashboardStore((state) => state.activities)

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-xs tracking-[0.3em] text-zinc-500">
            LIVE OPERATIONS
          </p>

          <h2 className="mt-3 text-2xl font-semibold text-white">
            Agent Activity Feed
          </h2>

        </div>

        <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />

      </div>

      <div className="mt-8 space-y-4">

        {activities.map((activity) => {
          const severityStyles = {
            normal:
              "border-cyan-500/20 bg-cyan-500/5 text-cyan-300",

            warning:
              "border-amber-500/20 bg-amber-500/5 text-amber-300",

            critical:
              "border-red-500/20 bg-red-500/5 text-red-300",
          }

          const severityIcons = {
            normal: CheckCircle2,
            warning: ShieldAlert,
            critical: AlertTriangle,
          }

          const Icon =
            severityIcons[activity.severity]

          return (
            <div
              key={activity.id}
              className={`rounded-xl border p-4 transition-all duration-300 ${severityStyles[activity.severity]}`}
            >

              <div className="flex items-start gap-4">

                <Icon className="mt-1 h-5 w-5" />

                <div>

                  <p className="leading-relaxed">
                    {activity.message}
                  </p>

                  <p className="mt-2 text-xs opacity-60">
                    {activity.timestamp}
                  </p>

                </div>

              </div>

            </div>
          )
        })}

      </div>

    </div>
  )
}