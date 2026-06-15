import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function VerifyOTP() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const email = localStorage.getItem("resetEmail");

  const verify = async () => {
    try {
      await API.post("/auth/verify-otp", { email, otp });
      toast.success("OTP Verified");
      navigate("/reset");
    } catch {
      toast.error("Invalid OTP");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.16),_transparent_25%),linear-gradient(180deg,_#f0fdf4_0%,_#f8fafc_100%)]" />
      <div className="relative w-full max-w-lg rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-600">
          Verify OTP
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">
          Confirm your code
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Enter the OTP sent to your email to continue with password reset.
        </p>

        <div className="mt-8">
          <label className="mb-2 block text-sm font-medium text-slate-700">OTP</label>
          <input
            placeholder="Enter OTP"
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
            onChange={(e) => setOtp(e.target.value)}
          />
        </div>

        <button
          onClick={verify}
          className="mt-6 w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 font-semibold text-white shadow-lg shadow-emerald-200 transition hover:translate-y-[-1px] hover:shadow-xl"
        >
          Verify
        </button>
      </div>
    </div>
  );
}
