import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../api/api";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
      const data = await signupUser(form);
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
        <h1 className="text-3xl font-bold mb-2">Create Account</h1>
        <p className="text-sm text-gray-500 mb-6">Start shopping with Fashion Hunt</p>

        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none text-black placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-black/20"
            required
          />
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
            {loading ? "Creating..." : "Sign up"}
          </button>
        </form>

        <p className="text-sm mt-5 text-gray-700">
          Already have an account?{" "}
          <Link to="/login" className="underline font-semibold">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Signup;
