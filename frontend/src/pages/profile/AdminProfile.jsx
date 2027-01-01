
import React from "react";

const AdminProfile = () => {
  const admin = {
    name: "Admin",
    email: "admin@gmail.com",
    role: "Administrator",
    phone: "9876543210"
  };

  return (
    <div className="page-container">
      <h2>Admin Profile</h2>

      <div className="form-container">
        <h3>Profile Information</h3>

        <div className="form-group">
          <label>Name</label>
          <input type="text" value={admin.name} readOnly />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" value={admin.email} readOnly />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input type="text" value={admin.phone} readOnly />
        </div>

        <div className="form-group">
          <label>Role</label>
          <input type="text" value={admin.role} readOnly />
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
