import React, { useEffect, useState } from "react";
import { fetchReservations } from "../utils/api";

export default function Reservations() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let mounted = true;
    fetchReservations().then((res) => {
      if (!mounted) return;
      setList(res);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);
  function updateStatus(id, status) {
    setList((l) => l.map((r) => (r.id === id ? { ...r, status } : r)));
  }
  return (
    <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
      <h3 className="text-sm text-slate-500 dark:text-slate-300 mb-2">
        Reservations
      </h3>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <ul className="space-y-2 text-sm">
          {list.map((r) => (
            <li key={r.id} className="flex items-center justify-between">
              <div>
                <div className="font-medium">
                  {r.name} - {r.party} pax
                </div>
                <div className="text-xs text-slate-500">
                  {new Date(r.time).toLocaleString()}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs">{r.status}</span>
                <button
                  onClick={() => updateStatus(r.id, "Confirmed")}
                  className="px-2 py-1 rounded bg-green-800"
                >
                  Confirm
                </button>
                <button
                  onClick={() => updateStatus(r.id, "Cancelled")}
                  className="px-2 py-1 rounded bg-red-800"
                >
                  Cancel
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
