import React, { useEffect, useState } from "react";

const ServiceList = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("services") || "[]"
    );

    setServices(data);
  }, []);

  return (
    <div className="page-container">
      <h2>Available Repair Services</h2>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Service Name</th>
            <th>Description</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {services.length === 0 ? (
            <tr>
              <td colSpan="4">No services available.</td>
            </tr>
          ) : (
            services.map((service, index) => (
              <tr key={service.id || index}>
                <td>{index + 1}</td>
                <td>{service.serviceName}</td>
                <td>{service.description}</td>
                <td>₹{service.price || 0}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ServiceList;