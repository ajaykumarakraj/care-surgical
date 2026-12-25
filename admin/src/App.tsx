import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Enquiries from "./pages/Enquiries";
import Customers from "./pages/Customers";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import { AuthProvider, useAuth } from "./auth/AuthContext";
function ProtectedAdmin() {
  const { admin, loading } = useAuth();
  if (loading) return <div className="auth-loading">Checking admin session...</div>;
  return admin ? <AdminLayout /> : <Navigate to="/login" replace />;
}
function AppRoutes() {
  return <Routes>
    <Route path="/login" element={<Login/>}/>
    <Route path="/admin" element={<ProtectedAdmin/>}>
      <Route index element={<Dashboard/>}/>
      <Route path="products" element={<Products/>}/>
      <Route path="enquiries" element={<Enquiries/>}/>
      <Route path="customers" element={<Customers/>}/>
      <Route path="reports" element={<Reports/>}/>
      <Route path="settings" element={<Settings/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/admin" replace/>}/>
  </Routes>;
}
export default function App() {
  return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>;
}
