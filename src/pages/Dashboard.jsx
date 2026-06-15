import { useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout";

export default function Dashboard() {
  const [companies, setCompanies] = useState([]);
  const [modules, setModules] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [userMappings, setUserMappings] = useState([]);
  const [clients, setClients] = useState([]);
  const [employees, setEmployees] = useState([]); // CHANGES
  const [chatbots, setChatbots] = useState([]);

  useEffect(() => {
    API.get("/companies").then((res) =>
      setCompanies(res.data.successResponse.data),
    ); // THIS IS CHANGE

    API.get("/modules").then((res) =>
      setModules(res.data.successResponse.data || []),
    );

    API.get("/permissions").then((res) =>
      setPermissions(res.data.successResponse.data || []),
    );

    API.get("/user-mappers").then((res) =>
      setUserMappings(res.data.successResponse.data || []),
    );

    API.get("/client").then((res) => setClients(res.data.successResponse.data)); // THIS IS CHANGE

    API.get("/employee") // CHANGES
      .then((res) => setEmployees(res.data.successResponse.data || []));

    API.get("/chatbot") // CHANGES
      .then((res) => setChatbots(res.data.successResponse.data || []));
  }, []);

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-7 gap-6">
        {" "}
        {/* CHANGES */}
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Companies</p>

          <h2 className="text-3xl font-bold">{companies.length}</h2>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Modules</p>
          <h2 className="text-3xl font-bold">{modules.length}</h2>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Permissions</p>
          <h2 className="text-3xl font-bold">{permissions.length}</h2>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total User Management</p>
          <h2 className="text-3xl font-bold">{userMappings.length}</h2>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Clients</p>

          <h2 className="text-3xl font-bold">{clients.length}</h2>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          {" "}
          {/* CHANGES */}
          <p className="text-gray-500">Total Employees</p>
          <h2 className="text-3xl font-bold">{employees.length}</h2>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          {" "}
          {/* CHANGES */}
          <p className="text-gray-500">Total Chatbots</p>
          <h2 className="text-3xl font-bold">{chatbots.length}</h2>
        </div>
      </div>
    </Layout>
  );
}
