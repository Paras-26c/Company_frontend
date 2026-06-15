import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/axios";
import { useLocation } from "react-router-dom";

export default function FileDashboard() {
  const ITEMS_PER_PAGE = 5;
  const location = useLocation();
  const role = String(localStorage.getItem("role") || "").trim().toUpperCase();
  const storedClientId = localStorage.getItem("clientId");
  const storedCompanyId = localStorage.getItem("companyId");
  const storedCompanyName = localStorage.getItem("companyName");
  const storedAuthUser = localStorage.getItem("authUser");
  const authUser = storedAuthUser ? JSON.parse(storedAuthUser) : null;
  const isClientUser = role === "CLIENT";
  const isEmployeeUser = role === "EMPLOYEE";
  const isRestrictedUser = isClientUser || isEmployeeUser;
  const preferredCompanyName = storedCompanyName || authUser?.companyName || "";
  const canViewFile = true;
  const canDownloadFile = true;
  const canReuploadFile = role === "ADMIN" || role === "CLIENT";
  const canDeleteFile = role === "ADMIN" || role === "CLIENT";

  const [view, setView] = useState(
    isClientUser ? "file" : isEmployeeUser ? "client" : "company",
  );
  const [companies, setCompanies] = useState([]);
  const [clients, setClients] = useState([]);
  const [files, setFiles] = useState([]);
  const [mappings, setMappings] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedClient, setSelectedClient] = useState(null);
  const [downloadMsg, setDownloadMsg] = useState("");
  const [category, setCategory] = useState("IMAGE");
  const [companyPage, setCompanyPage] = useState(1);
  const [clientPage, setClientPage] = useState(1);
  const [filePage, setFilePage] = useState(1);

  useEffect(() => {
    initializeDashboard();
  }, [location.pathname, location.search, role, storedClientId, storedCompanyId, storedCompanyName]);

  const initializeDashboard = async () => {
    try {
      setView(isClientUser ? "file" : isEmployeeUser ? "client" : "company");
      setSelectedCompany(null);
      setSelectedClient(null);
      setDownloadMsg("");
      setCompanyPage(1);
      setClientPage(1);
      setFilePage(1);

      const requests = [fetchClients(), fetchFiles(), fetchMappings()];

      if (!isRestrictedUser) {
        requests.unshift(fetchCompanies());
      }

      const results = await Promise.all(requests);

      if (isClientUser || isEmployeeUser) {
        const [clientList, fileList, mappingList] = results;
        setupRestrictedUserView(clientList, fileList, mappingList);
      }
    } catch (err) {
      console.error("FILE DASHBOARD INIT ERROR:", err);
    }
  };

  const fetchCompanies = async () => {
    try {
      const res = await API.get("/companies");
      const data = res.data?.successResponse?.data || res.data?.data || [];
      setCompanies(data);
      return data;
    } catch (err) {
      console.error("COMPANY FETCH ERROR:", err);
      setCompanies([]);
      return [];
    }
  };

  const fetchClients = async () => {
    try {
      const res = await API.get("/client");
      const data = res.data?.successResponse?.data || [];
      setClients(data);
      return data;
    } catch (err) {
      console.error("CLIENT FETCH ERROR:", err);
      setClients([]);
      return [];
    }
  };

  const fetchFiles = async () => {
    try {
      const res = await API.get("/file");
      const data = res.data?.successResponse?.data || [];
      setFiles(data);
      return data;
    } catch (err) {
      console.error("FILE FETCH ERROR:", err);
      setFiles([]);
      return [];
    }
  };

  const fetchMappings = async () => {
    try {
      const res = await API.get("/file-mapping");
      const data = res.data?.successResponse?.data || [];
      setMappings(data);
      return data;
    } catch (err) {
      console.error("MAPPING FETCH ERROR:", err);
      setMappings([]);
      return [];
    }
  };

  const setupRestrictedUserView = (clientList = [], fileList = [], mappingList = []) => {
    const normalizedClientId = Number(storedClientId);
    const normalizedCompanyId = Number(storedCompanyId);

    if (isEmployeeUser) {
      const matchedCompanyClient = clientList.find(
        (client) =>
          Number(client.companyId) === normalizedCompanyId ||
          Number(client.company?.id) === normalizedCompanyId,
      );

      setSelectedCompany(
        normalizedCompanyId
          ? {
              id: normalizedCompanyId,
              name:
                preferredCompanyName ||
                matchedCompanyClient?.companyName ||
                matchedCompanyClient?.company?.name ||
                authUser?.company?.name ||
                "",
            }
          : null,
      );
      setSelectedClient(null);
      setView("client");
      return;
    }

    const matchedClient =
      clientList.find((client) => Number(client.id) === normalizedClientId) ||
      clientList.find((client) => Number(client.clientId) === normalizedClientId) ||
      null;

    const fallbackClient =
      matchedClient ||
      (normalizedClientId
        ? {
            id: normalizedClientId,
            name: authUser?.name || authUser?.fullName || "My Files",
            companyId: normalizedCompanyId || null,
          }
        : null);

    const mappedFileIds = mappingList
      .filter((mapping) => Number(mapping.clientId) === normalizedClientId)
      .map((mapping) => Number(mapping.fileId));

    if (mappedFileIds.length === 0) {
      const directClientFiles = fileList.filter(
        (file) => Number(file.clientId) === normalizedClientId,
      );

      if (directClientFiles.length > 0) {
        setMappings(
          directClientFiles.map((file) => ({
            clientId: normalizedClientId,
            fileId: file.id,
          })),
        );
      }
    }

    setSelectedCompany(
      matchedClient?.company ||
        (normalizedCompanyId
          ? {
              id: normalizedCompanyId,
              name:
                preferredCompanyName ||
                matchedClient?.companyName ||
                matchedClient?.company?.name ||
                authUser?.company?.name ||
                `Company ${normalizedCompanyId}`,
            }
          : null),
    );
    setSelectedClient(fallbackClient);
    setView("file");
  };

  const companyClients = clients.filter(
    (client) =>
      client.companyId == selectedCompany?.id ||
      client.company?.id == selectedCompany?.id,
  );

  const resolvedCompanyName = isEmployeeUser
    ? preferredCompanyName ||
      selectedCompany?.name ||
      selectedCompany?.companyName ||
      companyClients[0]?.companyName ||
      companyClients[0]?.company_name ||
      companyClients[0]?.company?.name ||
      "Company"
    : selectedCompany?.name ||
      selectedCompany?.companyName ||
      preferredCompanyName ||
      companyClients[0]?.companyName ||
      companyClients[0]?.company_name ||
      companyClients[0]?.company?.name ||
      "Company";

  const visibleFiles = files.filter((file) => {
    const fileType = (file.type || "").toUpperCase();

    if (fileType !== category.toUpperCase()) return false;

    if (isClientUser) {
      const hasMappings = mappings.length > 0;
      const normalizedClientId = Number(selectedClient?.id || storedClientId);

      if (!hasMappings || !normalizedClientId) {
        return true;
      }

      return mappings.some(
        (mapping) =>
          Number(mapping.fileId) === Number(file.id) &&
          Number(mapping.clientId) === normalizedClientId,
      );
    }

    if (isEmployeeUser) {
      if (!selectedClient) {
        return false;
      }

      const hasMappings = mappings.length > 0;
      if (!hasMappings) {
        return Number(file.clientId) === Number(selectedClient.id);
      }

      return mappings.some(
        (mapping) =>
          Number(mapping.fileId) === Number(file.id) &&
          Number(mapping.clientId) === Number(selectedClient.id),
      );
    }

    if (!selectedClient) {
      return false;
    }

    return mappings.some(
      (mapping) =>
        Number(mapping.fileId) === Number(file.id) &&
        Number(mapping.clientId) === Number(selectedClient?.id),
    );
  });

  const handleView = (file) => {
    window.open(file.fileUrl, "_blank");
  };

  const handleDownload = async (file) => {
    try {
      const response = await fetch(file.fileUrl);

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = file.fileName || "file";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setDownloadMsg("Download Successful");
      setTimeout(() => setDownloadMsg(""), 3000);
    } catch (err) {
      console.error("Download error:", err);
      setDownloadMsg("Download Failed");
      setTimeout(() => setDownloadMsg(""), 3000);
    }
  };

  const handleReupload = (file) => {
    const input = document.createElement("input");
    input.type = "file";

    input.onchange = async (e) => {
      const newFile = e.target.files?.[0];
      if (!newFile) return;

      try {
        await API.put(`/file/${file.id}`, {
          fileName: newFile.name,
          fileUrl: file.fileUrl,
          type: file.type,
        });

        setDownloadMsg("Reupload Successful");
        setTimeout(() => setDownloadMsg(""), 3000);

        await fetchFiles();
        await fetchMappings();
      } catch (err) {
        console.error("Reupload error:", err);
        setDownloadMsg("Reupload Failed");
        setTimeout(() => setDownloadMsg(""), 3000);
      }
    };

    input.click();
  };

  const handleDelete = async (fileId) => {
    if (!window.confirm("Delete this file?")) return;

    try {
      await API.delete(`/file/${fileId}`);

      setDownloadMsg("Deleted Successfully");
      setTimeout(() => setDownloadMsg(""), 3000);

      await fetchFiles();
      await fetchMappings();
    } catch (err) {
      console.error("Delete error:", err);
      setDownloadMsg("Delete Failed");
      setTimeout(() => setDownloadMsg(""), 3000);
    }
  };

  const pageTitle =
    view === "company"
      ? "Select Company"
      : view === "client"
        ? resolvedCompanyName
        : selectedClient?.name || "Your Files";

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
    setCompanyPage(1);
  }, [companies.length]);

  useEffect(() => {
    setClientPage(1);
  }, [companyClients.length, selectedCompany?.id]);

  useEffect(() => {
    setFilePage(1);
  }, [visibleFiles.length, selectedClient?.id, category]);

  const totalCompanyPages = getTotalPages(companies);
  const totalClientPages = getTotalPages(companyClients);
  const totalFilePages = getTotalPages(visibleFiles);
  const paginatedCompanies = paginate(companies, companyPage);
  const paginatedClients = paginate(companyClients, clientPage);
  const paginatedFiles = paginate(visibleFiles, filePage);

  return (
    <Layout>
      <div className="flex gap-6">
        {view === "file" && (
          <div className="h-fit w-64 rounded-[28px] bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 p-5 text-white shadow-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-blue-200">Library</p>
            <h3 className="mb-5 mt-3 text-lg font-semibold">Categories</h3>

            <div
              onClick={() => setCategory("IMAGE")}
              className={`mb-2 cursor-pointer rounded-2xl px-4 py-3 transition ${
                category === "IMAGE"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              Images
            </div>

            <div
              onClick={() => setCategory("VIDEO")}
              className={`mb-2 cursor-pointer rounded-2xl px-4 py-3 transition ${
                category === "VIDEO"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              Videos
            </div>

            <div
              onClick={() => setCategory("DOCUMENT")}
              className={`cursor-pointer rounded-2xl px-4 py-3 transition ${
                category === "DOCUMENT"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              Documents
            </div>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="mb-6 rounded-[32px] bg-white/75 p-6 shadow-sm ring-1 ring-slate-200/80 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
              File Workspace
            </p>
            <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-3xl font-semibold text-slate-900">{pageTitle}</h2>
                <p className="mt-2 text-sm text-slate-500">
                  {isClientUser
                    ? "Manage and access your uploaded files."
                    : isEmployeeUser
                      ? "Browse clients from your company and open their files."
                      : "Move through companies, clients, and files without changing screens."}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
                Active category: <span className="font-semibold text-slate-900">{category}</span>
              </div>
            </div>
          </div>

          {view === "company" && !isRestrictedUser && (
            <>
              {paginatedCompanies.map((company) => (
                <div
                  key={company.id}
                  onClick={() => {
                    setSelectedCompany(company);
                    setView("client");
                  }}
                  className="mb-3 cursor-pointer rounded-[26px] border border-white/70 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <p className="text-lg font-semibold text-slate-900">
                    {company.name || company.companyName || company.company_name || "No Name"}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">Company ID: {company.id}</p>
                </div>
              ))}

              {renderPagination(companyPage, setCompanyPage, totalCompanyPages)}
            </>
          )}

          {view === "client" && (
            <>
              <div className="mb-4 flex items-center justify-between">
                <button
                  onClick={() => {
                    if (isEmployeeUser) {
                      return;
                    }

                    setView("company");
                  }}
                  className="rounded-2xl px-4 py-2 font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  {!isEmployeeUser ? "Back" : ""}
                </button>

                <h2 className="flex-1 text-center text-xl font-semibold text-slate-900">
                  {resolvedCompanyName}
                </h2>

                <div className="w-[80px]" />
              </div>

              {isEmployeeUser && (
                <div className="mb-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
                  Total Clients In Your Company:{" "}
                  <span className="font-semibold text-slate-900">{companyClients.length}</span>
                </div>
              )}

              {paginatedClients.map((client) => (
                <div
                  key={client.id}
                  onClick={() => {
                    setSelectedClient(client);
                    setView("file");
                  }}
                  className="mb-3 cursor-pointer rounded-[26px] border border-white/70 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <p className="text-lg font-semibold text-slate-900">{client.name}</p>
                  <p className="mt-1 text-sm text-slate-500">Client ID: {client.id}</p>
                </div>
              ))}

              {renderPagination(clientPage, setClientPage, totalClientPages)}
            </>
          )}

          {view === "file" && (
            <>
              {downloadMsg && (
                <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                  {downloadMsg}
                </div>
              )}

              <div className="mb-4 flex items-center justify-between">
                <button
                  onClick={() => {
                    if (!isRestrictedUser) {
                      setView("client");
                    } else if (isEmployeeUser) {
                      setSelectedClient(null);
                      setView("client");
                    }
                  }}
                  className="rounded-2xl px-4 py-2 font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  {!isClientUser ? "Back" : ""}
                </button>

                <h2 className="flex-1 text-center text-xl font-semibold text-slate-900">
                  {selectedClient?.name} {selectedClient?.id ? `(ID: ${selectedClient.id})` : ""}
                </h2>

                <div className="w-[80px]" />
              </div>

              {visibleFiles.length === 0 && (
                <div className="rounded-[28px] border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center text-slate-500">
                  No files found
                </div>
              )}

              {paginatedFiles.map((file) => (
                <div
                  key={file.id}
                  className="mb-4 flex flex-col gap-5 rounded-[28px] border border-white/70 bg-white/85 p-5 shadow-sm transition hover:shadow-lg lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="flex items-center gap-4">
                    {file.type === "IMAGE" && (
                      <img
                        src={file.fileUrl}
                        alt="img"
                        className="h-16 w-16 rounded-2xl object-cover shadow-sm"
                      />
                    )}

                    {file.type === "VIDEO" && (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sm font-semibold text-sky-700">
                        Video
                      </div>
                    )}

                    {file.type === "DOCUMENT" && (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-sm font-semibold text-amber-700">
                        Doc
                      </div>
                    )}

                    <div>
                      <p className="text-lg font-semibold text-slate-900">{file.fileName}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {file.type} • Uploaded by {file.uploadedBy || "System"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    {canViewFile && (
                      <span
                        onClick={() => handleView(file)}
                        className="cursor-pointer rounded-2xl bg-blue-50 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-100"
                      >
                        View
                      </span>
                    )}

                    {canDownloadFile && (
                      <span
                        onClick={() => handleDownload(file)}
                        className="cursor-pointer rounded-2xl bg-emerald-50 px-4 py-2 font-medium text-emerald-700 transition hover:bg-emerald-100"
                      >
                        Download
                      </span>
                    )}

                    {canReuploadFile && (
                      <span
                        onClick={() => handleReupload(file)}
                        className="cursor-pointer rounded-2xl bg-amber-50 px-4 py-2 font-medium text-amber-700 transition hover:bg-amber-100"
                      >
                        Reupload
                      </span>
                    )}

                    {canDeleteFile && (
                      <span
                        onClick={() => handleDelete(file.id)}
                        className="cursor-pointer rounded-2xl bg-rose-50 px-4 py-2 font-medium text-rose-700 transition hover:bg-rose-100"
                      >
                        Delete
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {renderPagination(filePage, setFilePage, totalFilePages)}
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
