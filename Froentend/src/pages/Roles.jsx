import { useState } from "react";

export default function Roles() {
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: "Admin",
      description: "Full system access and control",
      permissions: 12,
      status: "Active",
      users: 5,
    },
    {
      id: 2,
      name: "Moderator",
      description: "Can manage users and content",
      permissions: 8,
      status: "Active",
      users: 3,
    },
    {
      id: 3,
      name: "User",
      description: "Standard user with basic access",
      permissions: 4,
      status: "Active",
      users: 120,
    },
  ]);

  const [selectedRole, setSelectedRole] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const permissions = [
    { id: 1, name: "View Users", category: "User Management" },
    { id: 2, name: "Create Users", category: "User Management" },
    { id: 3, name: "Edit Users", category: "User Management" },
    { id: 4, name: "Delete Users", category: "User Management" },
    { id: 5, name: "View Dashboard", category: "Dashboard" },
    { id: 6, name: "View Reports", category: "Dashboard" },
    { id: 7, name: "Manage Roles", category: "Administration" },
    { id: 8, name: "Manage Settings", category: "Administration" },
    { id: 9, name: "View Logs", category: "Administration" },
    { id: 10, name: "Export Data", category: "Data" },
    { id: 11, name: "Import Data", category: "Data" },
    { id: 12, name: "System Config", category: "Administration" },
  ];

  return (
    <div className="roles-container">
      <div className="roles-header">
        <div>
          <h1>Roles Management</h1>
          <p>Manage system roles and permissions</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          + Add New Role
        </button>
      </div>

      {/* Roles List */}
      <div className="roles-grid">
        {roles.map((role) => (
          <div
            key={role.id}
            className={`role-card ${selectedRole?.id === role.id ? "active" : ""}`}
            onClick={() => setSelectedRole(role)}
          >
            <div className="role-header">
              <h3>{role.name}</h3>
              <span className="status-badge status-active">{role.status}</span>
            </div>
            <p className="role-description">{role.description}</p>
            <div className="role-stats">
              <div className="stat">
                <span className="stat-label">Permissions</span>
                <span className="stat-value">{role.permissions}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Users</span>
                <span className="stat-value">{role.users}</span>
              </div>
            </div>
            <div className="role-actions">
              <button className="btn-sm btn-edit">✏️ Edit</button>
              <button className="btn-sm btn-delete">🗑️ Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* Role Details */}
      {selectedRole && (
        <div className="role-details">
          <div className="details-header">
            <h2>{selectedRole.name} - Permissions</h2>
            <button
              className="close-btn"
              onClick={() => setSelectedRole(null)}
            >
              ✕
            </button>
          </div>

          <div className="permissions-section">
            {["User Management", "Dashboard", "Administration", "Data"].map(
              (category) => (
                <div key={category} className="permission-category">
                  <h4>{category}</h4>
                  <div className="permissions-list">
                    {permissions
                      .filter((p) => p.category === category)
                      .map((permission) => (
                        <label key={permission.id} className="permission-item">
                          <input
                            type="checkbox"
                            defaultChecked={permission.id <= selectedRole.permissions}
                          />
                          <span>{permission.name}</span>
                        </label>
                      ))}
                  </div>
                </div>
              )
            )}
          </div>

          <div className="form-actions">
            <button className="btn-primary">💾 Save Changes</button>
            <button
              className="btn-secondary"
              onClick={() => setSelectedRole(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Add Role Form */}
      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add New Role</h2>
              <button
                className="close-btn"
                onClick={() => setShowAddForm(false)}
              >
                ✕
              </button>
            </div>
            <form className="add-role-form">
              <div className="form-group">
                <label>Role Name</label>
                <input type="text" placeholder="Enter role name" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  placeholder="Describe the role's purpose"
                  rows="3"
                ></textarea>
              </div>
              <div className="form-group">
                <label>Select Permissions</label>
                <div className="permissions-checklist">
                  {permissions.map((permission) => (
                    <label key={permission.id} className="checkbox-item">
                      <input type="checkbox" />
                      <span>{permission.name}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-primary">
                  Create Role
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
