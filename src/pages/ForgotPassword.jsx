import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const sendOTP = async () => {
    try {
      await API.post("/auth/forgot-password", { email });
      localStorage.setItem("resetEmail", email);
      toast.success("OTP Sent");
      navigate("/verify");
    } catch {
      toast.error("Error sending OTP");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.20),_transparent_28%),linear-gradient(180deg,_#eff6ff_0%,_#f8fafc_100%)]" />
      <div className="relative w-full max-w-4xl overflow-hidden rounded-[32px] border border-white/70 bg-white/80 shadow-2xl backdrop-blur-xl md:grid md:grid-cols-[0.95fr_1.05fr]">
        <div className="bg-gradient-to-br from-blue-700 via-cyan-600 to-sky-500 p-8 text-white">
          <p className="text-xs uppercase tracking-[0.32em] text-cyan-100">Password Recovery</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight">
            Reset access in a few simple steps.
          </h2>
          <p className="mt-4 text-sm leading-7 text-cyan-50/90">
            We will send an OTP to your registered email so you can verify your
            identity and create a new password securely.
          </p>
        </div>

        <div className="p-6 sm:p-10">
          <div className="mx-auto max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-600">
              Forgot Password
            </p>
            <h3 className="mt-4 text-3xl font-semibold text-slate-900">
              Send OTP
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter the email linked to your account. We will send you a verification code.
            </p>

            <div className="mt-8">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <input
                placeholder="Enter Email"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              onClick={sendOTP}
              className="mt-6 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
            >
              Send OTP
            </button>

            <button
              onClick={() => navigate("/")}
              className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Back To Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
