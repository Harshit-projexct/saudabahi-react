import { Link, Outlet } from "react-router-dom";
import { FaChartLine, FaBoxOpen, FaFileAlt } from "react-icons/fa";
import "./CMDashboard.css";

const MENU_ITEMS = [
  { label: "Dashboard", icon: <FaChartLine />, path: "/cm/dashboard" },
  { label: "Commodities", icon: <FaBoxOpen />, path: "/cm/commodities" },
  { label: "Orders", icon: <FaBoxOpen />, path: "/cm/orders" },
  { label: "Reports", icon: <FaFileAlt />, path: "/cm/reports" },
];

export default function CMDashboard() {
  return (
    <div className="cm-layout">
      <aside className="cm-sidebar">
        <div className="cm-sidebar-logo">
          <img src="/src/assets/tech5.png" alt="CM Logo" />
          <span>CM Panel</span>
        </div>
        <ul className="cm-menu">
          {MENU_ITEMS.map((item) => (
            <li key={item.path}>
              {item.icon}
              <Link to={item.path}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </aside>

      <div className="cm-main">
        <header className="cm-header">
          <h1>CM Dashboard</h1>
        </header>
        <main className="cm-content">
          <div className="cm-welcome-card">
            <h2>Welcome, CM!</h2>
            <p>Quick links to get started:</p>
            <ul>
              <li>
                <Link to="/cm/commodities">Manage Commodities</Link>
              </li>
              <li>
                <Link to="/cm/orders">View Orders</Link>
              </li>
              <li>
                <Link to="/cm/reports">Generate Reports</Link>
              </li>
            </ul>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
