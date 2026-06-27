import { useEffect, useState } from "react";

import { useCompany } from "../context/CompanyContext";

import { getCategories } from "../services/categoryService";

function useCategories() {
  const { activeCompany } = useCompany();

  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  async function loadCategories() {
    if (!activeCompany) return;

    try {
      setLoading(true);

      const data = await getCategories(
        activeCompany.id
      );

      setCategories(data);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, [activeCompany]);

  return {
    categories,
    loading,
    reload: loadCategories,
  };
}

export default useCategories;