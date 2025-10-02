import React, { useEffect, useMemo, useState } from "react";
import { getUsers } from "../utils/api";
import Pagination from "./Pagination";

function sortComparator(a, b, key, dir) {
  const av = (a[key] ?? "").toString();
  const bv = (b[key] ?? "").toString();
  // try date
  if (!isNaN(Date.parse(av)) && !isNaN(Date.parse(bv))) {
    return (new Date(av) - new Date(bv)) * dir;
  }
  // try number
  if (!Number.isNaN(Number(av)) && !Number.isNaN(Number(bv))) {
    return (Number(av) - Number(bv)) * dir;
  }
  return av.localeCompare(bv) * dir;
}

export default function DataTable({ globalSearch }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("id");
  const [sortDir, setSortDir] = useState(1);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getUsers().then((users) => {
      if (!mounted) return;
      setData(users);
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
    return data.filter((u) => {
      return (
        u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        (u.role || "").toLowerCase().includes(term)
      );
    });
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
            aria-label="table search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter table..."
            className="px-3 py-2 rounded-md bg-white dark:bg-slate-800 shadow-sm focus-ring"
          />
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="px-2 py-2 rounded-md bg-white dark:bg-slate-800 focus-ring"
          >
            <option value={5}>5 / page</option>
            <option value={8}>8 / page</option>
            <option value={12}>12 / page</option>
          </select>
        </div>
        <div className="text-sm text-slate-500 dark:text-slate-300">
          {loading ? "Loading..." : `${filtered.length} results`}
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
                ID
              </th>
              <th
                className="p-2 cursor-pointer"
                onClick={() => toggleSort("name")}
              >
                Name
              </th>
              <th
                className="p-2 cursor-pointer"
                onClick={() => toggleSort("email")}
              >
                Email
              </th>
              <th
                className="p-2 cursor-pointer"
                onClick={() => toggleSort("role")}
              >
                Role
              </th>
              <th
                className="p-2 cursor-pointer"
                onClick={() => toggleSort("status")}
              >
                Status
              </th>
              <th
                className="p-2 cursor-pointer"
                onClick={() => toggleSort("createdAt")}
              >
                Joined
              </th>
            </tr>
          </thead>
          <tbody>
            {paged.map((row) => (
              <tr
                key={row.id}
                className="odd:bg-white even:bg-gray-50 dark:odd:bg-slate-800 dark:even:bg-slate-900"
              >
                <td className="p-2">{row.id}</td>
                <td className="p-2">{row.name}</td>
                <td className="p-2">{row.email}</td>
                <td className="p-2">{row.role}</td>
                <td className="p-2">{row.status}</td>
                <td className="p-2">{row.createdAt}</td>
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
