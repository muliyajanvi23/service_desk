import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditMobile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    imei: "",
  });

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const mobiles = JSON.parse(
      localStorage.getItem("mobiles") || "[]"
    );

    const mobile = mobiles.find(
      (item) =>
        String(item.id) === String(id) &&
        String(item.customerId) === String(user.id)
    );

    if (mobile) {
      setFormData({
        brand: mobile.brand || "",
        model: mobile.model || "",
        imei: mobile.imei || "",
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^\d{15}$/.test(formData.imei)) {
      alert("IMEI number must contain exactly 15 digits.");
      return;
    }

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const mobiles = JSON.parse(
      localStorage.getItem("mobiles") || "[]"
    );

    const mobileExists = mobiles.some(
      (mobile) =>
        mobile.imei === formData.imei &&
        String(mobile.id) !== String(id)
    );

    if (mobileExists) {
      alert("This IMEI number is already registered.");
      return;
    }

    const updatedMobiles = mobiles.map((mobile) =>
      String(mobile.id) === String(id) &&
      String(mobile.customerId) === String(user.id)
        ? {
            ...mobile,
            ...formData,
            updatedAt: new Date().toISOString(),
          }
        : mobile
    );

    localStorage.setItem(
      "mobiles",
      JSON.stringify(updatedMobiles)
    );

    alert("Mobile updated successfully!");

    navigate("/customer/mobiles");
  };

  return (
    <div className="page-container">
      <h2>Edit Mobile</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Mobile Brand</label>

          <select
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            required
          >
            <option value="">Select Brand</option>
            <option value="Samsung">Samsung</option>
            <option value="Apple">Apple</option>
            <option value="Vivo">Vivo</option>
            <option value="Oppo">Oppo</option>
            <option value="Realme">Realme</option>
            <option value="Redmi">Redmi</option>
            <option value="OnePlus">OnePlus</option>
            <option value="Motorola">Motorola</option>
            <option value="Nothing">Nothing</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Mobile Model</label>

          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>IMEI Number</label>

          <input
            type="text"
            name="imei"
            value={formData.imei}
            onChange={handleChange}
            maxLength="15"
            required
          />
        </div>

        <button type="submit">
          Update Mobile
        </button>

        <button
          type="button"
          onClick={() => navigate("/customer/mobiles")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EditMobile;