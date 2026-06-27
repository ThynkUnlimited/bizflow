import { Navigate } from "react-router-dom";

import { useAuth } from "./AuthContext";

function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">
          Loading...
        </h2>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/workspace" replace />;
  }

  return children;
}

export default PublicRoute;