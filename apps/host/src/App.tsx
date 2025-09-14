import { lazy } from "react"


const LoginApp = lazy(() => import("login/LoginApp"))
const DashboardApp = lazy(() => import("dashboard/DashboardApp"))

function App() {
  return (
    <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
      <h1>MyApps</h1>
      <LoginApp />
      <DashboardApp />
    </div>
  )
}

export default App
