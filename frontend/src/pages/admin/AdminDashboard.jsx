import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBoxOpen,
  FaChartLine,
  FaCheckCircle,
  FaClock,
  FaCog,
  FaDollarSign,
  FaExclamationCircle,
  FaRedoAlt,
  FaTools,
  FaUsers
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import "../../styles/admin-dashboard.css";

const initialStats = {
  totalUsers: 0,
  totalCustomers: 0,
  totalTechnicians: 0,
  totalRepairs: 0,
  completedRepairs: 0,
  pendingRepairs: 0,
  totalRevenue: 0
};

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/admin/dashboard");
      setStats({ ...initialStats, ...(response.data || {}) });
    } catch (err) {
      setError(err.message || "Dashboard data could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const cards = [
    { title: "All users", value: stats.totalUsers, icon: FaUsers, tone: "blue", note: "Accounts on the platform" },
    { title: "Total customers", value: stats.totalCustomers, icon: FaUsers, tone: "blue", note: "Registered customers" },
    { title: "Technicians", value: stats.totalTechnicians, icon: FaTools, tone: "violet", note: "Available team members" },
    { title: "All repairs", value: stats.totalRepairs, icon: FaCog, tone: "amber", note: "Repair jobs recorded" },
    { title: "Completed", value: stats.completedRepairs, icon: FaCheckCircle, tone: "green", note: "Successfully completed" },
    { title: "Pending", value: stats.pendingRepairs, icon: FaClock, tone: "orange", note: "Waiting for attention" },
    { title: "Total revenue", value: `₹${Number(stats.totalRevenue || 0).toLocaleString("en-IN")}`, icon: FaDollarSign, tone: "teal", note: "Payments received" }
  ];

  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  }).format(new Date());

  return (
    <section className="admin-dashboard">
      <header className="admin-dashboard__welcome">
        <div>
          <p className="admin-dashboard__eyebrow">OVERVIEW · {today}</p>
          <h1>Good to see you, {user?.name?.split(" ")[0] || "Admin"}</h1>
          <p className="admin-dashboard__intro">Here’s what’s happening at your service desk today.</p>
        </div>
        <button className="admin-dashboard__refresh" onClick={fetchDashboard} disabled={loading}>
          <FaRedoAlt className={loading ? "admin-dashboard__spin" : ""} />
          {loading ? "Refreshing" : "Refresh overview"}
        </button>
      </header>

      {error && (
        <div className="admin-dashboard__error" role="alert">
          <FaExclamationCircle />
          <div>
            <strong>{error.includes("authorized") || error.includes("token") ? "Your session needs attention" : "Dashboard unavailable"}</strong>
            <p>{error.includes("authorized") || error.includes("token")
              ? "Sign out, then sign in again with an admin account to refresh your access token."
              : error}</p>
          </div>
          <Link to="/login" onClick={logout}>Sign in again <FaArrowRight /></Link>
        </div>
      )}

      <div className="admin-dashboard__section-heading">
        <div><span>At a glance</span><h2>Service desk summary</h2></div>
        <span className="admin-dashboard__live"><i /> Live overview</span>
      </div>

      <div className="admin-dashboard__stats">
        {cards.map(({ title, value, icon: Icon, tone, note }) => (
          <article className={`admin-stat-card admin-stat-card--${tone}`} key={title}>
            <div className="admin-stat-card__top">
              <span>{title}</span><span className="admin-stat-card__icon"><Icon /></span>
            </div>
            <strong>{loading && !error ? "—" : value}</strong>
            <small>{note}</small>
          </article>
        ))}
      </div>

      <div className="admin-dashboard__bottom-grid">
        <section className="admin-dashboard__panel">
          <div className="admin-dashboard__panel-heading">
            <div><span>Get started</span><h2>Quick actions</h2></div>
            <FaChartLine />
          </div>
          <div className="admin-dashboard__actions">
            <Link to="/admin/customers/add"><span className="admin-action-icon admin-action-icon--blue"><FaUsers /></span><span><strong>Add a customer</strong><small>Create a customer profile</small></span><FaArrowRight /></Link>
            <Link to="/admin/technicians/add"><span className="admin-action-icon admin-action-icon--violet"><FaTools /></span><span><strong>Add a technician</strong><small>Update your repair team</small></span><FaArrowRight /></Link>
            <Link to="/admin/services/add"><span className="admin-action-icon admin-action-icon--green"><FaBoxOpen /></span><span><strong>Add a service</strong><small>Manage service offerings</small></span><FaArrowRight /></Link>
          </div>
        </section>

        <section className="admin-dashboard__panel admin-dashboard__repair-panel">
          <div className="admin-dashboard__panel-heading">
            <div><span>Repair workflow</span><h2>Keep work moving</h2></div>
            <span className="admin-dashboard__repair-mark"><FaTools /></span>
          </div>
          <p>Review open jobs, assign technicians, and keep customers up to date.</p>
          <Link className="admin-dashboard__primary-link" to="/admin/repairs">View repair jobs <FaArrowRight /></Link>
          <Link className="admin-dashboard__secondary-link" to="/admin/reports/daily">Open daily report</Link>
        </section>
      </div>
    </section>
  );
};

export default AdminDashboard;
