import LiveMetrics from "@/components/dashboard/LiveMetrics"

import AppRouter from "@/router/AppRouter"

import { useTelemetryStream } from "@/hooks/useTelemetryStream"

function App() {
  useTelemetryStream()

  return (
    <>
      <LiveMetrics />

      <AppRouter />
    </>
  )
}

export default App