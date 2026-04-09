import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // ✅ Wait for Firebase
  if (loading) {
    return <p>Loading...</p>;
  }

  // ✅ Redirect only if NOT logged in
  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
}