import { useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Satellite,
  Radio,
  Network,
  ShieldAlert,
  Bell,
  ChartNoAxesCombined,
  Settings,
} from 'lucide-react'

const menuItems = [
  { name: 'Overview', icon: LayoutDashboard, path: '/' },
  { name: 'Satellite Operations', icon: Satellite, path: '/satellite-operations' },
  { name: 'Telemetry & Data', icon: Radio, path: '/telemetry' },
  { name: 'Network Monitoring', icon: Network, path: '/network-monitoring' },
  { name: 'Threat Detection', icon: ShieldAlert, path: '/threat-detection' },
  { name: 'Alerts & Incidents', icon: Bell, path: '/alerts' },
  { name: 'Analytics & Reports', icon: ChartNoAxesCombined, path: '/analytics' },
  { name: 'Administration', icon: Settings, path: '/administration' },
]

function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  return (
    <aside className="w-64 min-h-screen bg-[#172538] text-white flex flex-col">

      {/* Logo */}
      <div className="px-6 py-6 border-b border-slate-700">
        <h1 className="text-xl font-bold tracking-wider">
          ORBIT GUARD
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Satellite Operations Platform
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        <p className="text-xs uppercase tracking-wider text-slate-400 px-3 mb-4">
          Main Menu
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <button
  key={item.name}
  onClick={() => navigate(item.path)}
  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition ${
    location.pathname === item.path
      ? 'bg-[#34475D] text-white'
      : 'text-slate-300 hover:bg-[#26394F] hover:text-white'
  }`}
>
  <Icon size={18} />
  <span>{item.name}</span>
</button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-700">
        <p className="text-xs text-slate-400">
          ORBIT GUARD © 2026
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Secure Satellite Management
        </p>
      </div>

    </aside>
  )
}

export default Sidebar
