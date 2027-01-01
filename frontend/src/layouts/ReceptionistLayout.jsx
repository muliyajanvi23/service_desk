
import React, { useState } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { Outlet } from "react-router-dom";

const ReceptionistLayout = () => {

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (

    <div className="dashboard-layout">

      {/* Header */}
      <Header />

      <div className="dashboard-main">

        {/* Sidebar */}
        <Sidebar
          role="receptionist"
          isOpen={sidebarOpen}
          onNavigate={() => setSidebarOpen(false)}
        />

        <div className="dashboard-content">

          {/* Navbar */}
          <Navbar
            toggleSidebar={toggleSidebar}
          />

          {/* Page Content */}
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

export default ReceptionistLayout;
