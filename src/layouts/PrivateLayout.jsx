import { Outlet } from "react-router-dom";

import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";

function PrivateLayout() {
  return (
    <div className="flex min-h-screen">

      <Sidebar />

      <div className="flex-1">

        <Topbar />

        <div className="p-8">

          <Outlet />

        </div>

      </div>

    </div>
  );
}

export default PrivateLayout;