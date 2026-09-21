import { useCallback, useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient.js";

export default function AdminEarlyAccessPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!supabase) {
      setError("Supabase is not configured.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    const { data, error: qError } = await supabase
      .from("early_access_signups")
      .select("id, email, source, created_at")
      .order("created_at", { ascending: false });

    if (qError) {
      setError(qError.message);
      setRows([]);
    } else {
      setRows(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const formatDate = (iso) => {
    if (!iso) return "—";
    try {
      return new Date(iso).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return iso;
    }
  };

  const sourceLabel = (s) => {
    if (!s) return "—";
    if (s === "landing") return "Home";
    if (s === "learn_more") return "Learn more";
    return s;
  };

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Early access</h1>
          <p className="mt-1 text-sm text-slate-600">Waitlist signups ({rows.length} total)</p>
        </div>
        <button
          type="button"
          onClick={() => load()}
          disabled={loading}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:bg-slate-50 disabled:opacity-60"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-slate-600">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-200 bg-white py-16 text-center text-slate-500">
          No signups yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">Signed up</th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">Email</th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.id} className="align-top hover:bg-slate-50/80">
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">{formatDate(row.created_at)}</td>
                  <td className="px-4 py-3">
                    <a href={`mailto:${row.email}`} className="text-blue-600 hover:underline">
                      {row.email}
                    </a>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-700">{sourceLabel(row.source)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
