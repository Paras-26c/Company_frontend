import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/axios";

export default function ClientChatbots() {
  const [chatbots, setChatbots] = useState([]);

  useEffect(() => {
    API.get("/chatbot")
      .then((res) => {
        setChatbots(res.data?.successResponse?.data || []);
      })
      .catch((err) => {
        console.error("CHATBOT FETCH ERROR:", err);
        setChatbots([]);
      });
  }, []);

  return (
    <Layout>
      <div className="mb-6 rounded-[32px] bg-white/75 p-6 shadow-sm ring-1 ring-slate-200/80 backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
          Chatbot Workspace
        </p>
        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900">Company Chatbots</h2>
            <p className="mt-2 text-sm text-slate-500">
              View chatbots available for your company.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
            Total chatbots: <span className="font-semibold text-slate-900">{chatbots.length}</span>
          </div>
        </div>
      </div>

      {chatbots.length === 0 && (
        <div className="rounded-[28px] border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center text-slate-500">
          No chatbots found
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {chatbots.map((bot) => (
          <div
            key={bot.id}
            className="rounded-[28px] border border-white/70 bg-white/85 p-5 shadow-sm transition hover:shadow-lg"
          >
            {bot.avatarUrl && (
              <img
                src={bot.avatarUrl}
                alt={bot.name}
                className="mb-4 h-16 w-16 rounded-2xl object-cover shadow-sm"
              />
            )}

            <h3 className="text-lg font-semibold text-slate-900">{bot.name}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {bot.description || "No description available"}
            </p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
