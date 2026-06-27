import { useNavigate } from "react-router-dom";
import { useCompany } from "../context/CompanyContext";

function Topbar() {
  const navigate = useNavigate();

  const { activeCompany, clearCompany } = useCompany();

  function handleSwitchCompany() {
    clearCompany();
    navigate("/companies");
  }

  return (
    <div className="bg-white shadow px-8 py-5 flex items-center justify-between">

      <div>

        <h2 className="text-2xl font-bold">
          {activeCompany
            ? activeCompany.company_name
            : "BizFlow ERP"}
        </h2>

        <p className="text-gray-500">
          {activeCompany
            ? "Active Company"
            : "No Company Selected"}
        </p>

      </div>

      {activeCompany && (

        <button
          onClick={handleSwitchCompany}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800"
        >
          Switch Company
        </button>

      )}

    </div>
  );
}

export default Topbar;