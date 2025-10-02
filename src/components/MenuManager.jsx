import React, { useEffect, useState } from "react";
import { fetchMenu } from "../utils/api";

export default function MenuManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  useEffect(() => {
    let mounted = true;
    fetchMenu().then((res) => {
      if (!mounted) return;
      setItems(res);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  function toggleAvailability(id) {
    setItems((it) =>
      it.map((i) => (i.id === id ? { ...i, available: !i.available } : i))
    );
  }
  function startEdit(item) {
    setEditing(item);
  }
  function saveEdit(updated) {
    setItems((it) => it.map((i) => (i.id === updated.id ? updated : i)));
    setEditing(null);
  }

  return (
    <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
      <h3 className="text-sm text-slate-500 dark:text-slate-300 mb-2">
        Menu Manager
      </h3>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <ul className="space-y-2 text-sm">
          {items.map((i) => (
            <li key={i.id} className="flex items-center justify-between">
              <div>
                <div className="font-medium">{i.name}</div>
                <div className="text-xs text-slate-500">
                  {i.category} • ₹{i.price}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => startEdit(i)}
                  className="px-2 py-1 rounded-md bg-gray-100 dark:bg-slate-700 focus-ring"
                >
                  Edit
                </button>
                <button
                  onClick={() => toggleAvailability(i.id)}
                  className={`px-2 py-1 rounded-md ${
                    i.available
                      ? "bg-green-100 dark:bg-green-800"
                      : "bg-red-100 dark:bg-red-800"
                  } focus-ring`}
                >
                  {i.available ? "Available" : "Unavailable"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <div className="mt-4 bg-gray-50 dark:bg-slate-900 p-3 rounded">
          <h4 className="font-medium">Edit {editing.name}</h4>
          <label className="block text-xs mt-2">Price</label>
          <input
            type="number"
            defaultValue={editing.price}
            className="w-32 px-2 py-1 rounded bg-white dark:bg-slate-800 focus-ring"
            onBlur={(e) =>
              setEditing({ ...editing, price: Number(e.target.value) })
            }
          />
          <div className="mt-2 flex gap-2">
            <button
              onClick={() => saveEdit(editing)}
              className="px-3 py-1 rounded bg-accent text-white bg-blue-600"
            >
              Save
            </button>
            <button
              onClick={() => setEditing(null)}
              className="px-3 py-1 rounded bg-yellow-600"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
