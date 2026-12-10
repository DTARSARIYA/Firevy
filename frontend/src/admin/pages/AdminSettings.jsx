import React, { useState } from "react";
import { Save, Shield, Globe, Bell, User, Lock } from "lucide-react";

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: "Firevy Studio",
    email: "hello@firevy.com",
    phone: "",
    website: "https://firevy.com",
    notifications: true,
    maintenance: false,
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("firevy_admin_settings", JSON.stringify(settings));
    setSaved(true);
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-page-heading">
        <div>
          <h1>Settings</h1>
          <p className="admin-muted">Manage your website and admin preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="admin-section">
          <div className="admin-section-heading">
            <h2><Globe size={19} /> General Settings</h2>
          </div>

          <div className="admin-form-group">
            <label>Website Name</label>
            <input name="siteName" value={settings.siteName} onChange={handleChange} />
          </div>

          <div className="admin-form-group">
            <label>Contact Email</label>
            <input type="email" name="email" value={settings.email} onChange={handleChange} />
          </div>

          <div className="admin-form-group">
            <label>Phone Number</label>
            <input name="phone" value={settings.phone} onChange={handleChange} placeholder="Enter phone number" />
          </div>

          <div className="admin-form-group">
            <label>Website URL</label>
            <input name="website" value={settings.website} onChange={handleChange} />
          </div>
        </div>

        <div className="admin-section">
          <div className="admin-section-heading">
            <h2><Bell size={19} /> Preferences</h2>
          </div>

          <label className="admin-settings-toggle">
            <input type="checkbox" name="notifications" checked={settings.notifications} onChange={handleChange} />
            Enable notifications
          </label>

          <label className="admin-settings-toggle">
            <input type="checkbox" name="maintenance" checked={settings.maintenance} onChange={handleChange} />
            Maintenance mode
          </label>
        </div>

        <button type="submit" className="admin-add-project-btn">
          <Save size={17} /> Save Settings
        </button>

        {saved && <p className="admin-success-message">Settings saved successfully!</p>}
      </form>
    </div>
  );
}