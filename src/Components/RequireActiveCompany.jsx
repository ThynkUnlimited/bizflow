import { Navigate } from "react-router-dom";
import { useCompany } from "../context/CompanyContext";

function RequireActiveCompany({ children }) {
  const { activeCompany } = useCompany();

  if (!activeCompany) {
    return <Navigate to="/companies" replace />;
  }

  return children;
}

export default RequireActiveCompany;