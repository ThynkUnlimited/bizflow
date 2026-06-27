import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";

function ProductTable({
  products,
  loading,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <Card>
        <div className="py-10 text-center">
          Loading products...
        </div>
      </Card>
    );
  }

  if (products.length === 0) {
    return (
      <Card>
        <div className="py-10 text-center text-gray-500">
          No products found.
        </div>
      </Card>
    );
  }

  return (
    <Card>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="bg-slate-50 border-b">

              <th className="text-left p-4">Product</th>

              <th className="text-left p-4">Category</th>

              <th className="text-right p-4">Buy Price</th>

              <th className="text-right p-4">Sell Price</th>

              <th className="text-center p-4">Stock</th>

              <th className="text-center p-4">Status</th>

              <th className="text-center p-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => {

              const lowStock =
                Number(product.quantity) <=
                Number(product.minimum_stock);

              return (

                <tr
                  key={product.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-4">

                    <div className="font-semibold">
                      {product.name}
                    </div>

                    <div className="text-sm text-gray-500">
                      {product.sku || "-"}
                    </div>

                  </td>

                  <td className="p-4">
                    {product.categories?.name || "-"}
                  </td>

                  <td className="p-4 text-right">
                    {Number(product.purchase_price).toLocaleString()}
                  </td>

                  <td className="p-4 text-right font-medium">
                    {Number(product.selling_price).toLocaleString()}
                  </td>

                  <td className="p-4 text-center">
                    {product.quantity}
                  </td>

                  <td className="p-4 text-center">

                    {lowStock ? (

                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                        Low Stock
                      </span>

                    ) : (

                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        In Stock
                      </span>

                    )}

                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-2">

                      <Button
                        variant="secondary"
                        onClick={() => onEdit(product)}
                      >
                        Edit
                      </Button>

                      <Button
                        variant="danger"
                        onClick={() => onDelete(product.id)}
                      >
                        Delete
                      </Button>

                    </div>

                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

    </Card>
  );
}

export default ProductTable;