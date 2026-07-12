import Card from "../components/Card";
import {
  FaTruck,
  FaUserTie,
  FaRoute,
  FaRupeeSign,
} from "react-icons/fa";

export default function Dashboard() {
  return (
    <>
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back, Vinay 👋
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card title="Vehicles" value="28" icon={<FaTruck />} />
        <Card title="Drivers" value="12" icon={<FaUserTie />} />
        <Card title="Trips" value="36" icon={<FaRoute />} />
        <Card title="Revenue" value="₹2.5L" icon={<FaRupeeSign />} />
      </div>

      {/* Fleet Overview */}
      <div className="mt-8 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Fleet Overview
        </h2>

        <p className="text-gray-500 mt-2">
          Monitor your fleet performance in real time.
        </p>

        <div className="mt-6">
          <div className="flex justify-between mb-2">
            <span className="font-medium">
              Fleet Health
            </span>

            <span className="font-bold text-green-600">
              92%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-green-500 h-3 rounded-full w-[92%]"></div>
          </div>
        </div>
      </div>
    </>
  );
}