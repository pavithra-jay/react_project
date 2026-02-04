import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext_temp";

export default function ProtectedRoute({ allowedRole, children }) {
  const { user, isAuthenticated } = useAuth();

  // 🔒 Not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 🔐 Role-based protection
  if (allowedRole && user.role !== allowedRole) {
    // If user tries admin page → send to home
    if (user.role === "user") {
      return <Navigate to="/" replace />;
    }

    // If admin tries user-only page → send to admin
    if (user.role === "admin") {
      return <Navigate to="/admin" replace />;
    }
  }

  return children;
}
