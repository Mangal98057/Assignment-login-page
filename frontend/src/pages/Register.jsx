import { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../features/AuthSlice";
import { useNavigate, Link } from "react-router-dom";
import {
  UserIcon,
  LockClosedIcon,
  CalendarDaysIcon,
  EnvelopeIcon,
  BriefcaseIcon,
} from "@heroicons/react/24/solid";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    password: "",
    role: "User", // default role
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await dispatch(registerUser(form)).unwrap();
      if (res?.token) navigate("/dashboard");
    } catch (error) {
      console.error("Registration failed:", error);
      setErrorMsg("Registration failed. Email may already exist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-500 via-cyan-600 to-blue-700 px-4">
      <div className="relative bg-[#1f2a40] text-white rounded-2xl shadow-2xl w-full max-w-md px-8 py-10">
        {/* Header Banner */}
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-teal-400 text-[#1f2a40] font-semibold text-center px-10 py-2 rounded-md shadow-md uppercase tracking-wide">
          Register
        </div>

        {/* User Avatar */}
        <div className="flex justify-center mb-6 mt-6">
          <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center border-4 border-teal-400">
            <UserIcon className="w-10 h-10 text-gray-300" />
          </div>
        </div>

        {/* Error Box */}
        {errorMsg && (
          <div className="bg-red-500/20 border border-red-400 text-red-300 rounded-md px-3 py-2 mb-4 text-sm text-center">
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Full Name
            </label>
            <div className="flex items-center bg-[#2c3e55] rounded-lg px-3">
              <UserIcon className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                required
                placeholder="Enter your name"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent focus:outline-none px-2 py-2 text-gray-200 placeholder-gray-400"
              />
            </div>
          </div>

          {/* Date of Birth */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Date of Birth
            </label>
            <div className="flex items-center bg-[#2c3e55] rounded-lg px-3">
              <CalendarDaysIcon className="w-5 h-5 text-gray-400" />
              <input
                type="date"
                required
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
                className="w-full bg-transparent focus:outline-none px-2 py-2 text-gray-200"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Email
            </label>
            <div className="flex items-center bg-[#2c3e55] rounded-lg px-3">
              <EnvelopeIcon className="w-5 h-5 text-gray-400" />
              <input
                type="email"
                required
                placeholder="Enter your email"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent focus:outline-none px-2 py-2 text-gray-200 placeholder-gray-400"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Password
            </label>
            <div className="flex items-center bg-[#2c3e55] rounded-lg px-3">
              <LockClosedIcon className="w-5 h-5 text-gray-400" />
              <input
                type="password"
                required
                placeholder="Enter your password"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full bg-transparent focus:outline-none px-2 py-2 text-gray-200 placeholder-gray-400"
              />
            </div>
          </div>

          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Role
            </label>
            <div className="flex items-center bg-[#2c3e55] rounded-lg px-3">
              <BriefcaseIcon className="w-5 h-5 text-gray-400" />
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full bg-transparent focus:outline-none px-2 py-2 text-gray-200"
              >
                <option className="bg-[#1f2a40]" value="User">
                  User
                </option>
                <option className="bg-[#1f2a40]" value="Admin">
                  Admin
                </option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading ? "bg-gray-400" : "bg-teal-400 hover:bg-teal-500"
            } text-[#1f2a40] font-semibold py-2 rounded-lg transition-all duration-300`}
          >
            {loading ? "Registering..." : "REGISTER"}
          </button>
        </form>

        {/* Footer with Login Link */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-teal-400 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
