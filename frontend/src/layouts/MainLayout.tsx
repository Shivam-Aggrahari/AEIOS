import {
  Activity,
  BrainCircuit,
  Radar,
  Server,
} from "lucide-react"

import { NavLink, Outlet } from "react-router-dom"

import BackgroundEffects from "@/components/layout/BackgroundEffects"

const navItems = [
  {
    label: "Dashboard",
    path: "/",
    icon: Activity,
  },
  {
    label: "AI Agents",
    path: "/agents",
    icon: BrainCircuit,
  },
  {
    label: "Infrastructure",
    path: "/infrastructure",
    icon: Server,
  },
  {
    label: "Observability",
    path: "/observability",
    icon: Radar,
  },
]

export default function MainLayout() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#030712] text-white">

      <BackgroundEffects />

      <div className="relative flex">

        {/* Sidebar */}
        <aside className="sticky top-0 flex h-screen w-[300px] flex-col border-r border-white/10 bg-black/40 backdrop-blur-2xl">

          {/* Logo */}
          <div className="border-b border-white/10 p-8">

            <div className="inline-flex items-center rounded-2xl border border-amber-400/20 bg-amber-400/10 px-4 py-2">

              <div className="mr-3 h-3 w-3 rounded-full bg-amber-400 animate-pulse" />

              <span className="text-xs tracking-[0.3em] text-amber-300">
                AEIOS CORE
              </span>

            </div>

            <h1 className="mt-6 text-4xl font-black leading-tight">
              Autonomous
              <br />
              Intelligence
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-zinc-500">
              Enterprise AI Operations Platform
            </p>

          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-3 p-5">

            {navItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `
                    group flex items-center gap-4 rounded-2xl border px-5 py-4 transition-all duration-300
                    ${
                      isActive
                        ? "border-amber-400/20 bg-amber-400/10 text-white shadow-[0_0_30px_rgba(251,191,36,0.08)]"
                        : "border-transparent text-zinc-400 hover:border-white/10 hover:bg-white/5 hover:text-white"
                    }
                    `
                  }
                >

                  <div className="rounded-xl border border-white/5 bg-black/30 p-2">

                    <Icon className="h-5 w-5" />

                  </div>

                  <span className="font-medium">
                    {item.label}
                  </span>

                </NavLink>
              )
            })}

          </nav>

          {/* Footer */}
          <div className="border-t border-white/10 p-6">

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5">

              <div className="flex items-center gap-3">

                <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />

                <span className="text-sm text-emerald-400">
                  Systems Operational
                </span>

              </div>

              <p className="mt-3 text-xs leading-relaxed text-zinc-500">
                All orchestration pipelines functioning normally.
              </p>

            </div>

          </div>

        </aside>

        {/* Main Content */}
        <div className="flex-1">

          {/* Topbar */}
          <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-2xl">

            <div className="flex items-center justify-between px-8 py-5">

              <div>

                <p className="text-xs tracking-[0.3em] text-zinc-500">
                  AUTONOMOUS ENTERPRISE INTELLIGENCE OS
                </p>

                <h2 className="mt-2 text-2xl font-semibold">
                  Operational Command Center
                </h2>

              </div>

              <div className="flex items-center gap-6">

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3">

                  <p className="text-xs tracking-[0.2em] text-zinc-500">
                    GLOBAL STATUS
                  </p>

                  <div className="mt-2 flex items-center gap-3">

                    <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />

                    <span className="text-sm text-emerald-400">
                      ALL SYSTEMS HEALTHY
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </header>

          {/* Routed Page */}
          <div className="relative p-8">

            <Outlet />

          </div>

        </div>

      </div>

    </main>
  )
}