import { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout";
import toast from "react-hot-toast";

const ROLE_OPTIONS = [
  {
    value: "ADMIN",
    title: "Admin",
    description: "Give full or selective access to platform management areas.",
  },
  {
    value: "CLIENT",
    title: "Client",
    description: "Control what client users should be allowed to access.",
  },
  {
    value: "EMPLOYEE",
    title: "Employee",
    description: "Manage module permissions for internal employee accounts.",
  },
];

export default function UserMappers() {
  const [mappings, setMappings] = useState([]);
  const [modules, setModules] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [selectedRole, setSelectedRole] = useState("ADMIN");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedModuleId, setSelectedModuleId] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const fetchData = async () => {
    try {
      const [mappingsRes, modulesRes, permissionsRes] = await Promise.all([
        API.get("/user-mappers"),
        API.get("/modules"),
        API.get("/permissions"),
      ]);

      const fetchedMappings = mappingsRes.data.successResponse?.data || [];
      setMappings(fetchedMappings);
      setModules(modulesRes.data.successResponse?.data || []);
      setPermissions(permissionsRes.data.successResponse?.data || []);

      if (!selectedUserId && fetchedMappings.length) {
        setSelectedUserId(String(fetchedMappings[0].userId || ""));
      }
      if (!selectedModuleId && (modulesRes.data.successResponse?.data || []).length) {
        setSelectedModuleId(
          String((modulesRes.data.successResponse?.data || [])[0]?.id || ""),
        );
      }
    } catch {
      toast.error("Unable to load user management data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const selectedRoleMeta = ROLE_OPTIONS.find((item) => item.value === selectedRole);

  const availableUserIds = useMemo(() => {
    const ids = [...new Set(mappings.map((mapping) => mapping.userId).filter(Boolean))];
    return ids.sort((a, b) => a - b);
  }, [mappings]);

  const selectedUserMappings = useMemo(() => {
    return mappings.filter(
      (mapping) => String(mapping.userId || "") === String(selectedUserId || ""),
    );
  }, [mappings, selectedUserId]);

  const selectedModule = useMemo(
    () =>
      modules.find(
        (module) => String(module?.id || "") === String(selectedModuleId || ""),
      ),
    [modules, selectedModuleId],
  );

  const getMappingForCell = (moduleId, permissionId) =>
    selectedUserMappings.find(
      (mapping) =>
        mapping.moduleId === moduleId && mapping.permissionId === permissionId,
    );

  const togglePermission = async (moduleId, permissionId) => {
    if (!selectedUserId) {
      toast.error("Please enter or select a user ID first");
      return;
    }

    const existingMapping = getMappingForCell(moduleId, permissionId);
    setIsSaving(true);

    try {
      if (existingMapping) {
        await API.delete(`/user-mappers/${existingMapping.id}`);
        toast.success("Permission removed successfully");
      } else {
        await API.post("/user-mappers", {
          userId: Number(selectedUserId),
          moduleId,
          permissionId,
        });
        toast.success("Permission assigned successfully");
      }

      fetchData();
    } catch (error) {
      toast.error(
        error?.response?.data?.errorResponse?.message || "Unable to update permission",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-sm">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                Access Mapping
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900">
                User Management
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                Select a user, then tick the checkboxes to decide which module and
                permission combinations should be active for that account.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:min-w-[420px]">
              <input
                type="number"
                min="1"
                placeholder="Enter User ID"
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
              />

              <select
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                value={selectedModuleId}
                onChange={(e) => setSelectedModuleId(e.target.value)}
              >
                <option value="">Select Module</option>
                {modules.map((module) => (
                  <option key={module.id} value={module.id}>
                    {module.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {ROLE_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setSelectedRole(option.value)}
                className={`rounded-[26px] border p-5 text-left transition ${
                  selectedRole === option.value
                    ? "border-sky-300 bg-sky-50 shadow-sm"
                    : "border-slate-200 bg-slate-50 hover:border-slate-300"
                }`}
              >
                <p className="text-lg font-semibold text-slate-900">{option.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {option.description}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-[26px] border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {selectedRoleMeta?.title} access selection
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Active User ID: {selectedUserId || "Not selected"}
                  {selectedModule
                    ? ` | Module: ${selectedModule.name}`
                    : " | Module: Not selected"}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {availableUserIds.length ? (
                  availableUserIds.map((userId) => (
                    <button
                      key={userId}
                      type="button"
                      onClick={() => setSelectedUserId(String(userId))}
                      className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
                        String(selectedUserId) === String(userId)
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                          : "bg-white text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      User {userId}
                    </button>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    Existing mapped users will appear here.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                Permission Matrix
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                Module Access
              </h2>
            </div>

            <div className="rounded-2xl bg-slate-50 px-4 py-2 text-sm text-slate-500">
              {selectedUserMappings.length} active mapping
              {selectedUserMappings.length === 1 ? "" : "s"}
            </div>
          </div>

          {!selectedUserId ? (
            <div className="rounded-[26px] border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
              Enter a user ID to start assigning access.
            </div>
          ) : !selectedModuleId ? (
            <div className="rounded-[26px] border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
              Select a module to view its permissions.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-[26px] border border-slate-200 bg-slate-50 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">
                      {selectedModule?.name || "Selected Module"}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Module ID: {selectedModuleId}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {permissions.map((permission) => {
                    const checked = Boolean(
                      getMappingForCell(Number(selectedModuleId), permission.id),
                    );

                    return (
                      <label
                        key={`${selectedModuleId}-${permission.id}`}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 transition ${
                          checked
                            ? "border-sky-300 bg-sky-50"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <div>
                          <p className="font-medium text-slate-900">
                            {permission.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Permission ID: {permission.id}
                          </p>
                        </div>

                        <input
                          type="checkbox"
                          className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          checked={checked}
                          disabled={isSaving}
                          onChange={() =>
                            togglePermission(Number(selectedModuleId), permission.id)
                          }
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              {!permissions.length && (
                <div className="rounded-[26px] border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
                  No permissions found.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
