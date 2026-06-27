import { Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import PrivateLayout from "./layouts/PrivateLayout";

import PublicRoute from "./auth/PublicRoute";
import ProtectedRoute from "./auth/ProtectedRoute";

import RequireActiveCompany from "./components/RequireActiveCompany";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Workspace from "./pages/Workspace";
import Dashboard from "./pages/Dashboard";
import Company from "./pages/Company";
import CreateCompany from "./pages/CreateCompany";
import PersonalFinance from "./pages/PersonalFinance";
import Sales from "./pages/Sales";
import Reports from "./pages/Reports";
import Users from "./pages/Users";
import Settings from "./pages/Settings";

/* Inventory Module */
import InventoryLayout from "./pages/inventory/InventoryLayout";
import InventoryDashboard from "./pages/inventory/Dashboard";
import Categories from "./pages/inventory/Categories";
import Products from "./pages/inventory/Products";
import Suppliers from "./pages/inventory/Suppliers";
import StockIn from "./pages/inventory/StockIn";
import StockOut from "./pages/inventory/StockOut";

function App() {
  return (
    <Routes>

      {/* ================= PUBLIC ROUTES ================= */}

      <Route
        element={
          <PublicRoute>
            <PublicLayout />
          </PublicRoute>
        }
      >
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />
      </Route>

      {/* ================= PRIVATE ROUTES ================= */}

      <Route
        element={
          <ProtectedRoute>
            <PrivateLayout />
          </ProtectedRoute>
        }
      >

        <Route
          path="/workspace"
          element={<Workspace />}
        />

        <Route
          path="/create-company"
          element={<CreateCompany />}
        />

        <Route
          path="/companies"
          element={<Company />}
        />

        <Route
          path="/"
          element={
            <RequireActiveCompany>
              <Dashboard />
            </RequireActiveCompany>
          }
        />

        {/* Inventory */}

        <Route
          path="/inventory"
          element={
            <RequireActiveCompany>
              <InventoryLayout />
            </RequireActiveCompany>
          }
        >
          <Route
            index
            element={<InventoryDashboard />}
          />

          <Route
            path="categories"
            element={<Categories />}
          />

          <Route
            path="products"
            element={<Products />}
          />

          <Route
            path="suppliers"
            element={<Suppliers />}
          />

          <Route
            path="stock-in"
            element={<StockIn />}
          />

          <Route
            path="stock-out"
            element={<StockOut />}
          />
        </Route>

        <Route
          path="/personal-finance"
          element={
            <RequireActiveCompany>
              <PersonalFinance />
            </RequireActiveCompany>
          }
        />

        <Route
          path="/sales"
          element={
            <RequireActiveCompany>
              <Sales />
            </RequireActiveCompany>
          }
        />

        <Route
          path="/reports"
          element={
            <RequireActiveCompany>
              <Reports />
            </RequireActiveCompany>
          }
        />

        <Route
          path="/users"
          element={
            <RequireActiveCompany>
              <Users />
            </RequireActiveCompany>
          }
        />

        <Route
          path="/settings"
          element={
            <RequireActiveCompany>
              <Settings />
            </RequireActiveCompany>
          }
        />

      </Route>

    </Routes>
  );
}

export default App;