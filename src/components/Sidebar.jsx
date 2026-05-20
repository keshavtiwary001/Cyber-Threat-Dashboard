function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white h-screen p-5">
      <h1 className="text-2xl font-bold text-green-400 mb-10">
        CyberSecure
      </h1>

      <ul className="space-y-6">
        <li className="hover:text-green-400 cursor-pointer">
          Dashboard
        </li>

        <li className="hover:text-green-400 cursor-pointer">
          Threat Logs
        </li>

        <li className="hover:text-green-400 cursor-pointer">
          Alerts
        </li>

        <li className="hover:text-green-400 cursor-pointer">
          Analytics
        </li>

        <li className="hover:text-green-400 cursor-pointer">
          Settings
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;