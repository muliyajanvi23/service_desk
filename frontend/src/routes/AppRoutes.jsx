
import React from "react";

import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Authentication Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// Layouts
import AdminLayout from "../layouts/AdminLayout";
import ReceptionistLayout from "../layouts/ReceptionistLayout";
import TechnicianLayout from "../layouts/TechnicianLayout";
import CustomerLayout from "../layouts/CustomerLayout";

// Route Protection
import ProtectedRoute from "../components/ProtectedRoute";
import RoleRoute from "../components/RoleRoute";

// Repair Pages
import RepairList from "../pages/admin/repairs/RepairList";
import AddRepair from "../pages/admin/repairs/AddRepair";
import EditRepair from "../pages/admin/repairs/EditRepair";
import ViewRepair from "../pages/admin/repairs/ViewRepair";
import AssignTechnician from "../pages/admin/repairs/AssignTechnician";

// Payment Pages
import PaymentList from "../pages/admin/payments/PaymentList";
import AddPayment from "../pages/admin/payments/AddPayment";
import EditPayment from "../pages/admin/payments/EditPayment";
import ViewPayment from "../pages/admin/payments/ViewPayment";

// Invoice Pages
import InvoiceList from "../pages/admin/invoices/InvoiceList";
import AddInvoice from "../pages/admin/invoices/AddInvoice";
import EditInvoice from "../pages/admin/invoices/EditInvoice";
import ViewInvoice from "../pages/admin/invoices/ViewInvoice";

// Feedback Pages
import FeedbackList from "../pages/admin/feedback/FeedbackList";
import AddFeedback from "../pages/admin/feedback/AddFeedback";
import EditFeedback from "../pages/admin/feedback/EditFeedback";
import ViewFeedback from "../pages/admin/feedback/ViewFeedback";

function AppRoutes() {
  return (
    <Routes>

      {/* Authentication Routes */}

      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}

      <Route element={<ProtectedRoute />}>

        {/* Admin Routes */}

        <Route element={<RoleRoute allowedRoles={["admin"]} />}>

          <Route path="/admin" element={<AdminLayout />}>

            {/* Repair Routes */}

            <Route path="repairs" element={<RepairList />} />
            <Route path="repairs/add" element={<AddRepair />} />
            <Route path="repairs/edit/:id" element={<EditRepair />} />
            <Route path="repairs/view/:id" element={<ViewRepair />} />
            <Route path="repairs/assign/:id" element={<AssignTechnician />} />

            {/* Payment Routes */}

            <Route path="payments" element={<PaymentList />} />
            <Route path="payments/add" element={<AddPayment />} />
            <Route path="payments/edit/:id" element={<EditPayment />} />
            <Route path="payments/view/:id" element={<ViewPayment />} />

            {/* Invoice Routes */}

            <Route path="invoices" element={<InvoiceList />} />
            <Route path="invoices/add" element={<AddInvoice />} />
            <Route path="invoices/edit/:id" element={<EditInvoice />} />
            <Route path="invoices/view/:id" element={<ViewInvoice />} />

            {/* Feedback Routes */}

            <Route path="feedback" element={<FeedbackList />} />
            <Route path="feedback/add" element={<AddFeedback />} />
            <Route path="feedback/edit/:id" element={<EditFeedback />} />
            <Route path="feedback/view/:id" element={<ViewFeedback />} />

          </Route>
        </Route>

        {/* Receptionist Routes */}

        <Route element={<RoleRoute allowedRoles={["receptionist"]} />}>
          <Route
            path="/receptionist/*"
            element={<ReceptionistLayout />}
          />
        </Route>

        {/* Technician Routes */}

        <Route element={<RoleRoute allowedRoles={["technician"]} />}>
          <Route
            path="/technician/*"
            element={<TechnicianLayout />}
          />
        </Route>

        {/* Customer Routes */}

        <Route element={<RoleRoute allowedRoles={["customer"]} />}>
          <Route
            path="/customer/*"
            element={<CustomerLayout />}
          />
        </Route>

      </Route>

      {/* Page Not Found */}

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

export default AppRoutes;
