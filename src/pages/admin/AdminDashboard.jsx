import { useEffect, useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  FaBars,
  FaUsers,
  FaUserTie,
  FaChartLine,
  FaWallet,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaSearch,
  FaFileAlt,
} from "react-icons/fa";
import "./AdminDashboard.css";

const MENU_ITEMS = [
  { label: "Dashboard", icon: <FaChartLine />, path: "/admin/dashboard" },
  { label: "Users", icon: <FaUsers />, path: "/admin/users" },
  { label: "Employees", icon: <FaUserTie />, path: "/admin/employees" },
  { label: "Wallet", icon: <FaWallet />, path: "/admin/wallet" },
  { label: "Reports", icon: <FaFileAlt />, path: "/admin/reports" },
  { label: "Settings", icon: <FaCog />, path: "/admin/settings" },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const role = localStorage.getItem("role");

    if (!isLoggedIn || role !== "admin") {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const filteredMenu = MENU_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase()),
  );

  const currentPage =
    MENU_ITEMS.find((item) => item.path === location.pathname)?.label ||
    "Dashboard";

  return (
    <div className="admin-layout">
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}

      <aside
        className={`admin-sidebar 
        ${collapsed ? "collapsed" : ""} 
        ${mobileOpen ? "mobile-open" : ""}`}
      >
        <div className="sidebar-logo">
          <img
            src="/src/assets/tech5.png"
            alt="Admin Profile"
            className={`sidebar-logo-img ${collapsed ? "collapsed-img" : ""}`}
          />
          {!collapsed && <span className="sidebar-logo-text">Admin Panel</span>}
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
      <div className="admin-main">
        <header className="admin-header">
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
            <div className="admin-profile">Admin</div>
            <button className="header-logout" onClick={handleLogout}>
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
