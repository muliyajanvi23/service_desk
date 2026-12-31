
import React, { useState } from "react";

import CommonTable from "../../components/CommonTable";
import SearchBar from "../../components/SearchBar";
import ConfirmDelete from "../../components/ConfirmDelete";

const Receptionists = () => {

  const [receptionists, setReceptionists] = useState([
    {
      _id: "1",
      name: "Rahul Patel",
      email: "rahul@gmail.com",
      phone: "9876543210",
      address: "Ahmedabad",
      status: "Active"
    },
    {
      _id: "2",
      name: "Priya Shah",
      email: "priya@gmail.com",
      phone: "9876543211",
      address: "Surat",
      status: "Active"
    }
  ]);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    status: "Active"
  });

  const [editingId, setEditingId] = useState(null);

  const [showDelete, setShowDelete] = useState(false);

  const [selectedReceptionist, setSelectedReceptionist] = useState(null);

  // Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  // Add / Update Receptionist
  const handleSubmit = (e) => {

    e.preventDefault();

    if (editingId) {

      setReceptionists(receptionists.map((receptionist) =>
        receptionist._id === editingId
          ? { ...receptionist, ...formData }
          : receptionist
      ));

    } else {

      setReceptionists([
        ...receptionists,
        {
          _id: Date.now().toString(),
          ...formData
        }
      ]);

    }

    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      status: "Active"
    });

    setEditingId(null);

  };

  // Edit Receptionist
  const handleEdit = (receptionist) => {

    setFormData({
      name: receptionist.name,
      email: receptionist.email,
      phone: receptionist.phone,
      address: receptionist.address,
      status: receptionist.status
    });

    setEditingId(receptionist._id);

  };

  // Delete Confirmation
  const handleDeleteClick = (receptionist) => {

    setSelectedReceptionist(receptionist);
    setShowDelete(true);

  };

  // Delete Receptionist
  const handleDelete = () => {

    setReceptionists(receptionists.filter(
      (receptionist) => receptionist._id !== selectedReceptionist._id
    ));

    setShowDelete(false);
    setSelectedReceptionist(null);

  };

  // Search Receptionist
  const filteredReceptionists = receptionists.filter((receptionist) =>

    `${receptionist.name} ${receptionist.email} ${receptionist.phone} ${receptionist.address}`
      .toLowerCase()
      .includes(search.toLowerCase())

  );

  const columns = [
    {
      key: "name",
      label: "Receptionist Name"
    },
    {
      key: "email",
      label: "Email"
    },
    {
      key: "phone",
      label: "Phone"
    },
    {
      key: "address",
      label: "Address"
    },
    {
      key: "status",
      label: "Status"
    }
  ];

  return (

    <div className="container">

      <h2 className="page-title">
        Receptionist Management
      </h2>

      {/* Receptionist Form */}

      <div className="card">

        <h3>
          {editingId ? "Update Receptionist" : "Add New Receptionist"}
        </h3>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Receptionist Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter receptionist name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          <div className="form-group">
            <label>Address</label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address"
              required
            />

          </div>

          <div className="form-group">
            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

          </div>

          <button
            type="submit"
            className="primary-btn"
          >
            {editingId ? "Update Receptionist" : "Add Receptionist"}
          </button>

          {editingId && (

            <button
              type="button"
              className="cancel-btn"
              onClick={() => {

                setEditingId(null);

                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  address: "",
                  status: "Active"
                });

              }}
            >
              Cancel
            </button>

          )}

        </form>

      </div>

      {/* Receptionist List */}

      <div
        className="card"
        style={{ marginTop: "20px" }}
      >

        <h3>Receptionist List</h3>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <CommonTable
          columns={columns}
          data={filteredReceptionists}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />

      </div>

      {/* Delete Confirmation */}

      <ConfirmDelete
        isOpen={showDelete}
        itemName={selectedReceptionist?.name}
        onCancel={() => setShowDelete(false)}
        onConfirm={handleDelete}
      />

    </div>

  );

};

export default Receptionists;
