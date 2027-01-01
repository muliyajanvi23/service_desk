import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const TechnicianLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="admin-shell">
      <Sidebar role="technician" isOpen={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      {sidebarOpen && <button className="admin-shell__scrim" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <div className="admin-shell__main">
        <Header onMenuClick={() => setSidebarOpen((open) => !open)} />
        <Navbar />
        <main className="admin-shell__content"><Outlet /></main>
        <Footer />
      </div>
    </div>
  );
};

export default TechnicianLayout;
