import { useState } from "react";

import { Link } from "react-router-dom";

import { login } from "../auth/authService";

function Login() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      await login({
        email,
        password,
      });

      alert("Login successful");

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

          Sign in to continue

        </p>

        <input
          className="border w-full p-3 mb-4 rounded-lg"

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          className="border w-full p-3 mb-6 rounded-lg"

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          disabled={loading}

          className="w-full bg-slate-900 text-white p-3 rounded-lg mb-4"
        >

          {loading
            ? "Signing In..."
            : "Login"}

        </button>

        <p className="text-center">

          Don't have an account?

          <Link
            to="/signup"

            className="ml-2 text-blue-600"
          >

            Sign Up

          </Link>

        </p>

      </form>

    </div>
  );
}

export default Login;