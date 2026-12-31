
import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function AdminLayout() {

  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dashboard-layout">

      <Header />

      <div className="dashboard-body">

        {sidebarOpen && (
          <Sidebar role="admin" />
        )}

        <div className="dashboard-content">

          <Navbar
            toggleSidebar={() =>
              setSidebarOpen(!sidebarOpen)
            }
          />

          <main className="page-content">
            <Outlet />
          </main>

          <Footer />

        </div>

      </div>

    </div>
  );
}

export default AdminLayout;
