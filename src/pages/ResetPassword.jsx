import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const email = localStorage.getItem("resetEmail");

  const reset = async () => {
    try {
      await API.post("/auth/reset-password", { email, newPassword: password });
      toast.success("Password Reset Successfully");
      navigate("/");
    } catch {
      toast.error("Error resetting password");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),_transparent_25%),linear-gradient(180deg,_#faf5ff_0%,_#f8fafc_100%)]" />
      <div className="relative w-full max-w-lg rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-violet-600">
          Reset Password
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">
          Create a new password
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Choose a new password for your account and return to login.
        </p>

        <div className="mt-8">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            New Password
          </label>
          <input
            type="password"
            placeholder="New Password"
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={reset}
          className="mt-6 w-full rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-3 font-semibold text-white shadow-lg shadow-violet-200 transition hover:translate-y-[-1px] hover:shadow-xl"
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}
