import { useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Companies() {
  const ITEMS_PER_PAGE = 5;
  // CHANGES
  const [companies, setCompanies] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [companyPage, setCompanyPage] = useState(1);

  const navigate = useNavigate();

  const fetchCompanies = () => {
    API.get("/companies").then((res) => {
      console.log(res.data.successResponse.data); // CHANGES
      setCompanies(res.data.successResponse.data); // CHANGES
    });
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const saveCompany = async () => {
    // CHANGES (validation added)
    if (!name.trim()) {
      toast.error("Company name cannot be empty");
      return;
    }

    try {
      if (editingId) {
        await API.put(`/companies/cId/${editingId}`, { name });
        toast.success("Company Updated Successfully");
      } else {
        await API.post("/companies", { name });
        toast.success("Company Added Successfully");
      }

      setName("");
      setEditingId(null);
      setShowCompanyForm(false);

      fetchCompanies();
    } catch {
      toast.error("Error saving company");
    }
  };

  const editCompany = (company) => {
    // CHANGES
    setName(company.companyName);
    setEditingId(company.id);
    setShowCompanyForm(true);
  };

  const deleteCompany = async (id) => {
    await API.delete(`/companies/cId/${id}`);
    toast.success("Company Deleted Successfully");
    fetchCompanies();
  };

  // CHANGES
  const filtered = companies.filter((c) =>
    (c?.companyName || "").toLowerCase().includes(search.toLowerCase()),
  );
  const totalCompanyPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginatedCompanies = filtered.slice(
    (companyPage - 1) * ITEMS_PER_PAGE,
    companyPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setCompanyPage(1);
  }, [search]);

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

  return (
    <Layout>
      <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
              Company Directory
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Companies</h1>
          </div>

          <input
            placeholder="Search company..."
            className="w-60 rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => {
              setName("");
              setEditingId(null);
              setShowCompanyForm(true);
            }}
            className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
          >
            + Add Company
          </button>
        </div>

        <div className="space-y-3">
          {showCompanyForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-[32px] border border-white/70 bg-white p-6 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
                  Company Setup
                </p>
                <h2 className="mb-4 mt-3 text-3xl font-semibold text-slate-900">
                  {editingId ? "Update Company" : "Add Company"}
                </h2>

                <input
                  placeholder="Company Name"
                  className="mb-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <button
                  onClick={saveCompany}
                  className="mb-3 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:translate-y-[-1px] hover:shadow-xl"
                >
                  {editingId ? "Update" : "Add"}
                </button>

                <button
                  onClick={() => {
                    setShowCompanyForm(false);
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
          {paginatedCompanies.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between rounded-[26px] border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                onClick={() => navigate(`/company/${c.id}`)}
                className="flex-1 cursor-pointer"
              >
                <p className="text-lg font-semibold text-slate-900">{c.companyName}</p>
                <p className="mt-1 text-sm text-slate-500">Company ID: {c.id}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => editCompany(c)}
                  className="rounded-2xl bg-blue-50 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-100"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteCompany(c.id)}
                  className="rounded-2xl bg-rose-50 px-4 py-2 font-medium text-rose-700 transition hover:bg-rose-100"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {renderPagination(companyPage, setCompanyPage, totalCompanyPages)}
      </div>
    </Layout>
  );
}
