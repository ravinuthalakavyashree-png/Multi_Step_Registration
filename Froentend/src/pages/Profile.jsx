import { useState } from "react";
import { useRegistration } from "../context/RegistrationContext";

export default function Profile() {
  const { user } = useRegistration();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: user?.firstName + " " + (user?.lastName || ""),
    email: user?.email || "",
    phone: "+1 234 567 8901",
    address: "123 Main Street",
    city: "New York",
    state: "NY",
    zipCode: "10001",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Handle API call to update profile
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
      </div>

      <div className="profile-content">
        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-banner"></div>
          
          <div className="profile-body">
            <div className="profile-avatar-section">
              <div className="profile-avatar">
                {user?.firstName?.[0]}
              </div>
              <div className="profile-title">
                <h2>{profileData.fullName}</h2>
                <p className="profile-role">{user?.role || "User"}</p>
              </div>
            </div>

            <div className="profile-actions">
              <button
                className="btn-edit"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? "Cancel" : "✏️ Edit Profile"}
              </button>
              <a href="#/settings" className="btn-settings">
                ⚙️ Settings
              </a>
            </div>
          </div>
        </div>

        {/* Profile Information */}
        <div className="profile-section">
          <div className="section-header">
            <h3>Personal Information</h3>
          </div>

          {isEditing ? (
            <div className="profile-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={profileData.fullName}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={profileData.address}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={profileData.city}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    value={profileData.state}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Zip Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={profileData.zipCode}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button className="btn-primary" onClick={handleSave}>
                  💾 Save Changes
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="profile-info-grid">
              <div className="info-item">
                <label>Full Name</label>
                <p>{profileData.fullName}</p>
              </div>
              <div className="info-item">
                <label>Email</label>
                <p>{profileData.email}</p>
              </div>
              <div className="info-item">
                <label>Phone</label>
                <p>{profileData.phone}</p>
              </div>
              <div className="info-item">
                <label>Address</label>
                <p>{profileData.address}</p>
              </div>
              <div className="info-item">
                <label>City</label>
                <p>{profileData.city}</p>
              </div>
              <div className="info-item">
                <label>State</label>
                <p>{profileData.state}</p>
              </div>
            </div>
          )}
        </div>

        {/* Security Section */}
        <div className="profile-section">
          <div className="section-header">
            <h3>Security</h3>
          </div>
          <div className="security-info">
            <div className="security-item">
              <p className="security-label">Password</p>
              <button className="btn-link">Change Password</button>
            </div>
            <div className="security-item">
              <p className="security-label">Two-Factor Authentication</p>
              <button className="btn-link">Enable 2FA</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
