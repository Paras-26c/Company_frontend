import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../api/axios";
import toast from "react-hot-toast";

export default function CompanyDetails() {
  const ITEMS_PER_PAGE = 5;
  const { id } = useParams();

  const [clients, setClients] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [chatbots, setChatbots] = useState([]);
  const [activeTab, setActiveTab] = useState("clients");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [editingClientId, setEditingClientId] = useState(null);
  const [showClientForm, setShowClientForm] = useState(false);
  const [clientPage, setClientPage] = useState(1);

  const [fullName, setFullName] = useState("");
  const [empEmail, setEmpEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("");
  const [joinDate, setJoinDate] = useState("");
  const [editingEmpId, setEditingEmpId] = useState(null);
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);
  const [employeePage, setEmployeePage] = useState(1);

  const [botName, setBotName] = useState("");
  const [description, setDescription] = useState("");
  const [editingBotId, setEditingBotId] = useState(null);
  const [botAvatarName, setBotAvatarName] = useState("");
  const [botAvatarFile, setBotAvatarFile] = useState(null);
  const [showBotForm, setShowBotForm] = useState(false);
  const [botPage, setBotPage] = useState(1);

  const fetchData = () => {
    API.get("/client").then((res) => {
      const filtered = res.data.successResponse.data.filter((c) => c.companyId == id);
      setClients(filtered);
    });

    API.get("/employee").then((res) => {
      const filtered = res.data.successResponse.data.filter((e) => e.companyId == id);
      setEmployees(filtered);
    });

    API.get("/chatbot").then((res) => {
      const filtered = res.data.successResponse.data.filter((bot) => bot.companyId == id);
      setChatbots(filtered);
    });
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const resetClientForm = () => {
    setName("");
    setEmail("");
    setMobileNo("");
    setEditingClientId(null);
  };

  const resetEmployeeForm = () => {
    setFullName("");
    setEmpEmail("");
    setPhoneNumber("");
    setDesignation("");
    setDepartment("");
    setJoinDate("");
    setEditingEmpId(null);
  };

  const resetBotForm = () => {
    setBotName("");
    setDescription("");
    setEditingBotId(null);
    setBotAvatarName("");
    setBotAvatarFile(null);
  };

  const saveClient = async () => {
    if (!name || !email || !mobileNo) {
      toast.error("All fields required");
      return;
    }

    try {
      if (editingClientId) {
        await API.put(`/client/${editingClientId}`, {
          name,
          emailId: email,
          mobileNo,
        });
        toast.success("Client Updated");
      } else {
        await API.post(`/client/company/${id}`, {
          name,
          emailId: email,
          mobileNo,
        });
        toast.success("Client Added");
      }

      resetClientForm();
      setShowClientForm(false);
      fetchData();
    } catch {
      toast.error("Error saving client");
    }
  };

  const deleteClient = async (client) => {
    await API.delete(`/client/company/${client.companyId}/client/${client.id}`);
    toast.success("Deleted");
    fetchData();
  };

  const editClient = (client) => {
    setName(client.name);
    setEmail(client.emailId);
    setMobileNo(client.mobileNo);
    setEditingClientId(client.id);
    setShowClientForm(true);
  };

  const saveEmployee = async () => {
    if (
      !fullName ||
      !empEmail ||
      !phoneNumber ||
      !designation ||
      !department ||
      !joinDate
    ) {
      toast.error("All fields required");
      return;
    }

    try {
      if (editingEmpId) {
        await API.put(`/employee/${editingEmpId}`, {
          fullName,
          email: empEmail,
          phoneNumber,
          designation,
          department,
          joinDate,
        });
        toast.success("Employee Updated");
      } else {
        await API.post(`/employee/company/${id}`, {
          fullName,
          email: empEmail,
          phoneNumber,
          designation,
          department,
          joinDate,
        });
        toast.success("Employee Added");
      }

      resetEmployeeForm();
      setShowEmployeeForm(false);
      fetchData();
    } catch {
      toast.error("Error saving employee");
    }
  };

  const deleteEmployee = async (employee) => {
    await API.delete(`/employee/company/${employee.companyId}/employee/${employee.id}`);
    toast.success("Deleted");
    fetchData();
  };

  const editEmployee = (employee) => {
    setFullName(employee.fullName);
    setEmpEmail(employee.email);
    setPhoneNumber(employee.phoneNumber);
    setDesignation(employee.designation);
    setDepartment(employee.department);
    setJoinDate(employee.joinDate);
    setEditingEmpId(employee.id);
    setShowEmployeeForm(true);
  };

  const saveBot = async () => {
    if (!botName || !description) {
      toast.error("All fields required");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("botName", botName);
      formData.append("description", description);

      if (botAvatarFile) {
        formData.append("avatar", botAvatarFile);
      }

      if (editingBotId) {
        await API.put(`/chatbot/${editingBotId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Updated");
      } else {
        await API.post(`/chatbot/company/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Created");
      }

      resetBotForm();
      setShowBotForm(false);
      fetchData();
    } catch {
      toast.error("Error saving bot");
    }
  };

  const deleteBot = async (bot) => {
    await API.delete(`/chatbot/company/${bot.companyId}/chatbot/${bot.id}`);
    toast.success("Deleted");
    fetchData();
  };

  const editBot = (bot) => {
    setBotName(bot.botName);
    setDescription(bot.description);
    setEditingBotId(bot.id);
    setBotAvatarName(bot.avatarUrl || "");
    setBotAvatarFile(null);
    setShowBotForm(true);
  };

  const getAvatarUrl = (avatarUrl) => {
    if (!avatarUrl) {
      return "";
    }

    if (avatarUrl.startsWith("http://") || avatarUrl.startsWith("https://")) {
      return avatarUrl;
    }

    return `${(import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1").replace("/api/v1", "")}${avatarUrl}`;

  };

  const tabClass = (tab) =>
    `rounded-2xl px-5 py-3 font-medium transition ${
      activeTab === tab
        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-200"
        : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
    }`;

  const paginate = (items, page) =>
    items.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const getTotalPages = (items) => Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));

  const renderPagination = (page, setPage, totalPages) => {
    if (totalPages <= 1) return null;

    return (
      <div className="mt-6 flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-slate-200">
        <p className="text-sm text-slate-500">
          Page <span className="font-semibold text-slate-900">{page}</span> of{" "}
          <span className="font-semibold text-slate-900">{totalPages}</span>
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page === 1}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            disabled={page === totalPages}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    );
  };

  useEffect(() => {
    setClientPage(1);
  }, [clients.length]);

  useEffect(() => {
    setEmployeePage(1);
  }, [employees.length]);

  useEffect(() => {
    setBotPage(1);
  }, [chatbots.length]);

  const totalClientPages = getTotalPages(clients);
  const totalEmployeePages = getTotalPages(employees);
  const totalBotPages = getTotalPages(chatbots);
  const paginatedClients = paginate(clients, clientPage);
  const paginatedEmployees = paginate(employees, employeePage);
  const paginatedBots = paginate(chatbots, botPage);

  return (
    <Layout>
      <h1 className="mb-6 text-2xl font-bold">Company Details</h1>

      <div className="mb-6 flex gap-4">
        <button onClick={() => setActiveTab("clients")} className={tabClass("clients")}>
          Clients
        </button>
        <button onClick={() => setActiveTab("employees")} className={tabClass("employees")}>
          Employees
        </button>
        <button onClick={() => setActiveTab("chatbots")} className={tabClass("chatbots")}>
          Chatbots
        </button>
      </div>

      {activeTab === "clients" && (
        <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                Client Directory
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Clients</h2>
            </div>

            <button
              onClick={() => {
                resetClientForm();
                setShowClientForm(true);
              }}
              className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
            >
              + Add Client
            </button>
          </div>

          <div className="space-y-3">
            {paginatedClients.map((client) => (
              <div
                key={client.id}
                className="flex justify-between rounded-[24px] border border-slate-200 bg-slate-50 p-4"
              >
                <div>
                  <p className="text-lg font-semibold text-slate-900">{client.name}</p>
                  <p className="text-sm text-slate-500">{client.emailId}</p>
                  <p className="text-sm text-slate-500">{client.mobileNo}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => editClient(client)}
                    className="rounded-2xl bg-blue-50 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteClient(client)}
                    className="rounded-2xl bg-rose-50 px-4 py-2 font-medium text-rose-700 transition hover:bg-rose-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {renderPagination(clientPage, setClientPage, totalClientPages)}

          {showClientForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-[32px] border border-white/70 bg-white p-6 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                  Client Setup
                </p>
                <h2 className="mb-4 mt-3 text-3xl font-semibold text-slate-900">
                  {editingClientId ? "Update Client" : "Add Client"}
                </h2>

                <input
                  placeholder="Name"
                  className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  placeholder="Email"
                  className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  placeholder="Mobile"
                  className="mb-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={mobileNo}
                  onChange={(e) => setMobileNo(e.target.value)}
                />

                <button
                  onClick={saveClient}
                  className="mb-3 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
                >
                  {editingClientId ? "Update" : "Add"}
                </button>

                <button
                  onClick={() => {
                    resetClientForm();
                    setShowClientForm(false);
                  }}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "employees" && (
        <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                Team Members
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Employees</h2>
            </div>

            <button
              onClick={() => {
                resetEmployeeForm();
                setShowEmployeeForm(true);
              }}
              className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
            >
              + Add Employee
            </button>
          </div>

          <div className="space-y-3">
            {paginatedEmployees.map((employee) => (
              <div
                key={employee.id}
                className="flex justify-between rounded-[24px] border border-slate-200 bg-slate-50 p-4"
              >
                <div>
                  <p className="text-lg font-semibold text-slate-900">{employee.fullName}</p>
                  <p className="text-sm text-slate-500">{employee.email}</p>
                  <p className="text-sm text-slate-500">{employee.phoneNumber}</p>
                  <p className="text-sm text-slate-500">{employee.designation}</p>
                  <p className="text-sm text-slate-500">{employee.department}</p>
                  <p className="text-sm text-slate-400">{employee.joinDate}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => editEmployee(employee)}
                    className="rounded-2xl bg-blue-50 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteEmployee(employee)}
                    className="rounded-2xl bg-rose-50 px-4 py-2 font-medium text-rose-700 transition hover:bg-rose-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {renderPagination(employeePage, setEmployeePage, totalEmployeePages)}

          {showEmployeeForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-[32px] border border-white/70 bg-white p-6 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                  Employee Setup
                </p>
                <h2 className="mb-4 mt-3 text-3xl font-semibold text-slate-900">
                  {editingEmpId ? "Update Employee" : "Add Employee"}
                </h2>

                <input
                  placeholder="Name"
                  className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  placeholder="Email"
                  className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={empEmail}
                  onChange={(e) => setEmpEmail(e.target.value)}
                />
                <input
                  placeholder="Phone"
                  className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
                <input
                  placeholder="Designation"
                  className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                />
                <input
                  placeholder="Department"
                  className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                />
                <input
                  type="date"
                  className="mb-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={joinDate}
                  onChange={(e) => setJoinDate(e.target.value)}
                />

                <button
                  onClick={saveEmployee}
                  className="mb-3 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
                >
                  {editingEmpId ? "Update" : "Add"}
                </button>

                <button
                  onClick={() => {
                    resetEmployeeForm();
                    setShowEmployeeForm(false);
                  }}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "chatbots" && (
        <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-sm">
          <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Existing Bots
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-900">Chatbot List</h3>
              </div>

              <button
                onClick={() => {
                  resetBotForm();
                  setShowBotForm(true);
                }}
                className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
              >
                + Add Bot
              </button>
            </div>

            {chatbots.length === 0 && (
              <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center text-slate-500">
                No chatbots added yet
              </div>
            )}

            <div className="space-y-3">
              {paginatedBots.map((bot) => (
                <div
                  key={bot.id}
                  className="flex items-center justify-between rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-4"
                >
                  <div className="flex items-center gap-4">
                    {bot.avatarUrl ? (
                      <img
                        src={getAvatarUrl(bot.avatarUrl)}
                        alt={bot.botName}
                        className="h-14 w-14 rounded-2xl object-cover shadow-sm ring-1 ring-slate-200"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-200 text-2xl">
                        🤖
                      </div>
                    )}

                    <div>
                      <p className="text-lg font-semibold text-slate-900">{bot.botName}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {bot.description || "No description added"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => editBot(bot)}
                      className="rounded-2xl bg-blue-50 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteBot(bot)}
                      className="rounded-2xl bg-rose-50 px-4 py-2 font-medium text-rose-700 transition hover:bg-rose-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {renderPagination(botPage, setBotPage, totalBotPages)}
          </div>

          {showBotForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-[32px] border border-white/70 bg-white p-6 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                  Chatbot Setup
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-900">
                  {editingBotId ? "Update Chatbot" : "Create New Chatbot"}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Configure your AI assistant in a clean guided form. The company is
                  already selected from the current page.
                </p>

                <div className="mt-6 rounded-[28px] bg-slate-50 p-5 ring-1 ring-slate-200">
                  <div className="flex flex-col items-center text-center">
                    <label
                      htmlFor="bot-avatar"
                      className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border border-dashed border-slate-300 bg-white text-3xl shadow-sm transition hover:border-sky-400 hover:text-sky-600"
                    >
                      🤖
                    </label>
                    <input
                      id="bot-avatar"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setBotAvatarFile(file);
                        setBotAvatarName(file?.name || "");
                      }}
                    />
                    <p className="mt-4 text-sm font-semibold text-sky-600">Upload Avatar</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {botAvatarName || "PNG, JPG up to 5MB"}
                    </p>
                  </div>

                  <div className="mt-6">
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Bot Name
                    </label>
                    <input
                      placeholder="Enter bot name"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                      value={botName}
                      onChange={(e) => setBotName(e.target.value)}
                    />
                  </div>

                  <div className="mt-4">
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Bot Description
                    </label>
                    <textarea
                      placeholder="Describe what this bot does"
                      className="min-h-[120px] w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>

                  <button
                    onClick={saveBot}
                    className="mt-6 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
                  >
                    {editingBotId ? "Update Bot" : "Create Bot"}
                  </button>

                  <button
                    onClick={() => {
                      resetBotForm();
                      setShowBotForm(false);
                    }}
                    className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-600 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
}
