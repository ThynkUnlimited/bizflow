import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { getCompanies } from "../services/companyService";

export default function useCompanies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadCompanies() {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setCompanies([]);
      setLoading(false);
      return;
    }

    const data = await getCompanies(user.id);

    setCompanies(data);
    setLoading(false);
  }

  useEffect(() => {
    loadCompanies();
  }, []);

  return {
    companies,
    loading,
    refresh: loadCompanies,
  };
}