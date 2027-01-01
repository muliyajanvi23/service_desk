
import React, { useState } from "react";

import CommonTable from "../../../components/CommonTable";
import SearchBar from "../../../components/SearchBar";
import ConfirmDelete from "../../../components/ConfirmDelete";

const Customers = () => {

  const [customers, setCustomers] = useState([
    {
      _id: "1",
      name: "Rahul Patel",
      email: "rahul@gmail.com",
      phone: "9876543210",
      address: "Ahmedabad"
    },
    {
      _id: "2",
      name: "Priya Shah",
      email: "priya@gmail.com",
      phone: "9876543211",
      address: "Surat"
    },
    {
      _id: "3",
      name: "Raj Mehta",
      email: "raj@gmail.com",
      phone: "9876543212",
      address: "Vadodara"
    }
  ]);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const [editingId, setEditingId] = useState(null);

  const [showDelete, setShowDelete] = useState(false);

  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Handle Input
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  // Add / Update Customer
  const handleSubmit = (e) => {

    e.preventDefault();

    if (editingId) {

      setCustomers(customers.map((customer) =>
        customer._id === editingId
          ? { ...customer, ...formData }
          : customer
      ));

    } else {

      setCustomers([
        ...customers,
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
      address: ""
    });

    setEditingId(null);

  };

  // Edit Customer
  const handleEdit = (customer) => {

    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address
    });

    setEditingId(customer._id);

  };

  // Open Delete Modal
  const handleDeleteClick = (customer) => {

    setSelectedCustomer(customer);
    setShowDelete(true);

  };

  // Delete Customer
  const handleDelete = () => {

    setCustomers(customers.filter(
      (customer) => customer._id !== selectedCustomer._id
    ));

    setShowDelete(false);
    setSelectedCustomer(null);

  };

  // Search Customer
  const filteredCustomers = customers.filter((customer) =>

    `${customer.name} ${customer.email} ${customer.phone} ${customer.address}`
      .toLowerCase()
      .includes(search.toLowerCase())

  );

  const columns = [
    {
      key: "name",
      label: "Customer Name"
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
    }
  ];

  return (

    <div className="container">

      <h2 className="page-title">
        Customer Management
      </h2>

      {/* Customer Form */}

      <div className="card">

        <h3>
          {editingId ? "Update Customer" : "Add New Customer"}
        </h3>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Customer Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter customer name"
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
              placeholder="Enter customer address"
              required
            />

          </div>

          <button
            type="submit"
            className="primary-btn"
          >
            {editingId ? "Update Customer" : "Add Customer"}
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
                  address: ""
                });

              }}
            >
              Cancel
            </button>

          )}

        </form>

      </div>

      {/* Customer List */}

      <div
        className="card"
        style={{ marginTop: "20px" }}
      >

        <h3>Customer List</h3>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <CommonTable
          columns={columns}
          data={filteredCustomers}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />

      </div>

      {/* Delete Confirmation */}

      <ConfirmDelete
        isOpen={showDelete}
        itemName={selectedCustomer?.name}
        onCancel={() => setShowDelete(false)}
        onConfirm={handleDelete}
      />

    </div>

  );

};

export default Customers;
