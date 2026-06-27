import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  console.log("========== ProtectedRoute ==========");
  console.log("Loading:", loading);
  console.log("User:", user);
  console.log("===================================");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1>Loading Authentication...</h1>
      </div>
    );
  }

  if (!user) {
    console.log("Redirecting to LOGIN");
    return <Navigate to="/login" replace />;
  }

  console.log("User authenticated");

  return children;
}

export default ProtectedRoute;