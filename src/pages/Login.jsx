import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(form);
      localStorage.setItem("auth", JSON.stringify(data));
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-28 pb-12 bg-gradient-to-b from-white to-gray-100/80">
      <div className="w-full max-w-md bg-white/95 backdrop-blur text-black rounded-3xl shadow-xl border border-gray-200 p-7">
        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
        <p className="text-sm text-gray-500 mb-6">Login to continue shopping</p>

        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none text-black placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-black/20"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none text-black placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-black/20"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-black text-white font-semibold hover:opacity-90 transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-sm mt-5 text-gray-700">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="underline font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
