import { useEffect } from "react"

import { useDashboardStore } from "@/store/dashboardStore"

export default function LiveMetrics() {
  const updateMetrics =
    useDashboardStore((state) => state.updateMetrics)

  const generateActivity =
    useDashboardStore((state) => state.generateActivity)

  useEffect(() => {
    const metricsInterval = setInterval(() => {
      updateMetrics()
    }, 2500)

    const activityInterval = setInterval(() => {
      generateActivity()
    }, 4000)

    return () => {
      clearInterval(metricsInterval)
      clearInterval(activityInterval)
    }
  }, [updateMetrics, generateActivity])

  return null
}