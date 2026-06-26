import { useNavigate } from "react-router-dom";

function Workspace() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="w-full max-w-5xl">

        <h1 className="text-4xl font-bold text-center mb-3">
          Welcome to BizFlow
        </h1>

        <p className="text-center text-gray-500 mb-10">
          Choose how you want to use the platform.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white rounded-xl shadow p-8">

            <h2 className="text-2xl font-bold mb-3">
              💰 Personal Finance
            </h2>

            <p className="text-gray-600 mb-8">
              Manage your salary, expenses, savings,
              budgets and personal financial goals.
            </p>

            <button
              onClick={() => navigate("/personal-finance")}
              className="bg-slate-900 text-white px-6 py-3 rounded-lg"
            >
              Open Personal Finance
            </button>

          </div>

          <div className="bg-white rounded-xl shadow p-8">

            <h2 className="text-2xl font-bold mb-3">
              🏢 Business Workspace
            </h2>

            <p className="text-gray-600 mb-8">
              Manage inventory, sales, employees,
              reports and business finances.
            </p>

            <button
              onClick={() => navigate("/companies")}
              className="bg-slate-900 text-white px-6 py-3 rounded-lg"
            >
              Open Business
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Workspace;