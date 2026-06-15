import { useRegistration } from "../context/RegistrationContext";

export default function Dashboard() {
  const { user } = useRegistration();

  // Mock data for dashboard
  const stats = [
    { label: "Total Users", value: "128", icon: "👥" },
    { label: "Active Users", value: "98", icon: "✅" },
    { label: "Roles", value: "5", icon: "🔐" },
    { label: "Registrations", value: "12", icon: "📋" },
  ];

  const recentUsers = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      role: "User",
      status: "Active",
      joinedDate: "12-08-2025",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      role: "Admin",
      status: "Active",
      joinedDate: "12-09-2025",
    },
    {
      id: 3,
      name: "Robert Brown",
      email: "robert.brown@example.com",
      role: "Moderator",
      status: "Inactive",
      joinedDate: "11-02-2025",
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily.davis@example.com",
      role: "User",
      status: "Active",
      joinedDate: "11-15-2025",
    },
    {
      id: 5,
      name: "Michael Wilson",
      email: "michael.w@example.com",
      role: "User",
      status: "Active",
      joinedDate: "10-01-2025",
    },
  ];

  const systemLogs = [
    {
      id: 1,
      action: "User John Doe registered",
      timestamp: "12-08-2025, 10:31 AM",
    },
    {
      id: 2,
      action: "User Jane Smith logged in",
      timestamp: "12-08-2025, 10:30 AM",
    },
    {
      id: 3,
      action: "Role Admin updated",
      timestamp: "12-08-2025, 09:45 AM",
    },
    {
      id: 4,
      action: "User Robert Brown deactivated",
      timestamp: "12-07-2025, 09:30 AM",
    },
    {
      id: 5,
      action: "Password changed for Emily Davis",
      timestamp: "12-07-2025, 09:15 AM",
    },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {user?.firstName}! 👋</p>
      </div>

      {/* Stats Section */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Recent Users */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Users</h2>
            <a href="#/users" className="view-all-link">View All →</a>
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined Date</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="user-name">{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge role-${user.role.toLowerCase()}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`status-badge ${
                          user.status === "Active" ? "status-active" : "status-inactive"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td>{user.joinedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Logs */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>System Logs</h2>
          </div>
          <div className="logs-list">
            {systemLogs.map((log) => (
              <div key={log.id} className="log-item">
                <div className="log-content">
                  <p className="log-action">{log.action}</p>
                  <p className="log-timestamp">{log.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
