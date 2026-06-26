import { Link } from "react-router-dom";

function Sidebar() {
  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Companies", path: "/companies" },
    { name: "Personal Finance", path: "/personal-finance" },
    { name: "Inventory", path: "/inventory" },
    { name: "Sales", path: "/sales" },
    { name: "Reports", path: "/reports" },
    { name: "Users", path: "/users" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <div className="w-72 h-screen bg-slate-900 text-white p-6">

      <h1 className="text-2xl font-bold mb-2">

        BizFlow

      </h1>

      <p className="text-sm mb-10">

        by Thynk Unlimited

      </p>

      <div className="flex flex-col gap-5">

        {menu.map((item) => (
          <Link key={item.path} to={item.path}>
            {item.name}
          </Link>
        ))}

      </div>

    </div>
  );
}

export default Sidebar;