import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const getFirstDefinedValue = (...values) =>
    values.find((value) => value !== undefined && value !== null && value !== "");

  const normalizeRole = (rawRole, clientId, companyId, employeeId) => {
    const normalizedRole = String(rawRole || "").trim().toUpperCase();

    if (normalizedRole) {
      return normalizedRole;
    }

    if (employeeId) {
      return "EMPLOYEE";
    }

    if (clientId) {
      return "CLIENT";
    }

    if (companyId) {
      return "EMPLOYEE";
    }

    return "";
  };

  const login = async (e) => {
    e.preventDefault();

    if (!email.trim() && !password.trim()) {
      toast.error("Please enter email and password");
      return;
    }

    if (!email.trim()) {
      toast.error("Please enter email");
      return;
    }

    if (!password.trim()) {
      toast.error("Please enter password");
      return;
    }

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      const data = res.data?.successResponse?.data || {};
      const user = data.user || data.client || data.employee || {};
      const token = getFirstDefinedValue(data.token, data.accessToken, user.token);
      const role = getFirstDefinedValue(data.role, user.role);
      const companyId = getFirstDefinedValue(
        data.companyId,
        user.companyId,
        user.company?.id,
      );
      const employeeId = getFirstDefinedValue(
        data.employeeId,
        user.employeeId,
      );
      const companyName = getFirstDefinedValue(
        data.companyName,
        user.companyName,
        user.company?.name,
      );
      const clientIdValue = getFirstDefinedValue(
        data.clientId,
        user.clientId,
      );
      const clientId = String(clientIdValue || "").trim();
      const normalizedRole = normalizeRole(role, clientId, companyId, employeeId);

      const normalizedClientId = normalizedRole === "CLIENT" ? clientId : "";
      const normalizedEmployeeId =
        normalizedRole === "EMPLOYEE" ? String(employeeId || "").trim() : "";

      localStorage.removeItem("companyId");
      localStorage.removeItem("clientId");
      localStorage.removeItem("employeeId");
      localStorage.removeItem("companyName");
      localStorage.removeItem("role");
      localStorage.removeItem("authUser");

      localStorage.setItem("token", token || "");
      localStorage.setItem("companyId", companyId || "");
      localStorage.setItem("clientId", normalizedClientId);
      localStorage.setItem("employeeId", normalizedEmployeeId);
      localStorage.setItem("companyName", companyName || "");
      localStorage.setItem("role", normalizedRole);
      localStorage.setItem(
        "authUser",
        JSON.stringify({
          ...user,
          userId: data.userId ?? user.userId,
          email: data.email ?? user.email ?? email,
          role: normalizedRole,
          companyId: companyId || "",
          clientId: normalizedClientId,
          employeeId: normalizedEmployeeId,
          companyName: companyName || "",
        }),
      );

      toast.success("Login Successfully");

      const redirectNonce = Date.now();

      if (normalizedRole === "CLIENT" || normalizedRole === "EMPLOYEE") {
        window.location.replace(`/files?r=${redirectNonce}`);
      } else {
        window.location.replace(`/dashboard?r=${redirectNonce}`);
      }
    } catch (error) {
      toast.error("Wrong Password");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.24),_transparent_28%),linear-gradient(135deg,_#dbeafe_0%,_#eff6ff_40%,_#f8fafc_100%)]" />
      <div className="absolute -left-16 top-16 h-56 w-56 rounded-full bg-cyan-200/40 blur-3xl" />
      <div className="absolute -right-16 bottom-12 h-72 w-72 rounded-full bg-blue-300/30 blur-3xl" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/60 bg-white/75 shadow-2xl backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-cyan-200">
              Company Workspace
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight">
              Secure access to your dashboard and file space.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
              Sign in to manage companies, clients, and documents from one organized
              workspace with faster navigation and a cleaner interface.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-2xl font-semibold">Admin</p>
              <p className="mt-2 text-sm text-slate-300">Full company and file visibility</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-2xl font-semibold">Client</p>
              <p className="mt-2 text-sm text-slate-300">Quick access to personal files</p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <div className="mx-auto max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-600">
              Welcome Back
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">Sign in</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your credentials to continue into the dashboard.
            </p>

            <form onSubmit={login} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter Email"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-sm font-medium text-slate-700">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => navigate("/forgot")}
                    className="text-sm font-medium text-sky-600 transition hover:text-sky-700"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter Password"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 pr-14 text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 transition hover:text-slate-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl">
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
