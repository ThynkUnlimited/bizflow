import { useNavigate } from "react-router-dom";

import useCompanies from "../hooks/useCompanies";
import { useCompany } from "../context/CompanyContext";

import PageHeader from "../components/PageHeader";
import Button from "../components/Button";

function Company() {
  const navigate = useNavigate();

  const { companies, loading } = useCompanies();
  const { activeCompany, selectCompany } = useCompany();

  function openCompany(company) {
    selectCompany(company);
    navigate("/");
  }

  return (
    <div>

      <PageHeader
        title="Companies"
        subtitle="Manage all your businesses"
        action={
          <Button
            onClick={() => navigate("/create-company")}
          >
            + New Company
          </Button>
        }
      />

      {loading ? (

        <div className="bg-white rounded-xl shadow p-10 text-center">
          Loading companies...
        </div>

      ) : companies.length === 0 ? (

        <div className="bg-white rounded-xl shadow p-10 text-center">

          <h2 className="text-2xl font-bold mb-4">
            No companies found
          </h2>

          <p className="text-gray-500 mb-6">
            Create your first company to begin using BizFlow.
          </p>

          <Button
            onClick={() => navigate("/create-company")}
          >
            Create Company
          </Button>

        </div>

      ) : (

        <div className="bg-white rounded-xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="text-left p-4">
                  Company
                </th>

                <th className="text-left p-4">
                  Business Type
                </th>

                <th className="text-left p-4">
                  Country
                </th>

                <th className="text-left p-4">
                  Currency
                </th>

                <th className="text-center p-4">
                  Status
                </th>

                <th className="text-center p-4">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {companies.map((company) => {

                const isActive =
                  activeCompany?.id === company.id;

                return (

                  <tr
                    key={company.id}
                    className="border-t hover:bg-slate-50"
                  >

                    <td className="p-4">

                      <div className="font-semibold">
                        {company.company_name}
                      </div>

                    </td>

                    <td className="p-4">
                      {company.business_type || "-"}
                    </td>

                    <td className="p-4">
                      {company.country || "-"}
                    </td>

                    <td className="p-4">
                      {company.currency || "-"}
                    </td>

                    <td className="p-4 text-center">

                      {isActive ? (

                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                          Active
                        </span>

                      ) : (

                        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                          Inactive
                        </span>

                      )}

                    </td>

                    <td className="p-4 text-center">

                      <Button
                        onClick={() => openCompany(company)}
                      >
                        {isActive ? "Open" : "Select"}
                      </Button>

                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default Company;