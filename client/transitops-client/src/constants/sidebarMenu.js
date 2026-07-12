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
} from "react-icons/fa";

export const sidebarMenu = [
  {
    title: "Dashboard",
    icon: FaTachometerAlt,
    path: "/",
  },
  {
    title: "Vehicles",
    icon: FaTruck,
    path: "/vehicles",
  },
  {
    title: "Drivers",
    icon: FaUserTie,
    path: "/drivers",
  },
  {
    title: "Trips",
    icon: FaRoute,
    path: "/trips",
  },
  {
    title: "Maintenance",
    icon: FaTools,
    path: "/maintenance",
  },
  {
    title: "Fuel",
    icon: FaGasPump,
    path: "/fuel",
  },
  {
    title: "Expenses",
    icon: FaMoneyBillWave,
    path: "/expenses",
  },
  {
    title: "Analytics",
    icon: FaChartLine,
    path: "/analytics",
  },
  {
    title: "Settings",
    icon: FaCog,
    path: "/settings",
  },
];