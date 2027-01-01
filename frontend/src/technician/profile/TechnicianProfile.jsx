import React, { useEffect, useState } from "react";

const TechnicianProfile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    address: "",
  });

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    setProfile({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      specialization: user.specialization || "",
      address: user.address || "",
    });
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const updatedUser = {
      ...user,
      ...profile,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    alert("Technician profile updated successfully!");
  };

  return (
    <div className="page-container">
      <h2>Technician Profile</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>

          <input
            type="email"
            name="email"
            value={profile.email}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Phone</label>

          <input
            type="text"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Specialization</label>

          <input
            type="text"
            name="specialization"
            value={profile.specialization}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Address</label>

          <textarea
            name="address"
            value={profile.address}
            onChange={handleChange}
          />
        </div>

        <button type="submit">
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default TechnicianProfile;