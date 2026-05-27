import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom"

import MainLayout from "@/layouts/MainLayout"

import DashboardPage from "@/pages/DashboardPage"
import AgentsPage from "@/pages/AgentsPage"
import InfrastructurePage from "@/pages/InfrastructurePage"
import ObservabilityPage from "@/pages/ObservabilityPage"

export default function AppRouter() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<MainLayout />}>

          <Route
            path="/"
            element={<DashboardPage />}
          />

          <Route
            path="/agents"
            element={<AgentsPage />}
          />

          <Route
            path="/infrastructure"
            element={<InfrastructurePage />}
          />

          <Route
            path="/observability"
            element={<ObservabilityPage />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  )
}