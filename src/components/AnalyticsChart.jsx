import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function AnalyticsChart() {
  const data = [
    { day: "Mon", attacks: 30 },
    { day: "Tue", attacks: 45 },
    { day: "Wed", attacks: 25 },
    { day: "Thu", attacks: 60 },
    { day: "Fri", attacks: 40 },
    { day: "Sat", attacks: 75 },
    { day: "Sun", attacks: 50 },
  ];

  return (
    <div className="mt-10 bg-gray-900 p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-green-400">
        Weekly Threat Analytics
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="day" stroke="#ffffff" />

          <YAxis stroke="#ffffff" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="attacks"
            stroke="#00ff88"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AnalyticsChart;