import TelemetryChart from '../components/TelemetryChart'
import {
  Satellite,
  Radio,
  ShieldAlert,
  AlertTriangle,
  Activity,
  CheckCircle,
  Clock,
} from 'lucide-react'

const statistics = [
  {
    title: 'Total Satellites',
    value: '12',
    description: 'Registered in the system',
    icon: Satellite,
  },
  {
    title: 'Active Satellites',
    value: '09',
    description: 'Currently operational',
    icon: Radio,
  },
  {
    title: 'Network Alerts',
    value: '04',
    description: 'Require monitoring',
    icon: ShieldAlert,
  },
  {
    title: 'Open Incidents',
    value: '02',
    description: 'Awaiting investigation',
    icon: AlertTriangle,
  },
]

const satellites = [
  { name: 'ORBIT-01', orbit: 'Low Earth Orbit', status: 'Operational' },
  { name: 'ORBIT-02', orbit: 'Low Earth Orbit', status: 'Operational' },
  { name: 'ORBIT-03', orbit: 'Medium Earth Orbit', status: 'Warning' },
  { name: 'ORBIT-04', orbit: 'Low Earth Orbit', status: 'Operational' },
]

function Overview() {
  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          System Overview
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Monitor satellite operations and network security.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statistics.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.title}
              className="bg-white p-6 rounded-xl border border-slate-200"
            >
              <div className="flex justify-between items-center">
                <p className="text-sm text-slate-500">
                  {item.title}
                </p>
                <Icon size={21} className="text-[#527DA8]" />
              </div>

              <h2 className="text-3xl font-bold text-slate-800 mt-4">
                {item.value}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Satellite Status */}
        <section className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-5">
            Satellite Health
          </h2>

          <div className="space-y-5">
            {satellites.map((satellite) => (
              <div
                key={satellite.name}
                className="flex items-center justify-between border-b border-slate-100 pb-4"
              >
                <div>
                  <p className="font-medium text-slate-700">
                    {satellite.name}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {satellite.orbit}
                  </p>
                </div>

                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    satellite.status === 'Operational'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {satellite.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Security Overview */}
        <section className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-5">
            Security Overview
          </h2>

          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <ShieldAlert className="text-red-500" size={24} />
              <div>
                <p className="text-sm font-medium text-slate-700">
                  Threat Detection
                </p>
                <p className="text-xs text-slate-400">
                  2 simulated threats detected
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Activity className="text-[#527DA8]" size={24} />
              <div>
                <p className="text-sm font-medium text-slate-700">
                  Network Monitoring
                </p>
                <p className="text-xs text-slate-400">
                  Monitoring network activity
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <CheckCircle className="text-green-600" size={24} />
              <div>
                <p className="text-sm font-medium text-slate-700">
                  System Health
                </p>
                <p className="text-xs text-slate-400">
                  All core services reporting normally
                </p>
              </div>
            </div>

          </div>
        </section>

      </div>
      {/* Satellite Telemetry Chart */}
      <TelemetryChart />
      {/* Recent Activity */}
      <section className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-5">
          Recent System Activity
        </h2>

        <div className="flex items-center gap-3">
          <Clock size={20} className="text-slate-400" />
          <div>
            <p className="text-sm text-slate-700">
              Dashboard overview module initialized.
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Sample system activity
            </p>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Overview
