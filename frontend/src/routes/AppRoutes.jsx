
import React from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Authentication
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

// Components
import ProtectedRoute from "../components/ProtectedRoute";
import RoleRoute from "../components/RoleRoute";

// Layouts
import AdminLayout from "../layouts/AdminLayout";
import ReceptionistLayout from "../layouts/ReceptionistLayout";
import TechnicianLayout from "../layouts/TechnicianLayout";
import CustomerLayout from "../layouts/CustomerLayout";

// Admin Dashboard
import AdminDashboard from "../pages/admin/AdminDashboard";

// Admin Users
import UserList from "../pages/admin/users/UserList";
import AddUser from "../pages/admin/users/AddUser";
import EditUser from "../pages/admin/users/EditUser";
import ViewUser from "../pages/admin/users/ViewUser";

// Admin Customers
import CustomerList from "../pages/admin/customers/CustomerList";
import AddCustomer from "../pages/admin/customers/AddCustomer";
import EditCustomer from "../pages/admin/customers/EditCustomer";
import ViewCustomer from "../pages/admin/customers/ViewCustomer";

// Admin Technicians
import TechnicianList from "../pages/admin/technicians/TechnicianList";
import AddTechnician from "../pages/admin/technicians/AddTechnician";
import EditTechnician from "../pages/admin/technicians/EditTechnician";
import ViewTechnician from "../pages/admin/technicians/ViewTechnician";

// Admin Receptionists
import ReceptionistList from "../pages/admin/receptionists/ReceptionistList";
import AddReceptionist from "../pages/admin/receptionists/AddReceptionist";
import EditReceptionist from "../pages/admin/receptionists/EditReceptionist";
import ViewReceptionist from "../pages/admin/receptionists/ViewReceptionist";

// Admin Categories
import CategoryList from "../pages/admin/categories/CategoryList";
import AddCategory from "../pages/admin/categories/AddCategory";
import EditCategory from "../pages/admin/categories/EditCategory";
import ViewCategory from "../pages/admin/categories/ViewCategory";

// Admin Services
import ServiceList from "../pages/admin/services/ServiceList";
import AddService from "../pages/admin/services/AddService";
import EditService from "../pages/admin/services/EditService";
import ViewService from "../pages/admin/services/ViewService";

// Admin Spare Parts
import SparePartList from "../pages/admin/spareparts/SparePartList";
import AddSparePart from "../pages/admin/spareparts/AddSparePart";
import EditSparePart from "../pages/admin/spareparts/EditSparePart";
import ViewSparePart from "../pages/admin/spareparts/ViewSparePart";
import FeedbackForm from "../pages/admin/feedback/FeedbackForm";

// Admin Repairs
import RepairList from "../pages/admin/repairs/RepairList";
import ViewRepair from "../pages/admin/repairs/ViewRepair";
import AssignTechnician from "../pages/admin/repairs/AssignTechnician";
import UpdateRepair from "../pages/admin/repairs/UpdateRepair";
import AddAdminRepair from "../pages/admin/repairs/AddRepair";
import EditAdminRepair from "../pages/admin/repairs/EditRepair";

// Admin Payments
import PaymentList from "../pages/admin/payments/PaymentList";
import ViewPayment from "../pages/admin/payments/ViewPayment";
import AdminAddPayment from "../pages/admin/payments/AddPayment";
import AdminEditPayment from "../pages/admin/payments/EditPayment";

// Admin Invoices
import InvoiceList from "../pages/admin/invoices/InvoiceList";
import CreateInvoice from "../pages/admin/invoices/CreateInvoice";
import AddInvoice from "../pages/admin/invoices/AddInvoice";
import EditInvoice from "../pages/admin/invoices/EditInvoice";
import ViewInvoice from "../pages/admin/invoices/ViewInvoice";

// Admin Feedback
import FeedbackList from "../pages/admin/feedback/FeedbackList";
import ViewFeedback from "../pages/admin/feedback/ViewFeedback";

// Reports
import DailyReport from "../pages/reports/DailyReport";
import MonthlyReport from "../pages/reports/MonthlyReport";
import YearlyReport from "../pages/reports/YearlyReport";

// Admin Profile
import AdminProfile from "../pages/profile/AdminProfile";

// Receptionist Pages
import ReceptionistDashboard from "../receptionist/ReceptionistDashboard";

import ReceptionistCustomerList from "../receptionist/customers/CustomerList";
import ReceptionistAddCustomer from "../receptionist/customers/AddCustomer";
import ReceptionistEditCustomer from "../receptionist/customers/EditCustomer";
import ReceptionistViewCustomer from "../receptionist/customers/ViewCustomer";

import MobileList from "../receptionist/mobiles/MobileList";
import AddMobile from "../receptionist/mobiles/AddMobile";
import EditMobile from "../receptionist/mobiles/EditMobile";
import ViewMobile from "../receptionist/mobiles/ViewMobile";

