import { useState } from "react";
import { Link } from "react-router-dom";

import { signup } from "../auth/authService";

function Signup() {
  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      await signup({
        fullName,
        email,
        password,
      });

      alert(
        "Account created successfully. Check your email."
      );

      setFullName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      alert(error.message);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen">

      <form
        onSubmit={handleSubmit}
        className="w-96 bg-white p-8 rounded-xl shadow"
      >

        <h1 className="text-3xl font-bold mb-2">

          BizFlow

        </h1>

        <p className="text-gray-500 mb-8">

          Create your account

        </p>

        <input
          className="border p-3 w-full mb-4 rounded-lg"

          placeholder="Full Name"

          value={fullName}

          onChange={(e) =>
            setFullName(e.target.value)
          }
        />

        <input
          className="border p-3 w-full mb-4 rounded-lg"

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          className="border p-3 w-full mb-6 rounded-lg"

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          disabled={loading}

          className="bg-slate-900 text-white w-full p-3 rounded-lg mb-4"
        >

          {loading
            ? "Creating..."
            : "Create Account"}

        </button>

        <p className="text-center">

          Already have an account?

          <Link
            to="/login"
            className="ml-2 text-blue-600"
          >

            Login

          </Link>

        </p>

      </form>

    </div>
  );
}

export default Signup;