import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts"

const data = [
  { time: "00:00", throughput: 22 },
  { time: "02:00", throughput: 38 },
  { time: "04:00", throughput: 31 },
  { time: "06:00", throughput: 48 },
  { time: "08:00", throughput: 72 },
  { time: "10:00", throughput: 68 },
  { time: "12:00", throughput: 91 },
]

export default function OperationsChart() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] text-zinc-500">
          LIVE TELEMETRY
        </p>

        <h2 className="mt-3 text-2xl font-semibold text-white">
          AI Workflow Throughput
        </h2>
      </div>

      <div className="h-[300px]">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>

            <defs>

              <linearGradient
                id="colorThroughput"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#fbbf24"
                  stopOpacity={0.8}
                />

                <stop
                  offset="100%"
                  stopColor="#fbbf24"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tick={{
                fill: "#71717a",
                fontSize: 12,
              }}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="throughput"
              stroke="#fbbf24"
              strokeWidth={3}
              fill="url(#colorThroughput)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}