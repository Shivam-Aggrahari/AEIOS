import ObservabilityPanel from "@/components/dashboard/ObservabilityPanel"

export default function ObservabilityPage() {
  return (
    <div>

      <div className="mb-10">

        <p className="text-sm tracking-[0.4em] text-cyan-400">
          OBSERVABILITY
        </p>

        <h1 className="mt-4 text-6xl font-bold">
          Infrastructure Telemetry
        </h1>

        <p className="mt-4 max-w-3xl text-lg text-zinc-400">
          Real-time distributed systems monitoring,
          deployment analytics, latency telemetry,
          and infrastructure health observability.
        </p>

      </div>

      <ObservabilityPanel />

    </div>
  )
}