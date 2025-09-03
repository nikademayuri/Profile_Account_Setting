import React, { useState } from "react";
import "./ClientDetail.css";

function ClientDetail() {
  // Only destructure the state variable if you do not use the setter
  const [profile] = useState({
    name: "Felecia Burke",
    location: "Hong Kong, China",
    email: "example@mail.com",
    phone: "+1 070123-4567",
  });

  const [account] = useState({
    firstName: "James",
    lastName: "Charles",
    dob: "9-10-1997",
    gender: "Female",
  });

  const [company] = useState({
    name: "Artema Medical",
    website: "https://www.artemamed.com",
    description: "Surgical Instruments",
    address: "Pune",
  });

  // You can safely add back the setter when you implement editing features

  return (
    <div className="client-container">
      <h2 className="page-title">Profile</h2>
      <div className="client-grid">
        {/* Profile Section */}
        <div className="client-card profile-card">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="client"
            className="profile-img"
          />
          <h3>{profile.name}</h3>
          <p>{profile.location}</p>
          <p>{profile.email}</p>
          <p>{profile.phone}</p>
          <button
            className="edit-btn"
            onClick={() => alert("Edit Profile (not implemented)")}
          >
            Edit Info
          </button>
        </div>

        {/* Account Section */}
        <div className="client-card account-card">
          <h3>Account Details</h3>
          <p>
            <b>First Name:</b> {account.firstName}
          </p>
          <p>
            <b>Last Name:</b> {account.lastName}
          </p>
          <p>
            <b>Date of Birth:</b> {account.dob}
          </p>
          <p>
            <b>Gender:</b> {account.gender}
          </p>
          <button
            className="edit-btn"
            onClick={() => alert("Edit Account (not implemented)")}
          >
            Edit Info
          </button>
        </div>

        {/* Company Section */}
        <div className="client-card company-card">
          <h3> Organization Information</h3>
          <p>
            <b> Organization Name:</b> {company.name}
          </p>
          <p>
            <b>Website:</b>{" "}
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2e6ff2", textDecoration: "underline" }}
            >
              {company.website.replace(/^https?:\/\//, "")}
            </a>
          </p>
          <p>
            <b>Description:</b> {company.description}
          </p>
          <p>
            <b>Address:</b> {company.address}
          </p>
          <button
            className="edit-btn"
            onClick={() => alert("Edit Company (not implemented)")}
          >
            Edit Info
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClientDetail;
