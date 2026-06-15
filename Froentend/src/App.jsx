import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { RegistrationProvider, useRegistration } from "./context/RegistrationContext";
import { Sidebar } from "./components/Sidebar";
import { WizardLayout } from "./components/WizardLayout";

// Pages
import StepOne from "./pages/StepOne";
import StepTwo from "./pages/StepTwo";
import StepThree from "./pages/StepThree";
import Review from "./pages/Review";
import Success from "./pages/Success";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Users from "./pages/Users";
import Roles from "./pages/Roles";
import Settings from "./pages/Settings";

import "./App.css";
import "./styles/sidebar.css";
import "./styles/dashboard.css";
import "./styles/pages.css";

// Protected Route Component
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useRegistration();
  return isAuthenticated ? children : <Navigate to="/step-1" />;
}

// Main Layout for authenticated pages
function MainLayout({ children }) {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">{children}</main>
    </div>
  );
}

// App Routes
function AppRoutes() {
  return (
    <Routes>

      {/* Registration Wizard */}
      <Route
        path="/step-1"
        element={
          <WizardLayout>
            <StepOne />
          </WizardLayout>
        }
      />

      <Route
        path="/step-2"
        element={
          <WizardLayout>
            <StepTwo />
          </WizardLayout>
        }
      />

      <Route
        path="/step-3"
        element={
          <WizardLayout>
            <StepThree />
          </WizardLayout>
        }
      />

      <Route
        path="/review"
        element={
          <WizardLayout>
            <Review />
          </WizardLayout>
        }
      />

      <Route
        path="/success"
        element={
          <WizardLayout>
            <Success />
          </WizardLayout>
        }
      />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Profile />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Users />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/roles"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Roles />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Settings />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/step-1" />} />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/step-1" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <HashRouter>
      <RegistrationProvider>
        <AppRoutes />
      </RegistrationProvider>
    </HashRouter>
  );
}