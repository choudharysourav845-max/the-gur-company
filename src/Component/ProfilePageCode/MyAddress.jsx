
import React, { useState } from "react";
import { FaMapMarkerAlt, FaEdit, FaPlus } from "react-icons/fa";
import "./MyAddress.css";

const MyAddress = () => {
  const [address, setAddress] = useState({
    name: "Your Name",
    phone: "+91 00000 00000",
    street: "Your Street Address",
    city: "Your City",
    state: "Your State",
    pincode: "000000"
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="my-address-section">
      <div className="my-address-container">

        <div className="my-address-heading">
          <span>DELIVERY DETAILS</span>
          <h2>My Address</h2>
          <p>Manage your saved delivery address.</p>
        </div>

        <div className="address-card">

          <div className="address-card-top">
            <div className="address-icon">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h3>Default Address</h3>
              <span>Home Address</span>
            </div>

            <button
              className="address-edit-btn"
              onClick={() => setEditing(!editing)}
            >
              <FaEdit />
              {editing ? "Cancel" : "Edit"}
            </button>
          </div>

          <div className="address-details">
            {[
              ["name", "Full Name"],
              ["phone", "Phone Number"],
              ["street", "Street Address"],
              ["city", "City"],
              ["state", "State"],
              ["pincode", "PIN Code"]
            ].map(([field, label]) => (
              <div className="address-field" key={field}>
                <span>{label}</span>

                {editing ? (
                  <input
                    name={field}
                    value={address[field]}
                    onChange={handleChange}
                  />
                ) : (
                  <h4>{address[field]}</h4>
                )}
              </div>
            ))}
          </div>

          {editing && (
            <button
              className="address-save-btn"
              onClick={() => setEditing(false)}
            >
              Save Address
            </button>
          )}

        </div>

      </div>
    </section>
  );
};

export default MyAddress;
