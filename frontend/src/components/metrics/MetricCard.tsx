interface MetricCardProps {
  title: string
  value: string
  change: string
}

export default function MetricCard({
  title,
  value,
  change,
}: MetricCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <p className="text-xs tracking-[0.3em] text-zinc-400">
        {title}
      </p>

      <div className="mt-4 flex items-end justify-between">
        <h2 className="text-3xl font-semibold text-white">
          {value}
        </h2>

        <span className="text-sm text-emerald-400">
          {change}
        </span>
      </div>
    </div>
  )
}