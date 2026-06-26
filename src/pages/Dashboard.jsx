function Dashboard() {

  return (

    <div>

      <h1 className="text-3xl font-bold">

        Dashboard

      </h1>

      <div className="grid grid-cols-4 gap-5 mt-8">

        <div className="bg-white p-5 rounded-xl shadow">

          Revenue

        </div>

        <div className="bg-white p-5 rounded-xl shadow">

          Expenses

        </div>

        <div className="bg-white p-5 rounded-xl shadow">

          Profit

        </div>

        <div className="bg-white p-5 rounded-xl shadow">

          Cash Position

        </div>

      </div>

    </div>

  );
}

export default Dashboard;