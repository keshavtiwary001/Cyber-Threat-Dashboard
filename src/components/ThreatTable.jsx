import { useEffect, useState } from "react";
import axios from "axios";

function ThreatTable() {

  const [threats, setThreats] = useState([]);

  const simulateAttack = async () => {

    const newThreat = {
      ip_address: "201.45.67.89",
      threat_type: "Malware Attack",
      severity: "Critical",
      attack_time: "Just now",
    };

    try {

      await axios.post(
        "http://localhost:8000/api/add-threat",
        newThreat
      );

      const response = await axios.get(
        "http://localhost:8000/api/threats"
      );

      setThreats(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {

    axios
      .get("http://localhost:8000/api/threats")

      .then((response) => {
        setThreats(response.data);
      })

      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (
    <div className="mt-10 bg-gray-900 p-6 rounded-xl">

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold text-green-400">
          Recent Threat Logs
        </h2>

        <button
          onClick={simulateAttack}
          className="bg-green-500 text-black px-4 py-2 rounded-lg hover:bg-green-400"
        >
          Simulate Attack
        </button>

      </div>

      <table className="w-full text-left">

        <thead>
          <tr className="border-b border-gray-700">
            <th className="pb-4">IP Address</th>
            <th className="pb-4">Threat Type</th>
            <th className="pb-4">Severity</th>
            <th className="pb-4">Time</th>
          </tr>
        </thead>

        <tbody>

          {threats.map((threat) => (

            <tr
              key={threat.id}
              className="border-b border-gray-800 hover:bg-gray-800"
            >

              <td className="py-4">{threat.ip_address}</td>

              <td>{threat.threat_type}</td>

              <td
                className={
                  threat.severity === "Critical"
                    ? "text-red-500"
                    : threat.severity === "High"
                    ? "text-orange-400"
                    : threat.severity === "Medium"
                    ? "text-yellow-400"
                    : "text-green-400"
                }
              >
                {threat.severity}
              </td>

              <td>{threat.attack_time}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ThreatTable;