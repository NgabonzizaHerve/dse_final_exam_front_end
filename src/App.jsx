import { useApp } from './context/AppContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import VehicleEntry from './pages/VehicleEntry'
import Sessions from './pages/Sessions'
import Reports from './pages/Reports'

const PAGES = { dashboard: Dashboard, entry: VehicleEntry, sessions: Sessions, reports: Reports }

export default function App() {
  const { user, page } = useApp()
  if (!user) return <Login />
  const Page = PAGES[page]
  return <Layout><Page /></Layout>
}
