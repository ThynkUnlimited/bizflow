import StatCard from "../components/StatCard";
import { useCompany } from "../context/CompanyContext";

function Dashboard() {
  const { activeCompany } = useCompany();

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-3xl font-bold">

          Dashboard

        </h1>

        <p className="text-gray-500">

          {activeCompany
            ? activeCompany.company_name
            : "No Company Selected"}

        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <StatCard
          title="Sales Today"
          value="KES 0"
        />

        <StatCard
          title="Cash Balance"
          value="KES 0"
        />

        <StatCard
          title="Net Profit"
          value="KES 0"
        />

        <StatCard
          title="Inventory Value"
          value="KES 0"
        />

        <StatCard
          title="Accounts Receivable"
          value="KES 0"
        />

        <StatCard
          title="Accounts Payable"
          value="KES 0"
        />

        <StatCard
          title="Customers"
          value="0"
        />

        <StatCard
          title="Products"
          value="0"
        />

      </div>

    </div>
  );
}

export default Dashboard;