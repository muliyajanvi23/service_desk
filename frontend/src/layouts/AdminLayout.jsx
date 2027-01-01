import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [sidebarOpen]);

  return (
    <div className="admin-shell">
      <Sidebar role="admin" isOpen={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      {sidebarOpen && <button className="admin-shell__scrim" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <div className="admin-shell__main">
        <Header onMenuClick={() => setSidebarOpen((open) => !open)} />
        <Navbar />
        <main className="admin-shell__content"><Outlet /></main>
        <Footer />
      </div>
    </div>
  );
}

export default AdminLayout;
