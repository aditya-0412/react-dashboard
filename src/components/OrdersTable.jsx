import React, { useEffect, useMemo, useState } from "react";
import { fetchOrders } from "../utils/api";
import Pagination from "./Pagination";

function sortComparator(a, b, key, dir) {
  const av = (a[key] ?? "").toString();
  const bv = (b[key] ?? "").toString();
  if (!isNaN(Date.parse(av)) && !isNaN(Date.parse(bv)))
    return (new Date(av) - new Date(bv)) * dir;
  if (!Number.isNaN(Number(av)) && !Number.isNaN(Number(bv)))
    return (Number(av) - Number(bv)) * dir;
  return av.localeCompare(bv) * dir;
}

export default function OrdersTable({ globalSearch }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("placedAt");
  const [sortDir, setSortDir] = useState(-1);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchOrders().then((res) => {
      if (!mounted) return;
      setData(res);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    setPage(1);
  }, [search, globalSearch, pageSize]);

  const filtered = useMemo(() => {
    const term = (search || globalSearch || "").trim().toLowerCase();
    if (!term) return data;
    return data.filter(
      (o) =>
        (o.id + "").toLowerCase().includes(term) ||
        (o.status || "").toLowerCase().includes(term)
    );
  }, [data, search, globalSearch]);
  const sorted = useMemo(() => {
    const arr = filtered.slice();
    arr.sort((a, b) => sortComparator(a, b, sortBy, sortDir));
    return arr;
  }, [filtered, sortBy, sortDir]);
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page, pageSize]);
  function toggleSort(key) {
    if (sortBy === key) setSortDir((d) => -d);
    else {
      setSortBy(key);
      setSortDir(1);
    }
  }

  return (
    <section className="mt-6">
      <div className="flex items-center justify-between mb-3 gap-4">
        <div className="flex items-center gap-2">
          <input
            aria-label="orders search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter orders..."
            className="px-3 py-2 rounded-md bg-white dark:bg-slate-800 shadow-sm focus-ring"
          />
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="px-2 py-2 rounded-md bg-white dark:bg-slate-800 focus-ring"
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
          </select>
        </div>
        <div className="text-sm text-slate-500 dark:text-slate-300">
          {loading ? "Loading..." : `${filtered.length} orders`}
        </div>
      </div>

      <div className="overflow-x-auto bg-transparent rounded-md">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500 dark:text-slate-300 text-xs">
            <tr>
              <th
                className="p-2 cursor-pointer"
                onClick={() => toggleSort("id")}
              >
                Order ID
              </th>
              <th className="p-2">Table</th>
              <th className="p-2">Items</th>
              <th
                className="p-2 cursor-pointer"
                onClick={() => toggleSort("total")}
              >
                Total
              </th>
              <th
                className="p-2 cursor-pointer"
                onClick={() => toggleSort("status")}
              >
                Status
              </th>
              <th
                className="p-2 cursor-pointer"
                onClick={() => toggleSort("placedAt")}
              >
                Placed
              </th>
            </tr>
          </thead>
          <tbody>
            {paged.map((row) => (
              <tr
                key={row.id}
                className="odd:bg-white even:bg-gray-50 dark:odd:bg-slate-800 dark:even:bg-slate-900"
              >
                <td className="p-2">#{row.id}</td>
                <td className="p-2">{row.table ?? "Takeaway"}</td>
                <td className="p-2">
                  {row.items.map((i) => `${i.qty}x`).join(" ")}
                </td>
                <td className="p-2">₹{row.total}</td>
                <td className="p-2">{row.status}</td>
                <td className="p-2">
                  {new Date(row.placedAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        <div className="text-sm text-slate-500 dark:text-slate-300">
          Showing {(page - 1) * pageSize + 1} -{" "}
          {Math.min(page * pageSize, sorted.length)} of {sorted.length}
        </div>
      </div>
    </section>
  );
}
