import { useEffect, useState } from "react";

import { useCompany } from "../context/CompanyContext";
import { getProducts } from "../services/productService";

function useProducts() {
  const { activeCompany } = useCompany();

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  async function reload() {
    if (!activeCompany) {
      setProducts([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const data = await getProducts(activeCompany.id);

      setProducts(data);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    reload();
  }, [activeCompany]);

  return {
    products,
    loading,
    reload,
  };
}

export default useProducts;