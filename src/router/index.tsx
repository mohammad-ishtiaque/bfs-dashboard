import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import ProtectedRoute from "./ProtectedRoute";

// Auth Pages
import LoginPage from "../pages/auth/LoginPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import OtpPage from "../pages/auth/OtpPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";

// Dashboard Pages
import Dashboard from "../pages/dashboard/DashboardPage";
import User from "../pages/users/User";
import Content from "../pages/content/Content";
import AdminsPage from "../pages/admin/AdminsPage";
import Report from "../pages/report/Reports";

// Settings Pages
import Contact from "../pages/settings/support/Contact";
import Terms from "../pages/settings/Terms";
import Privacy from "../pages/settings/Privacy";
import Faqs from "../pages/settings/Faq";

// Profile Pages
import ProfilePage from "../pages/profile/ProfilePage";
import EditProfile from "../pages/profile/EditProfile";
import ChangePassword from "../pages/profile/ChangePassword";
import ErrorFallback from "../components/shared/ErrorFallback";

const router = createBrowserRouter([
  // Auth Routes (no layout)
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPasswordPage />,
  },
  {
    path: "/otp",
    element: <OtpPage />,
  },
  {
    path: "/reset-password",
    element: <ResetPasswordPage />,
  },

  // Dashboard Routes (with layout)
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "users",
        element: <User />,
      },
      {
        path: "content",
        element: <Content />,
      },
      {
        path: "report",
        element: <Report />,
      },
      {
        path: "admins",
        element: <AdminsPage />,
      },

      // Settings
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "terms",
        element: <Terms />,
      },
      {
        path: "privacy",
        element: <Privacy />,
      },
      {
        path: "faqs",
        element: <Faqs />,
      },

      // Profile
      {
        path: "profile",
        element: <ProfilePage />,
      },
      {
        path: "edit-profile",
        element: <EditProfile />,
      },
      {
        path: "change-password",
        element: <ChangePassword />,
      },
    ],
  },
  {
    path: "*",
    element: <ErrorFallback />,
  },
]);

export default router;
