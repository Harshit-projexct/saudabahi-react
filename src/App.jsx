import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

import Home from "./pages/public/Home";
import Team from "./pages/public/Team";
import Membership from "./pages/public/Membership";
import ApplyMembership from "./pages/apply/ApplyMembership";
import CommodityDetail from "./pages/public/CommodityDetail";
import Circulars from "./pages/public/Circulars";
import Contact from "./pages/public/Contact";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import AdminDashboard from "./pages/admin/AdminDashboard";
import BrokerDashboard from "./pages/broker/BrokerDashboard";
import CMDashboard from "./pages/cm/CMDashboard";
import UsersPage from "./pages/admin/Users";
import DashboardPage from "./pages/admin/Dashboard";
import ScrollToTop from "./components/ScrollToTop";
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          }
        />
        <Route
          path="/team"
          element={
            <PublicLayout>
              <Team />
            </PublicLayout>
          }
        />
        <Route
          path="/membership"
          element={
            <PublicLayout>
              <Membership />
            </PublicLayout>
          }
        />
        <Route
          path="/apply/:type"
          element={
            <PublicLayout>
              <ApplyMembership />
            </PublicLayout>
          }
        />
        <Route
          path="/commodity/:slug"
          element={
            <PublicLayout>
              <CommodityDetail />
            </PublicLayout>
          }
        />
        <Route
          path="/circulars"
          element={
            <PublicLayout>
              <Circulars />
            </PublicLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <PublicLayout>
              <Contact />
            </PublicLayout>
          }
        />
        <Route
          path="/login"
          element={
            <PublicLayout>
              <Login />
            </PublicLayout>
          }
        />
        <Route
          path="/register"
          element={
            <PublicLayout>
              <Register />
            </PublicLayout>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="users" element={<UsersPage />} />
        </Route>

        <Route
          path="/broker"
          element={
            <ProtectedRoute allowedRoles={["broker"]}>
              <BrokerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cm"
          element={
            <ProtectedRoute allowedRoles={["cm"]}>
              <DashboardLayout>
                <CMDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
