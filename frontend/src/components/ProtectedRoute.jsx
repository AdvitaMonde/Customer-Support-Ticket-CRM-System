import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Loader from "./Loader";

/**
 * Guards a route behind authentication, and optionally behind a role.
 * Usage: <ProtectedRoute roles={["agent"]}><AgentOnlyPage /></ProtectedRoute>
 */
const ProtectedRoute = ({ children, roles }) => {
  const { firebaseUser, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loader full label="Checking your session..." />;

  if (!firebaseUser || !profile) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (roles && !roles.includes(profile.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
