
import React, { useState } from "react";

import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const CustomerLayout = () => {

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (

    <div className="dashboard-layout">

      {/* Header */}
      <Header />

      <div className="dashboard-main">

        {/* Customer Sidebar */}
        <Sidebar
          role="customer"
          isOpen={sidebarOpen}
          onNavigate={() => setSidebarOpen(false)}
        />

        <div className="dashboard-content">

          {/* Navbar */}
          <Navbar
            toggleSidebar={toggleSidebar}
          />

          {/* Customer Pages */}
          <main className="page-content">
            <Outlet />
          </main>

          {/* Footer */}
          <Footer />

        </div>

      </div>

    </div>

  );

};

export default CustomerLayout;
