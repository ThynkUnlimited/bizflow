import { useMemo, useState } from "react";
import toast from "react-hot-toast";

import { useCompany } from "../../context/CompanyContext";

import useProducts from "../../hooks/useProducts";
import useCategories from "../../hooks/useCategories";

import {
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../services/productService";

import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";

import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";

function Products() {
  const { activeCompany } = useCompany();

  const {
    products,
    loading,
    reload,
  } = useProducts();

  const {
    categories,
  } = useCategories();

  const [showForm, setShowForm] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);

  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const keyword = search.toLowerCase();

      return (
        product.name.toLowerCase().includes(keyword) ||
        (product.sku || "")
          .toLowerCase()
          .includes(keyword) ||
        (product.categories?.name || "")
          .toLowerCase()
          .includes(keyword)
      );
    });
  }, [products, search]);

  async function handleSave(form) {
    try {
      setSaving(true);

      const payload = {
        ...form,
        company_id: activeCompany.id,
      };

      if (editingProduct) {
        await updateProduct(editingProduct.id, payload);

        toast.success("Product updated successfully.");
      } else {
        await createProduct(payload);

        toast.success("Product created successfully.");
      }

      await reload();

      setShowForm(false);
      setEditingProduct(null);

    } catch (error) {
      toast.error(error.message);

    } finally {
      setSaving(false);
    }
  }

  function handleEdit(product) {
    setEditingProduct(product);

    setShowForm(true);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this product?")) {
      return;
    }

    try {
      await deleteProduct(id);

      toast.success("Product deleted.");

      await reload();

    } catch (error) {
      toast.error(error.message);
    }
  }

  function handleAddProduct() {
    setEditingProduct(null);

    setShowForm(true);
  }

  function handleCancel() {
    setEditingProduct(null);

    setShowForm(false);
  }

  return (
    <div>

      <PageHeader
        title="Products"
        subtitle="Manage all inventory products."
      />

      <div className="flex justify-between items-center mb-6">

        <input
          className="border rounded-lg p-3 w-80"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Button
          onClick={handleAddProduct}
        >
          + Add Product
        </Button>

      </div>

      {showForm && (

        <div className="mb-8">

          <ProductForm
            categories={categories}
            initialData={editingProduct}
            saving={saving}
            onSubmit={handleSave}
            onCancel={handleCancel}
          />

        </div>

      )}

      <Card>

        <ProductTable
          loading={loading}
          products={filteredProducts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

      </Card>

    </div>
  );
}

export default Products;