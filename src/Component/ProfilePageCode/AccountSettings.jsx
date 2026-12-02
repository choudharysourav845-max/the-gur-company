
import React from "react";
import { FaLock, FaSignOutAlt, FaChevronRight } from "react-icons/fa";
import "./AccountSettings.css";

const AccountSettings = () => {
  return (
    <section className="account-settings">
      <div className="account-settings-container">

        <div className="account-settings-heading">
          <span>ACCOUNT PREFERENCES</span>
          <h2>Account Settings</h2>
        </div>

        <div className="settings-card">

          <div className="settings-item">
            <div className="settings-icon">
              <FaLock />
            </div>

            <div className="settings-content">
              <h4>Change Password</h4>
              <p>Update your account password.</p>
            </div>

            <FaChevronRight className="settings-arrow" />
          </div>

          <div className="settings-divider"></div>

          <button
            className="settings-item logout-item"
            onClick={() => alert("Logout functionality will be connected later.")}
          >
            <div className="settings-icon logout-icon">
              <FaSignOutAlt />
            </div>

            <div className="settings-content">
              <h4>Logout</h4>
              <p>Sign out from your account.</p>
            </div>

            <FaChevronRight className="settings-arrow" />
          </button>

        </div>
      </div>
    </section>
  );
};

export default AccountSettings;
