
import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaEdit
} from "react-icons/fa";
import "./ProfileInfo.css";

const ProfileInfo = () => {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Your Name",
    email: "your@email.com",
    phone: "+91 00000 00000"
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="profile-info-section">
      <div className="profile-info-container">

        <div className="profile-info-heading">
          <span>MY ACCOUNT</span>
          <h2>Personal Information</h2>
          <p>Manage your personal details and account information.</p>
        </div>

        <div className="profile-info-card">

          <div className="profile-user-top">
            <div className="profile-avatar">
              <FaUser />
            </div>

            <div>
              <h3>{profile.name}</h3>
              <p>Welcome to The Gur Company</p>
            </div>

            <button
              className="profile-edit-btn"
              onClick={() => setEditing(!editing)}
            >
              <FaEdit />
              {editing ? "Cancel" : "Edit Profile"}
            </button>
          </div>

          <div className="profile-details">

            <div className="profile-detail">
              <FaUser />
              <div>
                <span>Full Name</span>
                {editing ? (
                  <input
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                  />
                ) : (
                  <h4>{profile.name}</h4>
                )}
              </div>
            </div>

            <div className="profile-detail">
              <FaEnvelope />
              <div>
                <span>Email Address</span>
                {editing ? (
                  <input
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                  />
                ) : (
                  <h4>{profile.email}</h4>
                )}
              </div>
            </div>

            <div className="profile-detail">
              <FaPhoneAlt />
              <div>
                <span>Phone Number</span>
                {editing ? (
                  <input
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                  />
                ) : (
                  <h4>{profile.phone}</h4>
                )}
              </div>
            </div>

          </div>

          {editing && (
            <button
              className="profile-save-btn"
              onClick={() => setEditing(false)}
            >
              Save Changes
            </button>
          )}

        </div>
      </div>
    </section>
  );
};

export default ProfileInfo;