import ReceptionistRepairList from "../receptionist/repairs/RepairList";
import AddRepair from "../receptionist/repairs/AddRepair";
import EditRepair from "../receptionist/repairs/EditRepair";
import ReceptionistViewRepair from "../receptionist/repairs/ViewRepair";
import ReceptionistAssignTechnician from "../receptionist/repairs/AssignTechnician";
import ReceptionistUpdateRepair from "../receptionist/repairs/UpdateRepair";
import RepairTracking from "../receptionist/repairs/RepairTracking";

import ReceptionistPaymentList from "../receptionist/payments/PaymentList";
import AddPayment from "../receptionist/payments/AddPayment";

import ReceptionistInvoiceList from "../receptionist/invoices/InvoiceList";
import ReceptionistCreateInvoice from "../receptionist/invoices/CreateInvoice";
import ReceptionistViewInvoice from "../receptionist/invoices/ViewInvoice";

import ReceptionistProfile from "../receptionist/profile/ReceptionistProfile";

// Technician Pages
import TechnicianDashboard from "../technician/TechnicianDashboard";

import MyRepairs from "../technician/repairs/MyRepairs";
import TechnicianViewRepair from "../technician/repairs/ViewRepair";
import Inspection from "../technician/repairs/Inspection";
import RepairNotes from "../technician/repairs/RepairNotes";
import UpdateStatus from "../technician/repairs/UpdateStatus";
import RepairHistory from "../technician/repairs/RepairHistory";

import TechnicianSparePartList from "../technician/spareparts/SparePartList";
import RequestSparePart from "../technician/spareparts/RequestSparePart";

import TechnicianProfile from "../technician/profile/TechnicianProfile";

// Customer Pages
import CustomerDashboard from "../customer/CustomerDashboard";

import MyMobiles from "../customer/mobiles/MyMobiles";
import CustomerAddMobile from "../customer/mobiles/AddMobile";
import CustomerEditMobile from "../customer/mobiles/EditMobile";

import NewRepairRequest from "../customer/repairs/NewRepairRequest";
import MyRepairRequests from "../customer/repairs/MyRepairRequests";
import TrackRepair from "../customer/repairs/TrackRepair";
import CustomerRepairHistory from "../customer/repairs/RepairHistory";

import CustomerServiceList from "../customer/services/ServiceList";
import MyPayments from "../customer/payments/MyPayments";
import MyInvoices from "../customer/invoices/MyInvoices";

import AddFeedback from "../customer/feedback/AddFeedback";
import MyFeedback from "../customer/feedback/MyFeedback";

import CustomerProfile from "../customer/profile/CustomerProfile";


