
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

// Sample satellite telemetry data
const telemetryData = [
  { time: '10:00', signal: 85, battery: 92 },
  { time: '10:05', signal: 88, battery: 91 },
  { time: '10:10', signal: 82, battery: 90 },
  { time: '10:15', signal: 90, battery: 89 },
  { time: '10:20', signal: 87, battery: 88 },
  { time: '10:25', signal: 93, battery: 87 },
  { time: '10:30', signal: 89, battery: 86 },
]

function TelemetryChart() {
  return (
    <section className="bg-white rounded-xl border border-slate-200 p-6">

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-800">
          Satellite Telemetry Monitoring
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Signal strength and battery level trends
        </p>
      </div>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={telemetryData}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="time"
              tick={{ fill: '#64748B', fontSize: 12 }}
            />

            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#64748B', fontSize: 12 }}
            />

            <Tooltip />
            <Legend />

            <Line
              type="monotone"
              dataKey="signal"
              name="Signal Strength (%)"
              stroke="#527DA8"
              strokeWidth={3}
              dot={{ r: 4 }}
            />

            <Line
              type="monotone"
              dataKey="battery"
              name="Battery Level (%)"
              stroke="#16A34A"
              strokeWidth={3}
              dot={{ r: 4 }}
            />

          </LineChart>
        </ResponsiveContainer>
      </div>

    </section>
  )
}

export default TelemetryChart
