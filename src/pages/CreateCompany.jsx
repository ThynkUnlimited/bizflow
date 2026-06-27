import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import { createCompany } from "../services/companyService";

function CreateCompany() {
  const navigate = useNavigate();

  const [companyName, setCompanyName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("Kenya");
  const [currency, setCurrency] = useState("KES");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      // Get the logged-in user
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("You must be logged in.");
      }

      await createCompany({
        owner_id: user.id,
        company_name: companyName,
        business_type: businessType,
        phone,
        email,
        country,
        currency,
      });

      alert("Company created successfully!");

      navigate("/companies");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-xl p-8 w-full max-w-3xl"
      >
        <h1 className="text-3xl font-bold mb-2">
          Create Your Company
        </h1>

        <p className="text-gray-500 mb-8">
          Set up your business to begin managing inventory,
          sales, accounting and reports.
        </p>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block mb-2 font-medium">
              Company Name
            </label>

            <input
              className="border rounded-lg p-3 w-full"
              placeholder="Thynk Unlimited Ltd"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Business Type
            </label>

            <input
              className="border rounded-lg p-3 w-full"
              placeholder="Retail, Wholesale, Services..."
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Phone Number
            </label>

            <input
              className="border rounded-lg p-3 w-full"
              placeholder="+2547XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Business Email
            </label>

            <input
              type="email"
              className="border rounded-lg p-3 w-full"
              placeholder="info@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Country
            </label>

            <select
              className="border rounded-lg p-3 w-full"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option>Kenya</option>
              <option>Uganda</option>
              <option>Tanzania</option>
              <option>Rwanda</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Currency
            </label>

            <select
              className="border rounded-lg p-3 w-full"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option>KES</option>
              <option>UGX</option>
              <option>TZS</option>
              <option>RWF</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-8 w-full bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800 transition disabled:opacity-50"
        >
          {loading ? "Creating Company..." : "Create Company"}
        </button>
      </form>
    </div>
  );
}

export default CreateCompany;