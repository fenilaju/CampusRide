import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { user, isAuthenticated, loading } = useAuth();

  console.log("PROTECTED ROUTE:", {
    user,
    isAuthenticated,
    loading,
    requiredRole: role,
  });

  if (loading) {
    return null;
  }

  if (!isAuthenticated) {
    console.log("REDIRECT: NOT AUTHENTICATED");
    return <Navigate to="/" replace />;
  }

  if (role && user.role !== role) {
    console.log("REDIRECT: ROLE MISMATCH", {
      userRole: user.role,
      requiredRole: role,
    });

    return <Navigate to="/" replace />;
  }

  return children;
}