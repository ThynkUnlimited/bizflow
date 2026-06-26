import { Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import PrivateLayout from "./layouts/PrivateLayout";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Workspace from "./pages/Workspace";

import Dashboard from "./pages/Dashboard";
import Company from "./pages/Company";
import PersonalFinance from "./pages/PersonalFinance";
import Inventory from "./pages/Inventory";
import Sales from "./pages/Sales";
import Reports from "./pages/Reports";
import Users from "./pages/Users";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Private Routes */}
      <Route element={<PrivateLayout />}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/workspace" element={<Workspace />} />

        <Route path="/companies" element={<Company />} />

        <Route
          path="/personal-finance"
          element={<PersonalFinance />}
        />

        <Route
          path="/inventory"
          element={<Inventory />}
        />

        <Route
          path="/sales"
          element={<Sales />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

        <Route
          path="/users"
          element={<Users />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />
      </Route>
    </Routes>
  );
}

export default App;