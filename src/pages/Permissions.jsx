import { useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout";
import toast from "react-hot-toast";

export default function Permissions() {
  const [permissions, setPermissions] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [showPermissionForm, setShowPermissionForm] = useState(false);

  const fetchPermissions = () => {
    API.get("/permissions").then((res) => {
      setPermissions(res.data.successResponse.data || []);
    });
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  const savePermission = async () => {
    if (!name.trim()) {
      toast.error("Permission name cannot be empty");
      return;
    }

    try {
      if (editingId) {
        await API.put(`/permissions/${editingId}`, { name });
        toast.success("Permission Updated Successfully");
      } else {
        await API.post("/permissions", { name });
        toast.success("Permission Added Successfully");
      }

      setName("");
      setEditingId(null);
      setShowPermissionForm(false);
      fetchPermissions();
    } catch {
      toast.error("Error saving permission");
    }
  };

  const editPermission = (permission) => {
    setName(permission.name);
    setEditingId(permission.id);
    setShowPermissionForm(true);
  };

  const deletePermission = async (id) => {
    try {
      await API.delete(`/permissions/${id}`);
      toast.success("Permission Deleted Successfully");
      fetchPermissions();
    } catch {
      toast.error("Delete failed");
    }
  };

  const filtered = permissions.filter((permission) =>
    (permission?.name || "").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Layout>
      <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
              Permission Directory
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Permissions</h1>
          </div>

          <input
            placeholder="Search permission..."
            className="w-60 rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => {
              setName("");
              setEditingId(null);
              setShowPermissionForm(true);
            }}
            className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
          >
            + Add Permission
          </button>
        </div>

        <div className="space-y-3">
          {showPermissionForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-[32px] border border-white/70 bg-white p-6 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                  Permission Setup
                </p>
                <h2 className="mb-4 mt-3 text-3xl font-semibold text-slate-900">
                  {editingId ? "Update Permission" : "Add Permission"}
                </h2>

                <input
                  placeholder="Permission Name"
                  className="mb-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <button
                  onClick={savePermission}
                  className="mb-3 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
                >
                  {editingId ? "Update" : "Add"}
                </button>

                <button
                  onClick={() => {
                    setShowPermissionForm(false);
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

          {filtered.map((permission) => (
            <div
              key={permission.id}
              className="flex items-center justify-between rounded-[26px] border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex-1">
                <p className="text-lg font-semibold text-slate-900">{permission.name}</p>
                <p className="mt-1 text-sm text-slate-500">Permission ID: {permission.id}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => editPermission(permission)}
                  className="rounded-2xl bg-blue-50 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-100"
                >
                  Edit
                </button>

                <button
                  onClick={() => deletePermission(permission.id)}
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
