import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const role = String(localStorage.getItem("role") || "").trim().toUpperCase();
  const isClientUser = role === "CLIENT";
  const isEmployeeUser = role === "EMPLOYEE";
  const isRestrictedUser = isClientUser || isEmployeeUser;
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("companyId");
    localStorage.removeItem("clientId");
    localStorage.removeItem("employeeId");
    localStorage.removeItem("companyName");
    localStorage.removeItem("role");
    localStorage.removeItem("authUser");
    localStorage.removeItem("resetEmail");
    window.location.replace("/");
  };

  return (
    <div className="border-b border-white/70 bg-white/70 px-6 py-5 backdrop-blur-xl">
      <div className="flex items-center justify-between rounded-3xl bg-white/80 px-6 py-4 shadow-sm ring-1 ring-slate-200/70">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
            Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900">
            {isClientUser
              ? "Client Dashboard"
              : isEmployeeUser
                ? "Employee Dashboard"
                : "Admin Dashboard"}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-sm font-semibold text-white">
              {isClientUser ? "CL" : isEmployeeUser ? "EM" : "AD"}
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-800">
                {isClientUser
                  ? "Client Access"
                  : isEmployeeUser
                    ? "Employee Access"
                    : "Admin Access"}
              </p>
              <p className="text-xs text-slate-500">Live workspace</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-2xl bg-rose-50 px-4 py-2 font-medium text-rose-700 ring-1 ring-rose-200 transition hover:bg-rose-100"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
