import { useState } from "react";

export default function Settings() {
  const [settings, setSettings] = useState({
    siteName: "RegFlow",
    siteUrl: "http://localhost:5173",
    adminEmail: "admin@regflow.com",
    timezone: "UTC",
    language: "English",
    theme: "light",
    emailNotifications: true,
    twoFactorAuth: false,
    sessionTimeout: 30,
    maxLoginAttempts: 5,
  });

  const [activeTab, setActiveTab] = useState("general");
  const [hasChanges, setHasChanges] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    // Handle API call to save settings
    setHasChanges(false);
    alert("Settings saved successfully!");
  };

  const handleReset = () => {
    // Reset to initial settings
    setHasChanges(false);
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Configure system settings and preferences</p>
      </div>

      {/* Settings Tabs */}
      <div className="settings-tabs">
        <button
          className={`tab-btn ${activeTab === "general" ? "active" : ""}`}
          onClick={() => setActiveTab("general")}
        >
          ⚙️ General
        </button>
        <button
          className={`tab-btn ${activeTab === "security" ? "active" : ""}`}
          onClick={() => setActiveTab("security")}
        >
          🔒 Security
        </button>
        <button
          className={`tab-btn ${activeTab === "notifications" ? "active" : ""}`}
          onClick={() => setActiveTab("notifications")}
        >
          🔔 Notifications
        </button>
        <button
          className={`tab-btn ${activeTab === "email" ? "active" : ""}`}
          onClick={() => setActiveTab("email")}
        >
          📧 Email Configuration
        </button>
      </div>

      {/* Settings Content */}
      <div className="settings-content">
        {/* General Settings */}
        {activeTab === "general" && (
          <div className="settings-section">
            <h2>General Settings</h2>
            <form>
              <div className="form-group">
                <label>Site Name</label>
                <input
                  type="text"
                  name="siteName"
                  value={settings.siteName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Site URL</label>
                <input
                  type="url"
                  name="siteUrl"
                  value={settings.siteUrl}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Timezone</label>
                  <select
                    name="timezone"
                    value={settings.timezone}
                    onChange={handleChange}
                  >
                    <option>UTC</option>
                    <option>EST</option>
                    <option>CST</option>
                    <option>PST</option>
                    <option>IST</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Language</label>
                  <select
                    name="language"
                    value={settings.language}
                    onChange={handleChange}
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Hindi</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Theme</label>
                  <select
                    name="theme"
                    value={settings.theme}
                    onChange={handleChange}
                  >
                    <option>light</option>
                    <option>dark</option>
                    <option>auto</option>
                  </select>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Security Settings */}
        {activeTab === "security" && (
          <div className="settings-section">
            <h2>Security Settings</h2>
            <form>
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="twoFactorAuth"
                    checked={settings.twoFactorAuth}
                    onChange={handleChange}
                  />
                  <span>Enable Two-Factor Authentication</span>
                </label>
              </div>

              <div className="form-group">
                <label>Session Timeout (minutes)</label>
                <input
                  type="number"
                  name="sessionTimeout"
                  value={settings.sessionTimeout}
                  onChange={handleChange}
                  min="5"
                  max="120"
                />
              </div>

              <div className="form-group">
                <label>Max Login Attempts</label>
                <input
                  type="number"
                  name="maxLoginAttempts"
                  value={settings.maxLoginAttempts}
                  onChange={handleChange}
                  min="1"
                  max="10"
                />
              </div>

              <div className="settings-info">
                <p>
                  <strong>Note:</strong> These security settings apply to all
                  users in the system.
                </p>
              </div>
            </form>
          </div>
        )}

        {/* Notification Settings */}
        {activeTab === "notifications" && (
          <div className="settings-section">
            <h2>Notification Preferences</h2>
            <form>
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="emailNotifications"
                    checked={settings.emailNotifications}
                    onChange={handleChange}
                  />
                  <span>Enable Email Notifications</span>
                </label>
              </div>

              <div className="notification-options">
                <h3>Notify me about:</h3>
                <div className="checkbox-list">
                  <label>
                    <input type="checkbox" defaultChecked />
                    <span>New user registrations</span>
                  </label>
                  <label>
                    <input type="checkbox" defaultChecked />
                    <span>User role changes</span>
                  </label>
                  <label>
                    <input type="checkbox" />
                    <span>System errors</span>
                  </label>
                  <label>
                    <input type="checkbox" defaultChecked />
                    <span>Security alerts</span>
                  </label>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Email Configuration */}
        {activeTab === "email" && (
          <div className="settings-section">
            <h2>Email Configuration</h2>
            <form>
              <div className="form-group">
                <label>Admin Email</label>
                <input
                  type="email"
                  name="adminEmail"
                  value={settings.adminEmail}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>SMTP Server</label>
                <input type="text" placeholder="smtp.example.com" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>SMTP Port</label>
                  <input type="number" placeholder="587" />
                </div>
                <div className="form-group">
                  <label>SMTP Username</label>
                  <input type="text" placeholder="username" />
                </div>
              </div>

              <div className="form-group">
                <label>SMTP Password</label>
                <input type="password" placeholder="••••••••" />
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input type="checkbox" defaultChecked />
                  <span>Use SSL/TLS</span>
                </label>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Save Actions */}
      {hasChanges && (
        <div className="settings-actions">
          <button className="btn-primary" onClick={handleSave}>
            💾 Save Changes
          </button>
          <button className="btn-secondary" onClick={handleReset}>
            ↺ Reset
          </button>
        </div>
      )}
    </div>
  );
}
