// src/components/LeaderboardTable.js
import React from "react";

export default function LeaderboardTable({ rows = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left">
        <thead className="bg-sky-50">
          <tr>
            <th className="px-6 py-3 text-sm font-medium text-slate-600">#</th>
            <th className="px-6 py-3 text-sm font-medium text-slate-600">Name</th>
            <th className="px-6 py-3 text-sm font-medium text-slate-600">Score</th>
            <th className="px-6 py-3 text-sm font-medium text-slate-600">Total</th>
            <th className="px-6 py-3 text-sm font-medium text-slate-600">Date</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id || i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
              <td className="px-6 py-4 align-middle text-sm">{i + 1}</td>
              <td className="px-6 py-4 align-middle text-sm font-medium">{r.name || "—"}</td>
              <td className="px-6 py-4 align-middle text-sm">{r.score ?? "—"}</td>
              <td className="px-6 py-4 align-middle text-sm">{r.total ?? "—"}</td>
              <td className="px-6 py-4 align-middle text-sm text-slate-500">
                {r.date ? new Date(r.date).toLocaleString() : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
