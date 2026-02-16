import { useEffect, useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  FaBars,
  FaUsers,
  FaWallet,
  FaChartLine,
  FaFileAlt,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaSearch,
} from "react-icons/fa";
import "./BrokerDashboard.css"; // You can copy AdminDashboard.css or tweak for broker

const MENU_ITEMS = [
  { label: "Dashboard", icon: <FaChartLine />, path: "/broker/dashboard" },
  { label: "Clients", icon: <FaUsers />, path: "/broker/clients" },
  { label: "Wallet", icon: <FaWallet />, path: "/broker/wallet" },
  { label: "Reports", icon: <FaFileAlt />, path: "/broker/reports" },
  { label: "Settings", icon: <FaCog />, path: "/broker/settings" },
];

export default function BrokerDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const role = localStorage.getItem("role");

    if (!isLoggedIn || role !== "broker") {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const filteredMenu = MENU_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  const currentPage =
    MENU_ITEMS.find((item) => item.path === location.pathname)?.label ||
    "Dashboard";

  return (
    <div className="broker-layout">
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}

      <aside
        className={`broker-sidebar ${collapsed ? "collapsed" : ""} ${
          mobileOpen ? "mobile-open" : ""
        }`}
      >
        <div className="sidebar-logo">
          <img
            src="/src/assets/tech5.png"
            alt="Broker Profile"
            className={`sidebar-logo-img ${collapsed ? "collapsed-img" : ""}`}
          />
          {!collapsed && <span className="sidebar-logo-text">Broker Panel</span>}
        </div>

        {!collapsed && (
          <div className="sidebar-search">
            <FaSearch />
            <input
              type="text"
              placeholder="Search menu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search Menu"
            />
          </div>
        )}

        <ul className="sidebar-menu">
          {filteredMenu.map((item) => (
            <li
              key={item.path}
              className={location.pathname === item.path ? "active" : ""}
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }}
            >
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </li>
          ))}

          <li className="logout" onClick={handleLogout}>
            <FaSignOutAlt />
            {!collapsed && <span>Logout</span>}
          </li>
        </ul>
      </aside>

      <div className="broker-main">
        <header className="broker-header">
          <div className="header-left">
            <FaBars
              className="menu-icon"
              aria-label="Toggle Menu"
              onClick={() => {
                if (window.innerWidth < 768) {
                  setMobileOpen(true);
                } else {
                  setCollapsed(!collapsed);
                }
              }}
            />
            <h1
              onClick={() => {
                if (window.innerWidth < 768) {
                  setMobileOpen(true);
                } else {
                  setCollapsed(!collapsed);
                }
              }}
            >
              {currentPage}
            </h1>
          </div>

          <div className="header-right">
            <FaBell className="notify-icon" />
            <div className="broker-profile">Broker</div>
            <button className="header-logout" onClick={handleLogout}>
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="broker-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
