import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Boxes,
  ShieldCheck,
  Link2,
  Folder,
  Bot
} from "lucide-react";

export default function Sidebar() {
  const role = String(localStorage.getItem("role") || "").trim().toUpperCase();
  const isClientUser = role === "CLIENT";
  const isEmployeeUser = role === "EMPLOYEE";
  const isRestrictedUser = isClientUser || isEmployeeUser;

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-200"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <aside className="sticky top-0 flex h-screen w-64 flex-col border-r border-white/70 bg-white/80 px-5 py-6 backdrop-blur-xl">
      <div className="mb-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 p-5 text-white shadow-xl">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-200">Workspace</p>
        <h2 className="mt-3 text-2xl font-semibold">
          {isClientUser
            ? "Client Panel"
            : isEmployeeUser
              ? "Employee Panel"
              : "Admin Panel"}
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          {isRestrictedUser ? "Quick access to your file workspace" : "Manage companies and files from one place"}
        </p>
      </div>

      <nav className="flex flex-col gap-2">

        {!isRestrictedUser && (
          <NavLink to="/dashboard" className={linkClass}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
        )}

        {!isRestrictedUser && (
          <NavLink to="/companies" className={linkClass}>
            <Building2 size={18} />
            Companies
          </NavLink>
        )}

        {!isRestrictedUser && (
          <NavLink to="/modules" className={linkClass}>
            <Boxes size={18} />
            Modules
          </NavLink>
        )}

        {!isRestrictedUser && (
          <NavLink to="/permissions" className={linkClass}>
            <ShieldCheck size={18} />
            Permissions
          </NavLink>
        )}

        {!isRestrictedUser && (
          <NavLink to="/user-mappers" className={linkClass}>
            <Link2 size={18} />
            User Management
          </NavLink>
        )}

        

        <NavLink to="/files" className={linkClass}>
          <Folder size={18} />
          Files
        </NavLink>

        {isClientUser && (
          <NavLink to="/chatbots" className={linkClass}>
            <Bot size={18} />
            Chatbots
          </NavLink>
        )}

      </nav>
    </aside>
  );
}
