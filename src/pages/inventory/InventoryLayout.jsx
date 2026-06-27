import { NavLink, Outlet } from "react-router-dom";

function InventoryLayout() {
  const links = [
    {
      name: "Dashboard",
      path: "/inventory",
    },
    {
      name: "Categories",
      path: "/inventory/categories",
    },
    {
      name: "Products",
      path: "/inventory/products",
    },
    {
      name: "Suppliers",
      path: "/inventory/suppliers",
    },
    {
      name: "Stock In",
      path: "/inventory/stock-in",
    },
    {
      name: "Stock Out",
      path: "/inventory/stock-out",
    },
  ];

  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Inventory
      </h1>

      <div className="flex gap-3 mb-8 flex-wrap">

        {links.map((link) => (

          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/inventory"}
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "bg-gray-200"
              }`
            }
          >
            {link.name}
          </NavLink>

        ))}

      </div>

      <Outlet />

    </div>
  );
}

export default InventoryLayout;