import { Routes, Route } from "react-router-dom";

// layouts
import AuthLayout from "./layouts/AuthLayout";
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

// pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import VillagerDashboard from "./pages/villager/Dashboard";
import ComplaintDetails from "./pages/villager/ComplaintDetails";

import AdminDashboard from "./pages/admin/Dashboard";
import CreateAnnouncement from "./pages/admin/CreateAnnouncement";
import LocationTree from "./pages/admin/LocationTree";

export default function App() {
  return (
   
    <Routes>
      {/* Auth */}
      <Route element={<AuthLayout />}>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Villager */}
      <Route element={<UserLayout />}>
        <Route path="/dashboard" element={<VillagerDashboard />} />
        <Route path="/complaint/:id" element={<ComplaintDetails />} />
      </Route>

      {/* Admin */}
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/announcement/new" element={<CreateAnnouncement />} />
        <Route path="/admin/locations" element={<LocationTree />} />
      </Route>
    </Routes>
 

  );
}
