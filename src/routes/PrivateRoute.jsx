import { Navigate, useLocation } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = String(localStorage.getItem("role") || "").trim().toUpperCase();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/" replace />;
  }

  const isRestrictedUser = role === "CLIENT" || role === "EMPLOYEE";
  const adminOnlyPaths = [
    "/dashboard",
    "/companies",
    "/modules",
    "/permissions",
    "/user-mappers",
    "/company",
  ];

  if (
    isRestrictedUser &&
    adminOnlyPaths.some((path) => location.pathname.startsWith(path))
  ) {
    return <Navigate to="/files" replace />;
  }

  if (role === "EMPLOYEE" && location.pathname.startsWith("/chatbots")) {
    return <Navigate to="/files" replace />;
  }

  return children;
}
