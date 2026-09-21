import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Layout from "./components/Layout.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import RequireAdmin from "./components/RequireAdmin.jsx";
import AdminLoginPage from "./AdminLoginPage.jsx";
import AdminCustomersPage from "./AdminCustomersPage.jsx";
import AdminEarlyAccessPage from "./AdminEarlyAccessPage.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import LandingPage from "./LandingPage.jsx";
import ContactPage from "./ContactPage.jsx";
import LearnMorePage from "./LearnMorePage.jsx";

function NavigateToAdminDefault() {
  return <Navigate to="/admin/customers" replace />;
}

function AppRoutes() {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: "ease-out",
      once: true,
      offset: 80,
      delay: 0,
    });
    const t = setTimeout(() => AOS.refresh(), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [location.pathname]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <LandingPage />
          </Layout>
        }
      />
      <Route
        path="/contact"
        element={
          <Layout>
            <ContactPage />
          </Layout>
        }
      />
      <Route
        path="/learn-more"
        element={
          <Layout>
            <LearnMorePage />
          </Layout>
        }
      />
      <Route path="/terms-of-service" element={<Navigate to="/" replace />} />
      <Route path="/privacy-policy" element={<Navigate to="/" replace />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <NavigateToAdminDefault />
          </RequireAdmin>
        }
      />
      <Route
        path="/admin/customers"
        element={
          <RequireAdmin>
            <AdminLayout>
              <AdminCustomersPage />
            </AdminLayout>
          </RequireAdmin>
        }
      />
      <Route
        path="/admin/early-access"
        element={
          <RequireAdmin>
            <AdminLayout>
              <AdminEarlyAccessPage />
            </AdminLayout>
          </RequireAdmin>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
