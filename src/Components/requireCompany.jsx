import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../services/supabase";

function RequireCompany({ children }) {
  const [loading, setLoading] = useState(true);
  const [hasCompany, setHasCompany] = useState(false);

  useEffect(() => {
    checkCompany();
  }, []);

  async function checkCompany() {
    try {
      // Get logged in user
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      // Check if user belongs to a company
      const { data, error } = await supabase
        .from("company_members")
        .select("*")
        .eq("user_id", user.id);

      if (error) throw error;

      setHasCompany(data.length > 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading...
      </div>
    );
  }

  if (!hasCompany) {
    return <Navigate to="/workspace" replace />;
  }

  return children;
}

export default RequireCompany;