import { useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout";
import toast from "react-hot-toast";

export default function Modules() {
  const [modules, setModules] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [showModuleForm, setShowModuleForm] = useState(false);

  const fetchModules = () => {
    API.get("/modules").then((res) => {
      setModules(res.data.successResponse.data || []);
    });
  };

  useEffect(() => {
    fetchModules();
  }, []);

  const saveModule = async () => {
    if (!name.trim()) {
      toast.error("Module name cannot be empty");
      return;
    }

    try {
      if (editingId) {
        await API.put(`/modules/${editingId}`, { name });
        toast.success("Module Updated Successfully");
      } else {
        await API.post("/modules", { name });
        toast.success("Module Added Successfully");
      }

      setName("");
      setEditingId(null);
      setShowModuleForm(false);
      fetchModules();
    } catch {
      toast.error("Error saving module");
    }
  };

  const editModule = (module) => {
    setName(module.name);
    setEditingId(module.id);
    setShowModuleForm(true);
  };

  const deleteModule = async (id) => {
    try {
      await API.delete(`/modules/${id}`);
      toast.success("Module Deleted Successfully");
      fetchModules();
    } catch {
      toast.error("Delete failed");
    }
  };

  const filtered = modules.filter((module) =>
    (module?.name || "").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Layout>
      <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
              Module Directory
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Modules</h1>
          </div>

          <input
            placeholder="Search module..."
            className="w-60 rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => {
              setName("");
              setEditingId(null);
              setShowModuleForm(true);
            }}
            className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
          >
            + Add Module
          </button>
        </div>

        <div className="space-y-3">
          {showModuleForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-[32px] border border-white/70 bg-white p-6 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                  Module Setup
                </p>
                <h2 className="mb-4 mt-3 text-3xl font-semibold text-slate-900">
                  {editingId ? "Update Module" : "Add Module"}
                </h2>

                <input
                  placeholder="Module Name"
                  className="mb-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <button
                  onClick={saveModule}
                  className="mb-3 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
                >
                  {editingId ? "Update" : "Add"}
                </button>

                <button
                  onClick={() => {
                    setShowModuleForm(false);
                    setEditingId(null);
                    setName("");
                  }}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {filtered.map((module) => (
            <div
              key={module.id}
              className="flex items-center justify-between rounded-[26px] border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex-1">
                <p className="text-lg font-semibold text-slate-900">{module.name}</p>
                <p className="mt-1 text-sm text-slate-500">Module ID: {module.id}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => editModule(module)}
                  className="rounded-2xl bg-blue-50 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-100"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteModule(module.id)}
                  className="rounded-2xl bg-rose-50 px-4 py-2 font-medium text-rose-700 transition hover:bg-rose-100"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
