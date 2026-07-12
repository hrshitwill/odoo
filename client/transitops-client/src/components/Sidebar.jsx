import {
  FaTachometerAlt,
  FaTruck,
  FaUserTie,
  FaRoute,
  FaTools,
  FaGasPump,
  FaMoneyBillWave,
  FaChartLine,
  FaCog,
  FaChevronRight,
} from "react-icons/fa";

const menuItems = [
  { name: "Dashboard", icon: <FaTachometerAlt /> },
  { name: "Vehicles", icon: <FaTruck /> },
  { name: "Drivers", icon: <FaUserTie /> },
  { name: "Trips", icon: <FaRoute /> },
  { name: "Maintenance", icon: <FaTools /> },
  { name: "Fuel", icon: <FaGasPump /> },
  { name: "Expenses", icon: <FaMoneyBillWave /> },
  { name: "Analytics", icon: <FaChartLine /> },
  { name: "Settings", icon: <FaCog /> },
];

export default function Sidebar() {
  return (
    <aside className="w-72 h-screen bg-slate-950 text-white flex flex-col border-r border-slate-800">

      {/* Logo */}
      <div className="px-8 py-7 border-b border-slate-800">
        <h1 className="text-3xl font-extrabold tracking-wide">
          Transit
          <span className="text-blue-500">Ops</span>
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Fleet Management Platform
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6">

        {menuItems.map((item, index) => (

          <button
            key={index}
            className={`group flex items-center justify-between w-full rounded-xl px-5 py-4 mb-2 transition-all duration-300
            ${
              index === 0
                ? "bg-blue-600 text-white shadow-lg"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >

            <div className="flex items-center gap-4">

              <div
                className={`text-xl ${
                  index === 0
                    ? "text-white"
                    : "group-hover:text-blue-400"
                }`}
              >
                {item.icon}
              </div>

              <span className="font-medium">
                {item.name}
              </span>

            </div>

            <FaChevronRight
              className={`text-xs ${
                index === 0
                  ? "opacity-100"
                  : "opacity-0 group-hover:opacity-100"
              }`}
            />

          </button>

        ))}

      </nav>

      {/* Bottom Profile */}

      <div className="border-t border-slate-800 p-5">

        <div className="bg-slate-900 rounded-xl p-4">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-lg font-bold">

              V

            </div>

            <div>

              <h3 className="font-semibold">
                Vinay
              </h3>

              <p className="text-xs text-slate-400">
                Frontend Developer
              </p>

            </div>

          </div>

        </div>

      </div>

    </aside>
  );
}