import { useNavigate, useLocation } from "react-router-dom";
import { useRegistration } from "../context/RegistrationContext";
import "../styles/sidebar.css";

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useRegistration();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { label: "Home", path: "/", icon: "🏠" },
    { label: "Dashboard", path: "/dashboard", icon: "📊" },
    { label: "Users", path: "/users", icon: "👥" },
    { label: "Roles", path: "/roles", icon: "🔐" },
    { label: "Settings", path: "/settings", icon: "⚙️" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">🔷</span>
          <span className="logo-text">RegFlow</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <a
            key={item.path}
            href={`#${item.path}`}
            className={`nav-item ${isActive(item.path) ? "active" : ""}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">{user?.firstName?.[0] || "U"}</div>
          <div className="user-details">
            <p className="user-name">{user?.firstName || "User"}</p>
            <p className="user-role">{user?.role || "User"}</p>
          </div>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}
