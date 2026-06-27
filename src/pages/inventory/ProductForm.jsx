import { useEffect, useState } from "react";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";

function ProductForm({
  categories,
  initialData,
  onSubmit,
  onCancel,
  saving,
}) {
  const [form, setForm] = useState({
    name: "",
    category_id: "",
    sku: "",
    barcode: "",
    purchase_price: "",
    selling_price: "",
    quantity: "",
    minimum_stock: "",
    unit: "PCS",
    tax: 0,
    description: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        ...initialData,
      });
    }
  }, [initialData]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit(form);
  }

  return (
    <Card>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div className="grid md:grid-cols-2 gap-5">

          <div>

            <label className="block mb-2 font-medium">
              Product Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
              required
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Category
            </label>

            <select
              name="category_id"
              value={form.category_id}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
            >

              <option value="">
                Select Category
              </option>

              {categories.map(category => (

                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>

              ))}

            </select>

          </div>

          <div>

            <label className="block mb-2 font-medium">
              SKU
            </label>

            <input
              name="sku"
              value={form.sku}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Barcode
            </label>

            <input
              name="barcode"
              value={form.barcode}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Purchase Price
            </label>

            <input
              type="number"
              name="purchase_price"
              value={form.purchase_price}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Selling Price
            </label>

            <input
              type="number"
              name="selling_price"
              value={form.selling_price}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Opening Stock
            </label>

            <input
              type="number"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Minimum Stock
            </label>

            <input
              type="number"
              name="minimum_stock"
              value={form.minimum_stock}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Unit
            </label>

            <select
              name="unit"
              value={form.unit}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
            >
              <option>PCS</option>
              <option>BOX</option>
              <option>KG</option>
              <option>LITRE</option>
              <option>METER</option>
            </select>

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Tax %
            </label>

            <input
              type="number"
              name="tax"
              value={form.tax}
              onChange={handleChange}
              className="border rounded-lg p-3 w-full"
            />

          </div>

        </div>

        <div>

          <label className="block mb-2 font-medium">
            Description
          </label>

          <textarea
            rows="4"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full"
          />

        </div>

        <div className="flex gap-3">

          <Button
            type="submit"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Product"}
          </Button>

          <Button
            variant="secondary"
            onClick={onCancel}
          >
            Cancel
          </Button>

        </div>

      </form>

    </Card>
  );
}

export default ProductForm;