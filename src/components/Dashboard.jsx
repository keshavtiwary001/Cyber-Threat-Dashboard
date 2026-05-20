import ThreatTable from "./ThreatTable";
import AnalyticsChart from "./AnalyticsChart";

function Dashboard() {
  return (
    <div className="flex-1 p-8 bg-black text-white min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-green-400">
        Threat Monitoring Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gray-900 p-6 rounded-xl">
          <h2 className="text-xl">Total Threats</h2>
          <p className="text-3xl mt-4 text-red-500">128</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl">
          <h2 className="text-xl">Active Alerts</h2>
          <p className="text-3xl mt-4 text-yellow-400">16</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl">
          <h2 className="text-xl">Blocked IPs</h2>
          <p className="text-3xl mt-4 text-green-400">54</p>
        </div>
      </div>

      <ThreatTable />

      <AnalyticsChart />
    </div>
  );
}

export default Dashboard;