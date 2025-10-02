import React, { useEffect, useState } from "react";
import { fetchOrders } from "../utils/api";

export default function KitchenView() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    let mounted = true;
    fetchOrders().then((res) => {
      if (!mounted) return;
      setOrders(res.filter((o) => o.status !== "Served"));
    });
    return () => {
      mounted = false;
    };
  }, []);
  function markDone(id) {
    setOrders((o) =>
      o.map((x) => (x.id === id ? { ...x, status: "Served" } : x))
    );
  }
  return (
    <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
      <h3 className="text-sm text-slate-500 dark:text-slate-300 mb-2">
        Kitchen - Active Orders
      </h3>
      <ul className="space-y-2 text-sm">
        {orders.map((o) => (
          <li key={o.id} className="flex items-center justify-between">
            <div>
              <div className="font-medium">
                #{o.id} • {o.table ?? "TA"}
              </div>
              <div className="text-xs text-slate-500">
                {o.items.map((i) => `${i.qty}x`).join(" ")}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-xs bg-blue-500 p-1.5 rounded">
                {o.status}
              </div>
              <button
                onClick={() => markDone(o.id)}
                className="px-2 py-1 rounded bg-orange-600 text-white"
              >
                Mark Served
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