const AppRoutes = () => {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["admin"]}>
              <AdminLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />

        <Route path="users" element={<UserList />} />
        <Route path="users/add" element={<AddUser />} />
        <Route path="users/edit/:id" element={<EditUser />} />
        <Route path="users/view/:id" element={<ViewUser />} />

        <Route path="customers" element={<CustomerList />} />
        <Route path="customers/add" element={<AddCustomer />} />
        <Route path="customers/edit/:id" element={<EditCustomer />} />
        <Route path="customers/view/:id" element={<ViewCustomer />} />

        <Route path="technicians" element={<TechnicianList />} />
        <Route path="technicians/add" element={<AddTechnician />} />
        <Route path="technicians/edit/:id" element={<EditTechnician />} />
        <Route path="technicians/view/:id" element={<ViewTechnician />} />

        <Route path="receptionists" element={<ReceptionistList />} />
        <Route path="receptionists/add" element={<AddReceptionist />} />
        <Route path="receptionists/edit/:id" element={<EditReceptionist />} />
        <Route path="receptionists/view/:id" element={<ViewReceptionist />} />

        <Route path="categories" element={<CategoryList />} />
        <Route path="categories/add" element={<AddCategory />} />
        <Route path="categories/edit/:id" element={<EditCategory />} />
        <Route path="categories/view/:id" element={<ViewCategory />} />

        <Route path="services" element={<ServiceList />} />
        <Route path="services/add" element={<AddService />} />
        <Route path="services/edit/:id" element={<EditService />} />
        <Route path="services/view/:id" element={<ViewService />} />

        <Route path="spareparts" element={<SparePartList />} />
        <Route path="spareparts/add" element={<AddSparePart />} />
        <Route path="spareparts/edit/:id" element={<EditSparePart />} />
        <Route path="spareparts/view/:id" element={<ViewSparePart />} />

        <Route path="repairs" element={<RepairList />} />
        <Route path="repairs/add" element={<AddAdminRepair />} />
        <Route path="repairs/edit/:id" element={<EditAdminRepair />} />
        <Route path="repairs/view/:id" element={<ViewRepair />} />
        <Route path="repairs/assign/:id" element={<AssignTechnician />} />
        <Route path="repairs/update/:id" element={<UpdateRepair />} />

        <Route path="payments" element={<PaymentList />} />
        <Route path="payments/add" element={<AdminAddPayment />} />
        <Route path="payments/edit/:id" element={<AdminEditPayment />} />
        <Route path="payments/view/:id" element={<ViewPayment />} />

        <Route path="invoices" element={<InvoiceList />} />
        <Route path="invoices/add" element={<AddInvoice />} />
        <Route path="invoices/edit/:id" element={<EditInvoice />} />
        <Route path="invoices/create" element={<CreateInvoice />} />
        <Route path="invoices/view/:id" element={<ViewInvoice />} />

        <Route path="feedback" element={<FeedbackList />} />
        <Route path="feedback/add" element={<FeedbackForm />} />
        <Route path="feedback/edit/:id" element={<FeedbackForm />} />
        <Route path="feedback/view/:id" element={<ViewFeedback />} />

        {/* Admin Reports */}
        <Route path="reports/daily" element={<DailyReport />} />
        <Route path="reports/monthly" element={<MonthlyReport />} />
        <Route path="reports/yearly" element={<YearlyReport />} />

        <Route path="profile" element={<AdminProfile />} />
      </Route>

      {/* Receptionist Routes */}
      <Route
        path="/receptionist"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["receptionist"]}>
              <ReceptionistLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<ReceptionistDashboard />} />

        <Route path="customers" element={<ReceptionistCustomerList />} />
        <Route path="customers/add" element={<ReceptionistAddCustomer />} />
        <Route path="customers/edit/:id" element={<ReceptionistEditCustomer />} />
        <Route path="customers/view/:id" element={<ReceptionistViewCustomer />} />

        <Route path="mobiles" element={<MobileList />} />
        <Route path="mobiles/add" element={<AddMobile />} />
        <Route path="mobiles/edit/:id" element={<EditMobile />} />
        <Route path="mobiles/view/:id" element={<ViewMobile />} />

        <Route path="repairs" element={<ReceptionistRepairList />} />
        <Route path="repairs/add" element={<AddRepair />} />
        <Route path="repairs/edit/:id" element={<EditRepair />} />
        <Route path="repairs/view/:id" element={<ReceptionistViewRepair />} />
        <Route path="repairs/assign/:id" element={<ReceptionistAssignTechnician />} />
        <Route path="repairs/update/:id" element={<ReceptionistUpdateRepair />} />
        <Route path="repairs/tracking/:id" element={<RepairTracking />} />

        <Route path="payments" element={<ReceptionistPaymentList />} />
        <Route path="payments/add" element={<AddPayment />} />

        <Route path="invoices" element={<ReceptionistInvoiceList />} />
        <Route path="invoices/create" element={<ReceptionistCreateInvoice />} />
        <Route path="invoices/view/:id" element={<ReceptionistViewInvoice />} />

        <Route path="profile" element={<ReceptionistProfile />} />
      </Route>

      {/* Technician Routes */}
      <Route
        path="/technician"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["technician"]}>
              <TechnicianLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<TechnicianDashboard />} />

        <Route path="repairs" element={<MyRepairs />} />
        <Route path="repairs/view/:id" element={<TechnicianViewRepair />} />
        <Route path="repairs/inspection/:id" element={<Inspection />} />
        <Route path="repairs/notes/:id" element={<RepairNotes />} />
        <Route path="repairs/status/:id" element={<UpdateStatus />} />
        <Route path="repairs/history/:id" element={<RepairHistory />} />

        <Route path="spareparts" element={<TechnicianSparePartList />} />
        <Route path="spareparts/request" element={<RequestSparePart />} />

        <Route path="profile" element={<TechnicianProfile />} />
      </Route>

      {/* Customer Routes */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["customer"]}>
              <CustomerLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<CustomerDashboard />} />

        <Route path="mobiles" element={<MyMobiles />} />
        <Route path="mobiles/add" element={<CustomerAddMobile />} />
        <Route path="mobiles/edit/:id" element={<CustomerEditMobile />} />

        <Route path="repairs/new" element={<NewRepairRequest />} />
        <Route path="repairs" element={<MyRepairRequests />} />
        <Route path="repairs/track/:id" element={<TrackRepair />} />
        <Route path="repairs/history/:id" element={<CustomerRepairHistory />} />

        <Route path="services" element={<CustomerServiceList />} />
        <Route path="payments" element={<MyPayments />} />
        <Route path="invoices" element={<MyInvoices />} />

        <Route path="feedback/add" element={<AddFeedback />} />
        <Route path="feedback" element={<MyFeedback />} />

        <Route path="profile" element={<CustomerProfile />} />
      </Route>

      {/* Default Routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
};

export default AppRoutes;
