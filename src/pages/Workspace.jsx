import { useNavigate } from "react-router-dom";

function Workspace() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-8">

      <div className="max-w-5xl w-full">

        <h1 className="text-4xl font-bold text-center mb-3">

          Welcome to BizFlow

        </h1>

        <p className="text-center text-gray-500 mb-12">

          Choose how you would like to use the platform.

        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* PERSONAL FINANCE */}

          <div className="bg-white rounded-xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-4">

              💰 Personal Finance

            </h2>

            <p className="text-gray-600 mb-8">

              Budget your salary, monitor expenses,
              savings, investments and personal goals.

            </p>

            <button

              onClick={() => navigate("/personal-finance")}

              className="bg-slate-900 text-white px-6 py-3 rounded-lg"

            >

              Open Personal Finance

            </button>

          </div>

          {/* BUSINESS */}

          <div className="bg-white rounded-xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-4">

              🏢 Business Workspace

            </h2>

            <p className="text-gray-600 mb-8">

              Create your company and begin managing
              inventory, sales, accounting and reports.

            </p>

            <button

              onClick={() => navigate("/create-company")}

              className="bg-slate-900 text-white px-6 py-3 rounded-lg"

            >

              Create / Open Company

            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Workspace;