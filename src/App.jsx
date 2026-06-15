import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOTP from "./pages/VerifyOTP";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import Companies from "./pages/Companies";
import Modules from "./pages/Modules";
import Permissions from "./pages/Permissions";
import UserMappers from "./pages/UserMappers";
import CompanyDetails from "./pages/CompanyDetails";
import FileDashboard from "./pages/FileDashboard";
import ClientChatbots from "./pages/ClientChatbots";
import PrivateRoute from "./routes/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="/verify" element={<VerifyOTP />} />
        <Route path="/reset" element={<ResetPassword />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/companies"
          element={
            <PrivateRoute>
              <Companies />
            </PrivateRoute>
          }
        />

        <Route
          path="/modules"
          element={
            <PrivateRoute>
              <Modules />
            </PrivateRoute>
          }
        />

        <Route
          path="/permissions"
          element={
            <PrivateRoute>
              <Permissions />
            </PrivateRoute>
          }
        />

        <Route
          path="/user-mappers"
          element={
            <PrivateRoute>
              <UserMappers />
            </PrivateRoute>
          }
        />

        <Route
          path="/company/:id"
          element={
            <PrivateRoute>
              <CompanyDetails />
            </PrivateRoute>
          }
        />

        <Route
          path="/files"
          element={
            <PrivateRoute>
              <FileDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/chatbots"
          element={
            <PrivateRoute>
              <ClientChatbots />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
