import { useState } from "react";
import toast from "react-hot-toast";

import { useCompany } from "../../context/CompanyContext";
import useCategories from "../../hooks/useCategories";

import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../services/categoryService";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/ui/PageHeader";

function Categories() {
  const { activeCompany } = useCompany();

  const { categories, loading, reload } = useCategories();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Category name is required.");
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        await updateCategory({
          id: editingId,
          name,
          description,
        });

        toast.success("Category updated successfully.");
      } else {
        await createCategory({
          companyId: activeCompany.id,
          name,
          description,
        });

        toast.success("Category created successfully.");
      }

      setName("");
      setDescription("");
      setEditingId(null);

      await reload();

    } catch (error) {
      toast.error(error.message);

    } finally {
      setSaving(false);
    }
  }

  function handleEdit(category) {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description || "");
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this category?")) return;

    try {
      await deleteCategory(id);

      toast.success("Category deleted.");

      await reload();

    } catch (error) {
      toast.error(error.message);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setName("");
    setDescription("");
  }

  return (
    <div>

      <PageHeader
        title="Product Categories"
        subtitle="Manage product categories for your inventory."
      />

      <Card className="mb-8">

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            className="border rounded-lg p-3 w-full"
            placeholder="Category Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            className="border rounded-lg p-3 w-full"
            rows="3"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="flex gap-3">

            <Button
              type="submit"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update Category"
                : "Create Category"}
            </Button>

            {editingId && (

              <Button
                variant="secondary"
                onClick={cancelEdit}
              >
                Cancel
              </Button>

            )}

          </div>

        </form>

      </Card>

      <Card>

        <h2 className="text-xl font-bold mb-6">
          Existing Categories
        </h2>

        {loading ? (

          <div className="py-10 text-center">
            Loading categories...
          </div>

        ) : categories.length === 0 ? (

          <div className="py-10 text-center text-gray-500">
            No categories created yet.
          </div>

        ) : (

          <table className="w-full">

            <thead>

              <tr className="border-b bg-slate-50">

                <th className="text-left p-4">
                  Name
                </th>

                <th className="text-left p-4">
                  Description
                </th>

                <th className="text-center p-4">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {categories.map((category) => (

                <tr
                  key={category.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-4 font-medium">
                    {category.name}
                  </td>

                  <td className="p-4">
                    {category.description || "-"}
                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-2">

                      <Button
                        variant="secondary"
                        onClick={() => handleEdit(category)}
                      >
                        Edit
                      </Button>

                      <Button
                        variant="danger"
                        onClick={() =>
                          handleDelete(category.id)
                        }
                      >
                        Delete
                      </Button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </Card>

    </div>
  );
}

export default Categories;